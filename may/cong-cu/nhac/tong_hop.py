# -*- coding: utf-8 -*-
r"""TIẾNG NHẠC CỤ TỔNG HỢP BẰNG CODE (numpy thuần) — dùng khi máy KHÔNG có bộ tiếng CC0 (hoặc ép --tieng code).
Không tải gì, không mẫu thu của ai. Cùng cách gọi với bo_tieng.BoTieng: TongHop().not_(ins, p, dai, v, ...) → mảng stereo 48 kHz.

Cách làm từng họ nhạc cụ (đủ để làm lớp nền dưới giọng, không thay được dàn nhạc thu thật):
  · dây kéo (vln / vla / vc / cb, rung cung *_trem): bảng sóng răng cưa giới hạn dải + lọc thấp theo nhạc cụ, 2–3 "người chơi"
    lệch nhau vài cent, rung (vibrato) vào chậm, tiếng cung (ồn lọc dải) rất nhỏ · nảy cung *_spic = dây kéo vỏ ngắn
  · gỗ / đồng (fl, ob, cl, bn, hn, tba + *_stac): phổ họa âm riêng từng nhạc cụ (clarinet chỉ họa âm lẻ, sáo gần sin + hơi thở…)
  · gảy (pizz, harp, harp_ct, bass_s): 2 bảng sóng sáng / tối trộn chéo theo thời gian (họa âm cao tắt trước) + vỏ tắt dần
  · gõ phím gỗ mar, phím mềm keys, chuông glk / tbell, ly thuỷ tinh glass: cộng các họa âm (có họa âm không hài hoà) tắt riêng
  · trống timp / timp_roll / bd / kick / frame / hat / cym (cresc = vuốt ngược) / gong / tri: sin quét cao độ + ồn lọc"""
import math, re
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
L = 4096                              # cỡ bảng sóng
_X = np.arange(L) / L


def hz(p): return 440.0 * 2 ** ((p - 69) / 12)


