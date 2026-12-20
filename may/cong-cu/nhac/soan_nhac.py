# -*- coding: utf-8 -*-
r"""MÁY SOẠN NHẠC BẰNG CODE — lớp máy dùng chung (không mang giai điệu / nhạc hiệu của kênh nào).
Viết từng nốt + bè bằng code theo BẢNG NHẠC (đoạn nào kiểu gì, im ở đâu), rồi chơi bằng:
  · bộ tiếng nhạc cụ thu thật CC0 (bo_tieng.py) nếu máy có, hoặc
  · tiếng tổng hợp bằng code (tong_hop.py) — luôn chạy được trên máy sạch, không tải gì.
Định dạng bảng nhạc + cách bật bộ CC0: BAN-NHAC.md (cùng thư mục) · bảng mẫu: ban-nhac.mau.json.

  python -I may/cong-cu/nhac/soan_nhac.py soan <du-an> [--ban <du-an>/nhac/ban-nhac.json] [--ra <du-an>/out/nhac-nen.wav]
                                                       [--tieng tu-dong|cc0|code] [--khong-can]
        → đọc bảng nhạc + <du-an>/audio/lines-timed.json (giọng nói lúc nào, do moc_chu.py sinh)
          + <du-an>/out/shots.json (mốc cảnh, do shots_json.py sinh từ canh.json) → nhạc khớp cảnh, wav 48 kHz dài đúng t1 cảnh cuối
          ra kèm <du-an>/nhac/not.json (cho máy soát) + <du-an>/nhac/nhac-tu-soan.mid (mở bằng phần mềm soạn nhạc)
          có <du-an>/audio/voice.wav thì nhạc tự cân theo từng câu giọng (--khong-can để tắt)
  python -I may/cong-cu/nhac/soan_nhac.py lap <du-an> [--ra <tệp>] [--ghi-de]
        → LẬP BẢNG NHÁP từ shots.json + lines-timed.json (móc → im ở thẻ chương → mỗi chương 1 kiểu → rút ở câu trích → kết)
          ghi <du-an>/nhac/ban-nhac.json (không đè tệp đã có nếu thiếu --ghi-de) — đọc lại, sửa tay rồi mới soạn
  python -I may/cong-cu/nhac/soan_nhac.py roi <ban.json> [--ra <tệp.wav>] [--tieng …]
        → nhạc rời không lời (bảng nhạc chỉ dùng số giây, có "dai")
  python -I may/cong-cu/nhac/soan_nhac.py kieu    → in các kiểu đoạn + dạng mốc
  python -I may/cong-cu/nhac/soan_nhac.py kiem    → đang dùng tiếng nào (CC0 ở đâu / tổng hợp bằng code)

Cách máy giữ nhạc dưới lời (từ bộ cũ 02/12 + vòng sửa L-25 11/12):
  · đổi cảnh bằng hoà âm / màu nhạc cụ / nhịp, không bằng độ to · hợp âm đổi chậm trong 1 đoạn ("nhip_hoa" ô / hợp âm)
  · ranh đoạn sạch: nốt đoạn cũ chặn ở ranh, hợp âm đoạn mới vào nhanh · dưới câu nói nền mỏng (bỏ bè giữa), dải 300 Hz–3 kHz hạ 3 dB
  · lớp lót dây liền ("lot": true) để nhạc là tấm nền dày liền sát dưới giọng (luật T1), không lỗ hổng
  · có giọng thì nhạc dưới từng câu cách giọng đều nhau (±1,5 dB) · mức các đoạn = mức đo dưới giọng."""
import json, math, os, re, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import am                                       # noqa: E402
from am import SR                               # noqa: E402
import ly_thuyet as LT                          # noqa: E402
import midi as MIDI                             # noqa: E402
import tong_hop as TH                           # noqa: E402

for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8")
    except Exception: pass

# người chơi: lệch giờ (ms, độ lệch chuẩn) + trễ trung bình (ms) — dây kéo cung vào chậm, gảy / gõ chính xác hơn
TAY = {"sus": (11, 14), "ngan": (6, 3), "go": (5, 0), "khong": (4, 0)}
VANG_CU = {"tran": "phong", "dong": "phong", "olympus": "phong", "am_phu": "hang"}    # khoá "coi" của bảng nhạc cũ → vang


def ten_kieu(ins): return TH.NC[ins]["kieu"]


class Bai:
    """1 bài nhạc = danh sách nốt + điểm im + đoạn (để soát)."""
    def __init__(self, dai, giong=None, seed=11):
        self.dai = dai; self.nots = []; self.im = []; self.doan = []; self.hop = []   # hop: (t0, t1, lớp nốt, điệu, gốc)
        self.giong = giong or []; self.rng = np.random.default_rng(seed); self.seed = seed
        self.nhom = "chung"; self.muc = {}
        self.nhip_hoa = 4; self.giong_wav = None; self.nhuong_db = 3.0; self.can = True; self.ranh_sach = True
        self.lot_san = {}; self.lot_nang = {}   # nhóm → sàn lớp lót (dB so cả đoạn) · dB máy đã nâng

    def noi(self, t):
        return any(a - 0.05 <= t <= b + 0.08 for a, b in self.giong)

    def khe_sau(self, t):
        """giây im giọng còn lại tính từ t (0 nếu đang nói)."""
        if self.noi(t): return 0.0
        nx = [a for a, b in self.giong if a > t]
        return (min(nx) if nx else self.dai) - t

    def them(self, t, dur, p, v, ins, vai, luoi=None, **kw):
        if t >= self.dai + 0.5 or v <= 0: return
        n = dict(t=float(t), dur=float(max(0.04, dur)), p=None if p is None else int(p), v=float(v), ins=ins, vai=vai,
                 luoi=float(t if luoi is None else luoi), nhom=self.nhom, **kw)
        self.nots.append(n)
        return n


# ------------------------------------------------------------------ nhịp tự khớp mốc cảnh
def khop_nhip(t0, t1, bpm, chia=1, lo=0.84, hi=1.2):
    """chọn số phách nguyên để đoạn [t0, t1] tròn phách, nhịp lệch ít nhất so với bpm gốc → (bpm thật, số phách)."""
    L = max(0.3, t1 - t0)
    n0 = L * bpm / 60
    cands = [n for n in range(1, int(n0 * hi) + 3) if n % chia == 0 and lo <= 60 * n / L / bpm <= hi] or [max(1, round(n0))]
    n = min(cands, key=lambda n: abs(60 * n / L - bpm))
    return 60 * n / L, n


def vel(cuong, goc=70, bien=40):
    return goc + bien * (cuong - 0.5)


TIEN_TRINH = {   # vòng hợp âm (bậc gốc theo ô) riêng từng kiểu đoạn × điệu thức
    "tomo": {"dorian": [[0, 3, 0, 4], [0, 6, 3, 0]]},
    "lanh": {"aeolian": [[0, 5, 3, 0], [0, 3, 5, 6], [0, 5, 6, 0]]},
    "am": {"phrygian": [[0, 1, 0, 6], [0, 6, 1, 0], [0, 5, 1, 0]]},
    "tich_tac": {"phrygian": [[0, 0, 1, 0], [0, 1, 0, 6]], "dorian": [[0, 4, 0, 4]]},
    "dang": {"aeolian": [[0, 5, 6, 4], [0, 5, 6, 4]], "phrygian": [[0, 5, 3, 5]], "dorian": [[0, 5, 6, 4]]},
    "ke": {"aeolian": [[0, 5, 2, 6], [0, 5, 3, 4], [0, 2, 5, 6]], "dorian": [[0, 3, 0, 6], [0, 6, 3, 4]], "ionian": [[0, 4, 5, 3], [0, 5, 3, 4]],
           "mixolydian": [[0, 6, 3, 0]], "phrygian": [[0, 1, 5, 1]], "lydian": [[0, 1, 4, 0]]},
}
CHUNG = {"aeolian": [[0, 5, 3, 6]], "dorian": [[0, 3, 0, 6]], "phrygian": [[0, 1, 0, 6]], "ionian": [[0, 3, 4, 0]],
         "mixolydian": [[0, 6, 3, 0]], "lydian": [[0, 1, 0, 4]]}


