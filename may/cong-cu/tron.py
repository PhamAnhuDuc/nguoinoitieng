# trộn giọng + nhạc (chưa có tiếng động) -> <du-an>/audio/tron.wav: nhạc thấp hơn giọng 15 dB lúc nói, kéo về -18 LUFS, chặn đỉnh
# chạy: python -I tron.py <du-an>      (đọc audio/voice.wav, audio/nhac-nen.wav; độ dài = t1 cảnh cuối trong canh.json)
import os, re, json, subprocess, wave, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')
DA = os.path.abspath(sys.argv[1]); cj = canh.doc(DA); FF = canh.FF; SR = 48000; T = cj['canh'][-1]['t1']
def doc(p):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).T.copy()
N = int(T * SR)
v = doc(os.path.join(DA, 'audio', 'voice.wav')); V = np.zeros((2, N)); V[:, :min(N, v.shape[1])] = v[:, :N]
pm = os.path.join(DA, 'audio', 'nhac-nen.wav'); M = np.zeros((2, N))
if os.path.exists(pm): m = doc(pm); M[:, :min(N, m.shape[1])] = m[:, :N]
fr = int(0.05 * SR)
e = 20 * np.log10(np.sqrt((V[0, :N // fr * fr].reshape(-1, fr) ** 2).mean(1)) + 1e-12); noi = e > e.max() - 35
Vdb = 10 * np.log10(np.mean(10 ** (e[noi] / 10)))
em = (M[0, :N // fr * fr].reshape(-1, fr) ** 2).mean(1); Mdb = 10 * np.log10(np.mean(em[noi]) + 1e-12)
out = V + (M * 10 ** ((Vdb - 15 - Mdb) / 20) if M.any() else 0)
k = int(0.5 * SR); out[:, -k:] *= np.linspace(1, 0, k)
tam = os.path.join(DA, 'audio', 'tron.tam.wav'); ra = os.path.join(DA, 'audio', 'tron.wav')
x = (np.clip(out / max(1.0, np.abs(out).max()), -1, 1) * 0.99 * 32767).astype(np.int16).T
with wave.open(tam, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())
r = subprocess.run([FF, '-hide_banner', '-nostats', '-i', tam, '-af', 'loudnorm=I=-18:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace')
j = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S).group(0)); g = -18.0 - float(j['input_i'])
subprocess.run([FF, '-y', '-v', 'error', '-i', tam, '-af', f'volume={g:.2f}dB,alimiter=limit=0.85:attack=2:release=60:level=disabled', '-ar', str(SR), '-c:a', 'pcm_s16le', ra], check=True)
os.remove(tam); print('tron.wav xong', ra)
