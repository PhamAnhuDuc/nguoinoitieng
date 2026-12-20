"""Bước 5 — TIẾNG LẶP CÙNG TỆP (chữ ký tiếng của kênh). Cách đo tin nhất khi không tách riêng được lớp tiếng động:
một tệp tiếng dán lại nhiều lần thì dạng sóng giống hệt nhau (so tương quan ≥ 0,7), còn nốt nhạc của 2 bài khác nhau thì không.
 1. Ứng viên: cú nổi trên bản trộn (lớp nền + giọng ngoài lúc nói) — dùng chung với khop_hinh.duong_noi
 2. Lấy 120 ms bản trộn (lọc > 300 Hz) từ cú nổi, so dạng sóng mọi cặp (dò lệch ±6 ms) — lọc trước bằng phổ cho nhanh
 3. Cụm = các cú giống nhau ≥ NGUONG. Giữ cụm ≥ 4 cú, trải ≥ 3 phút khác nhau, khoảng cách KHÔNG đều (bỏ vòng lặp nhạc)
 4. Mỗi cụm: số lần, độ dài, tâm phổ, mức so giọng, khớp cú bật / cú cắt (so ngẫu nhiên), nhãn PANNs, % lúc đang nói
 5. So cụm giữa các video (cùng tệp qua nhiều video = tiếng riêng của kênh)
Dùng: python lap_tep.py [mã ...] → ra/lap-<mã>.json + ra/lap-mau-<mã>.npy ; python lap_tep.py --so-cheo → ra/lap-cheo.json"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, soundfile as sf, librosa
from scipy.signal import butter, sosfiltfilt, fftconvolve
from chung import *
from khop_hinh import duong_noi, H, FPS

NGUONG = 0.72
L = int(0.12 * 44100)
LAG = int(0.006 * 44100)
SOS = butter(4, 300, "hp", fs=44100, output="sos")


def ung_vien(v, min_db=9, gap=0.12):
    pk = np.where(v >= min_db)[0]
    out, last = [], -99
    for i in pk:
        if (i - last) * H >= gap:
            out.append(i * H)
            last = i
    return np.array(out)


def nccmax(a, b):
    c = fftconvolve(a, b[::-1], mode="full")
    mid = len(b) - 1
    seg = c[mid - LAG: mid + LAG + 1]
    k = int(np.argmax(seg))
    return float(seg[k]), k - LAG


def chay(ma):
    sr, x = doc_wav(WAV / f"{ma}.wav", mono=True)
    y = sosfiltfilt(SOS, x).astype(np.float32)
    v, n = duong_noi(ma)
    T = ung_vien(v)
    T = T[(T * sr + L + LAG < len(y)) & (T > 0.05)]
    S = []
    for t in T:
        a = int(t * sr) - int(0.01 * sr)
        s = y[a:a + L].copy()
        s /= (np.linalg.norm(s) + 1e-9)
        S.append(s)
    S = np.array(S, np.float32)
    # lọc trước bằng phổ 40 băng
    P = np.abs(np.fft.rfft(S, axis=1))[:, :1200]
    P = np.log(P.reshape(len(P), 40, 30).mean(2) + 1e-6)
    P -= P.mean(1, keepdims=True)
    P /= np.linalg.norm(P, axis=1, keepdims=True) + 1e-9
    C = P @ P.T
    np.fill_diagonal(C, 0)
    canh = {}
    I, J = np.where(np.triu(C) > 0.92)
    for i, j in zip(I, J):
        if abs(T[i] - T[j]) < 0.2:
            continue
        r, _ = nccmax(S[i], S[j])
        if r >= NGUONG:
            canh.setdefault(i, set()).add(j)
            canh.setdefault(j, set()).add(i)
    # cụm = thành phần liên thông
    seen, cum = set(), []
    for i in canh:
        if i in seen:
            continue
        st, comp = [i], []
        while st:
            k = st.pop()
            if k in seen:
                continue
            seen.add(k)
            comp.append(k)
            st += list(canh.get(k, ()))
        cum.append(sorted(comp))
    dur = n * H
    tu = doc_tu(ma)
    noi = mat_noi(tu, int(dur / H) + 10, hop=H)
    cat, bat = doc_nhip(ma)
    sed = np.load(RA / f"sed-{ma}.npy").astype(np.float32) if (RA / f"sed-{ma}.npy").exists() else None
    if sed is not None:
        from panns_cnn14 import nhan
        N = nhan()
    _, vo = doc_wav(TACH / ma / "vocals.wav", mono=True)
    eV = rms_khung(vo, sr, hop=0.05)
    noi50 = mat_noi(tu, len(eV), hop=0.05)
    gv = float(np.median(eV[noi50 & (eV > -60)]))
    eM = rms_khung(x, sr, hop=0.01, win=0.02)
    rng = np.random.default_rng(0)
    ds = []
    for comp in cum:
        tt = np.sort(T[comp])
        if len(tt) < 4 or len(set((tt // 60).astype(int))) < 3:
            continue
        ioi = np.diff(tt)
        deu = bool(ioi.std() / (ioi.mean() + 1e-9) < 0.3)
        if deu:
            continue
        # mẫu trung bình (đã canh lệch)
        ref = S[comp[0]]
        acc = np.zeros(L, np.float32)
        for k in comp:
            _, lag = nccmax(S[k], ref)
            acc += np.roll(S[k], -lag)
        mau = acc / len(comp)
        f, Pm = np.fft.rfftfreq(L, 1 / sr), np.abs(np.fft.rfft(mau)) ** 2
        tam = float((f * Pm).sum() / Pm.sum())
        env = np.convolve(mau ** 2, np.ones(220) / 220, "same")
        dai = float(np.sum(env > env.max() * 0.01) / sr)
        dinh = []
        for t in tt:
            i = int(t / 0.01)
            dinh.append(float(eM[i:i + 10].max()))
        # khớp hình: tiếng − cú bật gần nhất (hình); % trong [−1, +4] so ngẫu nhiên
        kh = {}
        if bat is not None:
            for ten_, ref_, lo, hi in (("bat", bat, -1, 4), ("cat", cat, -4, 4)):
                off = np.array([(t - ref_[np.argmin(np.abs(ref_ - t))]) * FPS for t in tt])
                p = float(np.mean((off >= lo) & (off <= hi)))
                rr = rng.uniform(1, dur - 1, 3000)
                o0 = np.array([(t - ref_[np.argmin(np.abs(ref_ - t))]) * FPS for t in rr])
                p0 = float(np.mean((o0 >= lo) & (o0 <= hi)))
                kh[ten_] = {"pct": round(100 * p, 1), "ngau_nhien": round(100 * p0, 1),
                            "lech_hinh_p25_p50_p75": phan_vi(off[(off >= -6) & (off <= 10)], (25, 50, 75))}
        nh = []
        if sed is not None:
            vv = np.mean([sed[int(t / 0.05):int(t / 0.05) + 4].max(0) for t in tt], 0)
            nh = [(N[j], round(float(vv[j]), 3)) for j in np.argsort(-vv)[:5] if N[j] not in ("Music",)][:4]
        ds.append({"so_lan": len(tt), "moi_phut": round(len(tt) / (dur / 60), 2), "t": [round(float(a), 2) for a in tt],
                   "dai_s": round(dai, 3), "tam_pho_hz": round(tam), "dinh_so_giong_p50": round(float(np.median(dinh) - gv), 1),
                   "pct_luc_noi": round(100 * float(np.mean([noi[min(int(t / H), len(noi) - 1)] for t in tt])), 1),
                   "khop": kh, "nhan_panns": nh, "_mau": mau})
    ds.sort(key=lambda d: -d["so_lan"])
    np.save(RA / f"lap-mau-{ma}.npy", np.array([d.pop("_mau") for d in ds], np.float32) if ds else np.zeros((0, L), np.float32))
    tong = sum(d["so_lan"] for d in ds)
    kq = {"ma": ma, "ten": ten(ma), "ung_vien": int(len(T)), "so_cum": len(ds), "tieng_lap_tong": tong,
          "tieng_lap_moi_phut": round(tong / (dur / 60), 2), "cum": ds}
    ghi(RA / f"lap-{ma}.json", kq)
    print(f"{ma:12s} {ten(ma):14s} ứng viên {len(T)} · cụm {len(ds)} · tiếng lặp {tong} ({kq['tieng_lap_moi_phut']}/ph) · top: " +
          " | ".join(f"{d['so_lan']}× {d['dai_s']}s {d['tam_pho_hz']}Hz {d['dinh_so_giong_p50']}dB bật {d['khop'].get('bat', {}).get('pct')}/{d['khop'].get('bat', {}).get('ngau_nhien')} {d['nhan_panns'][:1]}" for d in ds[:4]))


def so_cheo():
    M = {}
    for ma in VID:
        p = RA / f"lap-mau-{ma}.npy"
        if p.exists():
            M[ma] = np.load(p)
    out = []
    ks = list(M)
    for a in range(len(ks)):
        for b in range(a + 1, len(ks)):
            for i, s in enumerate(M[ks[a]][:8]):
                for j, t in enumerate(M[ks[b]][:8]):
                    r, _ = nccmax(s / (np.linalg.norm(s) + 1e-9), t / (np.linalg.norm(t) + 1e-9))
                    if r >= 0.6:
                        out.append({"a": ks[a], "cum_a": i, "b": ks[b], "cum_b": j, "r": round(r, 2)})
    ghi(RA / "lap-cheo.json", out)
    for o in out:
        print(ten(o["a"]), o["cum_a"], "↔", ten(o["b"]), o["cum_b"], o["r"])


if __name__ == "__main__":
    if sys.argv[1:2] == ["--so-cheo"]:
        so_cheo()
    else:
        for ma in (sys.argv[1:] or list(VID)):
            chay(ma)