def tien_trinh(dieu, kieu, so_o, rng):
    """vòng hợp âm theo ô nhịp — có biến thể, không lặp y hệt từng vòng."""
    opts = TIEN_TRINH.get(kieu, {}).get(dieu) or CHUNG.get(dieu) or [[0, 3, 4, 0]]
    out = []
    while len(out) < so_o:
        out += list(opts[rng.integers(len(opts))])
    return out[:so_o]


def ep_hop(goc, dieu):
    e = LT.EP.get(dieu, {})
    return e[goc] if goc in e else (goc, None)


def _hop_am_doan(b, t0, beat, so_phach, dieu, kieu_tt, phach_o=4):
    if phach_o >= 4: phach_o *= max(1, int(b.nhip_hoa))          # hợp âm đổi chậm dưới lời
    so_o = max(1, int(math.ceil(so_phach / phach_o)))
    tt = tien_trinh(dieu, kieu_tt, so_o, b.rng)
    out = []
    for i, g in enumerate(tt):
        g2, k = ep_hop(g, dieu)
        lop, r = LT.hop_am(g2, dieu, k)
        a = t0 + i * phach_o * beat; c = min(t0 + so_phach * beat, a + phach_o * beat)
        out.append((a, c, lop, r, g2))
        b.hop.append((a, c, lop, dieu, r))
    return out


def _goc_bass(r, duoi=14):
    rb = LT.CHU - 24 + (r - LT.CHU % 12) % 12
    return rb - 12 if rb > LT.CHU - duoi else rb


# ------------------------------------------------------------------ CÁC KIỂU ĐOẠN (dòng đầu docstring = lời tả in ra ở lệnh `kieu`)
def tt_tomo(b, d):
    """tò mò (móc, mở chuyện): viola / cello gảy đi bè 8 có nghỉ + bassoon ngắt + clarinet giữ nốt. Điệu mặc định dorian."""
    dieu = d.get("dieu", "dorian"); cu = d.get("cuong", 0.45)
    bpm, n = khop_nhip(d["t0"], d["t1"], d.get("bpm", 96), chia=2); beat = 60 / bpm
    hops = _hop_am_doan(b, d["t0"], beat, n, dieu, "tomo")
    for (a, c, lop, r, g) in hops:
        rb = LT.CHU - 12 + (r - LT.CHU % 12) % 12
        hinh = [0, None, 7, 0, None, 3, 7, None] if b.rng.random() < 0.5 else [0, 7, None, 3, 0, None, 7, 10]
        for j in range(int(round((c - a) / (beat / 2)))):
            x = hinh[j % 8]
            if x is None: continue
            p = rb + x
            if not LT.trong_dieu(p, dieu): p -= 1
            b.them(a + j * beat / 2, beat * 0.4, p, vel(cu, 64, 14) + (8 if j == 0 else 0), "vla_pizz" if p >= 48 else "vc_pizz", "dem")
            if x == 0: b.them(a + j * beat / 2, beat * 0.3, p - 12 if p - 12 >= 34 else p, vel(cu, 58, 10), "bn_stac", "dem")
    b.them(d["t0"], d["t1"] - d["t0"], LT.bac(4, dieu) - 12, vel(cu, 46, 10), "cl", "nen", vao=0.4)
    b.them(d["t0"], 0.5, LT.CHU - 24, vel(cu, 80, 10), "cb_pizz", "bass")      # cú gảy trầm mở đoạn (đổi cảnh nghe rõ)


def tt_ke(b, d):
    """kể chuyện có nhịp (đoạn kể chính): phím gỗ rải móc 8 lặp + bass gảy + phím mềm đệm phách 2–4 · "trong": true thêm trống nhẹ. Điệu mặc định aeolian."""
    dieu = d.get("dieu", "aeolian"); cu = d.get("cuong", 0.5)
    bpm, n = khop_nhip(d["t0"], d["t1"], d.get("bpm", 104), chia=2); beat = 60 / bpm
    hops = _hop_am_doan(b, d["t0"], beat, n, dieu, "ke")
    hinh = [[0, 2, 1, 2, 0, 2, 1, 3], [0, 1, 2, 1, 3, 2, 1, 2], [0, 2, 3, 1, 0, 2, 1, 2]][int(b.rng.integers(3))]   # 1 hình móc / đoạn
    truoc = None
    for (a, c, lop, r, g) in hops:
        xs = sorted({LT.CHU + (x - LT.CHU) % 12 for x in lop}); xs = xs + [xs[0] + 12]
        for j in range(int(round((c - a) / (beat / 2)))):
            t = a + j * beat / 2
            if b.noi(t) and j % 2 == 1 and b.rng.random() < 0.3: continue
            b.them(t, beat * 0.45, xs[hinh[j % 8] % len(xs)], vel(cu, 60, 16) + (8 if j % 8 == 0 else 0) - (5 if j % 2 else 0), "mar", "dem")
        rb = _goc_bass(r)
        so = int(round((c - a) / beat))
        for j in range(so):
            t = a + j * beat
            if j % 4 == 0: b.them(t, beat * 0.9, rb, vel(cu, 76, 14), "bass_s", "bass")
            elif j % 4 == 2: b.them(t, beat * 0.6, rb + (7 if j % 8 == 6 else 0), vel(cu, 66, 12), "bass_s", "bass")
            elif j % 4 == 3 and b.rng.random() < 0.4: b.them(t + beat / 2, beat * 0.35, rb, vel(cu, 58, 10), "bass_s", "bass")
        xp = LT.xep_hop_am(lop, truoc, (57, 69)); truoc = xp
        for j in range(so):
            if j % 2 == 1:
                for q in xp: b.them(a + j * beat, beat * 0.5, q, vel(cu, 48, 12) - (6 if b.noi(a + j * beat) else 0), "keys", "nen")
        if d.get("trong"):
            for j in range(so * 2):
                t = a + j * beat / 2
                if j % 4 == 0 or (j % 8 == 5 and b.rng.random() < 0.5): b.them(t, 0.3, None, vel(cu, 70, 12), "kick", "go")
                b.them(t, 0.1, None, vel(cu, 46 if j % 2 else 36, 10), "hat", "go")


def tt_tich_tac(b, d):
    """tích tắc (thủ tục, tiền, văn phòng, hơi hài): bassoon ngắt 8 + tuba phách 1 / 3 + violin gảy phách lẻ + clarinet 'gõ phím' ở khe giọng. Điệu mặc định phrygian."""
    dieu = d.get("dieu", "phrygian"); cu = d.get("cuong", 0.55)
    bpm, n = khop_nhip(d["t0"], d["t1"], d.get("bpm", 112), chia=2); beat = 60 / bpm
    hops = _hop_am_doan(b, d["t0"], beat, n, dieu, "tich_tac")
    nghi = [(x["tu"], x["den"]) for x in d.get("nghi", [])]
    for (a, c, lop, r, g) in hops:
        rb = LT.CHU - 12 + (r - LT.CHU % 12) % 12
        if rb > LT.CHU - 5: rb -= 12
        for j in range(int(round((c - a) / (beat / 2)))):
            t = a + j * beat / 2
            if any(x0 <= t < x1 for x0, x1 in nghi): continue
            p = rb + (0 if j % 2 == 0 else 7) + (12 if (j % 8) == 6 else 0)
            if not LT.trong_dieu(p, dieu): p -= 1
            b.them(t, beat * 0.25, p, vel(cu, 66 if j % 2 == 0 else 54, 12) + (6 if j % 8 == 0 else 0), "bn_stac", "dem")
            if j % 4 == 0: b.them(t, beat * 0.5, rb - 12, vel(cu, 70, 12), "tba_stac", "bass")
            if j % 4 == 2:
                for q in LT.xep_hop_am(lop, None, (62, 72))[:2]:
                    b.them(t, 0.2, q, vel(cu, 50, 10) - (8 if b.noi(t) else 0), "vln_pizz", "dem")
        if d.get("timp_tic"):
            for j in range(int(round((c - a) / beat))):
                t = a + j * beat
                if not any(x0 <= t < x1 for x0, x1 in nghi):
                    b.them(t, 0.4, None, vel(cu, 36, 10) + 4 * (j % 2 == 0), "timp", "go", chua="Timpani5_Hit_v1")
    t = d["t0"] + 0.3
    while t < d["t1"] - 0.5:                         # clarinet 'gõ phím': 16 lên xuống trong khe giọng
        k = b.khe_sau(t)
        if k >= 0.45 and not any(x0 <= t < x1 for x0, x1 in nghi):
            for i in range(min(6, int(k / (beat / 4)) - 1)):
                b.them(t + i * beat / 4, beat * 0.2, LT.bac(7 + [0, 2, 1, 3, 2, 4][i], dieu), vel(cu, 52, 10), "cl_stac", "giai")
            t += k + 0.3
        else:
            t += 0.1


