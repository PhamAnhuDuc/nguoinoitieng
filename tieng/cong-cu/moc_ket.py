"""Bước 7 — MÓC + KẾT. Móc: nền 0–8 s so 8–30 s (nhạc có dày dần không) · cú "bùm" lớn nhất trong 8–60 s (nền vọt so trung vị
và đuôi dài bao lâu) + câu ngay trước. Kết: sau chữ cuối — có khoảng rút (nền thấp) không, rồi nhạc kết to bao nhiêu so giọng, dài bao lâu.
Ra: ra/mocket-<mã>.json"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from chung import *

def chay(ma):
    d = np.load(RA / f"duong-{ma}.npz")
    eV, eN = d["eV"].astype(float), d["eN"].astype(float)
    tu = doc_tu(ma); cs = cau(tu)
    H = 0.05; t = np.arange(len(eN)) * H
    sm = lambda v, k=10: np.convolve(v, np.ones(k) / k, "same")
    N = sm(eN)
    gv = float(np.median(eV[mat_noi(tu, len(eV), hop=H) & (eV > -60)]))
    a = (t < 8); b = (t >= 8) & (t < 30)
    m = (t >= 8) & (t < 60)
    i = np.where(m)[0][np.argmax(N[m] - np.median(N[m]))]
    vot = float(N[i] - np.median(N[m]))
    k = i
    while k < len(N) - 1 and N[k] > np.median(N[m]) + 6 and k - i < 200:
        k += 1
    truoc = [c for c in cs if c[1] <= t[i] + 0.3]
    end = tu[-1][1]
    sau = t > end
    Ns = N[sau]; ts = t[sau]
    rut = None
    if len(Ns):
        low = np.where(Ns < gv - 30)[0]
        rut = round(float(len(low) * H), 1)
        hi = Ns > gv - 12
        nk = round(float(np.sum(hi) * H), 1)
        muc = round(float(np.median(Ns[hi]) - gv), 1) if hi.any() else round(float(np.max(Ns) - gv), 1)
    kq = {"ma": ma, "ten": ten(ma), "nen_0_8_so_giong": round(float(np.median(N[a]) - gv), 1), "nen_8_30_so_giong": round(float(np.median(N[b]) - gv), 1),
          "bum_moc": {"t": round(float(t[i]), 1), "vot_db": round(vot, 1), "duoi_s": round((k - i) * H, 1), "cau_truoc": truoc[-1][2][-70:] if truoc else ""},
          "ket": {"sau_chu_cuoi_s": round(float(t[-1] - end), 1), "rut_duoi_giong_30db_s": rut, "nhac_ket_ngang_giong_s": nk, "nhac_ket_so_giong_db": muc, "cau_cuoi": cs[-1][2][-70:]}}
    ghi(RA / f"mocket-{ma}.json", kq)
    print(f"{ma:12s} {ten(ma):14s} móc: nền 0-8 {kq['nen_0_8_so_giong']} → 8-30 {kq['nen_8_30_so_giong']} dB so giọng · bùm {kq['bum_moc']} | kết: {kq['ket']}")

if __name__ == "__main__":
    for ma in (sys.argv[1:] or list(VID)):
        chay(ma)