# loai: day · khi (gỗ/đồng) · gay · mar · keys · glk · tbell · glass · timp · roll · bd · kick · frame · hat · cym · gong · tri
# kieu (giống bo_tieng): sus ngân · ngan ngắn/gảy · go gõ có cao độ · khong không cao độ
NC = {
    "vln": dict(loai="day", kieu="sus", nha=0.45, pan=-0.35, fc=3200, nguoi=3, g=1.0),
    "vla": dict(loai="day", kieu="sus", nha=0.45, pan=0.1, fc=2300, nguoi=3, g=1.0),
    "vc": dict(loai="day", kieu="sus", nha=0.5, pan=0.3, fc=1700, nguoi=3, g=1.05),
    "cb": dict(loai="day", kieu="sus", nha=0.5, pan=0.45, fc=900, nguoi=2, g=1.15),
    "vln_trem": dict(loai="day", kieu="sus", nha=0.3, pan=-0.35, fc=3400, nguoi=3, trem=13, g=0.85),
    "vc_trem": dict(loai="day", kieu="sus", nha=0.35, pan=0.3, fc=1900, nguoi=3, trem=12, g=0.9),
    "cb_trem": dict(loai="day", kieu="sus", nha=0.35, pan=0.45, fc=1000, nguoi=2, trem=11, g=1.0),
    "psal": dict(loai="day", kieu="sus", nha=0.6, pan=0.2, fc=4200, nguoi=2, g=0.7),
    "vln_spic": dict(loai="day", kieu="ngan", pan=-0.35, fc=3600, nguoi=3, ngan=0.11, g=0.9),
    "vc_spic": dict(loai="day", kieu="ngan", pan=0.3, fc=2000, nguoi=3, ngan=0.12, g=0.95),
    "fl": dict(loai="khi", kieu="sus", nha=0.3, pan=-0.1, pho="fl", rung=1, g=0.8),
    "ob": dict(loai="khi", kieu="sus", nha=0.3, pan=0.05, pho="ob", rung=1, g=0.7),
    "cl": dict(loai="khi", kieu="sus", nha=0.3, pan=0.15, pho="cl", g=0.8),
    "bn": dict(loai="khi", kieu="sus", nha=0.3, pan=0.25, pho="bn", g=0.85),
    "hn": dict(loai="khi", kieu="sus", nha=0.45, pan=-0.25, pho="hn", g=0.8),
    "tba": dict(loai="khi", kieu="sus", nha=0.35, pan=0.35, pho="tba", g=0.9),
    "fl_stac": dict(loai="khi", kieu="ngan", pan=-0.1, pho="fl", ngan=0.09, g=0.8),
    "cl_stac": dict(loai="khi", kieu="ngan", pan=0.15, pho="cl", ngan=0.09, g=0.8),
    "bn_stac": dict(loai="khi", kieu="ngan", pan=0.25, pho="bn", ngan=0.08, g=0.95),
    "hn_stac": dict(loai="khi", kieu="ngan", pan=-0.25, pho="hn", ngan=0.12, g=0.8),
    "tba_stac": dict(loai="khi", kieu="ngan", pan=0.35, pho="tba", ngan=0.12, g=0.95),
    "vln_pizz": dict(loai="gay", kieu="ngan", pan=-0.35, tau=0.32, sang=0.05, fc=3000, g=1.0),
    "vla_pizz": dict(loai="gay", kieu="ngan", pan=0.1, tau=0.38, sang=0.06, fc=2400, g=1.0),
    "vc_pizz": dict(loai="gay", kieu="ngan", pan=0.3, tau=0.5, sang=0.07, fc=1800, g=1.0),
    "cb_pizz": dict(loai="gay", kieu="ngan", pan=0.45, tau=0.7, sang=0.08, fc=1000, g=1.15),
    "harp": dict(loai="gay", kieu="ngan", pan=-0.15, tau=1.3, sang=0.25, fc=3500, g=0.9),
    "harp_ct": dict(loai="gay", kieu="ngan", pan=-0.2, tau=1.8, sang=0.3, fc=3000, g=0.9),
    "bass_s": dict(loai="gay", kieu="ngan", pan=0.0, tau=0.9, sang=0.12, fc=700, sub=0.6, g=1.1),
    "mar": dict(loai="mar", kieu="go", pan=-0.1, g=0.9),
    "keys": dict(loai="keys", kieu="go", pan=0.05, g=0.8),
    "glk": dict(loai="glk", kieu="go", pan=-0.3, g=0.55),
    "tbell": dict(loai="tbell", kieu="go", pan=0.25, g=0.6),
    "glass": dict(loai="glass", kieu="sus", nha=1.2, pan=0.0, g=0.55),
    "timp": dict(loai="timp", kieu="khong", pan=0.0, g=1.0),
    "timp_roll": dict(loai="roll", kieu="khong", pan=0.0, g=0.8),
    "bd": dict(loai="bd", kieu="khong", pan=0.0, g=1.0),
    "kick": dict(loai="kick", kieu="khong", pan=0.0, g=0.9),
    "frame": dict(loai="frame", kieu="khong", pan=0.15, g=0.8),
    "hat": dict(loai="hat", kieu="khong", pan=0.25, g=0.35),
    "cym": dict(loai="cym", kieu="khong", pan=0.0, g=0.45),
    "gong": dict(loai="gong", kieu="khong", pan=0.0, g=0.7),
    "tri": dict(loai="tri", kieu="khong", pan=0.3, g=0.3),
}

PHO = {   # phổ họa âm gỗ / đồng: hàm k → biên độ (f0 để tính lọc)
    "fl": lambda k, f: [1.0, 0.32, 0.12, 0.05, 0.02][k - 1] if k <= 5 else 0.0,
    "cl": lambda k, f: (1.0 / k if k % 2 else 0.06 / k) / (1 + (k * f / 2600) ** 2),
    "ob": lambda k, f: (1.0 / k ** 0.6) * math.exp(-((k * f - 1300) / 1500) ** 2) + 0.15 / k,
    "bn": lambda k, f: (1.0 / k ** 0.8) * (0.4 + math.exp(-((k * f - 500) / 450) ** 2)) / (1 + (k * f / 2000) ** 2),
    "hn": lambda k, f: (1.0 / k) / (1 + (k * f / 900) ** 2.2),
    "tba": lambda k, f: (1.0 / k) / (1 + (k * f / 450) ** 2.2),
}


