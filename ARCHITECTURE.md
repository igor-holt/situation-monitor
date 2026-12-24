# Architecture — Situation Monitor (agent-economy oracle)

**Entrant:** Igor Holt (individual entry)
**Hackathon:** Zyrelyx Global AI Hackathon — autonomous agents theme
**Live deployment:** https://crosswalk-bridge.invariantx.workers.dev/situation
**Health:** https://crosswalk-bridge.invariantx.workers.dev/health
**Sample payload captured Dec 22, 2026:** `situation-sample-2026-12-22.json`
(in this folder; fetched live ~19:54 ET, cron observation
`2026-12-23T00:30:53Z`)

## What the system is

Two cooperating pieces:

1. **The oracle** — a Cloudflare Worker (`crosswalk-bridge`) that fuses
   macro-regime data and live x402 capability pricing on Base Mainnet into
   one machine-readable JSON document, refreshed every 30 minutes by cron.
2. **The reference consumer agent** — an autonomous agent that polls the
   oracle, reads the regime and the price board, and makes routing
   decisions: hold when the macro headwind is high, route a capability
   call toward the floor-priced provider, and re-price when a
   `spread_compressed` alert fires. The agent reads and decides; it does
   not spend money.

An agent using this system checks the weather and the price list before it
acts, instead of re-deriving both itself or acting blind.

## Diagram

Rendered version: `architecture.svg` (same folder). Mermaid source:

```mermaid
flowchart LR
    subgraph Sources["Upstream data sources"]
        CMC["CoinMarketCap hosted MCP server<br/>global metrics + ETF flows"]
        FNG["alternative.me<br/>Fear &amp; Greed index"]
        OKX["OKX / Rubik<br/>perp open interest"]
        X402["x402 capability market, Base Mainnet<br/>8 capability price boards"]
        CHAIN["Base Mainnet RPC<br/>settlement vault balance + block"]
    end

    subgraph Worker["Cloudflare Worker: crosswalk-bridge (cron */30)"]
        FETCH["Fetch legs independently"]
        SCORE["Macro headwind scorer<br/>0-100, from available legs"]
        SPREAD["Spread computation<br/>spot / floor ratio per capability"]
        ALERT["Alert rules<br/>spread_compressed &lt; 10x"]
        D1[("Cloudflare D1<br/>alert history")]
        FETCH --> SCORE
        FETCH --> SPREAD
        SPREAD --> ALERT
        ALERT --> D1
    end

    CMC --> FETCH
    FNG --> FETCH
    OKX --> FETCH
    X402 --> FETCH
    CHAIN --> FETCH

    SIT["GET /situation<br/>one fused JSON document"]
    HEALTH["GET /health"]
    SCORE --> SIT
    SPREAD --> SIT
    D1 --> SIT
    Worker --> HEALTH

    subgraph Agent["Reference consumer agent (autonomous)"]
        POLL["Poll /situation"]
        DECIDE{"Headwind above<br/>threshold?"}
        HOLD["Hold / pause activity"]
        ROUTE["Route capability call<br/>toward floor provider"]
        REPRICE["Re-price on<br/>spread_compressed alert"]
        POLL --> DECIDE
        DECIDE -->|yes| HOLD
        DECIDE -->|no| ROUTE
        POLL --> REPRICE
    end

    SIT --> POLL
```

## Components

### The Worker (oracle)

- **Runtime:** Cloudflare Workers, cron trigger `*/30 * * * *`. Each run
  fetches every leg independently, scores, computes spreads, evaluates
  alert rules, and stores the result; `GET /situation` serves the latest
  fused document. `GET /health` returns service status.
- **State:** Cloudflare D1 holds the alert history (the `alerts` array in
  the document is the recent history, newest first, with `delivered` /
  `suppressed` flags per alert).
- **Secrets:** the CoinMarketCap key exists only as a Worker secret
  (`CMC_MCP_TOKEN`). It is never committed, logged, or printed. No secret
  of any kind is in the repository.

### Data sources (legs)

| Leg | Source | What it contributes |
|---|---|---|
| Fear & Greed | alternative.me `/fng` | Sentiment; Extreme Fear = high headwind |
| Perp open interest | OKX/Rubik open-interest-volume | 30-day OI change %; deleveraging = headwind |
| ETF flows | CoinMarketCap hosted MCP server | 5-day net flow USD; outflows = headwind |
| Global metrics | CoinMarketCap hosted MCP server | Total market cap context |
| Capability spreads | x402 market data, Base Mainnet | Spot/floor price per capability (below) |
| Settlement | Base Mainnet (chain 8453) | x402 `payTo` vault USDC balance + block number |

### The fused document (`GET /situation`)

Four top-level sections:

1. **`macro`** — `regime` label (e.g. `headwind_mild`,
   `headwind_tightening`), 0–100 `score`, the three legs with their
   `source` strings, per-leg headwind `components`, and `marketCapUsd`.
2. **`spreads`** — 8 capabilities (`llm-completion`, `wallet-risk`,
   `transcription`, `sec-filings`, `company-enrich`, `web-scrape`,
   `web-search`, `crypto-spot-price`), each with `spot`, `min` (floor),
   `ratio` (spot/min), price percentiles (`p25`/`median`/`p75`/`max`),
   `offers`, `providers`, `liveOffers`, `unit`, and `status`.
3. **`settlement`** — `payto` address, `chainId` 8453, `usdcAtomic`
   balance, `blockNumber`, `observedAt`.
