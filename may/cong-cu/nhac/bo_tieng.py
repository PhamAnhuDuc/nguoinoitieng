# -*- coding: utf-8 -*-
r"""BỘ TIẾNG CC0 — chơi nốt bằng tiếng nhạc cụ THU THẬT (VSCO-2 CE + VCSL, Versilian Studios, CC0 1.0). TUỲ CHỌN.
Không có bộ này máy tự tổng hợp tiếng bằng code (tong_hop.py) — lệnh soạn vẫn chạy.
Mỗi nốt = 1 tệp thu thật của đúng nhạc cụ, chọn mẫu gần cao độ nhất, đúng lớp lực, xoay vòng mẫu (2 nốt liền không bao giờ
cùng 1 tệp); lệch ≤ 2–3 nửa cung thì đổi tốc đọc mẫu.

Tìm bộ tiếng theo thứ tự (tim_bo):
  1. biến BO_TIENG_NHAC=<thư mục chứa vsco2ce\ + vcsl\>   (BO_TIENG_NHAC=tat → coi như không có, ép tổng hợp bằng code)
  2. may\cong-cu\nhac\bo-tieng-nhac\   (tải bằng tai_bo_tieng.py, ~1,3 GB, chỉ 1 lần)
  3. dò thư mục tên "bo-tieng-nhac" ở các thư mục cha của kho (tới 6 tầng, sâu 2 tầng) — bộ nào đủ nhạc cụ nhất thì dùng (chỉ ĐỌC)
Bộ đệm mẫu đã đọc (float16 .npy): biến BO_TIENG_DEM, mặc định may\cong-cu\nhac\_dem\ (xoá lúc nào cũng được).

  python -I bo_tieng.py ds              → bộ tiếng đang dùng + danh sách nhạc cụ + số mẫu + tầm cao độ
  python -I bo_tieng.py hieu-chinh      → đo cao độ thật từng nhạc cụ (tên tệp mỗi kho đánh số quãng tám khác nhau), ghi bo-tieng.json"""
import glob, json, math, os, re, sys
from fractions import Fraction
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import am                                   # noqa: E402
from am import SR                           # noqa: E402

for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8")
    except Exception: pass

