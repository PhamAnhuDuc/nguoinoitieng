# -*- coding: utf-8 -*-
r"""MÁY SOÁT "LỘ MÁY" CHO NHẠC (lớp máy · chép từ bộ cũ 12/12 · v1.2: mục 2 chấm theo mốc chuyện T3, mốc cảnh chỉ tham khảo).
  Ví dụ: python -I may/cong-cu/nhac/soat_nhac.py <du-an>/out/nhac-nen.wav --not <du-an>/nhac/not.json --canh <du-an>/out/shots.json --giong <du-an>/audio/voice.wav
  python -I soat_nhac.py <nhạc.wav|mp3> [--not not.json] [--canh out/shots.json | --doan-tu not.json] [--giong voice.wav]
                         [--nhac-db -16] [--no-db 5] [--bao báo-cáo.md] [--ten "nhạc mới"]
  --nhac-db / --no-db: mô phỏng đúng máy trộn tron_ca_bai.py (mức nhạc dưới giọng lúc nói · nhạc nở khi giọng nghỉ)
5 dấu lộ máy:
  1 LẶP Y HỆT       — % cửa sổ 2 s gần như trùng khớp 1 cửa sổ khác (tiếng) · % ô nhịp sinh đôi (nốt)
  2 KHÔNG ĐỔI THEO MỐC CHUYỆN — độ mới của nhạc ở mốc chuyện (luật T3: ranh đoạn đổi kiểu trong not.json + hết thẻ chương)
                    so với lúc bất kỳ giữa đoạn. Mốc từng cảnh (--canh) chỉ in THAM KHẢO, không chấm: T3 không đòi đổi nhạc mỗi cú cắt
  3 NHỊP MÁY CỨNG   — nốt trúng lưới tuyệt đối, lực nốt đều tăm tắp (cần not.json)
  4 BÈ VA NHAU      — quãng 2 thứ / 7 trưởng / tritone ngân chồng không nằm trong hợp âm · nốt lạc điệu · quãng 5 / 8 song song (cần not.json)
  5 ĐỘ TO LỆCH LUẬT — nhạc dưới giọng từng câu, nhạc nở khi giọng nghỉ, cú đệm so đỉnh giọng, chỗ im có im thật (cần giọng)
Chạy được cả trên nhạc mua / nhạc ElevenLabs (mục 1, 2, 5) để so."""
import json, math, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import am   # noqa: E402  (tìm ffmpeg)

for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8")
    except Exception: pass
SR = 22050
NGUONG = dict(lap_pct=5.0, o_doi_pct=10.0, doi_moc_pct=60.0, trung_luoi_pct=25.0, luc_sd=5.0, luc_lien=4, va_phut=2.0, lac=0, song_song=2,
              duoi_giong=(-19.0, -13.0), lan_giong=-9.0, no_khi_nghi=2.0, dem_so_dinh=-2.0, im_db=-45.0)


