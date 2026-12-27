# Situation Monitor — an agent-economy oracle

**Zyrelyx Global AI Hackathon entry by Igor Holt (individual entry).**

A live Cloudflare Worker that answers the two questions every autonomous
agent must ask before it acts: *what regime am I operating in?* and *what
does the capability I need cost right now?* It fuses CoinMarketCap macro
data with live x402 capability pricing on Base Mainnet into a single
machine-readable situation document, refreshed every 30 minutes — plus a
reference consumer agent that polls it and acts on it.

- **Live demo:** https://crosswalk-bridge.invariantx.workers.dev/situation
- **Health:** https://crosswalk-bridge.invariantx.workers.dev/health
- **Architecture:** [`ARCHITECTURE.md`](ARCHITECTURE.md) ·
  diagram: [`architecture.svg`](architecture.svg)
- **Hackathon:** https://zyrelyx-global-ai-hackathon.devpost.com/

## Why an agent needs this

Agents that buy metered capabilities (LLM completion, web scraping,
transcription, wallet risk) on x402 rails operate in a macro regime that
changes under them, at prices that vary by orders of magnitude between
spot and floor. Today each agent re-derives both halves itself, or acts
blind. This monitor is the shared oracle: one `GET` returns the regime
and the live price board, so any agent can check the weather and the
price list before spending.

## What it returns

`GET /situation` returns one JSON document with four sections:

1. **`macro`** — a 0–100 headwind score and regime label built from
   three legs: Fear & Greed (alternative.me), perpetual-futures open
   interest 30-day change (OKX/Rubik), and ETF flows 5-day change
   (CoinMarketCap), plus total market cap and per-leg components.
2. **`spreads`** — 8 Base Mainnet x402 capabilities (`llm-completion`,
   `wallet-risk`, `transcription`, `sec-filings`, `company-enrich`,
   `web-scrape`, `web-search`, `crypto-spot-price`) with spot price,
   floor price, spot/min ratio, price percentiles, and provider /
   live-offer counts.
3. **`settlement`** — the x402 `payTo` vault on Base (chain 8453), USDC
   balance and block number at observation time.
4. **`alerts`** — recent alert history; the live rule is
   `spread_compressed`, firing when a capability's spot/min ratio drops
   inside 10x of its floor.

**Leg-status honesty:** legs degrade independently and a `null` is
reported as a `null` with the reason in its `source` field, never faked.
The headwind score is computed from the legs available in each run.
Spread ratios are observed market prices, not verified executable
arbitrage.

Verified live Dec 22, 2026 (~19:54 ET): regime `headwind_mild`, score
65, Fear & Greed 10 (Extreme Fear), perp OI −9.97% (30d), ETF leg
`null` (reason stated in-document), `web-scrape` compressed to 3.1x
(alert firing), `llm-completion` 389.7x across 167 providers. Full
captured payload: `situation-sample-2026-12-22.json`.

## The reference consumer agent

The Python reference consumer evaluates macro eligibility, reports observed
capability spreads, and counts compression alerts. It does not independently
validate or select providers. Under SM-POLICY-001, its default headwind
threshold is 70 (inclusive hold boundary); a missing, malformed, or unsupported
zero score holds. PROCEED_CAUTION denotes macro eligibility only.