CAU_HINH = os.path.join(HERE, "bo-tieng.json")
V = "vsco2ce/"; C = "vcsl/"
# kieu: sus = ngân (nhả theo độ dài nốt) · ngan = ngắn / gảy (để tự tắt) · go = gõ có cao độ · khong = không cao độ (chọn theo tên)
# nha = giây nhả khi hết nốt · pan −1 trái … +1 phải
NC = {
    # ---------------- dây
    "vln":      dict(ten="violin dàn ngân (vibrato)", dir=[V + "Strings/Violin Section/susVib"], kieu="sus", nha=0.45, pan=-0.35, gain=1.0),
    "vln_pizz": dict(ten="violin dàn gảy", dir=[V + "Strings/Violin Section/Pizz"], kieu="ngan", pan=-0.35, gain=1.1),
    "vln_spic": dict(ten="violin dàn nảy cung", dir=[V + "Strings/Violin Section/Spic"], kieu="ngan", pan=-0.35, gain=0.9),
    "vln_trem": dict(ten="violin dàn rung cung", dir=[V + "Strings/Violin Section/Trem"], kieu="sus", nha=0.3, pan=-0.35, gain=0.8),
    "vla":      dict(ten="viola dàn ngân", dir=[V + "Strings/Viola Section/susvib"], kieu="sus", nha=0.45, pan=0.1, gain=1.0),
    "vla_pizz": dict(ten="viola dàn gảy", dir=[V + "Strings/Viola Section/pizz"], kieu="ngan", pan=0.1, gain=1.1),
    "vc":       dict(ten="cello dàn ngân", dir=[V + "Strings/Cello Section/susvib"], kieu="sus", nha=0.5, pan=0.3, gain=1.0),
    "vc_pizz":  dict(ten="cello dàn gảy", dir=[V + "Strings/Cello Section/pizzT"], kieu="ngan", pan=0.3, gain=1.0),
    "vc_trem":  dict(ten="cello dàn rung cung", dir=[V + "Strings/Cello Section/trem"], kieu="sus", nha=0.35, pan=0.3, gain=0.9),
    "vc_spic":  dict(ten="cello dàn nảy cung", dir=[V + "Strings/Cello Section/spic"], kieu="ngan", pan=0.3, gain=0.9),
    "cb":       dict(ten="contrabass ngân không rung", dir=[V + "Strings/Solo Contrabass/SusNV"], kieu="sus", nha=0.5, pan=0.45, gain=1.1),
    "cb_pizz":  dict(ten="contrabass gảy", dir=[V + "Strings/Solo Contrabass/Pizz"], kieu="ngan", pan=0.45, gain=1.2),
    "cb_trem":  dict(ten="contrabass rung cung", dir=[V + "Strings/Solo Contrabass/Trem"], kieu="sus", nha=0.35, pan=0.45, gain=1.0),
    "harp":     dict(ten="đàn hạc dân gian", dir=[C + "Chordophones/Composite Chordophones/Folk Harp"], kieu="ngan", pan=-0.15, gain=1.0),
    "harp_ct":  dict(ten="đàn hạc hoà nhạc", dir=[V + "Strings/Harp"], kieu="ngan", pan=-0.2, gain=1.0),
    "psal":     dict(ten="psaltery kéo cung", dir=[C + "Chordophones/Zithers/Psaltery, Bowed and Plucked/LongBow"], kieu="sus", nha=0.6, pan=0.2, gain=0.8),
    # ---------------- gỗ
    "fl":       dict(ten="sáo flute (vibrato)", dir=[V + "Woodwinds/Flute/susvib"], kieu="sus", nha=0.3, pan=-0.1, gain=0.9),
    "fl_stac":  dict(ten="sáo flute ngắt", dir=[V + "Woodwinds/Flute/stac"], kieu="ngan", pan=-0.1, gain=0.9),
    "ob":       dict(ten="oboe (vibrato)", dir=[V + "Woodwinds/Oboe/Vib"], kieu="sus", nha=0.3, pan=0.05, gain=0.85),
    "cl":       dict(ten="clarinet ngân dài", dir=[V + "Woodwinds/Clarinet/susLong"], kieu="sus", nha=0.3, pan=0.15, gain=0.9),
    "cl_stac":  dict(ten="clarinet ngắt", dir=[V + "Woodwinds/Clarinet/stac"], kieu="ngan", pan=0.15, gain=0.9),
    "bn":       dict(ten="bassoon ngân", dir=[V + "Woodwinds/Bassoon/sus"], kieu="sus", nha=0.3, pan=0.25, gain=1.0),
    "bn_stac":  dict(ten="bassoon ngắt", dir=[V + "Woodwinds/Bassoon/stac"], kieu="ngan", pan=0.25, gain=1.1),
    # ---------------- đồng
    "hn":       dict(ten="kèn horn ngân", dir=[V + "Brass/F Horn/sus"], kieu="sus", nha=0.45, pan=-0.25, gain=0.9),
    "hn_stac":  dict(ten="kèn horn ngắt", dir=[V + "Brass/F Horn/stac"], kieu="ngan", pan=-0.25, gain=0.9),
    "tba":      dict(ten="tuba ngân", dir=[V + "Brass/Tuba/sus"], loc="_Sum|_Mid", kieu="sus", nha=0.35, pan=0.35, gain=0.9),
    "tba_stac": dict(ten="tuba ngắt", dir=[V + "Brass/Tuba/stac"], loc="_Sum", kieu="ngan", pan=0.35, gain=1.0),
    # ---------------- gõ có cao độ
    "glk":      dict(ten="chuông glockenspiel", dir=[C + "Idiophones/Struck Idiophones/Glockenspiel", V + "Percussion/Glock"], kieu="go", pan=-0.3, gain=0.6),
    "tbell":    dict(ten="chuông ống (tubular)", dir=[C + "Idiophones/Struck Idiophones/Tubular Bells 2"], kieu="go", pan=0.25, gain=0.7),
    "glass":    dict(ten="ly thuỷ tinh cọ (lạnh)", dir=[C + "Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow", C + "Idiophones/Friction Idiophones/Wine Glasses/Sustains/Fast"], kieu="sus", nha=1.2, pan=0.0, gain=0.7, tam=3),
    "timp":     dict(ten="trống timpani", dir=[V + "Percussion/Timpani"], kieu="khong", pan=0.0, gain=1.0),
    # ---------------- gõ không cao độ (chọn theo tên tệp)
    "timp_roll": dict(ten="timpani vê", dir=[V + "Percussion/Timpani/Rolls"], kieu="khong", pan=0.0, gain=0.9),
    "bd":       dict(ten="trống cái", dir=[C + "Membranophones/Struck Membranophones/Bass Drum 1"], kieu="khong", pan=0.0, gain=0.9),
    "frame":    dict(ten="trống khung", dir=[C + "Membranophones/Struck Membranophones/Frame Drum"], kieu="khong", pan=0.15, gain=0.8),
    "cym":      dict(ten="chũm chọe treo", dir=[C + "Idiophones/Struck Idiophones/Suspended Cymbal 1", V + "VSCO 1 Percussion/varMetal/Cymbals/susp"], kieu="khong", pan=0.0, gain=0.6),
    "gong":     dict(ten="cồng", dir=[C + "Idiophones/Struck Idiophones/Gong 1"], kieu="khong", pan=0.0, gain=0.7),
    "tri":      dict(ten="kẻng ba góc", dir=[V + "VSCO 1 Percussion/varMetal/triangle/1"], kieu="khong", pan=0.3, gain=0.4),
}
# nhạc cụ bộ CC0 không có → mượn nhạc cụ gần nhất của bộ (máy tổng hợp bằng code thì có tiếng riêng)
MUON = {"mar": "harp_ct", "keys": "harp_ct", "bass_s": "cb_pizz"}

