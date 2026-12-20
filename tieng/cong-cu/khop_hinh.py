"""Bước 4 — TIẾNG ĐI CÙNG HÌNH: cộng dồn đường "cú nổi" của lớp nền quanh mọi cú bật hình (đồ hiện ra) và mọi cú cắt,
so với giờ ngẫu nhiên. Không cần đếm đúng từng tiếng động (việc Demucs không làm được), mà đo:
 - đường trung bình cú nổi từ −10 đến +15 hình quanh cú bật → đỉnh ở hình thứ mấy (tiếng trễ / sớm hơn hình bao nhiêu)
 - % cú bật có cú nổi ≥ 9 dB trong [−2, +4] hình  − % ở giờ ngẫu nhiên  → ước % cú bật mang tiếng = vượt / (1 − ngẫu nhiên)
 - y như vậy cho cú cắt (±4 hình)
Cú nổi = mức 10 ms của lớp tiếng (nền: drums+bass+other; và giọng NGOÀI lúc nói, vì Demucs hay đẩy tiếng bộp sang lớp giọng)
         tăng so với mức thấp nhất 30 ms trước.
Ra: ra/khop-<mã>.json. Dùng lại cho video mình dựng: cần do/<mã>-nhip.json (cắt + bật) và tach/htdemucs/<mã>/."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, soundfile as sf
from chung import *

FPS = 30.0
H = 0.01


def duong_noi(ma):
    d = TACH / ma
    E = {}
    for s in ("vocals", "drums", "bass", "other"):
        x, sr = sf.read(str(d / f"{s}.wav"), dtype="float32", always_2d=True)
        E[s] = rms_khung(x.mean(1), sr, hop=H, win=0.02)
    n = min(len(v) for v in E.values())
    bed = db(sum(10 ** (E[s][:n] / 10) for s in ("drums", "bass", "other")))
    tu = doc_tu(ma)
    noi = mat_noi(tu, n, hop=H, pad=0.06)
    vo = np.where(noi, -90.0, E["vocals"][:n])           # giọng ngoài lúc nói = tiếng rò sang lớp giọng
    tong = db(10 ** (bed / 10) + 10 ** (vo / 10))

    def vot(e):
        r = e - np.minimum.reduce([np.roll(e, k) for k in (1, 2, 3)])
        r[e < -50] = 0
        return np.clip(r, 0, 40)
    return vot(tong), n


def peth(v, ref, lags):
    idx = (np.asarray(ref) / H).astype(int)
    M = []
    for i in idx:
        a = i + lags
        if a[0] >= 0 and a[-1] < len(v):
            M.append(v[a])
    return np.array(M)


def ty_le(v, ref, lo_f, hi_f, nguong=9):
    """% ref có cú nổi ≥ nguong dB trong [lo_f, hi_f] hình."""
    lags = np.arange(int(lo_f / FPS / H), int(hi_f / FPS / H) + 1)
    M = peth(v, ref, lags)
    return 100 * float(np.mean(M.max(1) >= nguong)) if len(M) else None


def chay(ma, seed=0):
    cat, bat = doc_nhip(ma)
    if cat is None:
        print("chưa có nhịp", ma); return
    v, n = duong_noi(ma)
    dur = n * H
    rng = np.random.default_rng(seed)
    ng = rng.uniform(2, dur - 2, 4000)
    kq = {"ma": ma, "ten": ten(ma), "bat_moi_phut": round(len(bat) / (dur / 60), 1), "cat_moi_phut": round(len(cat) / (dur / 60), 1)}
    for ten_, ref, lo, hi in (("bat", bat, -2, 4), ("cat", cat, -4, 4)):
        p = ty_le(v, ref, lo, hi)
        p0 = ty_le(v, ng, lo, hi)
        lags = np.arange(-int(10 / FPS / H), int(15 / FPS / H) + 1)
        M = peth(v, ref, lags)
        M0 = peth(v, ng, lags)
        tb = M.mean(0) - M0.mean(0)                               # vượt ngẫu nhiên, dB trung bình
        # gom theo hình (3,33 khung 10 ms / hình)
        hinh = np.floor(lags * H * FPS + 1e-9).astype(int)
        theo_hinh = {int(h): round(float(tb[hinh == h].max()), 2) for h in np.unique(hinh)}
        dinh = max(theo_hinh, key=theo_hinh.get)
        kq[ten_] = {"pct_co_cu_noi": round(p, 1), "pct_ngau_nhien": round(p0, 1),
                    "uoc_pct_mang_tieng": round(100 * max(0, (p - p0)) / (100 - p0), 1),
                    "duong_vuot_theo_hinh": theo_hinh, "dinh_o_hinh": dinh}
    # phân bố: với mỗi cú bật có cú nổi, cú nổi đầu tiên ở hình thứ mấy (−2…+4)
    lags = np.arange(int(-2 / FPS / H), int(4 / FPS / H) + 1)
    M = peth(v, bat, lags)
    first = [int(np.floor(lags[np.argmax(r >= 9)] * H * FPS)) for r in M if r.max() >= 9]
    kq["bat"]["hinh_dau_co_tieng_dem"] = {int(h): int(c) for h, c in zip(*np.unique(first, return_counts=True))}
    # chỉ số cú nổi / phút (cùng 1 thước cho đời cũ và mới — KHÔNG phải số tiếng động thật)
    pk = np.where((v >= 12) & (np.roll(v, 1) < 12))[0]
    keep, last = [], -99
    for i in pk:
        if i - last >= 15:
            keep.append(i); last = i
    kq["chi_so_cu_noi_12db_moi_phut"] = round(len(keep) / (dur / 60), 1)
    ghi(RA / f"khop-{ma}.json", kq)
    b, c = kq["bat"], kq["cat"]
    print(f"{ma:12s} {ten(ma):14s} bật {kq['bat_moi_phut']}/ph: {b['pct_co_cu_noi']}% vs {b['pct_ngau_nhien']}% → ~{b['uoc_pct_mang_tieng']}% mang tiếng, đỉnh hình {b['dinh_o_hinh']} {b['hinh_dau_co_tieng_dem']}"
          f" | cắt {kq['cat_moi_phut']}/ph: {c['pct_co_cu_noi']}% vs {c['pct_ngau_nhien']}% → ~{c['uoc_pct_mang_tieng']}% | chỉ số nổi {kq['chi_so_cu_noi_12db_moi_phut']}/ph")


if __name__ == "__main__":
    for ma in (sys.argv[1:] or list(VID)):
        chay(ma)
