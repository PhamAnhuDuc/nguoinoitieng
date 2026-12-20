"""Bước 1 — đo BẢN TRỘN + LỜI (không cần tách lớp).
- ebur128: I, LRA, đỉnh thật · đường M mỗi 100 ms
- im hẳn: silencedetect −50 dB và −40 dB, ≥ 0,5 s → đặt ở đâu so với câu (sau câu nào, câu sau có số không, % video)
- giọng: chữ / phút (cả bài và lúc nói), khe giữa câu, khe giữa chữ trong câu
- móc: chữ đầu ở giây mấy · kết: còn bao nhiêu giây sau chữ cuối, to bao nhiêu
Dùng: python do_tong.py [mã ...]  → ra/tong-<mã>.json
Video mình dựng: đặt wav vào GOC/wav/<mã>.wav, tu.json vào DO/<mã>-tu.json (biến TIENG_GOC / TIENG_DO)."""
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import *

sys.stdout.reconfigure(encoding="utf-8")
SO = re.compile(r"\d|percent|%|\$|million|billion|thousand|hundred", re.I)


def im_lang(p, nguong, dmin=0.5):
    o = subprocess.run([FF, "-hide_banner", "-nostats", "-i", str(p), "-af", f"silencedetect=n={nguong}dB:d={dmin}", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", o)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", o)]
    return [(a, b) for a, b in zip(st, en)]


def chay(ma):
    p = WAV / f"{ma}.wav"
    rows, tom = ebur(p)
    dur = float(rows[-1, 0]) if len(rows) else 0
    kq = {"ma": ma, "ten": ten(ma), "dai_s": round(dur, 1), "tron": tom}
    tu = doc_tu(ma)
    lang = {}
    for ng in (-50, -40):
        L = im_lang(p, ng)
        ds = []
        for a, b in L:
            mo = {"t0": round(a, 2), "dai": round(b - a, 2), "pct": round(100 * a / dur, 1)}
            if tu:
                truoc = [w for w in tu if w[1] <= a + 0.05]
                sau = [w for w in tu if w[0] >= b - 0.05]
                if truoc:
                    mo["chu_truoc"] = " ".join(x[2] for x in truoc[-6:])
                    mo["het_cau_truoc"] = bool(re.search(r"[.?!]$", truoc[-1][2].strip()))
                if sau:
                    mo["chu_sau"] = " ".join(x[2] for x in sau[:6])
                    mo["sau_co_so"] = bool(SO.search(" ".join(x[2] for x in sau[:6])))
                mo["sau_chu_cuoi"] = bool(tu and a >= tu[-1][1] - 0.05)
                mo["truoc_chu_dau"] = bool(tu and b <= tu[0][0] + 0.05)
            ds.append(mo)
        giua = [x for x in ds if not x.get("sau_chu_cuoi") and not x.get("truoc_chu_dau")]
        lang[str(ng)] = {"so": len(ds), "giua_bai": len(giua), "giua_moi_phut": round(len(giua) / (dur / 60), 2), "ds": ds}
    kq["lang"] = lang
    if tu:
        cs = cau(tu)
        t_noi = sum(e - s for s, e, _ in tu)
        kq["giong"] = {
            "so_chu": len(tu),
            "chu_moi_phut_ca_bai": round(len(tu) / ((tu[-1][1] - tu[0][0]) / 60), 1),
            "so_cau": len(cs),
            "chu_moi_cau_tv": float(np.median([len(c[2].split()) for c in cs])),
            "khe_giua_cau_s": phan_vi([cs[i + 1][0] - cs[i][1] for i in range(len(cs) - 1)], (25, 50, 75, 90), 2),
            "khe_giua_chu_trong_cau_s": phan_vi([tu[i + 1][0] - tu[i][1] for i in range(len(tu) - 1)
                                                 if not re.search(r"[.?!]$", tu[i][2].strip())], (50, 90), 2),
            "khe_cau_ge_0.6s_moi_phut": round(sum(1 for i in range(len(cs) - 1) if cs[i + 1][0] - cs[i][1] >= 0.6) / (dur / 60), 2),
            "pct_thoi_gian_co_loi": round(100 * t_noi / dur, 1),
            "chu_dau_s": round(tu[0][0], 2),
            "cau_dau": cs[0][2] if cs else "",
            "sau_chu_cuoi_s": round(dur - tu[-1][1], 1),
        }
        # móc 0–30 s và kết (sau chữ cuối): độ to M
        M = rows[:, 1]
        t = rows[:, 0]
        kq["moc_M_tv"] = round(float(np.median(M[(t > 0.4) & (t <= 30)])), 1)
        sau = M[t > tu[-1][1] + 0.5]
        kq["ket_M_tv"] = round(float(np.median(sau)), 1) if len(sau) else None
        kq["than_M_tv"] = round(float(np.median(M[(t > 30) & (t < tu[-1][1])])), 1)
    ghi(RA / f"tong-{ma}.json", kq)
    g = kq.get("giong", {})
    print(f"{ma:12s} {ten(ma):15s} I {tom['I']} LRA {tom['LRA']} pk {tom['dinh']} | lặng-40 giữa {lang['-40']['giua_bai']} ({lang['-40']['giua_moi_phut']}/ph) -50 {lang['-50']['giua_bai']}"
          f" | {g.get('chu_moi_phut_ca_bai')} chữ/ph · khe câu {g.get('khe_giua_cau_s')} · đầu {g.get('chu_dau_s')} · sau cuối {g.get('sau_chu_cuoi_s')} s")


if __name__ == "__main__":
    for ma in (sys.argv[1:] or list(VID)):
        if (WAV / f"{ma}.wav").exists():
            chay(ma)
