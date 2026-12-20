"""Vẽ ảnh nhạc cả bài: mức giọng / nền, độ đổi màu tiếng (đổi bài), ảnh phổ lớp nền. Ra: soi/nhac-<mã>.png
Dùng: python ve.py <mã> [từ_s đến_s]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, json, librosa, soundfile as sf
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from chung import *

ma = sys.argv[1]
a = float(sys.argv[2]) if len(sys.argv) > 2 else 0
d = np.load(RA / f"duong-{ma}.npz")
L = json.loads((RA / f"lop-{ma}.json").read_text(encoding="utf-8"))
eV, eN = d["eV"].astype(float), d["eN"].astype(float)
b = float(sys.argv[3]) if len(sys.argv) > 3 else len(eV) * 0.05
t = np.arange(len(eV)) * 0.05
m = (t >= a) & (t < b)
bed = None
for s in ("drums", "bass", "other"):
    x, sr = sf.read(str(TACH / ma / f"{s}.wav"), dtype="float32", always_2d=True, start=int(a * 44100), stop=int(b * 44100))
    bed = x.mean(1) if bed is None else bed + x.mean(1)
y = librosa.resample(bed, orig_sr=44100, target_sr=11025)
S = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=11025, n_fft=2048, hop_length=512, n_mels=80), ref=np.max)
fig, ax = plt.subplots(3, 1, figsize=(22, 9), sharex=True, gridspec_kw={"height_ratios": [1.2, 0.6, 1.4]})
k = 20
sm = lambda v: np.convolve(v, np.ones(k) / k, "same")
ax[0].plot(t[m], sm(eV)[m], lw=0.6, label="giọng (dB, trơn 1 s)")
ax[0].plot(t[m], sm(eN)[m], lw=0.8, label="nền (dB, trơn 1 s)")
ax[0].set_ylim(-70, -10)
ax[0].legend(loc="upper right")
z = d["z"].astype(float)
tz = np.arange(len(z)) * 0.5
mz = (tz >= a) & (tz < b)
ax[1].plot(tz[mz], z[mz], lw=0.8, color="k")
ax[1].axhline(3, color="r", lw=0.5)
for q in L["doi_bai"]["lon"]:
    if a <= q < b:
        for k_ in range(3):
            ax[k_].axvline(q, color="r", lw=1, alpha=0.6)
ax[1].set_ylabel("độ đổi z")
ax[2].imshow(S, aspect="auto", origin="lower", extent=[a, a + S.shape[1] * 512 / 11025, 0, 80], cmap="magma")
ax[2].set_ylabel("mel nền")
ax[2].set_xlabel("giây")
fig.suptitle(f"{ten(ma)} {ma} — vạch đỏ = máy đoán đổi bài")
fig.tight_layout()
(GOC / "soi").mkdir(exist_ok=True)
fig.savefig(GOC / "soi" / f"nhac-{ma}-{int(a)}.png", dpi=70)
print("ve", ma)
