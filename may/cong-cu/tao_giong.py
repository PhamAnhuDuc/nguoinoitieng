# sinh <du-an>/dung/giong.js (biến VO): độ to giọng mỗi khung (30 hình/giây) cho các câu nhân vật nói (khớp miệng lip() + phụ đề said())
# chạy: python -I tao_giong.py <du-an>      (đọc audio/voice.wav + canh.json mục "noi": {"01": [vai, lời, giây đầu, giây cuối]})
import json, sys, wave, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
DA = os.path.abspath(sys.argv[1]); cj = canh.doc(DA)
w = wave.open(os.path.join(DA, 'audio', 'voice.wav'), 'rb')
sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
if ch > 1: x = x.reshape(-1, ch).mean(1)
hop = sr // 30; fr = len(x) // hop
rms = np.sqrt((x[: fr * hop].reshape(fr, hop) ** 2).mean(1)); rms = np.clip(rms / (np.percentile(rms, 98) + 1e-9), 0, 1)
out = {}
for k, (sp, t, a, b) in cj.get('noi', {}).items():
    out[k] = {'sp': sp, 'text': t, 'start': a, 'end': b, 'loud': [round(float(v), 3) for v in rms[int(round(a * 30)):int(round(b * 30))]]}
with open(os.path.join(DA, 'dung', 'giong.js'), 'w', encoding='utf-8') as f:
    f.write('// sinh bằng may/cong-cu/tao_giong.py từ audio/voice.wav + canh.json\nconst VO = ' + json.dumps(out) + ';\n')
print('giong.js', {k: len(v['loud']) for k, v in out.items()})
