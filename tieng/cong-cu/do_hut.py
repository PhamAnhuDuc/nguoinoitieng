# do_hut.py — dò chỗ hụt tiếng: RMS cửa sổ 100 ms (bước 50 ms), in các đoạn dưới ngưỡng (mặc định −40 dB), bỏ 0,3 s đầu + 2,5 s đuôi
# Chạy: python do_hut.py <tệp.wav> [-40]   (vòng sửa 1 L-25, 11/12: nhạc nền không được hụt ngoài điểm im cố ý)
import sys; sys.stdout.reconfigure(encoding='utf-8')
import sys, subprocess, numpy as np
f, ng = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else -40
import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'may')); from dung_chung import ff   # v1.6.8
raw = subprocess.run([ff(), '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
w, st = 1600, 800; db = []
for i in range(0, len(a) - w, st): db.append(20 * np.log10(np.sqrt(np.mean(a[i:i + w] ** 2)) + 1e-9))
db = np.array(db); t = np.arange(len(db)) * st / 16000 + 0.05
m = (db < ng) & (t > 0.3) & (t < t[-1] - 2.5)
doan = []; i = 0
while i < len(m):
    if m[i]:
        j = i
        while j < len(m) and m[j]: j += 1
        doan.append((t[i], t[j - 1] + 0.05, db[i:j].min())); i = j
    else: i += 1
print(f'{f.split("/")[-1]}: trung vị {np.median(db):.1f} dB · p10 {np.percentile(db, 10):.1f} · p90 {np.percentile(db, 90):.1f} · dưới {ng:.0f} dB: ' + (', '.join(f'{x:.2f}–{y:.2f}s ({z:.0f})' for x, y, z in doan) or 'không có'))