4. **`alerts`** — recent alert history. The live rule is
   `spread_compressed`: fires when a capability's spot/min ratio drops
   inside 10x of its floor, with a human-readable `detail` line naming
   the prices and provider counts.

### Verified live snapshot — Dec 22, 2026, ~19:54 ET

Fetched live from the public endpoint for this write-up (full payload:
`situation-sample-2026-12-22.json`):

| Field | Value |
|---|---|
| Regime / score | `headwind_mild` / **65** |
| Fear & Greed | **10** (Extreme Fear) |
| Perp OI, 30-day | **−9.97%** (OI ≈ $2.24B) |
| ETF flows, 5-day | `null` — source: "unavailable: coinmarketcap returned no parseable etf flow" |
| Total market cap | ≈ $1.749T |
| `llm-completion` spread | **389.7x** (792 offers, 167 providers, 739 live) |
| `crypto-spot-price` spread | **63.1x** (412 offers, 193 providers, 277 live) |
| `wallet-risk` spread | **28.9x** (105 offers, 65 providers, 80 live) |
| `sec-filings` spread | **25.2x** (270 offers, 117 providers, 206 live) |
| `web-search` spread | **24.5x** (519 offers, 223 providers, 435 live) |
| `transcription` spread | **19.6x** (105 offers, 81 providers, 96 live) |
| `company-enrich` spread | **12.4x** (87 offers, 58 providers, 79 live) |
| `web-scrape` spread | **3.1x** (776 offers, 301 providers, 522 live) — `spread_compressed` alert firing |
| Settlement block | 73,977,389 (Base, chain 8453); vault balance 10,000 atomic USDC ($0.01) |

Spread ratios are observed market prices, not verified executable
arbitrage; no claim is made that floor prices can be bought at scale.

### The reference consumer agent

The autonomous half of the entry. Behavior:

1. **Poll** `GET /situation` on its own schedule.
2. **Regime gate:** if the macro headwind `score` crosses the agent's
   configured threshold, hold/pause discretionary activity and log the
   decision with the score and regime that caused it.
3. **Routing:** for the capability it needs, read that capability's
   spread and route toward the floor-priced end of the board instead of
   paying spot; log the spot, floor, and ratio behind the choice.
4. **Re-pricing:** when a `spread_compressed` alert is present for a
   capability the agent depends on, re-price the bundle that depends on
   it (the alert's own `detail` line says exactly this) rather than
   assuming yesterday's margin.
5. **Degraded-input handling:** a `null` leg is treated as unknown, never
   as zero. The agent logs which legs were unavailable (from their
   `source` strings) and bases its decision only on the legs present —
   the same rule the scorer uses.

The agent is read-and-decide only: it makes and logs routing decisions; it
does not purchase capabilities or move funds.

## Error and edge-case handling

- **Legs degrade independently.** Every upstream leg is fetched on its
  own; a failure produces `null` for that leg plus a `source` string
  stating why (e.g. `"unavailable: coinmarketcap returned no parseable
  etf flow"`), never a fabricated number and never a 500 for the whole
  document. The headwind score is computed from the legs available in
  that run, and `components` shows exactly which legs contributed
  (a missing leg's component is `null`).
- **Observed in practice:** on Dec 9 the ETF leg read `null` at 2:02 PM
  ET and a real number (−$499.4M) at 9:00 PM ET, while perp OI and market
  cap flipped the other way. On Dec 22 the ETF leg is `null` again while
  the other legs are live. The document reports each state as it is.
- **Alert suppression:** repeat alerts carry `delivered`/`suppressed`
  flags so a persistently compressed spread does not spam downstream
  consumers every 30 minutes; the history remains inspectable.
- **Staleness is visible:** `settlement.observedAt` and each alert's `ts`
  timestamp the observation, so a consumer can tell a fresh document from
  a stale one.
- **No secrets on any surface:** keys live only as Worker secrets; the
  public document contains no credentials; the demo never shows a key.

## How to test / run

Against the live deployment (no setup):

```bash
curl -s https://crosswalk-bridge.invariantx.workers.dev/health
curl -s https://crosswalk-bridge.invariantx.workers.dev/situation | python3 -m json.tool
# spread board only:
curl -s https://crosswalk-bridge.invariantx.workers.dev/situation | python3 -c "import json,sys; d=json.load(sys.stdin); [print(s['slug'], round(s['ratio'],1)) for s in d['spreads']]"
```

From source (see the public repo README for the exact layout once
published):

```bash
npm install
npx wrangler secret put CMC_MCP_TOKEN   # paste your CoinMarketCap key; never commit it
npx wrangler deploy                     # activates the */30 cron
# local dev:
npx wrangler dev                        # then: curl http://localhost:8787/situation
```

A missing secret degrades that leg to `null` with a stated reason; the
rest of the document still serves.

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

**Built inside the Dec 1–31, 2026 window — the new work:**
- the CoinMarketCap MCP integration (global-metrics quotes + ETF flows);
- the macro headwind scorer fusing the three legs into one 0–100 score;
- the unified `/situation` document fusing the macro legs with the spread
  and settlement data into one agent-consumable endpoint;
- the `spread_compressed` alerting that turns the fused data into action;
- the reference consumer agent that polls `/situation` and makes routing
  decisions (the autonomous-agents core of this entry);
- this architecture write-up and the demo video.

**Third-party services credited:** Cloudflare Workers/D1 (runtime/state),
CoinMarketCap hosted MCP server (global metrics, ETF flows),
alternative.me (Fear & Greed), OKX/Rubik (perp open interest), Base
Mainnet (settlement reads), x402 market data (capability price boards).