TEN_NOT = {"C": 0, "C#": 1, "DB": 1, "D": 2, "D#": 3, "EB": 3, "E": 4, "F": 5, "F#": 6, "GB": 6, "G": 7, "G#": 8, "AB": 8, "A": 9, "A#": 10, "BB": 10, "B": 11}
LUC_CHU = {"ppp": 1, "pp": 2, "p": 3, "soft": 3, "mp": 4, "medium": 5, "mf": 5, "f": 6, "loud": 7, "ff": 7, "hard": 7, "fff": 8}
DO_THU = ["vsco2ce/Strings/Cello Section/susvib", "vsco2ce/Strings/Viola Section/pizz", "vsco2ce/Woodwinds/Bassoon/stac"]   # thư mục bắt buộc để coi là "có bộ"


def _diem_bo(p):
    """số thư mục nhạc cụ có mặt (0 nếu thiếu thư mục bắt buộc)."""
    if not all(os.path.isdir(os.path.join(p, *d.split("/"))) for d in DO_THU): return 0
    return sum(1 for d in NC.values() for s in d["dir"] if os.path.isdir(os.path.join(p, *s.split("/"))))


def tim_bo():
    """→ (thư mục bộ tiếng | None, cách tìm thấy)."""
    e = os.environ.get("BO_TIENG_NHAC")
    if e is not None:
        if e.strip().lower() in ("", "tat", "tắt", "0", "khong", "không", "off", "none"): return None, "BO_TIENG_NHAC=tat"
        if _diem_bo(e): return os.path.abspath(e), "biến BO_TIENG_NHAC"
        print(f"  (BO_TIENG_NHAC trỏ tới {e} nhưng không thấy bộ tiếng hợp lệ — dò chỗ khác)")
    p = os.path.join(HERE, "bo-tieng-nhac")
    if _diem_bo(p): return p, "may/cong-cu/nhac/bo-tieng-nhac"
    tot, best, d = 0, None, HERE
    for _ in range(6):
        d2 = os.path.dirname(d)
        if d2 == d: break
        d = d2
        for g in ("bo-tieng-nhac", "*/bo-tieng-nhac", "*/*/bo-tieng-nhac"):
            for c in glob.glob(os.path.join(glob.escape(d), g)):
                s = _diem_bo(c)
                if s > tot: tot, best = s, c
    return (os.path.abspath(best), "dò thư mục cha") if best else (None, "không thấy")


def doc_not(ten):
    """tên tệp → số MIDI theo cách đánh số của tệp (chưa hiệu chỉnh quãng tám)."""
    m = re.search(r"(?:^|[_\s-])([A-Ga-g])([#b]?)(-?\d)(?=[_.\s-]|$)", os.path.splitext(ten)[0])
    if not m: return None
    k = m.group(1).upper() + {"#": "#", "b": "B", "": ""}[m.group(2)]
    if k not in TEN_NOT: k = m.group(1).upper()
    return 12 * (int(m.group(3)) + 1) + TEN_NOT[k]


