# canh.json -> <du-an>/out/shots.json (mốc cảnh cho máy soạn nhạc may/cong-cu/nhac/soan_nhac.py và tiếng động tieng/may/tieng_code.py)
# chạy: python -I shots_json.py <du-an>
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
DA = os.path.abspath(sys.argv[1]); cj = canh.doc(DA); os.makedirs(os.path.join(DA, 'out'), exist_ok=True)
ds = [{'id': c['ma'], 't0': c['t0'], 't1': c['t1'], 'chuong': bool(c.get('chuong')), 'card': 'the-den' if c.get('the_den') else '', 'ev': c.get('ev', {})} for c in cj['canh']]
json.dump(ds, open(os.path.join(DA, 'out', 'shots.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('shots.json', len(ds), 'cảnh'.encode('ascii', 'ignore').decode())
