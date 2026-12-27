#!/usr/bin/env python3
"""Reference observer: polls /situation, evaluates macro eligibility, never spends.
Usage: python3 agent/consumer_agent.py [--url URL] [--threshold 70] [--capability web-scrape]"""
import argparse
import json
import math
import sys
import urllib.request

POLICY_ID = "SM-POLICY-001"
DEFAULT_THRESHOLD = 70


def finite_number(value):
    return (
        type(value) in (int, float)
        and -sys.float_info.max <= value <= sys.float_info.max
        and math.isfinite(value)
    )


def validated_headwind(macro):
    if not isinstance(macro, dict):
        return None
    score = macro.get("score")
    if not finite_number(score) or not 0 <= score <= 100:
        return None
    if score == 0:
        components = macro.get("components")
        if (
            macro.get("source") != "computed"
            or not isinstance(components, dict)
            or not any(finite_number(v) for v in components.values())
        ):
            return None
    return score


def macro_decision(score, threshold=DEFAULT_THRESHOLD):
    if not finite_number(threshold) or not 0 <= threshold <= 100:
        raise ValueError("Threshold must be between 0 and 100")
    if not finite_number(score) or not 0 <= score <= 100:
        return "HOLD_UNKNOWN_REGIME"
    return "PAUSE_HEADWIND" if score >= threshold else "PROCEED_CAUTION"


def observe(snapshot, capability, threshold=DEFAULT_THRESHOLD):
    if not isinstance(snapshot, dict):
        raise ValueError("Invalid snapshot")
    macro = snapshot.get("macro")
    macro = macro if isinstance(macro, dict) else {}
    score = validated_headwind(macro)
    spreads = snapshot.get("spreads", [])
    alerts = snapshot.get("alerts", [])
    if not isinstance(spreads, list) or not isinstance(alerts, list):
        raise ValueError("Invalid spread or alert collection")
    cap = next((row for row in spreads
                if isinstance(row, dict) and row.get("slug") == capability), {})
    compressed = [row for row in alerts if isinstance(row, dict)
                  and row.get("rule") == "spread_compressed"]
    etf = macro.get("etfFlows")
    etf = etf if isinstance(etf, dict) else {}
    return {
        "decision": macro_decision(score, threshold),
        "regime": macro.get("regime") if isinstance(macro.get("regime"), str) else None,
        "headwind_score": score,
        "threshold": threshold,
        "capability": capability,
        "spread_ratio": cap.get("ratio") if finite_number(cap.get("ratio")) else None,
        "compressed_alerts_seen": len(compressed),
        "etf_leg": etf.get("change5dUsd") if finite_number(etf.get("change5dUsd")) else None,
        "policy_id": POLICY_ID,
        "execution_mode": "reference_observer",
        "provider_selection_performed": False,
        "payment_authorized": False,
        "note": "null legs are unknown; PROCEED_CAUTION is macro eligibility only, not a provider recommendation",
    }


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="https://crosswalk-bridge.invariantx.workers.dev/situation")
    parser.add_argument("--threshold", type=float, default=DEFAULT_THRESHOLD)
    parser.add_argument("--capability", default="web-scrape")
    args = parser.parse_args(argv)
    if not finite_number(args.threshold) or not 0 <= args.threshold <= 100:
        parser.error("Threshold must be between 0 and 100")
    try:
        req = urllib.request.Request(args.url, headers={
            "User-Agent": "situation-consumer-agent/1.0",
            "Accept": "application/json",
        })
        with urllib.request.urlopen(req, timeout=20) as response:
            snapshot = json.load(response)
        result = observe(snapshot, args.capability, args.threshold)
    except (OSError, ValueError, TypeError) as error:
        result = observe({}, args.capability, args.threshold)
        result["reason"] = "situation unavailable or invalid"
        result["failure"] = type(error).__name__
    print(json.dumps(result, indent=2, allow_nan=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
