"""Bước 6 — QUÉT TIẾNG BỘP BẰNG MẪU (lọc khớp) trên bản trộn.
Mẫu: (a) bộp cũ của Wolf (cụm lặp số 1 tìm bởi lap_tep.py, 818 Hz, nhãn PANNs "Plop") · (b) các cụm ngắn (< 0,15 s) mỗi video tự tìm ra.
Khớp = tương quan dạng sóng (lọc > 300 Hz) ≥ 0,7 VÀ có cú nổi năng lượng ≥ 8 dB tại chỗ đó.
Độ tin (chấm trên Wolf bằng đáp án MRX cũ): 56 cú, 61 % trùng bộp cũ, 70 % trùng tiếng động thật cũ; bắt được ~41 % số bộp cũ
→ số đếm là SÀN (thật ≥ số này), đúng khoảng 2/3.
Đo: số / phút · lệch so với cú bật hình gần nhất (hình, 30 hình/giây) và % trong [−1, +4] hình so ngẫu nhiên · % trùng cú cắt ±4 hình
    · % lúc đang nói · có trùng đầu chữ (±0,1 s) không · mức đỉnh so giọng.
Ra: ra/bop-<mã>.json. Dùng lại cho video mình dựng: đặt mẫu bộp của mình vào ra/mau-bop-rx.npy rồi chạy với --mau ra/mau-bop-rx.npy"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import fftconvolve, find_peaks, sosfiltfilt
from chung import *
from lap_tep import SOS

FPS = 30.0
NG, GATE = 0.7, 8


def cat_mau(m):
    env = np.convolve(m ** 2, np.ones(110) / 110, "same")
    idx = np.where(env > env.max() * 0.02)[0]
    a, b = max(0, idx[0] - 220), min(len(m), idx[-1] + 220)
    t = m[a:b]
    return t / np.linalg.norm(t), a


def quet(y, t):
    c = fftconvolve(y, t[::-1], mode="valid")
    e = np.concatenate([[0], np.cumsum(y.astype(np.float64) ** 2)])
    loc = np.sqrt(np.maximum(e[len(t):] - e[:-len(t)], 1e-12))[: len(c)]
    return c / loc


def lech(ts, ref):
    return np.array([(t - ref[np.argmin(np.abs(ref - t))]) * FPS for t in ts])


def chay(ma, mau_ngoai=None):
    sr, x = doc_wav(WAV / f"{ma}.wav", mono=True)
    y = sosfiltfilt(SOS, x).astype(np.float32)
    eM = rms_khung(x, sr, hop=0.01, win=0.02)
    vot = eM - np.minimum.reduce([np.roll(eM, q) for q in (2, 3, 4, 5)])
    mau = []
    pw = RA / "lap-mau-HawmGu7oNrc.npy"
    W = np.load(pw if pw.exists() else Path(__file__).with_name("mau-do-bop-kenh-mau-810hz.npy"))   # mẫu chỉ để ĐO, không dùng dựng
    mau.append(("bop_cu_Wolf", W[0]))
    if mau_ngoai:
        for k, m in enumerate(np.load(mau_ngoai)):
            mau.append((f"ngoai_{k}", m))
    else:
        L = json.loads((RA / f"lap-{ma}.json").read_text(encoding="utf-8"))
        M = np.load(RA / f"lap-mau-{ma}.npy")
        for k, c in enumerate(L["cum"][:6]):
            if c["dai_s"] < 0.15 and c["so_lan"] >= 4:
                mau.append((f"cum_{k}", M[k]))
    tu = doc_tu(ma)
    dur = len(x) / sr
    noi = mat_noi(tu, int(dur / 0.01) + 10, hop=0.01)
    dau_chu = np.array([w[0] for w in tu])
    _, vo = doc_wav(TACH / ma / "vocals.wav", mono=True)
    eV = rms_khung(vo, sr, hop=0.05)
    gv = float(np.median(eV[mat_noi(tu, len(eV), hop=0.05) & (eV > -60)]))
    cat, bat = doc_nhip(ma)
    rng = np.random.default_rng(0)
    rr = rng.uniform(1, dur - 1, 4000)
    kq = {"ma": ma, "ten": ten(ma), "mau": {}}
    tat_ca = []
    for ten_m, m in mau:
        t, a0 = cat_mau(m)
        r = quet(y, t)
        pk, pr = find_peaks(r, height=NG, distance=int(0.1 * sr))
        T = (pk - a0) / sr + 0.01
        T = np.array([q for q in T if vot[max(0, int(q / 0.01) - 2):int(q / 0.01) + 4].max() >= GATE])
        d = {"so": int(len(T)), "moi_phut": round(len(T) / (dur / 60), 2), "t": [round(float(q), 2) for q in T]}
        if len(T):
            d["pct_luc_noi"] = round(100 * float(np.mean([noi[min(int(q / 0.01), len(noi) - 1)] for q in T])), 1)
            d["pct_trung_dau_chu_0.1s"] = round(100 * float(np.mean([np.min(np.abs(dau_chu - q)) <= 0.1 for q in T])), 1)
            d["dinh_so_giong_p50"] = round(float(np.median([eM[int(q / 0.01):int(q / 0.01) + 6].max() for q in T]) - gv), 1)
            if bat is not None:
                o, o0 = lech(T, bat), lech(rr, bat)
                d["bat_pct_-1_4"] = round(100 * float(np.mean((o >= -1) & (o <= 4))), 1)
                d["bat_ngau_nhien"] = round(100 * float(np.mean((o0 >= -1) & (o0 <= 4))), 1)
                d["bat_lech_hinh_p25_p50_p75"] = phan_vi(o[(o >= -6) & (o <= 10)], (25, 50, 75))
                d["bat_hist_-6_10"] = np.histogram(o, bins=np.arange(-6.5, 11, 1))[0].tolist()
                c, c0 = lech(T, cat), lech(rr, cat)
                d["cat_pct_4h"] = round(100 * float(np.mean(np.abs(c) <= 4)), 1)
                d["cat_ngau_nhien"] = round(100 * float(np.mean(np.abs(c0) <= 4)), 1)
        kq["mau"][ten_m] = d
        tat_ca += list(T)
    # gộp mọi mẫu (bỏ trùng 0,1 s)
    tat_ca = sorted(tat_ca)
    g = []
    for q in tat_ca:
        if not g or q - g[-1] > 0.1:
            g.append(q)
    kq["bop_gop_so"] = len(g)
    kq["bop_gop_moi_phut"] = round(len(g) / (dur / 60), 2)
    if g and bat is not None:
        o, o0 = lech(np.array(g), bat), lech(rr, bat)
        kq["bop_gop_bat_pct_-1_4"] = round(100 * float(np.mean((o >= -1) & (o <= 4))), 1)
        kq["bop_gop_bat_ngau_nhien"] = round(100 * float(np.mean((o0 >= -1) & (o0 <= 4))), 1)
        kq["bop_gop_bat_hist_-6_10"] = np.histogram(o, bins=np.arange(-6.5, 11, 1))[0].tolist()
        kq["bop_gop_theo_doan_moi_phut"] = {f"{a}-{b}": round(sum(1 for q in g if dur * a / 100 <= q < dur * b / 100) / (dur * (b - a) / 100 / 60), 2)
                                           for a, b in ((0, 10), (10, 55), (55, 85), (85, 100))}
    kq["bop_gop_t"] = [round(float(q), 2) for q in g]
    ghi(RA / f"bop-{ma}.json", kq)
    w = kq["mau"]["bop_cu_Wolf"]
    print(f"{ma:12s} {ten(ma):14s} bộp cũ Wolf {w['so']} ({w['moi_phut']}/ph) bật {w.get('bat_pct_-1_4')}/{w.get('bat_ngau_nhien')} | "
          + " | ".join(f"{k} {v['so']} ({v['moi_phut']}/ph) bật {v.get('bat_pct_-1_4')}/{v.get('bat_ngau_nhien')} cắt {v.get('cat_pct_4h')}/{v.get('cat_ngau_nhien')} nói {v.get('pct_luc_noi')}% đầu chữ {v.get('pct_trung_dau_chu_0.1s')}% {v.get('dinh_so_giong_p50')}dB"
                       for k, v in kq["mau"].items() if k != "bop_cu_Wolf")
          + f" || gộp {kq['bop_gop_so']} ({kq['bop_gop_moi_phut']}/ph) bật {kq.get('bop_gop_bat_pct_-1_4')}/{kq.get('bop_gop_bat_ngau_nhien')}")


if __name__ == "__main__":
    a = sys.argv[1:]
    mn = None
    if "--mau" in a:
        i = a.index("--mau"); mn = a[i + 1]; a = a[:i] + a[i + 2:]
    for ma in (a or list(VID)):
        chay(ma, mn)