def doc(f, sr=SR):
    r = subprocess.run([am.tim_ffmpeg(), "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def dac_trung(x, hop=0.1):
    """log-mel 40 + chroma 12 mỗi 0,1 s (numpy thuần)."""
    n_fft = 4096; h = int(hop * SR)
    nf = max(1, (len(x) - n_fft) // h)
    win = np.hanning(n_fft).astype(np.float32)
    fr = np.fft.rfftfreq(n_fft, 1 / SR)
    # mel
    mel = lambda f: 2595 * np.log10(1 + f / 700)
    edges = 700 * (10 ** (np.linspace(mel(40), mel(8000), 42) / 2595) - 1)
    M = np.zeros((40, len(fr)), np.float32)
    for i in range(40):
        a, c, e = edges[i], edges[i + 1], edges[i + 2]
        M[i] = np.clip(np.minimum((fr - a) / (c - a), (e - fr) / (e - c)), 0, None)
    C = np.zeros((12, len(fr)), np.float32)
    ok = (fr > 55) & (fr < 4000)
    pc = np.round(12 * np.log2(np.maximum(fr, 1) / 440) + 69).astype(int) % 12
    for k in np.where(ok)[0]: C[pc[k], k] = 1
    F = np.zeros((52, nf), np.float32); rms = np.zeros(nf, np.float32)
    for i in range(nf):
        s = x[i * h:i * h + n_fft]
        S = np.abs(np.fft.rfft(s * win)) ** 2
        F[:40, i] = np.log10(M @ S + 1e-9); ch = C @ S; F[40:, i] = ch / (ch.sum() + 1e-12)
        rms[i] = 10 * np.log10(np.mean(s * s) + 1e-12)
    return F, rms


def lap_y_het(F, rms, win=20, cach=20, nguong=0.985):
    """% cửa sổ 2 s (đang có nhạc) giống ≥ 0,985 một cửa sổ khác cách ≥ 2 s — vòng lặp dán y hệt."""
    Z = F.copy()
    Z[:40] = (Z[:40] - Z[:40].mean(1, keepdims=True)) / (Z[:40].std(1, keepdims=True) + 1e-6)
    Z[40:] = (Z[40:] - Z[40:].mean(1, keepdims=True)) / (Z[40:].std(1, keepdims=True) + 1e-6)
    idx = [i for i in range(0, Z.shape[1] - win, 5) if np.median(rms[i:i + win]) > rms.max() - 40]
    if len(idx) < 3: return 0.0, []
    V = np.stack([Z[:, i:i + win].ravel() for i in idx]); V /= np.linalg.norm(V, axis=1, keepdims=True) + 1e-9
    S = V @ V.T
    trung = []
    for a in range(len(idx)):
        m = [S[a, b] for b in range(len(idx)) if abs(idx[a] - idx[b]) >= cach]
        if m and max(m) >= nguong: trung.append(round(idx[a] * 0.1, 1))
    return 100 * len(trung) / len(idx), trung


def do_moi(F, k=8):
    Z = F.copy(); Z[:40] = (Z[:40] - Z[:40].mean(1, keepdims=True)) / (Z[:40].std(1, keepdims=True) + 1e-6)
    Z[40:] = 3 * (Z[40:] - Z[40:].mean(1, keepdims=True)) / (Z[40:].std(1, keepdims=True) + 1e-6)
    nv = np.zeros(Z.shape[1])
    for i in range(k, Z.shape[1] - k):
        nv[i] = np.linalg.norm(Z[:, i:i + k].mean(1) - Z[:, i - k:i].mean(1))
    return nv


def moc_chuyen(N=None, shots=None):
    """MỐC CHUYỆN (luật T3) → [giây]: ranh đoạn ĐỔI KIỂU trong not.json (đoạn nối tiếp cùng kiểu = cố ý giữ mạch, vd 'lanh' → 'lanh' muc −4;
    đoạn 'nghi' bỏ) + giây HẾT thẻ chương (cảnh "chuong": true trong shots.json = chỗ bài mới vào sau bùm)."""
    m = []
    if N:
        D = N.get("doan", [])
        for d0, d1 in zip(D, D[1:]):
            if (d0["kieu"], d0.get("coi")) != (d1["kieu"], d1.get("coi")) and d1["kieu"] != "nghi": m.append(round(d1["t0"], 2))
    for s_ in shots or []:
        if s_.get("chuong"): m.append(round(s_["t1"], 2))
    out = []
    for t in sorted(m):
        if not out or t - out[-1] > 1.0: out.append(t)          # mốc trùng nhau (hết thẻ chương = đầu đoạn mới) tính 1 lần
    return out


def soat(nhac, notj=None, moc=None, giong=None, nhac_db=-16.0, ten="nhạc", no_db=5.0, moc_canh=None):
    x = doc(nhac); dur = len(x) / SR
    F, rms = dac_trung(x)
    kq = dict(ten=ten, tep=nhac, dai_s=round(dur, 1))
    N = json.load(open(notj, encoding="utf-8")) if notj else None
    # 1 lặp
    pct, trung = lap_y_het(F, rms)
    kq["1_lap_tieng_pct"] = round(pct, 1); kq["1_lap_vi_du_s"] = trung[:8]
    if N:
        o = {}
        for n in N["nots"]:
            if n.get("p") is None: continue
            k = int(n["luoi"] // 2.0)
            o.setdefault(k, []).append((n["ins"], n["p"], round((n["luoi"] % 2.0) * 8) / 8, round(n["dur"], 1)))
        sigs = [tuple(sorted(v)) for v in o.values() if len(v) >= 3]
        dup = sum(1 for i, s in enumerate(sigs) if s in sigs[:i] + sigs[i + 1:])
        kq["1_o_sinh_doi_pct"] = round(100 * dup / max(1, len(sigs)), 1)
    # 2 đổi theo mốc chuyện: "khí nhạc" 2 s trước mốc vs 2 s sau mốc (bỏ 0,3 s sát mốc), so với cùng phép đo ở những lúc giữa đoạn
    if moc or moc_canh:
        Z = F.copy(); Z[:40] = (Z[:40] - Z[:40].mean(1, keepdims=True)) / (Z[:40].std(1, keepdims=True) + 1e-6)
        Z[40:] = 2 * (Z[40:] - Z[40:].mean(1, keepdims=True)) / (Z[40:].std(1, keepdims=True) + 1e-6)
        def kc(i):
            A = Z[:, max(0, i - 20):i - 3]; B_ = Z[:, i + 3:i + 20]
            return float(np.linalg.norm(A.mean(1) - B_.mean(1))) if A.shape[1] > 5 and B_.shape[1] > 5 else None
        def kcm(i):   # nhạc được phép đổi sớm tới 1,2 s (dẫn trước cú cắt, kiểu J-cut) hoặc trễ 0,3 s
            v = [kc(i + o) for o in range(-12, 4)]; v = [x for x in v if x is not None]
            return max(v) if v else None
        tat_ca = list(moc or []) + list(moc_canh or [])
        xa = [i for i in range(35, Z.shape[1] - 35, 3) if all(abs(i - t / 0.1) > 35 for t in tat_ca)]
        if len(xa) < 10: xa = [i for i in range(35, Z.shape[1] - 35, 3) if all(abs(i - t / 0.1) > 35 for t in (moc or []))]
        nen = np.median([v for v in (kcm(i) for i in xa) if v is not None]) if xa else 1.0
        def ti_so(ds):
            return [(round(t, 1), round(float(kcm(int(t / 0.1)) / nen), 2)) for t in ds if 35 <= int(t / 0.1) < Z.shape[1] - 25 and kcm(int(t / 0.1)) is not None]
        if moc:
            tl = ti_so(moc)
            kq["2_tung_moc"] = tl; kq["2_so_moc"] = len(tl)
            kq["2_doi_theo_moc_pct"] = round(100 * float(np.mean([r >= 1.3 for _, r in tl])), 1) if tl else None
            kq["2_ti_so_trung_vi"] = round(float(np.median([r for _, r in tl])), 2) if tl else None
        if moc_canh:
            tc = ti_so(moc_canh)
            kq["2_canh_so_moc"] = len(tc)
            kq["2_canh_doi_pct"] = round(100 * float(np.mean([r >= 1.3 for _, r in tc])), 1) if tc else None
    # 3 nhịp cứng
    if N:
        ns = [n for n in N["nots"] if n.get("p") is not None and n.get("vai") != "dem_cau"]
        dev = np.array([(n["t"] - n["luoi"]) * 1000 for n in ns])
        kq["3_lech_luoi_sd_ms"] = round(float(dev.std()), 1)
        kq["3_trung_luoi_pct"] = round(100 * float(np.mean(np.abs(dev) < 1.0)), 1)
        vs = np.array([n["v"] for n in ns]); kq["3_luc_sd"] = round(float(vs.std()), 1)
        lien = 1; mx = 1
        by = {}
        for n in sorted(ns, key=lambda n: n["t"]): by.setdefault(n["ins"], []).append(round(n["v"]))
        for v in by.values():
            lien = 1
            for a, b in zip(v, v[1:]):
                lien = lien + 1 if a == b else 1; mx = max(mx, lien)
        kq["3_luc_y_het_lien"] = mx
    # 4 bè va nhau
    if N:
        ns = [n for n in N["nots"] if n.get("p") is not None]
        hop = N.get("hop", [])
        def hop_luc(t):
            h = [x for x in hop if x[0] <= t < x[1]]
            return max(h, key=lambda x: x[0]) if h else None
        va = []; lac = []
        from tong_hop import NC          # đủ mọi nhạc cụ máy soạn dùng (kể cả mar / keys / bass_s / kick / hat)
        # nốt lướt: giai điệu, ≤ 0,42 s, đi bậc (≤ 2 nửa cung) từ nốt trước và tới nốt sau cùng nhạc cụ
        qua = set()
        by_ins = {}
        for n in sorted([n for n in ns if n["vai"] == "giai"], key=lambda n: n["luoi"]): by_ins.setdefault(n["ins"], []).append(n)
        for lst in by_ins.values():
            for i_ in range(1, len(lst) - 1):
                n = lst[i_]
                if n["dur"] <= 0.42 and abs(n["p"] - lst[i_ - 1]["p"]) <= 2 and abs(lst[i_ + 1]["p"] - n["p"]) <= 2: qua.add(id(n))
        sus = [n for n in ns if NC[n["ins"]]["kieu"] in ("sus",) or n["dur"] >= 0.35]
        sus.sort(key=lambda n: n["t"])
        for i, a in enumerate(sus):
            for b in sus[i + 1:]:
                if b["t"] >= a["t"] + a["dur"]: break
                ov = min(a["t"] + a["dur"], b["t"] + b["dur"]) - max(a["t"], b["t"])
                if ov < 0.15: continue
                iv = abs(a["p"] - b["p"]) % 12
                if iv in (1, 11, 6):
                    if any(n_ in qua for n_ in (id(a), id(b))): continue      # nốt lướt của giai điệu (ngắn, đi bậc) — hợp lệ
                    h = hop_luc(max(a["luoi"], b["luoi"]) + 0.01)
                    if h and h[3] == "chromatic": continue
                    if h and (a["p"] % 12 in h[2] and b["p"] % 12 in h[2]): continue
                    va.append((round(max(a["t"], b["t"]), 2), a["ins"], a["p"], b["ins"], b["p"]))
        DIEU = __import__("ly_thuyet").DIEU
        for n in ns:
            h = hop_luc(n["luoi"] + 0.01)
            if not h or h[3] == "chromatic" or h[3] not in DIEU: continue
            if (n["p"] - 62) % 12 not in DIEU[h[3]] and n["p"] % 12 not in h[2]:
                lac.append((round(n["t"], 2), n["ins"], n["p"], h[3]))
        # song song: bass ↔ giai điệu, 2 nốt liền nhau cùng quãng 5 / 8 thuần, cả 2 bè đi cùng hướng
        bass = sorted([n for n in ns if n["vai"] == "bass"], key=lambda n: n["t"])
        giai = sorted([n for n in ns if n["vai"] == "giai"], key=lambda n: n["t"])
        def tai(lst, t):
            c = [n for n in lst if n["t"] <= t < n["t"] + n["dur"]]
            return c[-1] if c else None
        ss = 0; truoc = None
        for g in giai:
            bb = tai(bass, g["t"])
            if not bb: truoc = None; continue
            iv = (g["p"] - bb["p"]) % 12
            if truoc and iv in (0, 7) and truoc[0] == iv and g["p"] != truoc[1] and bb["p"] != truoc[2] and (g["p"] - truoc[1]) * (bb["p"] - truoc[2]) > 0:
                ss += 1
            truoc = (iv, g["p"], bb["p"])
        kq["4_va_moi_phut"] = round(len(va) / (dur / 60), 2); kq["4_va_vi_du"] = va[:6]
        kq["4_lac_dieu"] = len(lac); kq["4_lac_vi_du"] = lac[:6]; kq["4_song_song"] = ss
    # 5 độ to (mô phỏng mức trộn: nhạc đặt sao cho trung vị dưới giọng lúc nói = nhac_db)
    if giong:
        g = doc(giong)[: len(x)]; xx = x[: len(g)]
        h = int(0.1 * SR); n = len(g) // h
        gd = 10 * np.log10(np.mean(g[: n * h].reshape(n, h) ** 2, 1) + 1e-12)
        md = 10 * np.log10(np.mean(xx[: n * h].reshape(n, h) ** 2, 1) + 1e-12)
        noi = gd > np.percentile(gd, 95) - 22
        co = noi & (md > -80)
        gain = nhac_db - float(np.median(md[co] - gd[co])) if co.any() else 0.0
        md2 = md + gain
        if no_db:   # máy trộn tron_ca_bai: nhạc nở +no_db khi giọng tắt ≥ 0,4 s (lên 0,4 s, xuống 0,15 s)
            env = np.zeros(n); v = 0.0; dem = 0
            for i in range(n):
                dem = 0 if noi[i] else dem + 1
                v = min(1.0, v + 0.25) if dem >= 4 else max(0.0, v - 0.67); env[i] = v
            md2 = md2 + no_db * env
        # từng câu (đoạn nói liền ≥ 0,6 s)
        cau = []; i = 0
        while i < n:
            if noi[i]:
                j = i
                while j < n and (noi[j] or (j + 3 < n and noi[j + 1:j + 4].any())): j += 1
                if j - i >= 6: cau.append((i, j))
                i = j
            else: i += 1
        lech = [float(np.median(md2[a:c]) - np.median(gd[a:c])) for a, c in cau]
        kq["5_nhac_duoi_giong_trung_vi_db"] = round(float(np.median(lech)), 1) if lech else None
        kq["5_cau_lan_giong"] = [round(a * 0.1, 1) for (a, c), l in zip(cau, lech) if l > NGUONG["lan_giong"]]
        kq["5_cau_lech_db_min_max"] = (round(min(lech), 1), round(max(lech), 1)) if lech else None
        nghi = (~noi) & (md > -80)
        kq["5_no_khi_nghi_db"] = round(float(np.median(md2[nghi]) - np.median(md2[co])), 1) if nghi.any() else None
        dinh_g = float(np.percentile(gd[noi], 95))
        if N:
            dc = sorted({round(n["t"], 1) for n in N["nots"] if n.get("vai") == "dem_cau"})
            pk = []
            for t in dc:
                i = int(t / 0.1)
                if i < n: pk.append(float(md2[i:i + 8].max()) - dinh_g)
            kq["5_dem_so_dinh_giong_db"] = round(max(pk), 1) if pk else None
            ims = N.get("im", [])
            if ims:
                lv = [float(md2[int(a / 0.1) + 2:int(c / 0.1) - 1].max()) - dinh_g for a, c in ims if int(c / 0.1) - int(a / 0.1) > 3]
                kq["5_im_that_db"] = round(max(lv), 1) if lv else None
        kq["5_do_to_nhac_LRA_db"] = round(float(np.percentile(md2[md2 > -70], 95) - np.percentile(md2[md2 > -70], 10)), 1)
    # dải tần (nhạc nặng trầm dễ đè giọng)
    S = np.abs(np.fft.rfft(x[: SR * 60] if len(x) > SR * 60 else x)) ** 2; fr = np.fft.rfftfreq(min(len(x), SR * 60), 1 / SR)
    tot = S[(fr > 20)].sum() + 1e-12
    kq["pho_pct"] = {k_: float(v_) for k_, v_ in {"<120": round(100 * S[(fr > 20) & (fr < 120)].sum() / tot, 1), "120–500": round(100 * S[(fr >= 120) & (fr < 500)].sum() / tot, 1),
                     "500–2k": round(100 * S[(fr >= 500) & (fr < 2000)].sum() / tot, 1), "2k–6k": round(100 * S[(fr >= 2000) & (fr < 6000)].sum() / tot, 1)}.items()}
    return kq


def danh_gia(kq):
    G = NGUONG; out = []
    def d(ten, gt, ok, nguong):
        out.append((ten, gt, "ĐẠT" if ok else "LỘ", nguong))
    d("1 · lặp y hệt (tiếng, % cửa sổ 2 s)", f"{kq['1_lap_tieng_pct']} %", kq["1_lap_tieng_pct"] <= G["lap_pct"], f"≤ {G['lap_pct']} %")
    if "1_o_sinh_doi_pct" in kq: d("1 · ô 2 s sinh đôi (nốt)", f"{kq['1_o_sinh_doi_pct']} %", kq["1_o_sinh_doi_pct"] <= G["o_doi_pct"], f"≤ {G['o_doi_pct']} %")
    if kq.get("2_doi_theo_moc_pct") is not None:
        d("2 · nhạc đổi ở mốc chuyện (T3: ranh đoạn đổi kiểu + hết thẻ chương)", f"{kq['2_doi_theo_moc_pct']} % mốc đổi rõ (khác ≥ 1,3 lần lúc giữa đoạn, cho đổi sớm ≤ 1,2 s · {kq['2_so_moc']} mốc {[t for t, _ in kq['2_tung_moc']]} · tỉ số trung vị {kq['2_ti_so_trung_vi']})", kq["2_doi_theo_moc_pct"] >= G["doi_moc_pct"], f"≥ {G['doi_moc_pct']} %")
    if kq.get("2_canh_doi_pct") is not None:
        out.append(("2b · nhạc đổi ở từng cú cắt (chỉ tham khảo)", f"{kq['2_canh_doi_pct']} % ({kq['2_canh_so_moc']} cú cắt)", "không chấm", "T3: đổi theo mốc chuyện, không theo từng cảnh"))
    if "3_trung_luoi_pct" in kq:
        d("3 · nốt trúng lưới tuyệt đối", f"{kq['3_trung_luoi_pct']} % (lệch {kq['3_lech_luoi_sd_ms']} ms)", kq["3_trung_luoi_pct"] <= G["trung_luoi_pct"], f"≤ {G['trung_luoi_pct']} %")
        d("3 · lực nốt dao động", f"{kq['3_luc_sd']} (liền y hệt tối đa {kq['3_luc_y_het_lien']})", kq["3_luc_sd"] >= G["luc_sd"] and kq["3_luc_y_het_lien"] <= G["luc_lien"], f"≥ {G['luc_sd']} · liền ≤ {G['luc_lien']}")
    if "4_va_moi_phut" in kq:
        d("4 · bè va nhau / phút", kq["4_va_moi_phut"], kq["4_va_moi_phut"] <= G["va_phut"], f"≤ {G['va_phut']}")
        d("4 · nốt lạc điệu", kq["4_lac_dieu"], kq["4_lac_dieu"] <= G["lac"], f"= {G['lac']}")
        d("4 · quãng 5 / 8 song song (bass ↔ giai điệu)", kq["4_song_song"], kq["4_song_song"] <= G["song_song"], f"≤ {G['song_song']}")
    if kq.get("5_nhac_duoi_giong_trung_vi_db") is not None:
        lo, hi = G["duoi_giong"]
        d("5 · câu nhạc lấn giọng (> −9 dB)", len(kq["5_cau_lan_giong"]), len(kq["5_cau_lan_giong"]) == 0, "0")
        d("5 · nhạc nở khi giọng nghỉ", f"{kq['5_no_khi_nghi_db']:+} dB", (kq["5_no_khi_nghi_db"] or 0) >= G["no_khi_nghi"], f"≥ +{G['no_khi_nghi']} dB")
        if kq.get("5_dem_so_dinh_giong_db") is not None:
            d("5 · cú đệm so đỉnh giọng", f"{kq['5_dem_so_dinh_giong_db']:+} dB", kq["5_dem_so_dinh_giong_db"] <= G["dem_so_dinh"], f"≤ {G['dem_so_dinh']} dB")
        if kq.get("5_im_that_db") is not None:
            d("5 · chỗ im có im thật", f"{kq['5_im_that_db']} dB", kq["5_im_that_db"] <= G["im_db"], f"≤ {G['im_db']} dB so đỉnh giọng")
    return out


def main():
    a = sys.argv[1:]
    if not a: print(__doc__); return
    def lay(k, d=None): return a[a.index(k) + 1] if k in a else d
    nhac = a[0]; notj = lay("--not"); giong = lay("--giong"); ten = lay("--ten", os.path.basename(nhac))
    # mục 2 chấm theo MỐC CHUYỆN (T3): ranh đoạn đổi kiểu ở not.json (--not hoặc --doan-tu) + hết thẻ chương ở shots.json (--canh).
    # Mốc từng cảnh (--canh) chỉ in tham khảo (dòng 2b), không chấm.
    shots = json.load(open(lay("--canh"), encoding="utf-8")) if lay("--canh") else None
    nd = lay("--doan-tu") or notj
    moc = moc_chuyen(json.load(open(nd, encoding="utf-8")) if nd else None, shots) or None
    moc_canh = [s["t0"] for s in shots][1:] if shots else None
    if shots and not nd: print("(mục 2: không có --not / --doan-tu nên mốc chuyện chỉ gồm hết thẻ chương — thêm --not <du-an>/nhac/not.json để chấm đủ)")
    kq = soat(nhac, notj, moc, giong, float(lay("--nhac-db", -16)), ten, float(lay("--no-db", 5)), moc_canh)
    bang = danh_gia(kq)
    md = [f"## Soát lộ máy · {ten}", "", "| Dấu hiệu | Đo | Ngưỡng | Kết quả |", "|---|---|---|---|"]
    md += [f"| {t} | {g} | {n} | {k} |" for t, g, k, n in bang]
    md += ["", f"Dải tần nhạc (% năng lượng): {kq['pho_pct']}"]
    if kq.get("5_cau_lech_db_min_max"): md += [f"Nhạc dưới giọng từng câu (khi trộn ở {lay('--nhac-db', -16)} dB): trung vị {kq['5_nhac_duoi_giong_trung_vi_db']} dB · thấp/cao nhất {kq['5_cau_lech_db_min_max']} · độ to nhạc dao động {kq.get('5_do_to_nhac_LRA_db')} dB"]
    if kq.get("4_va_vi_du"): md += [f"Ví dụ bè va: {kq['4_va_vi_du']}"]
    if kq.get("4_lac_vi_du"): md += [f"Ví dụ lạc điệu: {kq['4_lac_vi_du']}"]
    if kq.get("1_lap_vi_du_s"): md += [f"Ví dụ chỗ lặp (giây): {kq['1_lap_vi_du_s']}"]
    s = "\n".join(md); print(s)
    if lay("--bao"):
        open(lay("--bao"), "w", encoding="utf-8").write(s + "\n")
        json.dump(kq, open(os.path.splitext(lay("--bao"))[0] + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    main()