def _bang(hs):
    """danh sách biên độ họa âm 1..K → bảng sóng 1 chu kỳ (chuẩn hoá đỉnh 1)."""
    t = np.zeros(L)
    for k, a in enumerate(hs, 1):
        if a: t += a * np.sin(2 * np.pi * k * _X)
    return (t / (np.abs(t).max() + 1e-9)).astype(np.float32)


def _doc_bang(tab, ph):
    """ph: pha (chu kỳ) → giá trị bảng, nội suy tuyến tính."""
    x = (ph % 1.0) * L
    i = x.astype(np.int64); fr = (x - i).astype(np.float32)
    return tab[i % L] * (1 - fr) + tab[(i + 1) % L] * fr


def _loc(x, f, kieu="lowpass", bac=2):
    return sosfilt(butter(bac, f, kieu, fs=SR, output="sos"), x).astype(np.float32)


class TongHop:
    def __init__(self, seed=7):
        self.R = np.random.default_rng(seed)
        self.tabs = {}

    def co(self, ins): return ins in NC

    # ---------------- bảng sóng (nhớ đệm)
    def tab_rang_cua(self, f0, fc, mu=2.0):
        K = max(1, min(64, int(15000 / max(f0, 20))))
        key = ("rc", round(f0, 1), int(fc), mu)
        if key not in self.tabs:
            self.tabs[key] = _bang([(1.0 / k) / (1 + (k * f0 / fc) ** mu) for k in range(1, K + 1)])
        return self.tabs[key]

    def tab_pho(self, ten, f0):
        K = max(1, min(48, int(15000 / max(f0, 20))))
        key = ("ph", ten, round(f0, 1))
        if key not in self.tabs:
            self.tabs[key] = _bang([max(0.0, PHO[ten](k, f0)) for k in range(1, K + 1)])
        return self.tabs[key]

    # ---------------- các họ tiếng (→ mảng mono hoặc stereo (n,2), chưa nhân lực)
    def _day(self, d, f0, n, v):
        t = np.arange(n) / SR
        fc = d["fc"] * (0.65 + 0.6 * v / 127)
        tab = self.tab_rang_cua(f0, fc)
        out = np.zeros((n, 2), np.float32)
        lech = [-7.0, 6.0, 0.5][: d["nguoi"]] if d["nguoi"] >= 2 else [0.0]
        for j, c in enumerate(lech):
            rate = 4.8 + self.R.random() * 1.1; sau = (8 + self.R.random() * 6) / 1200
            vao_rung = np.clip((t - 0.25) / 0.6, 0, 1)
            fi = f0 * 2 ** (c / 1200) * (1 + sau * vao_rung * np.sin(2 * np.pi * rate * t + self.R.random() * 6.28) * math.log(2))
            y = _doc_bang(tab, self.R.random() + np.cumsum(fi) / SR)
            if d.get("trem"):
                ft = d["trem"] * (0.9 + 0.2 * self.R.random())
                y = y * (0.55 + 0.45 * np.abs(np.sin(np.pi * ft * t + self.R.random() * 3)))
            p = (j - (len(lech) - 1) / 2) * 0.35
            out[:, 0] += y * math.sqrt(0.5 * (1 - p)); out[:, 1] += y * math.sqrt(0.5 * (1 + p))
        out /= math.sqrt(len(lech))
        cung = _loc(self.R.standard_normal(n).astype(np.float32), [min(1800, f0 * 4), min(9000, f0 * 4 + 5000)], "bandpass") * 0.025
        out += cung[:, None]
        return out * 0.55

    def _khi(self, d, f0, n, v):
        t = np.arange(n) / SR
        tab = self.tab_pho(d["pho"], f0)
        fi = f0 * np.ones(n)
        if d.get("rung"):
            fi = fi * (1 + 0.006 * np.clip((t - 0.3) / 0.5, 0, 1) * np.sin(2 * np.pi * 5.3 * t))
        y = _doc_bang(tab, self.R.random() + np.cumsum(fi) / SR)
        if d["pho"] in ("hn", "tba"):     # đồng: sáng dần khi thổi mạnh — trộn thêm bảng sáng ở đầu nốt
            sang = self.tab_rang_cua(f0, 2200 if d["pho"] == "hn" else 1100)
            w = np.clip(v / 127, 0, 1) * 0.5 * np.exp(-t / 0.25)
            y = y * (1 - w) + _doc_bang(sang, np.cumsum(fi) / SR) * w
        if d["pho"] == "fl":
            y = y + _loc(self.R.standard_normal(n).astype(np.float32), [max(300, f0 * 0.8), min(8000, f0 * 3)], "bandpass") * 0.06
        return y * 0.5

    def _gay(self, d, f0, n, v):
        t = np.arange(n) / SR
        tau = d["tau"] * (262 / f0) ** 0.35
        tau = float(np.clip(tau, 0.1, 3.5))
        sang = self.tab_rang_cua(f0, d["fc"] * (0.7 + 0.6 * v / 127), 1.4)
        toi = self.tab_rang_cua(f0, max(f0 * 1.5, 250), 2.5)
        ph = self.R.random() + f0 * t
        w = np.exp(-t / (d["sang"] * (0.6 + 0.8 * v / 127)))
        y = (_doc_bang(sang, ph) * w + _doc_bang(toi, ph) * (1 - w)) * np.exp(-t / tau)
        if d.get("sub"): y = y + d["sub"] * np.sin(2 * np.pi * f0 * t) * np.exp(-t / tau)
        k = min(n, int(0.004 * SR))
        y[:k] += _loc(self.R.standard_normal(k).astype(np.float32), 2500, "highpass") * 0.15 * np.linspace(1, 0, k)
        y[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
        return y * 0.9

    def _cong(self, f0, n, phan, v=100, nhieu=0.0, nhieu_f=3000):
        """cộng họa âm: phan = [(tỉ lệ tần số, biên độ, giây tắt)]."""
        t = np.arange(n) / SR; y = np.zeros(n, np.float32)
        for r, a, tau in phan:
            f = f0 * r
            if f >= SR / 2 - 500: continue
            y += a * np.sin(2 * np.pi * f * t + self.R.random() * 6.28) * np.exp(-t / tau)
        if nhieu:
            k = min(n, int(0.01 * SR))
            y[:k] += _loc(self.R.standard_normal(k).astype(np.float32), nhieu_f) * nhieu * np.linspace(1, 0, k)
        y[: int(0.0015 * SR)] *= np.linspace(0, 1, int(0.0015 * SR))
        return y

    def _go(self, loai, f0, n, v):
        s = (262 / f0) ** 0.5
        if loai == "mar":
            return self._cong(f0, n, [(1, 1.0, 0.55 * s), (3.93, 0.22, 0.12 * s), (9.2, 0.05, 0.04)], v, 0.25, 2000) * 0.8
        if loai == "keys":
            ph = [(k * (1 + 0.0004 * k * k), (1.0 / k ** 1.6) * (0.6 + 0.5 * v / 127) ** (k - 1), 1.4 * s / k ** 0.7) for k in range(1, 9)]
            return self._cong(f0, n, ph, v, 0.1, 3000) * 0.7
        if loai == "glk":
            return self._cong(f0, n, [(1, 1.0, 1.5), (2.76, 0.35, 0.45), (5.4, 0.18, 0.2), (8.93, 0.08, 0.1)], v, 0.2, 6000) * 0.7
        if loai == "tbell":
            return self._cong(f0, n, [(0.5, 0.35, 4.0), (1, 1.0, 3.2), (1.19, 0.4, 2.6), (2.0, 0.6, 2.2), (2.42, 0.35, 1.6),
                                      (3.0, 0.3, 1.2), (4.16, 0.2, 0.9)], v, 0.2, 5000) * 0.55
        raise KeyError(loai)

    def _glass(self, f0, n):
        t = np.arange(n) / SR
        y = np.sin(2 * np.pi * f0 * t) + 0.9 * np.sin(2 * np.pi * (f0 + 0.6) * t + 1.0) + 0.12 * np.sin(2 * np.pi * 2 * f0 * t)
        return (y * 0.4).astype(np.float32)

    def _khong(self, loai, chua, n_goi, v, p):
        chua = chua or ""
        R = self.R
        def nz(n): return R.standard_normal(n).astype(np.float32)
        if loai == "timp":
            f0 = hz(p) if p is not None else 73.4 * 2 ** ((int(re.sub(r"\D", "", chua) or 0) % 5) / 12)
            n = int(2.6 * SR); t = np.arange(n) / SR
            fi = f0 * (1 + 0.04 * np.exp(-t / 0.05)); ph = np.cumsum(fi) / SR
            y = sum(a * np.sin(2 * np.pi * r * ph) * np.exp(-t / tau) for r, a, tau in [(1, 1.0, 1.3), (1.5, 0.45, 0.7), (1.98, 0.28, 0.45), (2.44, 0.14, 0.3)])
            k = int(0.03 * SR); y[:k] += _loc(nz(k), 1200) * 0.6 * np.linspace(1, 0, k)
            return y.astype(np.float32) * 0.8
        if loai == "roll":
            n = max(int(0.5 * SR), n_goi); t = np.arange(n) / SR; f0 = 73.4
            go = np.zeros(n, np.float32); i = 0
            while i < n:
                go[i] = 0.6 + 0.4 * R.random(); i += int(SR / (16 + 4 * R.random()))
            dau = np.convolve(go, np.exp(-np.arange(int(0.12 * SR)) / (0.04 * SR)), "full")[:n].astype(np.float32)
            y = (np.sin(2 * np.pi * f0 * t) + 0.5 * np.sin(2 * np.pi * 1.5 * f0 * t)) * 0.5 + _loc(nz(n), 400) * 0.9
            return (y * (0.4 + dau * 0.6)).astype(np.float32) * 0.5
        if loai in ("bd", "kick"):
            n = int((1.2 if loai == "bd" else 0.5) * SR); t = np.arange(n) / SR
            f = 45 + (55 if loai == "bd" else 85) * np.exp(-t / (0.06 if loai == "bd" else 0.03))
            y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.45 if loai == "bd" else 0.18))
            k = int(0.006 * SR); y[:k] += _loc(nz(k), 3000) * 0.3 * np.linspace(1, 0, k)
            return y.astype(np.float32)
        if loai == "frame":
            tat = re.search("mut", chua, re.I) is not None
            n = int(0.6 * SR); t = np.arange(n) / SR
            f = 140 + 60 * np.exp(-t / 0.02)
            y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.06 if tat else 0.16)) + _loc(nz(n), [900, 3500], "bandpass") * np.exp(-t / 0.035) * 0.6
            return y.astype(np.float32) * 0.8
        if loai == "hat":
            n = int(0.25 * SR); t = np.arange(n) / SR
            return (_loc(nz(n), 7000, "highpass") * np.exp(-t / 0.035)).astype(np.float32)
        if loai == "cym":
            m = re.search(r"cresc_?(\d+(?:\.\d+)?)", chua)
            if m:   # vuốt ngược: to dần tới đỉnh rồi tắt nhanh
                Lc = float(m.group(1)); n = int((Lc + 0.4) * SR); t = np.arange(n) / SR
                env = np.where(t < Lc, (t / Lc) ** 2.2, np.exp(-(t - Lc) / 0.12))
            else:
                n = int(4.0 * SR); t = np.arange(n) / SR; env = np.exp(-t / 1.6)
            y = _loc(nz(n), 3500, "highpass") * 0.8 + _loc(nz(n), [5000, 9000], "bandpass") * 0.5
            return (y * env).astype(np.float32)
        if loai == "gong":
            n = int(5.0 * SR); t = np.arange(n) / SR
            y = sum(a * np.sin(2 * np.pi * f * t + R.random() * 6) * np.exp(-t / tau) for f, a, tau in
                    [(62, 1.0, 3.5), (63.1, 0.8, 3.3), (97, 0.5, 2.6), (141, 0.4, 2.0), (187, 0.3, 1.5), (233, 0.2, 1.2)])
            y = y * np.clip(t / 0.03, 0, 1) + _loc(nz(n), [200, 1200], "bandpass") * np.exp(-t / 0.4) * 0.3
            return y.astype(np.float32) * 0.6
        if loai == "tri":
            return self._cong(1320, int(2.5 * SR), [(1, 1.0, 1.8), (2.71, 0.5, 1.2), (5.13, 0.3, 0.8)], v) * 0.5
        raise KeyError(loai)

    # ---------------- chơi 1 nốt (cùng cách gọi với BoTieng.not_)
    def not_(self, ins, p, dai, v=90, seed=0, chua=None, vao=0.0, bao=None, cat=None):
        d = NC[ins]; loai = d["loai"]; kieu = d["kieu"]
        dai = float(max(0.04, dai or 0.04))
        f0 = hz(p) if p is not None else None
        if kieu == "sus":
            nha = d.get("nha", 0.4); n = int((dai + nha) * SR)
            if loai == "day": y = self._day(d, f0, n, v)
            elif loai == "khi": y = self._khi(d, f0, n, v)
            else: y = self._glass(f0, n)
            env = np.ones(n, np.float32)
            a = int(max(0.06 if loai == "day" else 0.03, 0.0) * SR)
            env[:a] *= np.linspace(0, 1, a) ** 1.2
            r = max(1, n - int(dai * SR)); env[n - r:] *= np.linspace(1, 0, r) ** 1.5
        elif kieu == "ngan" and loai in ("day", "khi"):              # nảy cung / ngắt: vỏ ngắn
            ng = min(dai, d.get("ngan", 0.1) + 0.6 * max(0, dai - 0.25)); n = int((ng + 0.12) * SR)
            y = self._day(d, f0, n, v) if loai == "day" else self._khi(d, f0, n, v)
            env = np.ones(n, np.float32); a = int(0.012 * SR); env[:a] = np.linspace(0, 1, a)
            q = int(ng * SR); env[q:] = np.exp(-np.arange(n - q) / (0.04 * SR))
        else:
            if loai == "gay":
                tau = float(np.clip(d["tau"] * (262 / f0) ** 0.35, 0.1, 3.5)); n = int(min(4.0, 5 * tau + 0.05) * SR)
                y = self._gay(d, f0, n, v)
            elif loai in ("mar", "keys", "glk", "tbell"):
                n = int({"mar": 1.6, "keys": 3.0, "glk": 3.5, "tbell": 6.0}[loai] * SR)
                y = self._go(loai, f0, n, v)
            else:
                y = self._khong(loai, chua, int(((cat or dai) + 0.3) * SR), v, p); n = len(y)
            if cat is not None: n = min(n, int(cat * SR)); y = y[:n]
            env = np.ones(n, np.float32)
            if kieu == "ngan" and dai < 0.25:
                q = int((dai + 0.12) * SR)
                if q < n: env[q:] *= np.exp(-np.arange(n - q) / (0.06 * SR))
            elif kieu in ("ngan", "go") and p is not None:
                q = int((dai + 0.1) * SR)
                if q < n: env[q:] *= np.exp(-np.arange(n - q) / (0.14 * SR))
        if vao > 0:
            q = min(n, int(vao * SR)); env[:q] *= np.linspace(0, 1, q) ** 1.3
        if bao:
            tt = np.arange(n) / SR; env *= np.interp(tt, [b[0] for b in bao], [b[1] for b in bao]).astype(np.float32)
        if cat is not None and kieu == "sus":
            q = int(cat * SR)
            if q < n: env[q:] = 0; f = min(q, int(0.06 * SR)); env[q - f:q] *= np.linspace(1, 0, f)
        luc = (max(1, v) / 127.0) ** 1.35
        g = env * luc * d.get("g", 1.0)
        if y.ndim == 1: y = np.repeat(y[:, None], 2, 1)
        y = y[:n] * g[:, None]
        pan = d.get("pan", 0.0)
        y[:, 0] *= math.sqrt(0.5 * (1 - pan)) * 1.41; y[:, 1] *= math.sqrt(0.5 * (1 + pan)) * 1.41
        return y.astype(np.float32)
