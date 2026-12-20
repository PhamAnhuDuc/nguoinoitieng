"""Bước 3 — đo TỪNG LỚP sau khi tách Demucs htdemucs: giọng (vocals) · nền (drums+bass+other = nhạc + tiếng động).
Cần: tach/htdemucs/<mã>/{vocals,drums,bass,other}.wav · do/<mã>-tu.json · (nếu có) do/<mã>-nhip.json · (nếu có) ra/sed-<mã>.npy (PANNs trên nền).
Ra: ra/lop-<mã>.json (số) · ra/sfx-<mã>.json (từng tiếng động) · ra/duong-<mã>.npz (đường mức để vẽ).

Thước:
 A. giọng trên nền (cửa sổ 1 s nói ≥ 60 %, nền = trung vị khung 50 ms) → trung vị, p10–p90, % "đầy" (≤ 15 dB) / "mỏng" (≥ 25 dB), theo đoạn %
 B. nhạc né giọng? nền trong khe ngừng 0,6–3 s so với 1,5 s nói ngay trước · tương quan đường giọng – đường nền
 C. tiếng động: cú nổi trên sàn nền (10 ms, vọt ≥ 6 dB trong 30 ms, đỉnh ≥ sàn 3 s + 9 dB, ≥ −48 dBFS), bỏ cú lặp đều của nhạc
    (≥ 3 cú giống phổ > 0,9 trong ±4 s mà khoảng cách đều CV < 0,25) → / phút, độ dài, đỉnh so giọng, khớp cú bật / cú cắt
 D. đổi bài: màu tiếng (chroma + MFCC) mỗi 0,5 s, độ đổi ±12 s, đỉnh z ≥ 3 (trung vị/MAD), cách ≥ 25 s · cú đổi gắt ±1,5 s
 E. nhạc tắt dưới lời (nền < −55 dBFS ≥ 0,5 s trong lúc vẫn nói) · nhạc có mặt bao nhiêu % thời lượng
 F. móc 0–30 s và kết (sau chữ cuối)
 G. giọng: cao độ trung vị (pyin, 3 khúc × 40 s), phổ băng, đỉnh/RMS"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, librosa, soundfile as sf
from scipy.ndimage import median_filter, uniform_filter1d
from scipy.signal import find_peaks, welch, butter, sosfiltfilt
from chung import *

sys.stdout.reconfigure(encoding="utf-8")
FPS = 30.0
NHAC_NHAN = None


def doc_mono(p):
    x, sr = sf.read(str(p), dtype="float32", always_2d=True)
    return sr, x.mean(1)


def theo_doan(t, v, dur, doan=((0, 10), (10, 55), (55, 85), (85, 100))):
    out = {}
    for a, b in doan:
        m = (t >= dur * a / 100) & (t < dur * b / 100)
        out[f"{a}-{b}"] = round(float(np.median(v[m])), 1) if m.any() else None
    return out


def tim_sfx(bed, sr, eV10, noi10, dur):
    """trả danh sách cú tiếng động ứng viên (dict)."""
    H = 0.01
    e = rms_khung(bed, sr, hop=H, win=0.02)
    n = len(e)
    e50 = e[: n // 5 * 5].reshape(-1, 5).mean(1)
    san50 = median_filter(e50, size=61, mode="nearest")                   # sàn 3 s
    san = np.repeat(san50, 5)
    san = np.pad(san, (0, n - len(san)), mode="edge")
    vot = e - np.minimum.reduce([np.roll(e, k) for k in (1, 2, 3)])        # vọt trong 30 ms
    cand = np.where((vot >= 6) & (e > -60))[0]
    ds, last = [], -999
    for i in cand:
        if i - last < 12:          # gộp trong 120 ms
            continue
        j = i + int(np.argmax(e[i:i + 15]))
        pk = e[j]
        if pk < san[i] + 9 or pk < -48:
            continue
        # độ dài: tới khi xuống dưới sàn + 3 dB (tối đa 5 s)
        k = j
        while k < min(n - 1, j + 500) and e[k] > san[i] + 3:
            k += 1
        last = i
        ds.append({"t": round(i * H, 2), "dinh_dbfs": round(float(pk), 1), "tren_san": round(float(pk - san[i]), 1),
                   "dai": round((k - i) * H, 2), "i": int(i)})
    # phổ 100 ms đầu để lọc nhịp nhạc + so cùng tệp
    S = []
    for d in ds:
        a = int(d["t"] * sr)
        seg = bed[a:a + int(0.1 * sr)]
        if len(seg) < int(0.1 * sr):
            seg = np.pad(seg, (0, int(0.1 * sr) - len(seg)))
        M = librosa.feature.melspectrogram(y=seg, sr=sr, n_fft=2048, hop_length=1024, n_mels=40).mean(1)
        M = np.log(M + 1e-9)
        M = M - M.mean()
        S.append(M / (np.linalg.norm(M) + 1e-9))
    S = np.array(S) if S else np.zeros((0, 40))
    T = np.array([d["t"] for d in ds])
    for k, d in enumerate(ds):
        near = np.where((np.abs(T - T[k]) <= 4) & (np.arange(len(T)) != k))[0]
        sim = near[(S[near] @ S[k]) > 0.9] if len(near) else near
        nhip = False
        if len(sim) >= 3:
            tt = np.sort(np.append(T[sim], T[k]))
            ioi = np.diff(tt)
            nhip = bool(ioi.std() / (ioi.mean() + 1e-9) < 0.25)
        d["nhip_nhac"] = nhip
        # đỉnh so giọng: giọng trung vị lúc nói trong ±3 s
        a, b = max(0, d["i"] - 300), min(len(eV10), d["i"] + 300)
        vv = eV10[a:b][noi10[a:b]]
        d["so_giong"] = round(float(d["dinh_dbfs"] - np.median(vv)), 1) if len(vv) > 20 else None
        d["luc_noi"] = bool(noi10[min(d["i"], len(noi10) - 1)])
    return ds, S


def khop(ev, ref, lo, hi):
    """% ref có ev nằm trong [ref+lo, ref+hi] · và offset (ev-ref) gần nhất."""
    if len(ev) == 0 or len(ref) == 0:
        return 0.0, []
    ev = np.sort(ev)
    hit, off = 0, []
    for r in ref:
        j = np.searchsorted(ev, r + lo)
        if j < len(ev) and ev[j] <= r + hi:
            hit += 1
            off.append(ev[j] - r)
    return 100 * hit / len(ref), off


def ngau_nhien(ev, ref, lo, hi, dur, n=30, seed=0):
    rng = np.random.default_rng(seed)
    v = []
    for _ in range(n):
        s = rng.uniform(3, 15) * rng.choice([-1, 1])
        rr = (ref + s) % dur
        v.append(khop(ev, rr, lo, hi)[0])
    return float(np.mean(v))


def doi_bai(bed, sr, dur):
    y = librosa.resample(bed, orig_sr=sr, target_sr=22050)
    hop = 2205
    C = librosa.feature.chroma_stft(y=y, sr=22050, n_fft=8192, hop_length=hop)
    Mf = librosa.feature.mfcc(y=y, sr=22050, n_mfcc=20, n_fft=4096, hop_length=hop)
    E = librosa.feature.rms(y=y, frame_length=4096, hop_length=hop)[0]
    k = 5                                                         # 0,5 s
    m = C.shape[1] // k
    C = C[:, : m * k].reshape(12, m, k).mean(2)
    Mf = Mf[:, : m * k].reshape(20, m, k).mean(2)
    E = 20 * np.log10(E[: m * k].reshape(m, k).mean(1) + 1e-9)
    F_ = np.vstack([C / (np.linalg.norm(C, axis=0) + 1e-9), (Mf[1:] - Mf[1:].mean(1, keepdims=True)) / (Mf[1:].std(1, keepdims=True) + 1e-9) * 0.3])

    def nov(w):
        out = np.zeros(m)
        for i in range(w, m - w):
            a, b = F_[:, i - w:i].mean(1), F_[:, i:i + w].mean(1)
            out[i] = 1 - a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)
        return out
    nl = nov(24)                                                   # ±12 s
    z = (nl - np.median(nl)) / (1.4826 * np.median(np.abs(nl - np.median(nl))) + 1e-9)
    pk, _ = find_peaks(z, height=3, distance=50)
    lon = [round(i * 0.5, 1) for i in pk]
    ns = nov(3)                                                    # ±1,5 s: cú đổi gắt
    zs = (ns - np.median(ns)) / (1.4826 * np.median(np.abs(ns - np.median(ns))) + 1e-9)
    pk2, _ = find_peaks(zs, height=6, distance=20)
    gat = []
    for i in pk2:
        dE = float(np.median(E[i:i + 4]) - np.median(E[max(0, i - 4):i]))
        gat.append({"t": round(i * 0.5, 1), "z": round(float(zs[i]), 1), "doi_muc_db": round(dE, 1)})
    return lon, gat, z, E


def cao_do(vo, sr, tu, dur):
    y = librosa.resample(vo, orig_sr=sr, target_sr=16000)
    f0s = []
    for c in (0.2, 0.5, 0.8):
        a = int(c * dur * 16000)
        seg = y[a:a + 40 * 16000]
        f0, vf, _ = librosa.pyin(seg, fmin=60, fmax=320, sr=16000, frame_length=1024, hop_length=320)
        f0s.append(f0[vf & np.isfinite(f0)])
    f = np.concatenate(f0s)
    return phan_vi(f, (10, 50, 90), 0)


def chay(ma):
    d = TACH / ma
    if not (d / "vocals.wav").exists():
        print("chưa tách", ma); return
    tu = doc_tu(ma)
    if not tu:
        print("chưa có lời", ma); return
    sr, vo = doc_mono(d / "vocals.wav")
    bed = None
    for s in ("drums", "bass", "other"):
        _, z = doc_mono(d / f"{s}.wav")
        bed = z if bed is None else bed + z
    dur = len(vo) / sr
    H = 0.05
    eV = rms_khung(vo, sr, hop=H)
    eN = rms_khung(bed, sr, hop=H)
    n = min(len(eV), len(eN))
    eV, eN = eV[:n], eN[:n]
    t = np.arange(n) * H
    noi = mat_noi(tu, n, hop=H)
    kq = {"ma": ma, "ten": ten(ma), "dai_s": round(dur, 1)}

    # ---- A. giọng trên nền ----
    W = 20
    rows = []
    for i in range(0, n - W, W):
        m = noi[i:i + W]
        if m.mean() < 0.6:
            continue
        v = 10 * np.log10(np.mean(10 ** (eV[i:i + W][m] / 10)) + 1e-12)
        b = np.median(eN[i:i + W])
        rows.append((i * H, v - b, b, v))
    R = np.array(rows)
    gtn = R[:, 1]
    kq["giong_tren_nen"] = {"p10_p50_p90": phan_vi(gtn), "pct_day_le15": round(100 * np.mean(gtn <= 15), 1),
                            "pct_mong_ge25": round(100 * np.mean(gtn >= 25), 1),
                            "pct_rat_mong_ge35": round(100 * np.mean(gtn >= 35), 1),
                            "theo_doan": theo_doan(R[:, 0], gtn, dur)}
    # ---- B. né giọng ----
    deltas = []
    for i in range(len(tu) - 1):
        g0, g1 = tu[i][1], tu[i + 1][0]
        if 0.6 <= g1 - g0 <= 3:
            a, b = int((g0 + 0.1) / H), int((g1 - 0.05) / H)
            p0 = int(max(0, g0 - 1.5) / H)
            truoc = eN[p0:int(g0 / H)]
            if b > a and len(truoc) > 5:
                deltas.append(float(np.median(eN[a:b]) - np.median(truoc)))
    vs = uniform_filter1d(eV, 4)
    ns_ = uniform_filter1d(eN, 4)
    mk = (eV > -70) & (eN > -70)
    kq["ne_giong"] = {"nen_khe_tru_luc_noi_p25_p50_p75": phan_vi(deltas, (25, 50, 75)), "so_khe": len(deltas),
                      "tuong_quan_giong_nen": round(float(np.corrcoef(vs[mk], ns_[mk])[0, 1]), 2)}
    # ---- E. nhạc có mặt / tắt dưới lời ----
    co_nhac = eN > -50
    kq["nen_co_mat_pct"] = round(100 * co_nhac.mean(), 1)
    tat = []
    lo = eN < -55
    i = 0
    while i < n:
        if lo[i]:
            j = i
            while j < n and lo[j]:
                j += 1
            if (j - i) * H >= 0.5 and noi[i:j].mean() > 0.3:
                tat.append([round(i * H, 1), round((j - i) * H, 1)])
            i = j
        else:
            i += 1
    kq["nen_tat_duoi_loi"] = {"so": len(tat), "moi_phut": round(len(tat) / (dur / 60), 2), "ds": tat[:60]}
    # ---- C. tiếng động ----
    eV10 = rms_khung(vo, sr, hop=0.01, win=0.02)
    noi10 = mat_noi(tu, len(eV10), hop=0.01)
    ds, S = tim_sfx(bed, sr, eV10, noi10, dur)
    that = [x for x in ds if not x["nhip_nhac"]]
    Tt = np.array([x["t"] for x in that])
    cat, bat = doc_nhip(ma)
    sx = {"ung_vien": len(ds), "bo_vi_nhip_nhac": len(ds) - len(that), "so": len(that), "moi_phut": round(len(that) / (dur / 60), 1)}
    if that:
        dai = np.array([x["dai"] for x in that])
        sx["dai_moi_phut"] = {k: round(float(np.sum(m_)) / (dur / 60), 1) for k, m_ in
                              {"<0.15": dai < 0.15, "0.15-0.6": (dai >= 0.15) & (dai < 0.6), "0.6-1.5": (dai >= 0.6) & (dai < 1.5), ">=1.5": dai >= 1.5}.items()}
        sx["dai_p50"] = round(float(np.median(dai)), 2)
        sg = [x["so_giong"] for x in that if x["so_giong"] is not None]
        sx["dinh_so_giong_p10_p50_p90"] = phan_vi(sg)
        sx["tren_san_p50"] = round(float(np.median([x["tren_san"] for x in that])), 1)
        sx["pct_luc_noi"] = round(100 * np.mean([x["luc_noi"] for x in that]), 1)
        gap = np.diff(np.sort(Tt))
        sx["khoang_cach_p25_p50_p75"] = phan_vi(gap, (25, 50, 75))
        sx["theo_doan_moi_phut"] = {}
        for a_, b_ in ((0, 10), (10, 55), (55, 85), (85, 100)):
            m_ = (Tt >= dur * a_ / 100) & (Tt < dur * b_ / 100)
            sx["theo_doan_moi_phut"][f"{a_}-{b_}"] = round(m_.sum() / (dur * (b_ - a_) / 100 / 60), 1)
        sx["moc_0_30_moi_phut"] = round(float(np.sum(Tt < 30)) * 2, 1)
    if bat is not None and len(that):
        # khớp cú bật: tiếng trong [−3 hình, +5 hình] quanh lúc đồ bắt đầu hiện
        lo_, hi_ = -3 / FPS, 5 / FPS
        p, off = khop(Tt, bat, lo_, hi_)
        sx["bat"] = {"so_bat": int(len(bat)), "bat_moi_phut": round(len(bat) / (dur / 60), 1),
                     "pct_bat_co_tieng": round(p, 1), "ngau_nhien": round(ngau_nhien(Tt, bat, lo_, hi_, dur), 1),
                     "lech_hinh_p25_p50_p75": phan_vi(np.array(off) * FPS, (25, 50, 75)),
                     "pct_tieng_co_bat": round(khop(bat, Tt, -hi_, -lo_)[0], 1),
                     "pct_tieng_co_bat_ngau_nhien": round(ngau_nhien(bat, Tt, -hi_, -lo_, dur), 1)}
        offs = []
        for x in Tt:   # phân bố lệch rộng ±10 hình (tiếng − bật gần nhất)
            j = np.argmin(np.abs(bat - x))
            o = (x - bat[j]) * FPS
            if abs(o) <= 10:
                offs.append(o)
        sx["bat"]["hist_lech_hinh_-10_10"] = np.histogram(offs, bins=np.arange(-10.5, 11, 1))[0].tolist()
    if cat is not None and len(that):
        p, _ = khop(Tt, cat, -0.12, 0.12)
        sx["cat"] = {"so_cat": int(len(cat)), "pct_cat_co_tieng_120ms": round(p, 1), "ngau_nhien": round(ngau_nhien(Tt, cat, -0.12, 0.12, dur), 1)}
    kq["sfx"] = sx
    # ---- D. đổi bài ----
    lon, gat, z, E = doi_bai(bed, sr, dur)
    kq["doi_bai"] = {"lon": lon, "so_lon": len(lon), "lon_moi_phut": round(len(lon) / (dur / 60), 2),
                     "bai_dai_tv_s": round(float(np.median(np.diff([0] + lon + [dur]))), 1),
                     "gat": gat, "so_gat": len(gat), "gat_moi_phut": round(len(gat) / (dur / 60), 2)}
    cs = cau(tu)
    for g in gat:   # câu đang nói / vừa nói lúc đổi gắt
        c = [x for x in cs if x[0] <= g["t"] + 0.3]
        g["cau"] = c[-1][2][:90] if c else ""
    # ---- F. móc + kết ----
    t_end = tu[-1][1]
    m0 = (R[:, 0] < 30)
    kq["moc"] = {"giong_tren_nen_tv_0_30": round(float(np.median(gtn[m0])), 1) if m0.any() else None,
                 "nen_0_1s_dbfs": round(float(np.median(eN[:20])), 1),
                 "giong_bat_dau_s": round(float(t[np.argmax(eV > np.max(eV) - 30)]), 2)}
    mk = t > t_end + 0.3
    kq["ket"] = {"sau_chu_cuoi_s": round(dur - t_end, 1), "nen_sau_chu_cuoi_tv_dbfs": round(float(np.median(eN[mk])), 1) if mk.any() else None,
                 "giong_tv_dbfs": round(float(np.median(eV[noi & (eV > -60)])), 1),
                 "nhac_het_truoc_cuoi_s": round(float(dur - t[np.where(eN > -60)[0][-1]]), 1) if (eN > -60).any() else None}
    # ---- G. giọng ----
    kq["giong"] = {"cao_do_p10_p50_p90_hz": cao_do(vo, sr, tu, dur)}
    seg = np.concatenate([vo[int(s * sr):int(e * sr)] for s, e, _ in tu[:1500]])
    f, P = welch(seg, sr, nperseg=4096)
    tong = P[(f > 60) & (f < 16000)].sum()
    BANG = [(60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 12000)]
    kq["giong"]["pho_bang_db"] = [round(float(db(P[(f >= a) & (f < b)].sum() / tong)), 1) for a, b in BANG]
    w = int(H * sr)
    idx = np.where(noi & (eV > -50))[0][:15000]
    pk = np.array([np.abs(vo[i * w:(i + 1) * w]).max() for i in idx])
    rm = np.sqrt(np.array([(vo[i * w:(i + 1) * w] ** 2).mean() for i in idx]) + 1e-12)
    kq["giong"]["dinh_tren_rms_db"] = round(float(np.median(20 * np.log10(pk / rm))), 1)
    # ---- PANNs (nếu có) ----
    p = RA / f"sed-{ma}.npy"
    if p.exists():
        from panns_cnn14 import nhan
        N = nhan()
        fw = np.load(p).astype(np.float32)          # 50 ms
        nhac_cu = [i for i, x in enumerate(N) if x in INSTR]
        # nhãn ở từng tiếng động (0–300 ms sau cú), bỏ Speech/Music chung chung
        bo = {"Speech", "Music", "Male speech, man speaking", "Narration, monologue", "Silence", "Inside, small room",
              "Speech synthesizer", "Conversation", "Female speech, woman speaking"}
        dem = {}
        for x in that:
            a = int(x["t"] / 0.05)
            v = fw[a:a + 6].max(0)
            o = [N[j] for j in np.argsort(-v)[:6] if N[j] not in bo and v[j] > 0.08][:2]
            x["nhan"] = o
            for k_ in o:
                dem[k_] = dem.get(k_, 0) + 1
        kq["sfx"]["nhan_hay_gap"] = sorted(dem.items(), key=lambda z_: -z_[1])[:20]
        sc = fw[:, nhac_cu].mean(0)
        kq["nhac_cu_hay_gap"] = [(N[nhac_cu[j]], round(float(sc[j]), 3)) for j in np.argsort(-sc)[:12]]
        kq["pct_khung_nhan_music"] = round(100 * float(np.mean(fw[:, N.index("Music")] > 0.3)), 1)
    ghi(RA / f"lop-{ma}.json", kq)
    ghi(RA / f"sfx-{ma}.json", [{k: v for k, v in x.items() if k != "i"} for x in ds])
    np.savez_compressed(RA / f"duong-{ma}.npz", eV=eV.astype(np.float16), eN=eN.astype(np.float16), noi=noi, z=z.astype(np.float16), E=E.astype(np.float16))
    g = kq["giong_tren_nen"]
    b_ = sx.get("bat", {})
    print(f"{ma:12s} {ten(ma):14s} GTN {g['p10_p50_p90']} đầy {g['pct_day_le15']} mỏng {g['pct_mong_ge25']} | né {kq['ne_giong']['nen_khe_tru_luc_noi_p25_p50_p75']}"
          f" | sfx {sx['so']} ({sx['moi_phut']}/ph) bỏ {sx['bo_vi_nhip_nhac']} | bật {b_.get('pct_bat_co_tieng')}% (ngẫu {b_.get('ngau_nhien')}) | "
          f"cắt {sx.get('cat', {}).get('pct_cat_co_tieng_120ms')} ({sx.get('cat', {}).get('ngau_nhien')}) | bài {len(lon)} gắt {len(gat)} | f0 {kq['giong']['cao_do_p10_p50_p90_hz']}")


INSTR = set("""Plucked string instrument;Guitar;Electric guitar;Bass guitar;Acoustic guitar;Steel guitar, slide guitar;Banjo;Sitar;Mandolin;Zither;Ukulele;Keyboard (musical);Piano;Electric piano;Organ;Electronic organ;Hammond organ;Synthesizer;Sampler;Harpsichord;Percussion;Drum kit;Drum machine;Drum;Snare drum;Rimshot;Drum roll;Bass drum;Timpani;Tabla;Cymbal;Hi-hat;Wood block;Tambourine;Rattle (instrument);Maraca;Gong;Tubular bells;Mallet percussion;Marimba, xylophone;Glockenspiel;Vibraphone;Steelpan;Orchestra;Brass instrument;French horn;Trumpet;Trombone;Bowed string instrument;String section;Violin, fiddle;Pizzicato;Cello;Double bass;Wind instrument, woodwind instrument;Flute;Saxophone;Clarinet;Harp;Bell;Church bell;Jingle bell;Bicycle bell;Tuning fork;Chime;Wind chime;Change ringing (campanology);Harmonica;Accordion;Bagpipes;Didgeridoo;Shofar;Theremin;Singing bowl;Scratching (performance technique);Choir;Whistling""".split(";"))

if __name__ == "__main__":
    for ma in (sys.argv[1:] or list(VID)):
        chay(ma)