The [standalone JavaScript monitor](https://github.com/igor-holt/zyrelyx-situation-monitor)
implements read-only provider recommendation, catalog validation, and
compression-trigger attribution. Neither implementation executes provider
requests or spends funds. The feed does not timestamp its macro score, so its
age is unknown. Directory liveness is not proof of provider execution.

## Setup

Prerequisites: Node.js, a Cloudflare account, a CoinMarketCap API key.

```bash
# 1. Install dependencies
npm install

# 2. Set the CoinMarketCap key as a Worker secret (never commit it)
npx wrangler secret put CMC_MCP_TOKEN
# paste the key when prompted

# 3. Deploy (activates the */30 cron trigger)
npx wrangler deploy
```

Local development:

```bash
npx wrangler dev
# then: curl http://localhost:8787/situation
```

A missing secret degrades that leg to `null` with a stated reason; the
rest of the document still serves. No secret of any kind is in this
repository.

## Run / test

Against the live deployment (no setup):

```bash
curl -s https://crosswalk-bridge.invariantx.workers.dev/health
curl -s https://crosswalk-bridge.invariantx.workers.dev/situation | python3 -m json.tool

# spread board only:
curl -s https://crosswalk-bridge.invariantx.workers.dev/situation | python3 -c "import json,sys; d=json.load(sys.stdin); [print(s['slug'], round(s['ratio'],1)) for s in d['spreads']]"
```

Reference agent (built Dec 23, 2026 in-window, stdlib-only):

```bash
python3 agent/consumer_agent.py --threshold 70 --capability web-scrape
python3 -m unittest discover -s agent -p test_policy_offline.py
```

Offline regression: the unittest command above uses synthetic feeds and mocked transport.
Historical test: `python3 agent/test_consumer_agent.py` (live-endpoint smoke test,
run Dec 23, 2026 — see filing packet). Worker source in `src/index.js`
is the deployed bundle recovered read-only from Cloudflare Dec 23, 2026
(original TypeScript modules named in its section comments); the Mac
private staging (Dec 12, commit 03e928c, 19/19 reported) was not used.

## Repository layout

- `src/index.js` — deployed Worker bundle recovered from Cloudflare
- `agent/consumer_agent.py` — reference consumer agent (+ smoke test)
- `ARCHITECTURE.md` — architecture write-up
- `architecture.svg` — architecture diagram
- `situation-sample-2026-12-22.json` — captured live payload (Dec 22, 2026)

## What was built when — disclosure (Zyrelyx build-window rule)

Zyrelyx requires core application code to be built during the Dec 1–31,
2026 window and disqualifies repackaged pre-existing projects. Existing
libraries, frameworks, public APIs, and pre-trained models are allowed if
credited and disclosed. This entry discloses:

**Pre-existing (before Dec 1, 2026) — credited, not claimed as new:**
- the `crosswalk-bridge` Worker skeleton and its Cloudflare/D1 plumbing;
- the x402 spread tracking (spot/floor collection across the 8
  capabilities);
- the settlement tracking against the x402 `payTo` vault.

**Built Dec 1–31, 2026, inside the window — the new work:**
- the CoinMarketCap MCP integration (global-metrics quotes + ETF flows);
- the macro headwind scorer fusing the three legs into one 0–100 score;
- the unified `/situation` document fusing the macro legs with the
  spread and settlement data into one agent-consumable endpoint;
- the `spread_compressed` alerting;
- the reference Python observer;
- the architecture write-up and demo video.

**Reconciliation disclosure (December 26, 2026):** The standalone JavaScript
implementation was publicly committed on December 12 (monitor blob
`9f4a82c454a435acdce54304ec23ecf0198db6f7` at commit
`9cf0b18cee65940da2b71fa45087a0f3956b5464`). This is a separately published repository; its relationship to the
previously excluded private Mac staging revision is not established here. The original Python
entry commit `c249aa92458753d0d613534f3b762f9d236537bd` was published December 24.
The corrective branch aligns the observer with SM-POLICY-001 without claiming
that the original Python consumer independently routed providers. The original
build-date claims for the underlying feed remain project-record claims.

**Third-party services credited:** Cloudflare Workers/D1 (runtime/state),
CoinMarketCap hosted MCP server (global metrics, ETF flows),
alternative.me (Fear & Greed), OKX/Rubik (perp open interest), Base
Mainnet (settlement reads), x402 market data (capability price boards).

## License

Dual-licensed under MIT OR Apache-2.0, at your option. See `LICENSE`,
`LICENSE-MIT`, and `LICENSE-APACHE`. Copyright (c) 2026 Igor Holt.

Built by Igor Holt.
