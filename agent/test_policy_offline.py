import contextlib
import io
import json
import unittest
from unittest.mock import patch
import consumer_agent as agent


class PolicyTests(unittest.TestCase):
    def run_cli(self, payload=None, error=None, raw=None, args=None):
        stream = io.BytesIO(raw if raw is not None else json.dumps(payload).encode())
        out = io.StringIO()
        with patch.object(agent.urllib.request, "urlopen", return_value=stream,
                          side_effect=error) as request, contextlib.redirect_stdout(out):
            self.assertEqual(agent.main(args or []), 0)
        self.assertEqual(request.call_count, 1)
        result = json.loads(out.getvalue())
        self.assertEqual(result["policy_id"], "SM-POLICY-001")
        self.assertEqual(result["threshold"], 70)
        self.assertFalse(result["provider_selection_performed"])
        self.assertFalse(result["payment_authorized"])
        return result

    def test_threshold_boundaries(self):
        for score, expected in [(65, "PROCEED_CAUTION"), (66, "PROCEED_CAUTION"),
                                (69.999, "PROCEED_CAUTION"), (70, "PAUSE_HEADWIND"),
                                (70.001, "PAUSE_HEADWIND"), (100, "PAUSE_HEADWIND")]:
            with self.subTest(score=score):
                self.assertEqual(self.run_cli({"macro": {"score": score}})["decision"], expected)

    def test_invalid_scores(self):
        for score in [None, -1, 101, True, "65", float("nan"), float("inf"), 10**400]:
            with self.subTest(score=score):
                self.assertEqual(self.run_cli({"macro": {"score": score}})["decision"], "HOLD_UNKNOWN_REGIME")

    def test_zero_provenance(self):
        for components, expected in [({}, "HOLD_UNKNOWN_REGIME"),
                                     ({"a": None}, "HOLD_UNKNOWN_REGIME"),
                                     ({"a": True}, "HOLD_UNKNOWN_REGIME"),
                                     ({"a": 0}, "PROCEED_CAUTION"),
                                     ([0], "HOLD_UNKNOWN_REGIME")]:
            with self.subTest(components=components):
                self.assertEqual(self.run_cli({"macro": {"score": 0, "source": "computed",
                                  "components": components}})["decision"], expected)
        self.assertEqual(self.run_cli({"macro": {"score": 0}})["decision"], "HOLD_UNKNOWN_REGIME")

    def test_invalid_threshold_no_request(self):
        for threshold in ["nan", "inf", "-1", "101"]:
            with self.subTest(threshold=threshold), patch.object(agent.urllib.request, "urlopen") as request:
                with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                    agent.main(["--threshold=" + threshold])
                request.assert_not_called()

    def test_transport_and_json_fail_closed(self):
        for kwargs in [{"error": TimeoutError("offline")}, {"raw": b'not json'},
                       {"payload": []}, {"payload": {"macro": {"score": 55}, "spreads": {}}}]:
            with self.subTest(kwargs=kwargs):
                self.assertEqual(self.run_cli(**kwargs)["decision"], "HOLD_UNKNOWN_REGIME")

    def test_observer_only(self):
        result = self.run_cli({"macro": {"score": 65, "etfFlows": {"change5dUsd": None}},
                 "spreads": [{"slug": "web-scrape", "ratio": 3.1}],
                 "alerts": [{"rule": "spread_compressed"}]})
        self.assertEqual(result["decision"], "PROCEED_CAUTION")
        self.assertIsNone(result["etf_leg"])
        self.assertEqual(result["spread_ratio"], 3.1)
        self.assertEqual(result["compressed_alerts_seen"], 1)
        self.assertNotIn("provider", result)


if __name__ == "__main__":
    unittest.main()
