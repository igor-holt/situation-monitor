import json,subprocess,sys
out=subprocess.check_output([sys.executable,'agent/consumer_agent.py'],text=True)
d=json.loads(out); assert d['decision'] in {'PAUSE_HEADWIND','PROCEED_CAUTION','HOLD_UNKNOWN_REGIME'}
assert 'headwind_score' in d and 'spread_ratio' in d; print('PASS',d['decision'],d['headwind_score'],d['spread_ratio'])