def doc_luc(ten):
    b = os.path.splitext(ten)[0]
    m = re.search(r"_v[l]?(\d)(?:_|$)", b, re.I) or re.search(r"_dyn(\d)", b, re.I)
    if m: return int(m.group(1))
    for w in re.split(r"[_\s-]", b.lower()):
        w2 = re.sub(r"\d+$", "", w)
        if w2 in LUC_CHU: return LUC_CHU[w2]
    return 5


def doc_rr(ten):
    m = re.search(r"rr(\d+)", ten, re.I)
    if m: return int(m.group(1))
    m = re.search(r"_(\d+)(?:_[A-Za-z]+)?\.wav$", ten)
    return int(m.group(1)) if m else 1


class BoTieng:
    def __init__(self, goc):
        self.goc = goc
        self.dem_dir = os.environ.get("BO_TIENG_DEM") or os.path.join(HERE, "_dem")
        self.cfg = json.load(open(CAU_HINH, encoding="utf-8")) if os.path.exists(CAU_HINH) else {}
        self.ds = {}; self.mem = {}; self.dich = {}; self.dem_rr = {}
        os.makedirs(self.dem_dir, exist_ok=True)

    def ten_that(self, ins):
        return ins if ins in NC else MUON.get(ins, ins)

    def co(self, ins):
        """bộ có mẫu cho nhạc cụ này không (kể cả mượn)."""
        try: return bool(self.mau(ins))
        except SystemExit: return False

    def mau(self, ins):
        ins = self.ten_that(ins)
        if ins in self.ds: return self.ds[ins]
        if ins not in NC: raise SystemExit(f"nhạc cụ '{ins}' không có trong bộ CC0")
        d = NC[ins]; out = []
        for sub in d["dir"]:
            p = os.path.join(self.goc, *sub.split("/"))
            if not os.path.isdir(p): continue
            for f in sorted(os.listdir(p)):
                if not f.lower().endswith(".wav"): continue
                if d.get("loc") and not re.search(d["loc"], f): continue
                full = os.path.join(p, f)
                if d["kieu"] == "khong":
                    out.append(dict(f=full, p=None, luc=doc_luc(f), rr=doc_rr(f), ten=f)); continue
                n = doc_not(f)
                if n is None: continue
                c = self.cfg.get(ins, {})
                lech = c.get("lech", 0) if sub == d["dir"][0] else c.get("lech2", c.get("lech", 0))
                out.append(dict(f=full, p=n + lech, luc=doc_luc(f), rr=doc_rr(f), ten=f))
        if not out: raise SystemExit(f"bộ CC0 chưa có mẫu cho '{ins}'")
        self.ds[ins] = out
        return out

    def doc(self, f):
        if f in self.mem: return self.mem[f]
        key = re.sub(r"[^A-Za-z0-9]+", "_", os.path.relpath(f, self.goc))[-150:] + ".npy"
        pd = os.path.join(self.dem_dir, key)
        if os.path.exists(pd):
            x = np.load(pd).astype(np.float32)
        else:
            x = am.doc(f, SR, 2)
            m = np.abs(x).max(1); pk = m.max() + 1e-9
            i = int(np.argmax(m > pk * 10 ** (-46 / 20)))                     # cắt lặng đầu: chừa 4 ms trước điểm vượt −46 dB so đỉnh
            x = x[max(0, i - int(0.004 * SR)):]
            j = len(m) - int(np.argmax(m[::-1] > pk * 10 ** (-70 / 20)))      # cắt đuôi lặng
            x = x[: max(int(0.05 * SR), j - max(0, i - int(0.004 * SR)))]
            np.save(pd, x.astype(np.float16))
        self.mem[f] = x
        return x

    def cent(self, f, ins):
        """độ lệch cao độ riêng từng tệp (cent) — đo 1 lần, nhớ trong <đệm>/cent.json; chuông / ly không đo."""
        ins = self.ten_that(ins)
        if NC[ins]["kieu"] in ("go", "khong") or ins == "glass": return 0.0
        if not hasattr(self, "_cent"):
            pc = os.path.join(self.dem_dir, "cent.json")
            self._cent = json.load(open(pc, encoding="utf-8")) if os.path.exists(pc) else {}
        key = os.path.relpath(f, self.goc)
        if key not in self._cent:
            ten = [m for m in self.mau(ins) if m["f"] == f][0]["p"]
            try:
                c = 100 * (69 + 12 * math.log2(f0(self.doc(f)) / 440) - ten)
                c = c - 1200 * round(c / 1200)
                self._cent[key] = round(c, 1) if abs(c) <= 60 else 0.0
            except Exception:
                self._cent[key] = 0.0
            json.dump(self._cent, open(os.path.join(self.dem_dir, "cent.json"), "w", encoding="utf-8"))
        return self._cent[key]

    def doi_cao(self, f, k):
        """đổi cao độ mẫu f đi k nửa cung (đổi tốc đọc, polyphase)."""
        key = (f, round(k, 3))
        if key in self.dich: return self.dich[key]
        x = self.doc(f)
        if abs(k) < 1e-3:
            y = x
        else:
            from scipy.signal import resample_poly
            r = Fraction(2 ** (-k / 12)).limit_denominator(120)
            y = resample_poly(x, r.numerator, r.denominator, axis=0).astype(np.float32)
        self.dich[key] = y
        return y

    def chon(self, ins, p, v, seed=0):
        ds = self.mau(ins); ins = self.ten_that(ins)
        if NC[ins]["kieu"] == "khong": return ds, 0.0
        best = min(abs(m["p"] - p) for m in ds)
        tam = NC[ins].get("tam", 2)
        gan = [m for m in ds if abs(m["p"] - p) <= max(best, 0) + (0 if best > tam else 0.01)]
        lucs = sorted({m["luc"] for m in gan})
        if len(lucs) > 1:
            idx = min(len(lucs) - 1, int(v / 128 * len(lucs)))
            gan = [m for m in gan if m["luc"] == lucs[idx]]
        k = (ins, p, gan[0]["luc"])
        self.dem_rr[k] = self.dem_rr.get(k, seed % 7) + 1
        m = gan[self.dem_rr[k] % len(gan)]
        return m, p - m["p"]

    def mau_ten(self, ins, chua, v=90, seed=0):
        """nhạc cụ không cao độ: chọn tệp có chứa chuỗi `chua` (regex), không khớp thì lấy mọi tệp; lớp gần v, xoay vòng."""
        ds0 = self.mau(ins)
        ds = [m for m in ds0 if re.search(chua or ".", m["ten"], re.I)] or ds0
        lucs = sorted({m["luc"] for m in ds})
        L = lucs[min(len(lucs) - 1, int(v / 128 * len(lucs)))]
        ds = [m for m in ds if m["luc"] == L]
        k = (ins, chua, L); self.dem_rr[k] = self.dem_rr.get(k, seed % 5) + 1
        return ds[self.dem_rr[k] % len(ds)]

    def not_(self, ins, p, dai, v=90, seed=0, chua=None, vao=0.0, bao=None, cat=None):
        """→ mảng (n, 2). p: số MIDI (bỏ qua với nhạc cụ không cao độ: dùng `chua` chọn tệp). dai: giây giữ nốt.
        vao: giây lên dần · bao: [(giây, hệ số)] đường cường độ trong nốt · cat: giây cắt cứng tối đa."""
        d = NC[self.ten_that(ins)]
        if d["kieu"] == "khong":
            m = self.mau_ten(ins, chua, v, seed); y = self.doc(m["f"]).copy()
        else:
            m, k = self.chon(ins, p, v, seed); y = self.doi_cao(m["f"], k - self.cent(m["f"], ins) / 100).copy()
        if d["kieu"] == "sus":
            nha = d.get("nha", 0.4)
            n = min(len(y), int((dai + nha) * SR)); y = y[:n]
            r = max(1, n - int(dai * SR))
            env = np.ones(n, np.float32); env[n - r:] = np.linspace(1, 0, r) ** 1.5
        else:
            n = len(y) if cat is None else min(len(y), int(cat * SR)); y = y[:n]
            env = np.ones(n, np.float32)
            tran = int((7.0 if d["kieu"] in ("go", "khong") else 4.0) * SR)      # chặn đuôi quá dài (4 s gảy · 7 s gõ)
            if n > tran:
                env[tran:] = 0; f = int(0.3 * SR); env[tran - f:tran] = np.linspace(1, 0, f)
            if dai and d["kieu"] == "ngan" and dai < 0.25:
                q = int((dai + 0.12) * SR)
                if q < n: env[q:] *= np.exp(-np.arange(n - q) / (0.06 * SR))
            elif dai and d["kieu"] in ("ngan", "go") and p is not None:        # người chơi chặn dây ở cuối độ dài nốt
                q = int((dai + 0.1) * SR)
                if q < n: env[q:] *= np.exp(-np.arange(n - q) / (0.14 * SR))
        if vao > 0:
            q = min(n, int(vao * SR)); env[:q] *= np.linspace(0, 1, q) ** 1.3
        if bao:
            tt = np.arange(n) / SR; env *= np.interp(tt, [b[0] for b in bao], [b[1] for b in bao]).astype(np.float32)
        if cat is not None and d["kieu"] == "sus":
            q = int(cat * SR)
            if q < n: env[q:] = 0; f = min(q, int(0.06 * SR)); env[q - f:q] *= np.linspace(1, 0, f)
        luc = (max(1, v) / 127.0) ** 1.35
        y = y * (env * luc * d.get("gain", 1.0))[:, None]
        pan = d.get("pan", 0.0)
        y[:, 0] *= math.sqrt(0.5 * (1 - pan)) * 1.41; y[:, 1] *= math.sqrt(0.5 * (1 + pan)) * 1.41
        return y