def tt_dang(b, d):
    """dâng (cao trào, dồn tới mốc lớn): pedal trầm + cello / violin rung cung đi lên + timpani vê to dần + chũm chọe vuốt tới đúng cuối đoạn. Điệu mặc định aeolian."""
    dieu = d.get("dieu", "aeolian"); t0, t1 = d["t0"], d["t1"]; L = t1 - t0; cu = d.get("cuong", 0.8)
    bao = [(0, 0.55), (L * 0.6, 0.7), (L, 1.0)]          # pedal đủ dày ngay đầu đoạn (đoạn dâng không lót mà không được hụt)
    b.them(t0, 2.0, None, vel(cu, 70, 10), "timp", "go", chua="Timpani1_Hit_v3")
    b.them(t0, 1.0, LT.CHU - 36 + 12, vel(cu, 74, 10), "cb_pizz", "bass")
    b.them(t0, L, LT.CHU - 24, vel(cu, 70, 10), "cb", "bass", vao=0.4, bao=bao, cat=L)
    hops = _hop_am_doan(b, t0, L / 4, 4, dieu, "dang", phach_o=1)
    truoc = None
    for i, (a, c, lop, r, g) in enumerate(hops):
        xp = LT.xep_hop_am(lop, truoc, (50 + 2 * i, 62 + 2 * i)); truoc = xp
        for p in xp:
            b.them(a, c - a + 0.05, p, vel(cu, 62 + 7 * i, 10), "vc_trem" if p < 60 else "vln_trem", "nen", vao=0.15, cat=c - a + 0.05)
    k = 8; st = (L * 0.5) / k; p = 72                 # violin đi lên nửa sau: rải nốt hợp âm đang ngân, mỗi nốt cao hơn nốt trước
    for j in range(k):
        t = t0 + L * 0.5 + j * st
        lop = max([h for h in b.hop if h[0] <= t + 0.01 < h[1]], key=lambda h: h[0])[2]
        p = next(q for q in range(p + 1, p + 13) if q % 12 in lop)
        b.them(t, st, p, vel(cu, 60 + 5 * j, 8), "vln", "giai", vao=0.05, cat=st)
    b.them(t0 + L * 0.35, L * 0.65, None, vel(cu, 70, 20), "timp_roll", "go", chua="Roll_v5", bao=[(0, 0.25), (L * 0.65, 1.0)], cat=L * 0.65)
    b.them(max(t0, t1 - 3.9), 4.0, None, vel(cu, 80, 20), "cym", "go", chua="cresc_4s", cat=min(3.9, L))


def tt_lanh(b, d):
    """lạnh (mất mát, sụp đổ, tĩnh): bè trầm giữ chủ âm + violin cao nhỏ vào chậm + ly thuỷ tinh + chuông rơi thưa. Điệu mặc định aeolian."""
    dieu = d.get("dieu", "aeolian"); cu = d.get("cuong", 0.4)
    t0, t1 = d["t0"], d["t1"]; L = t1 - t0
    hops = _hop_am_doan(b, t0, L / 2, 2, dieu, "lanh", phach_o=1)
    b.them(t0, L, LT.CHU - 24, vel(cu, 56, 14), "cb", "bass", vao=0.35)
    truoc = None
    for (a, c, lop, r, g) in hops:
        xp = LT.xep_hop_am(lop, truoc, (74, 84)); truoc = xp
        for p in xp[:2]:
            b.them(a, c - a + 0.04, p, vel(cu, 40, 12), "vln", "nen", vao=min(0.9, (c - a) * 0.5))
    b.them(t0 + 0.15, L, LT.bac(7, dieu) + 12 if d.get("ly_cao") else LT.bac(7, dieu), vel(cu, 52, 10), "glass", "mau", vao=0.5)
    t = t0 + 0.4 + b.rng.random() * 0.3
    while t < t1 - 0.3:
        lop = [h for h in b.hop if h[0] <= t < h[1]][-1][2]
        cand = [p for p in range(84, 100) if p % 12 in lop]
        b.them(t, 1.5, int(b.rng.choice(cand)), vel(cu, 44, 12) - (6 if b.noi(t) else 0), "glk", "mau")
        t += 0.75 + b.rng.random() * 0.9


