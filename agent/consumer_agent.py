#!/usr/bin/env python3
"""Reference consumer agent: polls /situation, decides, never spends.
Usage: python3 agent/consumer_agent.py [--url URL] [--threshold 66] [--capability web-scrape]"""
import argparse, json, sys, urllib.request
def main():
    a=argparse.ArgumentParser(); a.add_argument('--url',default='https://crosswalk-bridge.invariantx.workers.dev/situation')
    a.add_argument('--threshold',type=float,default=66); a.add_argument('--capability',default='web-scrape'); x=a.parse_args()
    req=urllib.request.Request(x.url,headers={'User-Agent':'situation-consumer-agent/1.0','Accept':'application/json'})
    with urllib.request.urlopen(req,timeout=20) as r: d=json.load(r)
    m=d.get('macro') or {}; score=m.get('score'); regime=m.get('regime')
    spreads={s.get('slug'):s for s in d.get('spreads',[])}; cap=spreads.get(x.capability)
    alerts=[al for al in d.get('alerts',[]) if al.get('rule')=='spread_compressed']
    if score is None: decision='HOLD_UNKNOWN_REGIME'
    elif score>=x.threshold: decision='PAUSE_HEADWIND'
    else: decision='PROCEED_CAUTION'
    print(json.dumps({'decision':decision,'regime':regime,'headwind_score':score,'threshold':x.threshold,
      'capability':x.capability,'spread_ratio':(cap or {}).get('ratio'),
      'compressed_alerts_seen':len(alerts),'etf_leg':(m.get('etfFlows') or {}).get('change5dUsd'),
      'note':'null legs are unknown, never zero; agent reads/decides, does not spend'},indent=2))
    return 0
if __name__=='__main__': sys.exit(main())