def f0(x):
    """cao độ cơ bản (Hz) bằng tự tương quan có chuẩn hoá (YIN rút gọn) trên 0,15–0,9 s đầu."""
    m = x.mean(1)[int(0.15 * SR):int(0.9 * SR)]
    if len(m) < 4096: m = x.mean(1)[: int(0.8 * SR)]
    m = m - m.mean()
    N = len(m); W = min(N // 2, 4096)
    d = np.zeros(2400); best = None
    for tau in range(20, 2400):
        if tau + W >= N: break
        e = m[:W] - m[tau:tau + W]; d[tau] = np.dot(e, e)
    taus = np.arange(len(d)); cs = np.cumsum(d); cmnd = np.ones_like(d)
    cmnd[1:] = d[1:] * taus[1:] / np.maximum(cs[1:], 1e-12)
    for tau in range(25, len(d) - 1):
        if cmnd[tau] < 0.15 and cmnd[tau] <= cmnd[tau + 1]:
            best = tau; break
    if best is None: best = int(np.argmin(cmnd[25:]) + 25)
    return SR / best


# chuông / ly: tiếng không hài hoà làm máy đo tự tương quan sai → ghi tay (đo bằng đỉnh phổ)
CO_DINH = {"glk": {"lech": 12, "lech2": 12}, "tbell": {"lech": 0}, "glass": {"lech": 12, "lech2": 12}}


def hieu_chinh():
    goc, _ = tim_bo()
    if not goc: raise SystemExit("không có bộ tiếng CC0 để hiệu chỉnh")
    B = BoTieng(goc); out = dict(CO_DINH)
    for ins, d in NC.items():
        if d["kieu"] == "khong" or ins in CO_DINH: continue
        for j, sub in enumerate(d["dir"]):
            p = os.path.join(goc, *sub.split("/"))
            if not os.path.isdir(p): continue
            fs = [f for f in sorted(os.listdir(p)) if f.lower().endswith(".wav") and doc_not(f) is not None and (not d.get("loc") or re.search(d["loc"], f))]
            lechs = []
            for f in fs[:: max(1, len(fs) // 7)][:8]:
                hz = f0(B.doc(os.path.join(p, f)))
                lechs.append(round((69 + 12 * math.log2(hz / 440) - doc_not(f)) / 12) * 12)
            if not lechs: continue
            v = int(np.median(lechs))
            out.setdefault(ins, {})["lech" if j == 0 else "lech2"] = v
            print(f"{ins:10s} {sub[-40:]:40s} lệch {v:+d} nửa cung · đo {lechs}")
    json.dump(out, open(CAU_HINH, "w", encoding="utf-8"), indent=1)
    print("→", CAU_HINH)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "hieu-chinh":
        hieu_chinh()
    elif len(sys.argv) > 1 and sys.argv[1] == "ds":
        goc, cach = tim_bo()
        print("bộ tiếng:", goc or "KHÔNG CÓ → máy tổng hợp bằng code", f"({cach})")
        if goc:
            B = BoTieng(goc)
            for ins, d in NC.items():
                try:
                    ds = B.mau(ins); ps = [m["p"] for m in ds if m["p"] is not None]
                    print(f"{ins:10s} {d['ten']:34s} {len(ds):4d} mẫu" + (f" · {min(ps)}–{max(ps)}" if ps else ""))
                except SystemExit as e:
                    print(f"{ins:10s} {e}")
    else:
        print(__doc__)