def tt_am(b, d):
    """âm u (bí ẩn, tội ác, nguy hiểm): ostinato gảy 3+3+2 phrygian + bassoon ngắt trả lời ở khe giọng + clarinet trầm + ly lạnh. Luôn phrygian."""
    dieu = "phrygian"; cu = d.get("cuong", 0.5)
    bpm, n = khop_nhip(d["t0"], d["t1"], d.get("bpm", 100), chia=2); beat = 60 / bpm
    hops = _hop_am_doan(b, d["t0"], beat, n, dieu, "am")
    for oi, (a, c, lop, r, g) in enumerate(hops):
        rb = LT.CHU - 12 + (r - LT.CHU % 12) % 12
        if rb > LT.CHU - 5: rb -= 12
        nhan = [0, 3, 6] if oi % 2 == 0 else [0, 3, 5]
        for j in range(int(round((c - a) / (beat / 2)))):
            t = a + j * beat / 2; jj = j % 8
            if jj not in nhan and b.rng.random() < (0.55 if b.noi(t) else 0.3): continue
            p = rb + ([0, 7, 12, 1, 7, 0, 13, 7][jj] if jj in nhan else [0, 7, 12, 3, 7, 0, 10, 7][jj])
            if not LT.trong_dieu(p, dieu): p += 1
            b.them(t, beat * 0.35, p, vel(cu, 70 if jj in nhan else 50, 14), "vc_pizz" if p < 55 else "vla_pizz", "dem")
        b.them(a, c - a, rb - 12, vel(cu, 58, 12), "cb_pizz", "bass")
        xp = LT.xep_hop_am(lop, None, (50, 62))
        b.them(a, c - a + 0.02, xp[0], vel(cu, 42, 10), "cl", "nen", vao=0.3)
        ly = [q for q in range(75, 87) if q % 12 in lop]
        if ly: b.them(a, c - a + 0.02, ly[len(ly) // 2], vel(cu, 40, 8), "glass", "mau", vao=0.5)
    _giai_khe(b, d, dieu, beat, d.get("giai", "bn_stac"), cu)


def tt_xuong(b, d):
    """xuống (rơi, tụt dốc): bè trầm gảy đi xuống từng nửa cung mỗi phách + bassoon ngắt trả lời + timpani nhẹ đầu ô + ly lạnh nửa sau."""
    cu = d.get("cuong", 0.5)
    bpm, n = khop_nhip(d["t0"], d["t1"], d.get("bpm", 92), chia=1); beat = 60 / bpm
    p = LT.CHU - 12
    for j in range(n):
        t = d["t0"] + j * beat
        v = vel(cu, 74, 14) + (8 if j % 4 == 0 else 0) - j * 0.8
        b.them(t, beat * 0.8, p, v, "vc_pizz", "bass"); b.them(t, beat * 0.8, p - 12, v - 6, "cb_pizz", "bass")
        if j % 2 == 1:
            b.them(t + beat / 2, beat * 0.35, p + 7 if LT.trong_dieu(p + 7, "phrygian") else p + 6, vel(cu, 60, 12) - (8 if b.noi(t) else 0), "bn_stac", "dem")
        if j % 4 == 0:
            b.them(t, 1.2, None, vel(cu, 50, 14) + j, "timp", "go", chua="Timpani[12]_Hit")
        p -= 1
        b.hop.append((t, t + beat, [p % 12, (p + 3) % 12, (p + 7) % 12], "chromatic", p % 12))
    b.them(d["t0"] + (d["t1"] - d["t0"]) * 0.5, (d["t1"] - d["t0"]) * 0.5, LT.CHU + 13, vel(cu, 40, 8), "glass", "mau", vao=1.0)


def tt_ket(b, d):
    """kết ngắn (sau câu cuối): vòng kết về chủ âm (VI–VII–i giọng thứ · IV–V–I giọng trưởng) bằng dây + đàn hạc vuốt + chuông, ngân tới hết bài. Điệu mặc định aeolian."""
    dieu = d.get("dieu", "aeolian"); cu = d.get("cuong", 0.5); t0, t1 = d["t0"], d["t1"]; L = t1 - t0
    if dieu in ("ionian", "mixolydian", "lydian"): tt = [(3, None), (4, "M"), (0, None)]
    elif dieu == "phrygian": tt = [(5, None), (1, "M"), (0, None)]
    else: tt = [(5, None), (6, None), (0, None)]
    if L < 3.0: tt = tt[-2:] if L >= 1.6 else tt[-1:]
    k = len(tt); dau_cuoi = t0 + (L * 0.45 if k > 1 else 0)
    moc = [t0 + (dau_cuoi - t0) * i / max(1, k - 1) for i in range(k)] + [t1 + 1.0]
    truoc = None
    for i, (g, kk) in enumerate(tt):
        lop, r = LT.hop_am(g, dieu, kk); a, c = moc[i], moc[i + 1]
        b.hop.append((a, c, lop, dieu, r))
        xp = LT.xep_hop_am(lop, truoc, (55, 69)); truoc = xp
        for p, ins in zip(xp, ("vc", "vla", "vln")):
            b.them(a, c - a, p, vel(cu, 50 + 4 * i, 10), ins, "nen", vao=0.2 if i else 0.08)
        b.them(a, c - a, _goc_bass(r), vel(cu, 58, 10), "cb", "bass", vao=0.1)
        xs = sorted({LT.CHU - 12 + (x - LT.CHU) % 12 for x in lop} | {LT.CHU + (x - LT.CHU) % 12 for x in lop} | {LT.CHU + 12 + (x - LT.CHU) % 12 for x in lop})
        st = min(0.11, max(0.05, (min(c, t1) - a) / 10))
        for j, p in enumerate(xs):
            b.them(a + j * st, 2.0, p, vel(cu, 56, 12) + 2 * j, "harp_ct", "dem")
    b.them(dau_cuoi + 0.05, 3.0, LT.CHU + 24, vel(cu, 54, 10), "glk", "mau")
    b.them(dau_cuoi, 2.0, None, vel(cu, 52, 10), "timp", "go", chua="Timpani1_Hit")


def _giai_khe(b, d, dieu, beat, ins, cu, toi_da=3):
    """điền câu nhạc ngắn (2–4 nốt) vào khe giọng ≥ 0,5 s trong đoạn — nhạc 'trả lời' câu nói."""
    t = d["t0"] + 0.2; dem = 0
    while t < d["t1"] - 0.4 and dem < toi_da:
        k = b.khe_sau(t)
        if k >= 0.5 and not any(x["vai"] == "giai" and abs(x["t"] - t) < 1.0 for x in b.nots):
            mau = [[4, 5, 4], [0, 4, 5, 4], [7, 5, 4], [2, 3, 4]][int(b.rng.integers(4))]
            st = beat / 2
            for i, dg in enumerate(mau):
                if t + i * st > t + k - 0.1: break
                p = LT.bac(dg + 7, dieu); tt_ = t + i * st
                h = [x for x in b.hop if x[0] <= tt_ < x[1]]
                if h:
                    lop = max(h, key=lambda x: x[0])[2]
                    if p % 12 not in lop:
                        for dd in (1, -1, 2, -2):
                            if (p + dd) % 12 in lop: p += dd; break
                dd_ = st * (1.6 if i == len(mau) - 1 else 0.9)
                nx = [x[0] for x in b.hop if tt_ + 0.05 < x[0] < tt_ + dd_]
                if nx: dd_ = max(0.12, min(nx) - tt_ - 0.03)
                b.them(tt_, dd_, p, vel(cu, 66, 14) + (8 if i == len(mau) - 1 else 0), ins, "giai")
            dem += 1; t += k + 0.3
        else:
            t += 0.1


LOT_KHUC = 5.0       # giây tối đa 1 lần kéo cung của lớp lót (mẫu dây CC0 ngắn nhất ~6,2 s — nốt dài hơn mẫu sẽ tắt giữa chừng → hụt)


def lot_san_db(cu):
    """SÀN của lớp lót so với mức cả đoạn (dB): lot_cuong 0,3 → −12,5 · 0,45 → −8,9 · 0,5 → −8 · 0,75 → −4,5 · 1 → −2."""
    return 20 * math.log10(max(0.05, float(cu))) - 2.0


def _lot_day(b, d):
    """LỚP LÓT DÀY LIỀN (luật T1: nhạc là lớp dày liền sát dưới giọng, không thưa ngắt quãng).
    Bè dây giữ hợp âm của chính đoạn suốt đoạn, nối liền giữa các ô — ô "lot": true; "lot_cuong" đặt SÀN độ to của lớp lót
    so với cả đoạn (lot_san_db) — máy chơi (choi) tự nâng lớp lót lên sàn nếu nó chìm dưới các bè khác (vd đoạn tich_tac toàn nốt ngắt).
    Hợp âm dài hơn LOT_KHUC giây thì kéo cung lại (gối 0,4 s) để mẫu tiếng không hết giữa chừng."""
    cu = d.get("lot_cuong", d.get("cuong", 0.5)); truoc = None
    o = [h for h in b.hop if h[1] > d["t0"] + 0.05 and h[0] < d["t1"] - 0.05]
    if not o: o = [(d["t0"], d["t1"], LT.hop_am(0, d.get("dieu", "aeolian"))[0], d.get("dieu", "aeolian"), LT.CHU % 12)]
    def keo(a, dai, p, v, ins, vai, vao):
        k = max(1, int(math.ceil((dai - 0.4) / LOT_KHUC)))       # số lần kéo cung
        st = dai / k
        for j in range(k):
            dj = st + (0.4 if j < k - 1 else 0.0)
            n = b.them(a + j * st, dj, p, v, ins, vai, vao=vao if j == 0 else 0.0)   # kéo cung lại: mẫu dây tự lên ~0,5 s, gối 0,4 s
            if n is not None: n["lot"] = True
    for k, (a, c, lop, dieu, r) in enumerate(o):
        a, c = max(a, d["t0"]), min(c, d["t1"])
        ngan = 0.25 if k == len(o) - 1 else 0.03        # chỉ ngân quá ở hợp âm cuối đoạn — ngân đè hợp âm mới = bè va (máy soát mục 4)
        xp = LT.xep_hop_am(lop, truoc, (52, 67)); truoc = xp
        # hợp âm sau trong đoạn: vào sớm 0,05 s (gối < 0,15 s nên không thành bè va), không thêm lên dần (mẫu dây tự lên ~0,5 s) → không lõm ở chỗ đổi hợp âm
        sm, vao0 = (0.0, min(0.5, (c - a) * 0.3)) if k == 0 else (0.05, 0.0)
        for p, ins in zip(xp[:3], ("vc", "vla", "vla")):
            keo(a - sm, c - a + ngan + sm, p, vel(cu, 52, 8), ins, "nen", vao0)
        keo(a - sm, c - a + ngan + sm, LT.CHU - 24 + (r - LT.CHU % 12) % 12, vel(cu, 50, 8), "cb", "bass", 0.3 if k == 0 else 0.0)
    b.lot_san[b.nhom] = lot_san_db(cu)


KIEU_DOAN = {"tomo": tt_tomo, "ke": tt_ke, "tich_tac": tt_tich_tac, "dang": tt_dang, "lanh": tt_lanh, "am": tt_am, "xuong": tt_xuong, "ket": tt_ket}
TEN_CU = {"vp": "tich_tac"}                         # tên kiểu đoạn của bảng nhạc cũ
DIEU_MAC_DINH = {"tomo": "dorian", "ke": "aeolian", "tich_tac": "phrygian", "dang": "aeolian", "lanh": "aeolian", "am": "phrygian", "xuong": "phrygian", "ket": "aeolian"}
MUC = {"tomo": -0.5, "ke": 0.0, "tich_tac": -1.5, "dang": -1.0, "lanh": -3.0, "am": -1.5, "xuong": -1.0, "ket": 0.0}   # mức từng kiểu (dB)
MUC_GOC = -24.0      # dBFS RMS đích của 1 nhóm mức 0 (trước khi trộn — máy trộn đặt lại mức nhạc so giọng)
GUI = {"nen": 0.32, "dem": 0.26, "bass": 0.3, "giai": 0.24, "mau": 0.4, "go": 0.18}


# ------------------------------------------------------------------ nhấn nhá (người chơi thật)
def chan_theo_hop(b):
    """đàn gảy / chuông được ngân hết hợp âm rồi CHẶN đúng lúc đổi hợp âm — không để nốt hợp âm cũ ngân đè hợp âm mới."""
    import bisect
    moc = sorted({h[0] for h in b.hop} | {h[1] for h in b.hop})
    for n in b.nots:
        if n.get("p") is None or ten_kieu(n["ins"]) not in ("ngan", "go") or n["dur"] < 0.25: continue
        i = bisect.bisect_right(moc, n["luoi"] + 0.02)
        if i < len(moc): n["dur"] = max(0.2, moc[i] - n["luoi"] - 0.04)


def ranh_sach(b):
    """RANH ĐOẠN SẠCH: nốt đoạn cũ không ngân lấn sang đoạn mới (chặn ở ranh + 80 ms), hợp âm đầu đoạn mới vào nhanh (≤ 0,08 s)."""
    if not b.ranh_sach: return
    rd = {f"d{i}": (d["t0"], d["t1"]) for i, d in enumerate(b.doan)}
    for n in b.nots:
        r = rd.get(n.get("nhom"))
        if not r: continue
        t0, t1 = r
        if n["t"] + n["dur"] > t1 + 0.08 and n["t"] < t1: n["dur"] = max(0.06, t1 + 0.08 - n["t"]); n["cat"] = min(n.get("cat") or 1e9, n["dur"])
        if n["t"] - t0 < 0.2 and (n.get("vao") or 0) > 0.08: n["vao"] = 0.08


def nen_mong(b):
    """DƯỚI GIỌNG NỀN MỎNG: hợp âm nền ≥ 3 bè mà ≥ 70 % thời gian nằm dưới câu nói → bỏ bè giữa; đàn rải trong dải giọng nhỏ đi 4."""
    if not b.giong: return
    def phan_noi(t, d):
        if d <= 0: return 0.0
        k = int(max(1, d / 0.05)); return sum(1 for j in range(k) if b.noi(t + (j + 0.5) * d / k)) / k
    nhom = {}
    for n in b.nots:
        if n["vai"] == "nen" and n.get("p") is not None: nhom.setdefault((round(n["t"], 2), n["nhom"]), []).append(n)
    bo = set()
    for ds in nhom.values():
        if len(ds) >= 3 and phan_noi(ds[0]["t"], ds[0]["dur"]) >= 0.7:
            ds = sorted(ds, key=lambda n: n["p"]); bo.add(id(ds[len(ds) // 2]))
    b.nots = [n for n in b.nots if id(n) not in bo]
    for n in b.nots:
        if n["vai"] == "dem" and n.get("p") is not None and 52 <= n["p"] <= 76 and b.noi(n["t"]): n["v"] -= 4


def nhan_nha(b):
    R = np.random.default_rng(b.seed + 99)
    gs = sorted([n for n in b.nots if n["vai"] == "giai"], key=lambda n: n["t"])
    cau = []
    for n in gs:
        if not cau or n["t"] - cau[-1][-1]["t"] > 0.8: cau.append([n])
        else: cau[-1].append(n)
    for c in cau:
        for i, n in enumerate(c):
            x = i / max(1, len(c) - 1)
            n["v"] += 7 * math.sin(math.pi * min(1, x * 1.15)) - 2
            if i == len(c) - 1 and len(c) > 2: n["dur"] *= 1.08
    for n in b.nots:
        sd, tre = TAY.get(ten_kieu(n["ins"]), (8, 0))
        n["t"] = max(0.0, n["t"] + (R.normal(0, sd) + tre) / 1000)
        n["v"] = float(np.clip(n["v"] + R.normal(0, 4.5), 8, 124))
        if n["vai"] == "giai" and b.noi(n["t"]): n["v"] -= 9


# ------------------------------------------------------------------ NGUỒN TIẾNG: CC0 (nếu có) hoặc tổng hợp bằng code
class Nguon:
    """che_do: tu-dong (CC0 nếu tìm thấy, không thì code) · cc0 (bắt buộc CC0) · code (luôn tổng hợp).
    Ở chế độ CC0, nhạc cụ nào bộ không có (vd trống nhẹ hat / kick) thì nốt đó vẫn tổng hợp bằng code."""
    def __init__(self, che_do="tu-dong", seed=7):
        self.th = TH.TongHop(seed); self.cc = None; self.goc = None; self.cach = "ép --tieng code" if che_do == "code" else ""; self.dung = {}
        if che_do in ("tu-dong", "cc0"):
            import bo_tieng as BT
            self.goc, self.cach = BT.tim_bo()
            if self.goc: self.cc = BT.BoTieng(self.goc)
            elif che_do == "cc0":
                raise SystemExit(f"--tieng cc0 nhưng không thấy bộ tiếng ({self.cach}). Đặt biến BO_TIENG_NHAC=<thư mục chứa vsco2ce + vcsl> — xem BAN-NHAC.md")

    def not_(self, ins, *a, **k):
        src = self.dung.get(ins)
        if src is None:
            src = "cc0" if (self.cc is not None and self.cc.co(ins)) else "code"; self.dung[ins] = src
        return (self.cc if src == "cc0" else self.th).not_(ins, *a, **k)

    def mo_ta(self):
        if self.cc is None: return f"tổng hợp bằng code ({self.cach})"
        code = sorted(k for k, v in self.dung.items() if v == "code")
        return f"bộ CC0 {self.goc} ({self.cach})" + (f" · tổng hợp bằng code cho: {', '.join(code)}" if code else "")


# ------------------------------------------------------------------ chơi
def ir_vang(dai, toi, tre, seed):
    """đáp ứng xung vang stereo (phòng / hang): ồn tắt dần, đuôi tối dần, phản xạ sớm thưa."""
    from scipy.signal import lfilter
    n = int(dai * SR); t = np.arange(n) / SR
    R = np.random.default_rng(seed)
    ir = np.zeros((n, 2), np.float32)
    for ch in range(2):
        x = R.standard_normal(n) * np.exp(-6.9 * t / dai)
        y = np.zeros(n); zi = np.zeros(1)
        a = 0.15 + (toi - 0.15) * np.minimum(1, t / dai)          # lọc 1 cực, tối dần theo thời gian (theo khối 256 mẫu)
        for i in range(0, n, 256):
            aa = a[i]; y[i:i + 256], zi = lfilter([1 - aa], [1, -aa], x[i:i + 256], zi=zi)
        k = int(tre * SR); y[:k] = 0
        for _ in range(7):
            q = k + int(R.random() * 0.06 * SR); y[q] += R.choice([-1, 1]) * (0.5 + R.random() * 0.5) * 3
        ir[:, ch] = y
    ir /= np.sqrt((ir ** 2).sum(0, keepdims=True)) + 1e-9
    return ir


def chap(x, ir):
    N = 1 << int(math.ceil(math.log2(len(x) + len(ir))))
    out = np.zeros((len(x) + len(ir), 2), np.float32)
    for ch in range(2):
        out[:, ch] = np.fft.irfft(np.fft.rfft(x[:, ch], N) * np.fft.rfft(ir[:, ch], N), N)[: len(x) + len(ir)]
    return out


def choi(b, bus_doan=None, nguon=None):
    """→ mảng stereo 48 kHz dài đúng b.dai. bus_doan: [(t0, t1, 'phong'|'hang'|'kho')] — mỗi đoạn gửi vang đâu."""
    B = nguon or Nguon()
    N = int((b.dai + 4) * SR)
    bus_doan = bus_doan or [(0, b.dai + 10, "phong")]
    rec, khoang = [], {}
    for i, n in enumerate(sorted(b.nots, key=lambda n: n["t"])):
        y = B.not_(n["ins"], n["p"], n["dur"], n["v"], seed=i, chua=n.get("chua"), vao=n.get("vao", 0.0), bao=n.get("bao"), cat=n.get("cat"))
        a = int(n["t"] * SR); e = min(N, a + len(y))
        if e <= a: continue
        k = n.get("nhom", "chung"); rec.append((k, a, e, y, n))
        s = khoang.get(k); khoang[k] = (min(s[0], a), max(s[1], e)) if s else (a, e)
    nhoms = {k: [np.zeros((e0 - a0, 2), np.float32), {}, a0, e0] for k, (a0, e0) in khoang.items()}
    lots = {}                                                       # lớp lót tách riêng để đặt SÀN (lot_san_db) rồi mới gộp vào nhóm
    for k, a, e, y, n in rec:
        g = nhoms[k]; o = g[2]
        if n.get("lot") and k in b.lot_san:
            if k not in lots: lots[k] = [np.zeros_like(g[0]), {}]
            g = [lots[k][0], lots[k][1], g[2], g[3]]
        g[0][a - o:e - o] += y[: e - a]
        bus = next((bb for (x0, x1, bb) in bus_doan if x0 <= n["t"] < x1), "phong")
        if bus == "kho": continue
        if bus not in g[1]: g[1][bus] = np.zeros((g[3] - g[2], 2), np.float32)
        g[1][bus][a - o:e - o] += y[: e - a] * GUI.get(n["vai"], 0.25)
    del rec
    h = int(0.1 * SR)
    def muc_song(x):                                                # dB trung bình năng lượng các khung 0,1 s trong 30 dB của khung to nhất
        m = x.mean(1); nn = max(1, len(m) // h)
        fr = 10 * np.log10(np.mean(m[: nn * h].reshape(nn, h) ** 2, 1) + 1e-12)
        song = fr[fr > fr.max() - 30]
        return float(10 * np.log10(np.mean(10 ** (song / 10)))) if len(song) else -120.0
    for k, (ld, ls) in lots.items():                               # SÀN LỚP LÓT: lót chìm quá sâu dưới các bè khác (đoạn nốt ngắt) → nâng lót lên sàn
        g = nhoms[k]
        nang = max(0.0, min(15.0, b.lot_san[k] - (muc_song(ld) - muc_song(g[0] + ld))))
        gl = 10 ** (nang / 20); b.lot_nang[k] = round(nang, 1)
        g[0] += ld * gl
        for bus, sv in ls.items():
            if bus not in g[1]: g[1][bus] = np.zeros_like(g[0])
            g[1][bus] += sv * gl
    del lots
    kho = np.zeros((N, 2), np.float32); gui = {"phong": np.zeros((N, 2), np.float32), "hang": np.zeros((N, 2), np.float32)}
    b.muc_do = {}
    noi_k = np.array([b.noi((i + 0.5) * 0.1) for i in range(N // h + 1)]) if b.giong else None
    for k, (dry, sends, a, e) in nhoms.items():
        m = dry.mean(1); nn = max(1, len(m) // h)
        fr = 10 * np.log10(np.mean(m[: nn * h].reshape(nn, h) ** 2, 1) + 1e-12)
        song = fr[fr > fr.max() - 30]
        do = float(10 * np.log10(np.mean(10 ** (song / 10)))) if len(song) else -60.0
        dich = MUC_GOC + b.muc.get(k, 0.0)
        if noi_k is not None and k.startswith("d"):             # đoạn có lời → mức đặt theo phần DƯỚI GIỌNG (giữ "muc" riêng của đoạn)
            i0 = a // h; dn = noi_k[i0:i0 + nn][:len(fr)]
            fd = fr[:len(dn)][dn & (fr[:len(dn)] > fr.max() - 30)]
            if len(fd) >= 10: do = float(10 * np.log10(np.mean(10 ** (fd / 10)))); dich = MUC_GOC + b.muc_rieng.get(k, 0.0)
        gk = 10 ** ((dich - do) / 20); b.muc_do[k] = (round(do, 1), round(dich, 1))
        kho[a:e] += dry * gk
        for bus, sv in sends.items(): gui[bus][a:e] += sv * gk
    out = kho.copy()
    if np.abs(gui["phong"]).max() > 0: out += 0.55 * chap(gui["phong"], ir_vang(1.9, 0.55, 0.018, 3))[:N]
    if np.abs(gui["hang"]).max() > 0: out += 0.75 * chap(gui["hang"], ir_vang(3.6, 0.78, 0.04, 4))[:N]
    out = nhuong_va_can(b, out)
    g = np.ones(N, np.float32); f = int(0.04 * SR)                # im nhạc: cắt cứng (mép 40 ms) — cả vang
    for (a, c) in b.im:
        ia, ic = int(a * SR), int(c * SR)
        g[ia:ic] = 0; g[max(0, ia - f):ia] = np.minimum(g[max(0, ia - f):ia], np.linspace(1, 0, ia - max(0, ia - f)))
        g[ic:ic + f] = np.minimum(g[ic:ic + f], np.linspace(0, 1, len(g[ic:ic + f])))
    out *= g[:, None]
    from scipy.signal import butter, sosfilt
    out = sosfilt(butter(2, 30, "highpass", fs=SR, output="sos"), out, axis=0).astype(np.float32)   # lọc rền dưới 30 Hz
    out = out[: int(round(b.dai * SR))]
    k = min(len(out), int(0.6 * SR)); out[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.2
    pk = np.abs(out).max() + 1e-9
    return (out / pk * 0.89).astype(np.float32)                    # đỉnh −1 dBFS (máy trộn đặt lại mức so giọng)


def nhuong_va_can(b, out):
    """(1) NHƯỜNG DẢI CHỮ: lúc đang nói, dải 300 Hz–3 kHz của nhạc hạ nhuong_db (vào 80 ms, nhả 250 ms).
    (2) TỰ CÂN THEO GIỌNG: nhạc dưới từng câu cách giọng câu đó đúng bằng trung vị cả bài (±1,5 dB, sửa tối đa 6 dB)."""
    if not b.giong: return out
    from scipy.signal import butter, sosfilt
    from scipy.ndimage import uniform_filter1d
    N = len(out); h = int(0.1 * SR); n = N // h
    noi = np.array([b.noi((i + 0.5) * 0.1) for i in range(n)], bool)
    dai_chu = sosfilt(butter(2, [300, 3000], "bandpass", fs=SR, output="sos"), out, axis=0).astype(np.float32)
    env = np.repeat(noi.astype(np.float32), h); env = np.concatenate([env, np.zeros(N - len(env), np.float32)])
    env = uniform_filter1d(env, int(0.16 * SR))
    out = out - dai_chu * (1 - 10 ** (-b.nhuong_db / 20)) * env[:, None]
    if not b.can: return out
    gv = None
    if b.giong_wav is not None:
        g = b.giong_wav[:N]; g = np.concatenate([g, np.zeros(max(0, N - len(g)), np.float32)])
        gv = 10 * np.log10(np.mean(g[: n * h].reshape(n, h) ** 2, 1) + 1e-12)
    md = 10 * np.log10(np.mean(out[: n * h].mean(1).reshape(n, h) ** 2, 1) + 1e-12)
    if gv is not None: noi = gv > np.percentile(gv, 95) - 22
    cau = []; i = 0
    while i < n:
        if noi[i]:
            j = i
            while j < n and (noi[j] or (j + 3 < n and noi[j + 1:j + 4].any())): j += 1
            if j - i >= 6: cau.append((i, j))
            i = j
        else: i += 1
    if not cau: return out
    lech = np.array([float(np.median(md[a:c]) - (np.median(gv[a:c]) if gv is not None else 0.0)) for a, c in cau])
    # giữ "muc" riêng của đoạn (vd rút −4 dB khi trích dẫn): câu nằm trong đoạn đó được cân về trung vị + muc, không bị kéo ngược lên
    def muc_tai(t):
        for i, d in enumerate(b.doan):
            if d["t0"] <= t < d["t1"]: return getattr(b, "muc_rieng", {}).get(f"d{i}", 0.0)
        return 0.0
    lech = lech - np.array([muc_tai((a + c) / 2 * 0.1) for a, c in cau])
    dich = float(np.median(lech)); gk = np.zeros(n, np.float32); b.can_cau = []
    for (a, c), l in zip(cau, lech):
        d = l - dich
        sua = 0.0 if abs(d) <= 1.5 else -float(np.clip(d - np.sign(d) * 1.0, -6, 6))
        gk[a:c] = sua; b.can_cau.append((round(a * 0.1, 1), round(sua, 1)))
    gk = uniform_filter1d(gk, 3)
    gs = np.repeat(10 ** (gk / 20), h); gs = np.concatenate([gs, np.full(N - len(gs), gs[-1] if len(gs) else 1.0, np.float32)])
    gs = uniform_filter1d(gs, int(0.2 * SR))
    return (out * gs[:, None]).astype(np.float32)


def ghi_not(b, ra_json, ra_mid, them=None):
    d = dict(dai=b.dai, nots=b.nots, im=b.im, doan=b.doan, hop=[(a, c, list(map(int, l)), di, int(r)) for (a, c, l, di, r) in b.hop])
    if them: d.update(them)
    json.dump(d, open(ra_json, "w", encoding="utf-8"), ensure_ascii=False)
    MIDI.ghi(ra_mid, b.nots)


# ------------------------------------------------------------------ đọc bảng nhạc
MOC_RE = re.compile(r"(S\d+[A-Za-z]?|the\d+|loi\d+|cuoi)(?:\.([A-Za-z0-9_]+))?([+-]\d+(?:\.\d+)?)?")


def gio(v, ctx):
    """mốc → giây. Dạng: số giây · 'S04' (đầu cảnh) · 'S04.het' (cuối cảnh) · 'S04.<mốc ev>' · 'the2' / 'the2.het' (thẻ chương thứ 2)
    · 'loi16' / 'loi16.het' (câu giọng i=16 bắt đầu / dứt) · 'cuoi' (hết bài) · thêm '+0.3' / '-1.5'."""
    if isinstance(v, (int, float)): return float(v)
    s = str(v).strip().replace(" ", "")
    m = MOC_RE.fullmatch(s)
    if not m: raise SystemExit(f"mốc '{v}' không đọc được (xem BAN-NHAC.md mục Mốc)")
    goc, phu, cong = m.group(1), m.group(2), float(m.group(3) or 0)
    if goc == "cuoi":
        if phu: raise SystemExit(f"mốc '{v}': 'cuoi' không có phần '.{phu}'")
        return ctx["dai"] + cong
    if goc.startswith("loi"):
        L = {int(x.get("i", k)): x for k, x in enumerate(ctx["loi"])}
        i = int(goc[3:])
        if i not in L: raise SystemExit(f"mốc '{v}': không có câu giọng i={i} trong lines-timed.json")
        return float(L[i]["ket_thuc" if phu == "het" else "bat_dau"]) + cong
    if goc.startswith("the"):
        the = [s_ for s_ in sorted(ctx["shots"].values(), key=lambda x: x["t0"]) if la_the_chuong(s_)]
        i = int(goc[3:])
        if not 1 <= i <= len(the): raise SystemExit(f"mốc '{v}': chỉ có {len(the)} thẻ chương trong shots.json")
        sh = the[i - 1]
    else:
        if goc not in ctx["shots"]: raise SystemExit(f"mốc '{v}': không có cảnh {goc} trong shots.json")
        sh = ctx["shots"][goc]
    if not phu: t = sh["t0"]
    elif phu == "het": t = sh["t1"]
    else:
        if phu not in (sh.get("ev") or {}): raise SystemExit(f"mốc '{v}': cảnh {sh['id']} không có mốc ev '{phu}'")
        t = float(sh["ev"][phu])
    return float(t) + cong


def la_the_chuong(s):
    """cảnh là thẻ chương: shots.json có "chuong": true (canh.json "chuong": true)."""
    return bool(s.get("chuong"))


def soan_ban(C, shots=None, giong=None, dai=None, loi=None):
    """bảng nhạc (dict) → (Bai đã soạn, danh sách vang theo đoạn). shots / giong có thể rỗng (nhạc rời)."""
    shots = shots or {}; giong = giong or []; loi = loi or []
    LT.dat_chu(C.get("chu"))
    dai = float(dai or C.get("dai") or (max(s["t1"] for s in shots.values()) if shots else 0))
    if dai <= 0: raise SystemExit("không biết bài dài bao nhiêu: cần shots.json hoặc khoá \"dai\" trong bảng nhạc")
    ctx = dict(shots=shots, loi=loi, dai=dai)
    b = Bai(dai, giong, seed=int(C.get("hat", 11)))
    b.nhip_hoa = int(C.get("nhip_hoa", 4)); b.nhuong_db = float(C.get("nhuong_db", 3.0)); b.can = bool(C.get("can_giong", True))
    b.ranh_sach = bool(C.get("ranh_sach", True)); b.muc_rieng = {}
    ds = [x for x in C["doan"] if isinstance(x, dict)]; bus = []
    for i, d in enumerate(ds):
        d = {k: v for k, v in d.items() if not k.startswith("_")}
        kieu = TEN_CU.get(d["kieu"], d["kieu"])
        if kieu != "nghi" and kieu not in KIEU_DOAN: raise SystemExit(f"đoạn {i}: kiểu '{d['kieu']}' chưa có — gõ `soan_nhac.py kieu`")
        d["t0"] = gio(d["tu"], ctx)
        d["t1"] = gio(d["den"], ctx) if "den" in d else (gio(ds[i + 1]["tu"], ctx) if i + 1 < len(ds) else dai)
        d["t1"] = min(d["t1"], dai)
        if d["t1"] - d["t0"] < 0.3: raise SystemExit(f"đoạn {i} ({d['tu']} → {d.get('den')}) ngắn hơn 0,3 s hoặc ngược chiều")
        vang = d.get("vang") or VANG_CU.get(d.get("coi", ""), "phong")
        b.doan.append(dict(t0=d["t0"], t1=d["t1"], kieu=kieu, vang=vang, ghi=d.get("ghi", "")))
        bus.append((d["t0"], d["t1"], vang))
        if kieu == "nghi": continue
        b.nhom = f"d{i}"; b.muc[b.nhom] = float(d.get("muc", MUC.get(kieu, 0.0))); b.muc_rieng[b.nhom] = float(d.get("muc", 0.0))
        KIEU_DOAN[kieu](b, d)
        if d.get("lot"): _lot_day(b, d)
    for j, x in enumerate(C.get("diem", [])):
        if not isinstance(x, dict) or x.get("loai") != "im":
            if isinstance(x, dict): raise SystemExit(f"điểm {j}: loại '{x.get('loai')}' chưa có (lớp máy chỉ có 'im')")
            continue
        b.im.append((gio(x["t"], ctx), gio(x["den"], ctx)))
    b.nots = [n for n in b.nots if not any(a <= n["t"] < c for a, c in b.im)]   # nốt bắt đầu trong khoảng im: bỏ
    ranh_sach(b); chan_theo_hop(b); nen_mong(b); nhan_nha(b)
    return b, bus


def doc_du_an(DA):
    ps = os.path.join(DA, "out", "shots.json"); pl = os.path.join(DA, "audio", "lines-timed.json")
    if not os.path.exists(ps): raise SystemExit(f"thiếu {ps} — chạy: python -I may/cong-cu/shots_json.py <du-an>")
    if not os.path.exists(pl): raise SystemExit(f"thiếu {pl} — chạy: python -I may/cong-cu/moc_chu.py <du-an>")
    shots = {s["id"]: s for s in json.load(open(ps, encoding="utf-8"))}
    loi = json.load(open(pl, encoding="utf-8"))
    return shots, loi


def soan_du_an(DA, ban=None, ra=None, che_do="tu-dong", can=True):
    ban = ban or os.path.join(DA, "nhac", "ban-nhac.json")
    if not os.path.exists(ban):
        raise SystemExit(f"thiếu bảng nhạc {ban}\n  → lập bảng nháp: python -I may/cong-cu/nhac/soan_nhac.py lap {DA}\n  → hoặc chép may/cong-cu/nhac/ban-nhac.mau.json rồi sửa")
    C = json.load(open(ban, encoding="utf-8"))
    shots, loi = doc_du_an(DA)
    giong = [(x["bat_dau"], x["ket_thuc"]) for x in loi]
    b, bus = soan_ban(C, shots, giong, loi=loi)
    if not can: b.can = False
    vw = os.path.join(DA, "audio", "voice.wav")
    if can and os.path.exists(vw): b.giong_wav = am.doc(vw, SR, 1)
    ng = Nguon(che_do, seed=int(C.get("hat", 11)))
    x = choi(b, bus, ng)
    if getattr(b, "can_cau", None): print("  tự cân theo giọng (câu: dB sửa):", " · ".join(f"{t}s {g:+}" for t, g in b.can_cau if g) or "không câu nào phải sửa")
    ra = ra or os.path.join(DA, "out", "nhac-nen.wav")
    am.ghi(ra, x)
    os.makedirs(os.path.join(DA, "nhac"), exist_ok=True)
    ghi_not(b, os.path.join(DA, "nhac", "not.json"), os.path.join(DA, "nhac", "nhac-tu-soan.mid"),
            them=dict(giong=giong, canh=[dict(id=k, t0=s["t0"], t1=s["t1"]) for k, s in shots.items()], tieng=ng.mo_ta()))
    print("  tiếng:", ng.mo_ta())
    print("  đoạn:", " · ".join(f"{d['kieu']} {d['t0']:.2f}–{d['t1']:.2f}" for d in b.doan), "· im:", " · ".join(f"{a:.2f}–{c:.2f}" for a, c in b.im) or "không")
    print("  mức nhóm (đo → đích dBFS):", " · ".join(f"{k} {v[0]}→{v[1]}" for k, v in b.muc_do.items()))
    if b.lot_nang: print("  lớp lót nâng lên sàn (dB):", " · ".join(f"{k} +{v}" for k, v in b.lot_nang.items()))
    print(f"→ {ra} · {len(x) / SR:.3f} s · {len(b.nots)} nốt · {len(b.doan)} đoạn · im {sum(c - a for a, c in b.im):.2f} s")
    return ra


def soan_roi(ban, ra, che_do="tu-dong"):
    C = json.load(open(ban, encoding="utf-8"))
    b, bus = soan_ban(C)
    ng = Nguon(che_do, seed=int(C.get("hat", 11)))
    x = choi(b, bus, ng); am.ghi(ra, x)
    base = os.path.splitext(ra)[0]; ghi_not(b, base + ".not.json", base + ".mid")
    print("  tiếng:", ng.mo_ta()); print(f"→ {ra} · {b.dai:.1f} s · {len(b.nots)} nốt")


# ------------------------------------------------------------------ lập bảng nháp
def lap_ban(DA, ra=None, ghi_de=False):
    shots, loi = doc_du_an(DA)
    S = sorted(shots.values(), key=lambda s: s["t0"]); dai = S[-1]["t1"]
    the = [s for s in S if la_the_chuong(s)]
    if not the: print("  (không thấy thẻ chương nào — canh.json chưa đánh \"chuong\": true · bảng nháp sẽ không có chỗ im)")
    cau_trich = [x for x in loi if re.search(r"once said|famously said|in the words of|từng nói|có câu|\"|“", x.get("text", ""), re.I)]
    het_loi = max(x["ket_thuc"] for x in loi) if loi else dai
    t_trich = cau_trich[-1]["bat_dau"] if cau_trich and cau_trich[-1]["bat_dau"] > dai * 0.6 else None
    t_ket = min(dai - 1.6, max(het_loi + 0.1, dai - 12)) if dai > 8 else None
    xoay = ["ke", "tich_tac", "lanh", "am", "ke", "dang"]
    doan, diem = [], []
    moc = [0.0] + [x for s in the for x in (s["t0"], s["t1"])] + [dai]
    for k in range(0, len(moc), 2):
        a, c = moc[k], moc[k + 1]
        if c - a < 0.3: continue
        # chia chương dài (> 50 s) ở ranh cảnh gần mỗi ~35 s (luật T3: mỗi 22–55 s 1 màu mới)
        cat = [a]
        while c - cat[-1] > 50:
            muc = cat[-1] + 35
            r = min((s["t0"] for s in S if cat[-1] + 22 < s["t0"] < c - 15), key=lambda x: abs(x - muc), default=None)
            if r is None: break
            cat.append(r)
        cat.append(c)
        for j in range(len(cat) - 1):
            x0, x1 = cat[j], cat[j + 1]
            kieu = "tomo" if not doan else xoay[(len(doan) - 1) % len(xoay)]
            doan.append({"tu": round(x0, 2), "den": round(x1, 2), "kieu": kieu, "cuong": 0.5, "lot": kieu != "dang", "lot_cuong": 0.45,
                         "ghi": "móc" if not doan else "đoạn kể"})
    for s in the: diem.append({"t": s["id"], "loai": "im", "den": s["id"] + ".het", "_ghi": "lặng ở thẻ chương"})
    # đuôi: rút ở câu trích → kết
    def cat_doan_tai(t, moi):
        for i, d in enumerate(doan):
            if d["tu"] + 0.3 < t < d["den"] - 0.3:
                d2 = {"tu": round(t, 2), "den": d["den"], **moi}; d["den"] = round(t, 2); doan.insert(i + 1, d2); return True
        return False
    if t_trich: cat_doan_tai(t_trich, {"kieu": "lanh", "cuong": 0.35, "lot": True, "lot_cuong": 0.35, "muc": -4, "ghi": "câu trích: nhạc rút mỏng (vẫn liền)"})
    if t_ket and (not t_trich or t_ket > t_trich + 0.5): cat_doan_tai(t_ket, {"kieu": "ket", "cuong": 0.5, "lot": False, "ghi": "nhạc kết ngắn"})
    for d in doan:
        if d["kieu"] == "dang": d.pop("lot_cuong", None)
    C = {"_ghi": "BẢNG NHÁP do `soan_nhac.py lap` lập từ shots.json + lines-timed.json — đọc lại, sửa kiểu / mốc theo chuyện rồi mới soạn. Định dạng: may/cong-cu/nhac/BAN-NHAC.md",
         "hat": 23, "nhip_hoa": 4, "ranh_sach": True, "can_giong": True, "doan": doan, "diem": diem}
    ra = ra or os.path.join(DA, "nhac", "ban-nhac.json")
    if os.path.exists(ra) and not ghi_de: raise SystemExit(f"{ra} đã có — thêm --ghi-de để đè, hoặc --ra <tệp khác>")
    os.makedirs(os.path.dirname(os.path.abspath(ra)), exist_ok=True)
    with open(ra, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f' {json.dumps(k, ensure_ascii=False)}: ' + (
            "[\n" + ",\n".join("  " + json.dumps(x, ensure_ascii=False) for x in v) + "\n ]" if isinstance(v, list) else json.dumps(v, ensure_ascii=False))
            for k, v in C.items()) + "\n}\n")
    print(f"→ {ra} · {len(doan)} đoạn · {len(diem)} chỗ im" + (f" · câu trích từ {t_trich:.2f} s" if t_trich else " · không thấy câu trích"))
    for d in doan: print(f"   {d['tu']:7.2f} → {d['den']:7.2f}  {d['kieu']:9s} {d.get('ghi', '')}")
    return ra


def main():
    a = sys.argv[1:]
    if not a: print(__doc__); return
    def lay(k, d=None):
        return a[a.index(k) + 1] if k in a else d
    che_do = lay("--tieng", "tu-dong")
    if che_do not in ("tu-dong", "cc0", "code"): raise SystemExit("--tieng: tu-dong | cc0 | code")
    if a[0] == "soan":
        if len(a) < 2 or a[1].startswith("--"): raise SystemExit("dùng: soan_nhac.py soan <du-an> [--ban …] [--ra …] [--tieng …]")
        soan_du_an(os.path.abspath(a[1]), lay("--ban"), lay("--ra"), che_do, can="--khong-can" not in a)
    elif a[0] == "lap":
        lap_ban(os.path.abspath(a[1]), lay("--ra"), "--ghi-de" in a)
    elif a[0] == "roi":
        soan_roi(a[1], lay("--ra", os.path.splitext(a[1])[0] + ".wav"), che_do)
    elif a[0] == "kieu":
        print("KIỂU ĐOẠN (khoá \"kieu\"):")
        for k, f in KIEU_DOAN.items(): print(f"  {k:9s} {f.__doc__.strip().splitlines()[0]}")
        print("  nghi      để trống (không nốt nào)")
        print("ĐIỂM (khoá \"diem\"): im — tắt cả nhạc (cả vang) từ \"t\" tới \"den\"")
        print("MỐC:", gio.__doc__.split("Dạng:")[1].strip())
    elif a[0] == "kiem":
        ng = Nguon(che_do)
        print("tiếng nhạc cụ:", ng.mo_ta())
        if ng.cc is None: print("  bật bộ CC0: đặt biến BO_TIENG_NHAC=<thư mục chứa vsco2ce + vcsl> hoặc tải về may/cong-cu/nhac/bo-tieng-nhac (tai_bo_tieng.py)")
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
