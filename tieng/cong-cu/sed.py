"""Bước 2c — gọi tên tiếng (PANNs Cnn14_DecisionLevelMax tự dựng, 527 nhãn AudioSet) trên LỚP NỀN (drums+bass+other) mỗi 50 ms.
Ra: ra/sed-<mã>.npy (float16, N×527, 20 khung/giây). Dùng card đồ hoạ nếu có (không có thì chạy CPU, chậm)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, librosa, soundfile as sf
from chung import *
from panns_cnn14 import nap, goi_ten, SR

m, dev = nap()
for ma in (sys.argv[1:] or list(VID)):
    d = TACH / ma
    if not (d / "drums.wav").exists() or (RA / f"sed-{ma}.npy").exists():
        continue
    bed = None
    for s in ("drums", "bass", "other"):
        x, sr = sf.read(str(d / f"{s}.wav"), dtype="float32", always_2d=True)
        bed = x.mean(1) if bed is None else bed + x.mean(1)
    y = librosa.resample(bed, orig_sr=sr, target_sr=SR)
    fw = goi_ten(m, dev, y)                       # 10 ms
    k = len(fw) // 5
    fw = fw[: k * 5].reshape(k, 5, -1).max(1)
    np.save(RA / f"sed-{ma}.npy", fw.astype(np.float16))
    print("sed", ma, fw.shape)
