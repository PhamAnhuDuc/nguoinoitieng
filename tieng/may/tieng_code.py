# -*- coding: utf-8 -*-
r"""TIẾNG ĐỘNG BẰNG CODE — kho kiểu kênh mẫu (tầng MẶC ĐỊNH, 0 đồng, chạy trên máy thành viên: Python + numpy + scipy + ffmpeg).
Mỗi tiếng làm RIÊNG cho từng video từ công thức vật lý đơn giản: 3 lớp ĐÁNH (cú chạm, 2–8 kHz) + THÂN (120–600 Hz, chất liệu)
+ ĐUÔI (vang theo không gian), cắt ù dưới 90 Hz. Không mẫu tiếng của ai, không kho tiếng team, không dịch vụ.

  python -I tieng_code.py tao  <du-an>                 đọc <du-an>/tieng/bang-tieng.json → <du-an>/tieng/code/<tên>.wav
                                                        + <du-an>/tieng-dong.json (cùng bảng, dạng Hộp, cho tầng ElevenLabs)
  python -I tieng_code.py tron <du-an> --lop code|11lab --ra <tệp.wav> [--nhac <tệp>] [--nhac-db -15]
                                                        trộn giọng + nhạc + lớp tiếng động → −18 LUFS, đỉnh ≤ −1 dBTP
  python -I tieng_code.py bang <du-an>                 in bảng tiếng (giây · hành động · tiếng · vì sao · cách làm code · mô tả ElevenLabs)
  python -I tieng_code.py kieu                         in danh sách công thức (theo nhóm, kèm tên cũ còn dùng được) + không gian "kg"

bang-tieng.json: {"tieng": [{"ten", "luc": "S06.roi+0.4" | "S10" | số giây, "kieu": <công thức>, "kg": <không gian>,
                             "muc": dB so với giọng (thường −18 · nền −22…−24 · bùm −8 · bộp −14), "dai", "ta": lời tả ElevenLabs,
                             "hanh_dong", "vi_sao"}]}
  "luc" đọc mốc cảnh trong out/shots.json (S06 = đầu cảnh, S06.roi = mốc ev "roi" của cảnh) → tiếng khớp đúng hình (±0 khung).
  Mốc ev khai trong canh.json của cảnh, đơn vị là GIÂY CẢ VIDEO (không phải tính từ đầu cảnh): cảnh S07 t0 14,94 có
  "ev": {"roi": 15.54} → "S07.roi" = 15,54 s; shots_json.py chép nguyên sang out/shots.json; máy nhạc đọc cùng mốc.
  Bảng mẫu: tieng/mau/bang-tieng.mau.json (cách viết: tieng/mau/BANG-TIENG.md).
Luật (bo-free/phat-hanh/LUAT-TIENG-DONG.md + tieng/CONG-THUC-TIENG.md T1–T8): ≤ 15 tiếng / phút · thấy vật mới có tiếng (±2 khung)
  · KHÔNG tiếng cho chữ hiện / nhãn bật / số chạy / cú cắt · cả lớp tự né −3 dB khi đang có lời · bùm −8 dB sau câu chốt móc."""
import json, math, os, re, subprocess, sys
import numpy as np
from scipy import signal

SR = 48000
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dung_chung import ff as _tim_ff
FF = _tim_ff()   # v1.6.8: tìm như dung_chung.ff (may.json → PATH → chỗ hay cài), không ghi cứng C:\ffmpeg
for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding='utf-8')
    except Exception: pass


# ═════════════ ĐỒ NGHỀ DSP ═════════════
def _r(seed): return np.random.default_rng(seed)
def t_(d): return np.arange(int(d * SR)) / SR
def on(d, seed): return _r(seed).standard_normal(int(d * SR))
def nau(d, seed):   # ồn nâu (trầm, như gió / xe xa)
    x = np.cumsum(on(d, seed)); x -= signal.savgol_filter(x, 4001 if len(x) > 4001 else (len(x) // 2) * 2 - 1, 2); return x / (np.abs(x).max() + 1e-9)
def bp(x, a, b, n=4): return signal.sosfilt(signal.butter(n, [a, b], 'band', fs=SR, output='sos'), x)
def hp(x, f, n=4): return signal.sosfilt(signal.butter(n, f, 'high', fs=SR, output='sos'), x)
def lp(x, f, n=4): return signal.sosfilt(signal.butter(n, f, 'low', fs=SR, output='sos'), x)
def env(n, a, d, giu=0.0):   # vỏ: lên a giây, giữ, tắt mũ d giây
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); k = np.clip(t - a - giu, 0, None); return e * np.exp(-k / max(d, 1e-4))
def chuan(x, dinh=0.9): m = np.abs(x).max(); return x * (dinh / m) if m > 0 else x
def dat(dst, x, t):   # cộng x vào dst ở giây t
    i = int(t * SR); j = min(len(dst), i + len(x))
    if j > i >= 0: dst[i:j] += x[:j - i]
    return dst
def nen(d): return np.zeros(int(d * SR))
def cong(*xs):   # cộng các lớp khác độ dài (đệm 0)
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[: len(x)] += x
    return y
def sine(f, d, f1=None):
    t = t_(d); f1 = f if f1 is None else f1; ph = 2 * np.pi * np.cumsum(np.linspace(f, f1, len(t))) / SR; return np.sin(ph)

KG = {   # không gian: (thời gian vang s, độ ướt, độ sáng Hz)
    'kho': (0.0, 0.0, 8000), 'phong': (0.35, 0.14, 6000), 'vp': (0.45, 0.16, 5500), 'sanh': (1.4, 0.3, 5000),
    'cua_hang': (0.7, 0.2, 5000), 'ngoai': (0.5, 0.1, 7000), 'rong': (2.2, 0.38, 3500),
}
def vang(x, kg, seed=7):
    rt, uot, sang = KG.get(kg, KG['phong'])
    if rt <= 0 or uot <= 0: return x
    n = int(rt * SR); ir = _r(seed).standard_normal(n) * np.exp(-6.9 * np.arange(n) / n); ir = lp(ir, sang, 2); ir /= np.sqrt((ir ** 2).sum())
    w = signal.fftconvolve(np.concatenate([x, np.zeros(n)]), ir)[: len(x) + n]
    kho = np.concatenate([x, np.zeros(n)])
    return (1 - uot) * kho + uot * w * (np.abs(kho).max() / (np.abs(w).max() + 1e-9))

def cham(seed, sang=4000, dai=0.006):   # lớp ĐÁNH: cú chạm ngắn
    x = on(dai + 0.02, seed); return hp(x, sang * 0.5) * env(len(x), 0.0005, dai)
def thung(f, dai, seed, rung=0.25):   # lớp THÂN: sin tắt dần + ồn lọc quanh f
    s = sine(f * 1.15, dai, f * 0.9) * env(int(dai * SR), 0.002, dai * 0.35)
    o = bp(on(dai, seed), f * 0.6, min(f * 2.2, 20000)) * env(int(dai * SR), 0.001, dai * 0.25)
    return s + rung * chuan(o, 1.0)


# ═════════════ CÔNG THỨC (mỗi vật / chất liệu một hàm) ═════════════
def k_may_bay_xa(d, s):        # máy bay bay ngang trời xa: ồn băng rộng phồng lên rồi xa dần + rền thân, lệch trái → phải
    x = bp(on(d, s), 350, 3200) * 0.6 + bp(nau(d, s + 1), 120, 500) * 1.2
    t = t_(d); e = np.exp(-((t - d * 0.45) / (d * 0.32)) ** 2)
    fo = signal.sosfilt(signal.butter(2, 1800, 'low', fs=SR, output='sos'), x)   # xa → mất cao
    return np.stack([fo * e * (1 - 0.6 * t / d), fo * e * (0.4 + 0.6 * t / d)])

def k_buoc_chan(d, s, buoc=0.27):      # 2 người bước trên sàn cứng (đá, gỗ, sảnh): gót cứng (cú chạm) + thân 180 Hz, 2 nhịp lệch
    y = nen(d)
    for nguoi, lech, k in ((0, 0.0, 1.0), (1, 0.12, 0.8)):
        tt = lech
        while tt < d - 0.05:
            sd = s + int(tt * 100) + nguoi * 7
            b = cong(chuan(cham(sd, 3500, 0.004), 0.5), chuan(thung(170 + 25 * nguoi, 0.06, sd), 0.8))
            dat(y, b * k * (0.85 + 0.3 * _r(sd).random()), tt); tt += buoc * (0.97 + 0.06 * _r(sd + 1).random())
    return y

def _giong_ngan(f0, d, fm, seed):   # 1 hơi "hm" mũi: chuỗi xung thanh môn qua 2 formant
    n = int(d * SR); t = np.arange(n) / SR; ph = np.cumsum(f0 * (1 + 0.04 * np.sin(2 * np.pi * 5 * t))) / SR
    x = (np.mod(ph, 1.0) < 0.08).astype(float) - 0.08
    y = sum(signal.lfilter(*signal.iirpeak(f, f / 90 * 6, fs=SR), x) * g for f, g in fm)
    return y * env(n, 0.012, d * 0.4) + 0.15 * bp(on(d, seed), 800, 4000) * env(n, 0.005, d * 0.3)

def k_cuoi_nen(d, s):          # 2 người nhịn cười: "hm-hm-hm" mũi, ngắt quãng, hơi thở (yếu nhất: tiếng người tổng hợp còn thô)
    y = nen(d)
    for nguoi, f0, lech in ((0, 118, 0.0), (1, 142, 0.09)):
        for i in range(4):
            tt = lech + i * (0.17 + 0.02 * nguoi)
            if tt > d - 0.15: break
            dat(y, _giong_ngan(f0 * (1 - 0.03 * i), 0.11, [(260, 1.0), (2300, 0.35), (1100, 0.2)], s + i + nguoi * 9), tt)
    return y

def k_giay_truot(d, s, truot=0.42):    # giấy / phong bì / tờ hồ sơ trượt trên mặt bàn rồi dừng: ma sát 1–6 kHz + cú đặt thân 150 Hz
    y = nen(d); n = int(truot * SR)
    ms = bp(on(truot, s), 1000, 6000) * (0.6 + 0.4 * np.abs(np.sin(np.arange(n) / SR * 2 * np.pi * 23)))
    ms *= np.linspace(1.0, 0.4, n) * env(n, 0.03, truot)
    dat(y, chuan(ms, 0.5), 0); dat(y, cong(chuan(thung(150, 0.12, s + 1), 0.8), chuan(cham(s + 2, 2500, 0.01), 0.3)), truot)
    return y

def k_kim_loai_roi(d, s):      # vật kim loại rơi (xu, chìa khoá, vương miện, cục vàng): các hoạ âm lệch + thân + nảy lách cách
    y = nen(d)
    def keng(seed, k):
        t = t_(1.2); x = sum(np.sin(2 * np.pi * f * t + p) * np.exp(-t / dd) * g for f, dd, g, p in
                             ((520, 0.9, 1.0, 0), (1310, 0.5, 0.6, 1), (2470, 0.3, 0.4, 2), (3900, 0.18, 0.25, 3), (5600, 0.1, 0.15, 4)))
        return k * cong(chuan(x, 0.7), chuan(cham(seed, 5000, 0.004), 0.5), chuan(thung(210, 0.15, seed), 0.6))
    dat(y, keng(s, 1.0), 0); dat(y, keng(s + 1, 0.35), 0.13); dat(y, keng(s + 2, 0.15), 0.22)
    return y

def k_nhua_truot(d, s, truot=0.45):    # hộp / vỏ nhựa trượt trên quầy rồi dừng: cạo 800 Hz–4 kHz + cạch nhựa + thân 300 Hz
    y = nen(d); n = int(truot * SR)
    sc = bp(on(truot, s), 800, 4200) * (0.5 + 0.5 * (np.sin(np.arange(n) / SR * 2 * np.pi * 41) > 0.2)) * env(n, 0.02, truot * 1.2)
    dat(y, chuan(sc, 0.45), 0); dat(y, cong(chuan(cham(s + 3, 3000, 0.005), 0.6), chuan(thung(300, 0.08, s + 4), 0.7)), truot)
    return y

def k_dap_xuong(d, s):         # vật đập xuống bàn có giấy (con dấu, nắm tay, búa gỗ nhẹ): thịch trầm + thân 400 Hz + vỗ giấy
    return cong(nen(d), chuan(thung(125, 0.16, s, 0.4), 1.0), chuan(thung(420, 0.06, s + 1), 0.5), chuan(bp(on(0.05, s + 2), 2000, 5500) * env(int(0.05 * SR), 0.001, 0.015), 0.4))

def k_bum(d, s):               # BÙM cuối móc: cú đánh rộng + thân 100–180 Hz bão hoà + đuôi vang dài ~1,8 s (cắt dưới 90 Hz)
    t = t_(d); th = np.tanh(2.5 * sine(170, d, 95) * np.exp(-t / 0.55))
    ns = bp(on(d, s), 150, 2500) * np.exp(-t / 0.12)
    return cong(chuan(th, 1.0), 0.5 * chuan(ns, 1.0), 0.3 * chuan(cham(s + 1, 2500, 0.015), 1.0))

def _babble(d, s, n, f0s=(105, 160), sang=1.0):   # tiếng người nói lao xao (nhiều giọng tổng hợp, không ra chữ)
    y = nen(d); r = _r(s)
    for i in range(n):
        f0 = r.uniform(*f0s); tt = r.uniform(-0.3, 0.2)
        while tt < d:
            dd = r.uniform(0.08, 0.22); f1, f2 = r.choice([300, 450, 650, 750]), r.choice([900, 1300, 1800, 2300])
            if tt >= 0: dat(y, _giong_ngan(f0 * r.uniform(0.9, 1.15), dd, [(f1, 1.0), (f2, 0.5 * sang)], s + i * 31 + int(tt * 50)) * r.uniform(0.3, 1.0), tt)
            tt += dd + r.uniform(0.02, 0.25)
    return y

def k_nen_pho(d, s):           # nền phố: rền xe xa + 1 xe chạy ngang + lao xao người gần
    t = t_(d); xe = bp(nau(d, s), 120, 700) * 0.8
    xe2 = bp(on(d, s + 1), 200, 1800) * np.exp(-((t - d * 0.6) / 0.6) ** 2)
    return np.stack([chuan(xe + 0.5 * xe2 * (t < d * 0.6), 1) + 0.35 * chuan(_babble(d, s + 2, 7, sang=0.5), 1),
                     chuan(xe + 0.5 * xe2 * (t >= d * 0.5), 1) + 0.35 * chuan(_babble(d, s + 3, 7, sang=0.5), 1)])

def k_nen_dong_nguoi(d, s):    # nền trong nhà đông người (chợ, cửa hàng, sảnh): lao xao gần + xa, vài tiếng đồ chạm kệ
    y = chuan(_babble(d, s, 10), 1.0) + 0.5 * chuan(lp(_babble(d, s + 1, 10), 1500), 1.0)
    for i, tt in enumerate((0.6, 1.7, 2.6)):
        if tt < d: dat(y, 0.4 * cong(chuan(cham(s + 10 + i, 3000, 0.004), 0.6), chuan(thung(320, 0.05, s + 20 + i), 0.6)), tt)
    return y

def k_bop(d, s, f=900):        # BỘP riêng của kiểu: 28 ms, tâm đặt 900 Hz (đo ra ~1.000 Hz), cao độ rơi nhanh (giọt nước hoạt hình) + chạm nhẹ
    n = int(0.03 * SR); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f * (0.92 + 0.45 * np.exp(-t / 0.006))) / SR
    x = np.sin(ph) * env(n, 0.0015, 0.011)
    y = nen(max(d, 0.12)); dat(y, cong(x, 0.04 * cham(s, 4000, 0.002)[:n]), 0); return y

def k_bop_cao(d, s):           # BỘP cao (biến thể): cùng công thức bộp, tâm đặt 1.060 Hz (đo ra ~1.190 Hz) cho đồ hiện thứ hai
    return k_bop(d, s, 1060)

def k_vat_nhe_roi(d, s):       # nhiều vật nhẹ (thư, giấy, gói nhỏ) rơi từng cái vào thùng: 5–6 cú giấy chạm + thân thùng 350 Hz
    y = nen(d); r = _r(s); tt = 0.0
    for i in range(6):
        if tt > d - 0.1: break
        dat(y, cong(chuan(bp(on(0.05, s + i), 1500, 5000) * env(int(0.05 * SR), 0.001, 0.02), 0.5), chuan(thung(350, 0.07, s + 9 + i), 0.45)), tt)
        tt += r.uniform(0.18, 0.32)
    return y

def k_nen_may(d, s):           # nền máy điện cũ (máy tính, màn CRT, máy văn phòng): ù 120/180/240 Hz + quạt + rít 15,7 kHz rất nhỏ + lách cách
    t = t_(d); hum = sum(np.sin(2 * np.pi * f * t) * g for f, g in ((120, 1.0), (180, 0.5), (240, 0.3), (360, 0.15)))
    quat = bp(on(d, s), 300, 3000) * 0.25; rit = np.sin(2 * np.pi * 15734 * t) * 0.02
    y = 0.35 * hum + quat + rit
    for i, tt in enumerate((0.3, 0.42, 0.9, 1.25)):
        if tt < d: dat(y, 0.5 * chuan(cham(s + i, 2500, 0.003), 1.0), tt)
    return y * env(len(t), 0.15, 9)

def k_tat_dien(d, s):          # đèn / biển hiệu / máy tắt điện: rơ-le cạch + thịch thân + rè 120 Hz tắt dần
    t = t_(d); re_ = sum(np.sin(2 * np.pi * f * t) for f in (120, 240, 360, 480)) * np.exp(-t / 0.18) * (1 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * t)))
    y = 0.35 * chuan(re_, 1.0); dat(y, chuan(cham(s, 3000, 0.006), 0.7), 0); dat(y, chuan(thung(160, 0.1, s + 1), 0.7), 0); return y

def k_vut_vao(d, s):           # tờ giấy / báo / ảnh xoay vút vào khung rồi đặt xuống: vút (lọc quét 400 → 2.500 Hz) + sột soạt + vỗ giấy
    n = int(d * SR); t = np.arange(n) / SR; x = on(d, s); y = np.zeros(n)
    for i in range(0, n, 512):   # quét băng lọc theo thời gian (khối 512 mẫu)
        k = min(1, t[i] / 0.8); f = 400 + 2100 * k; y[i:i + 512] = bp(x[max(0, i - 2048):i + 512], f * 0.7, f * 1.6, 2)[-len(x[i:i + 512]):]
    y *= np.exp(-((t - 0.45) / 0.3) ** 2)
    cr = bp(on(d, s + 1), 2000, 7000) * (np.abs(_r(s + 2).standard_normal(n)) > 2.2) * np.exp(-((t - 0.6) / 0.35) ** 2)
    out = chuan(y, 0.7) + 0.4 * chuan(cr, 1.0); dat(out, cong(chuan(thung(180, 0.08, s + 3), 0.6), chuan(cham(s + 4, 2500, 0.01), 0.3)), 0.9); return out

# ─── công thức chung thêm 12/12 (v1.2): thiên nhiên, bước trên nền mềm, xe gỗ, đám đông xa ───
def _cham_cham(d, s, nhanh=0.4):   # đường bao chậm ngẫu nhiên 0..1 (gió giật, sóng): ồn trắng lọc rất thấp rồi kéo về 0..1
    n = int(d * SR); k = max(2, int(d / nhanh) + 2); r = _r(s).random(k)
    e = np.interp(np.arange(n) / SR, np.linspace(0, d, k), r); e = signal.sosfiltfilt(signal.butter(2, 2.5, 'low', fs=SR, output='sos'), e)
    return np.clip((e - e.min()) / (np.ptp(e) + 1e-9), 0, 1)

def k_gio(d, s):               # gió ngoài trời: ồn nâu + ồn băng 300–2.000 Hz phồng theo cơn giật + tiếng hú cộng hưởng 500–900 Hz rất nhỏ, 2 kênh lệch
    out = []
    for c in range(2):
        g = 0.35 + 0.65 * _cham_cham(d, s + 10 * c, 0.9)
        nen_ = bp(nau(d, s + c), 90, 700) * 0.9 + bp(on(d, s + 2 + c), 300, 2000) * 0.25
        hu = bp(on(d, s + 4 + c), 550 + 150 * c, 650 + 150 * c, 2) * 0.5
        out.append(chuan((nen_ + hu * g) * g, 1.0))
    t = t_(d); vo_ = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.6)
    return np.stack(out) * vo_

def _buoc_mem(d, s, buoc, sang, day, than, dai_buoc):   # bước trên nền rời (tuyết, sỏi): mỗi bước = chùm hạt nổ nhỏ + thịch thân
    y = nen(d); r = _r(s); tt = 0.02
    while tt < d - 0.1:
        n = int(dai_buoc * SR); g = np.zeros(n)
        k = int(day * dai_buoc); vt = np.sort(r.random(k) ** 1.6 * n * 0.9).astype(int)
        g[vt] = r.uniform(0.3, 1.0, k) * np.where(r.random(k) < 0.5, 1, -1)
        g = bp(g, sang[0], sang[1], 2) * env(n, 0.004, dai_buoc * 0.45)
        b_ = cong(chuan(g, 0.8), chuan(thung(than, 0.07, s + int(tt * 100)), 0.35))
        dat(y, b_ * r.uniform(0.75, 1.0), tt); tt += buoc * r.uniform(0.93, 1.07)
    return y

def k_buoc_tuyet(d, s):        # bước trên tuyết: mỗi bước 0,2 s chùm hạt lạo xạo dày, tối (700–4.000 Hz) + thịch mềm 120 Hz, nhịp 0,55 s
    return _buoc_mem(d, s, 0.55, (700, 4000), 900, 120, 0.22)

def k_buoc_soi(d, s):          # bước trên sỏi / đá dăm: chùm hạt lách cách sáng (1,5–8 kHz) thưa hơn tuyết + thân 160 Hz, nhịp 0,5 s
    return _buoc_mem(d, s, 0.5, (1500, 8000), 350, 160, 0.16)

def k_banh_go(d, s):           # xe kéo / xe ngựa bánh gỗ lăn: rền bánh 120–400 Hz theo vòng quay + cú xóc gỗ + kẽo kẹt trục 450–900 Hz
    t = t_(d); vong = 1.6                                     # vòng / giây
    ren = bp(nau(d, s), 120, 400) * (0.7 + 0.3 * np.sin(2 * np.pi * vong * t))
    y = 0.6 * chuan(ren, 1.0); r = _r(s + 1)
    for i, tt in enumerate(np.arange(0.15, d - 0.1, 1 / vong)):
        dat(y, 0.55 * cong(chuan(thung(140 + 30 * r.random(), 0.09, s + 20 + i), 1.0), chuan(cham(s + 40 + i, 2000, 0.006), 0.4)), tt + r.uniform(-0.04, 0.04))
    for i, tt in enumerate(np.arange(0.4, d - 0.4, 2 / vong)):   # kẽo kẹt: ma sát dính-trượt = chuỗi xung không đều qua cộng hưởng
        n = int(0.35 * SR); f = r.uniform(450, 900); x = np.zeros(n)
        q = np.cumsum(r.uniform(0.6, 1.4, 400) * SR / 70).astype(int); q = q[q < n]; x[q] = 1
        k_ = signal.lfilter(*signal.iirpeak(f, 12, fs=SR), x) * env(n, 0.05, 0.12, 0.12)
        dat(y, 0.35 * chuan(k_, 1.0), tt)
    return y * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.4)

def k_song_nuoc(d, s):         # sóng nước vỗ bờ: ồn trầm dâng theo con sóng (~4,5 s / con) + cú vỡ băng rộng + rửa sủi 2–8 kHz kéo dài, 2 kênh lệch
    t = t_(d); out = []
    for c in range(2):
        ph = (t + 0.7 * c) / 4.5 % 1.0
        song = np.exp(-((ph - 0.55) / 0.18) ** 2)                # mặt sóng dâng lên
        vo_ = np.where(ph > 0.55, np.exp(-(ph - 0.55) / 0.12), 0)  # cú vỡ rồi rút
        x = bp(nau(d, s + c), 90, 600) * (0.3 + 0.7 * song) + 0.8 * bp(on(d, s + 3 + c), 400, 3000) * vo_ + 0.35 * bp(on(d, s + 6 + c), 2000, 8000) * np.roll(vo_, int(0.4 * SR))
        out.append(chuan(x, 1.0))
    return np.stack(out) * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.8)

def k_dam_dong_xa(d, s):       # đám đông ngoài trời xa (quảng trường, bến, sân): lao xao 16 giọng mất cao (lọc 1.200 Hz) + ồn hơi rền, 2 kênh khác nhau
    t = t_(d); vo_ = np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.6)
    return np.stack([chuan(lp(_babble(d, s + c * 7, 16, sang=0.4), 1200) + 0.15 * bp(nau(d, s + 3 + c), 150, 900), 1.0) * vo_ for c in range(2)])

CONG_THUC = {k[2:]: v for k, v in globals().items() if k.startswith('k_') and callable(v)}
CACH_LAM = {m.group(1): m.group(2).strip() for m in re.finditer(r'^def k_(\w+)\([^)]*\):\s*#\s*(.+)$', open(__file__, encoding='utf-8').read(), re.M)}
# BÍ DANH: tên cũ (đặt theo đề đầu tiên, trước 12/12) → tên chung. Bảng tiếng cũ ghi tên cũ vẫn chạy y như trước.
BI_DANH = {'giay_truot_go': 'giay_truot', 'dau_dap': 'dap_xuong', 'giay_roi_thung': 'vat_nhe_roi', 'bao_xoay': 'vut_vao',
           'tat_den': 'tat_dien', 'buoc_chan_da': 'buoc_chan', 'phan_luc': 'may_bay_xa', 'pho_dem': 'nen_pho',
           'dam_dong_trong': 'nen_dong_nguoi', 'may_tinh_cu': 'nen_may'}
for _cu, _moi in BI_DANH.items(): CONG_THUC[_cu] = CONG_THUC[_moi]
NHOM = [   # thứ tự in ở lệnh `kieu`
    ('Vật chạm / trượt / rơi', ['giay_truot', 'nhua_truot', 'kim_loai_roi', 'dap_xuong', 'vat_nhe_roi', 'vut_vao', 'tat_dien']),
    ('Người', ['buoc_chan', 'buoc_tuyet', 'buoc_soi', 'cuoi_nen']),
    ('Xe / máy', ['banh_go', 'may_bay_xa', 'nen_may']),
    ('Thiên nhiên', ['gio', 'song_nuoc']),
    ('Nền nơi chốn', ['nen_pho', 'nen_dong_nguoi', 'dam_dong_xa']),
    ('Dấu của kiểu', ['bop', 'bop_cao', 'bum']),
]


def ten_chung(kieu):
    return BI_DANH.get(kieu, kieu)


def lenh_kieu():
    cu = {}
    for a, b in BI_DANH.items(): cu.setdefault(b, []).append(a)
    da_in = set()
    for ten, ds in NHOM:
        print(f'\n{ten}:')
        for k in ds:
            da_in.add(k); bd = f'  (tên cũ: {", ".join(cu[k])})' if k in cu else ''
            print(f'  {k:<15} {CACH_LAM.get(k, "")}{bd}')
    con = sorted(k for k in CONG_THUC if k not in da_in and k not in BI_DANH)
    if con: print('\nKhác:\n' + '\n'.join(f'  {k:<15} {CACH_LAM.get(k, "")}' for k in con))
    print(f'\n{len(CONG_THUC) - len(BI_DANH)} công thức · {len(BI_DANH)} bí danh tên cũ · không gian "kg": {" · ".join(KG)}')


def ve_tieng(x):
    """chuẩn hoá về stereo, cắt ù < 90 Hz, đỉnh 0,9"""
    x = np.asarray(x, dtype=float)
    if x.ndim == 1: x = np.stack([x, x])
    x = np.stack([hp(c, 90) for c in x])
    return chuan(x, 0.9)


def tao_mot(kieu, dai, kg, seed):
    x = CONG_THUC[kieu](dai, seed)
    x = np.asarray(x, dtype=float)
    if x.ndim == 1: x = vang(x, kg, seed)
    else: x = np.stack([vang(c, kg, seed + i) for i, c in enumerate(x)])
    return ve_tieng(x)


# ═════════════ BẢNG + MỐC ═════════════
def doc_json(p, mac=None):
    try:
        with open(p, encoding='utf-8-sig') as f: return json.load(f)
    except (OSError, ValueError): return mac


def giay(luc, shots):
    if isinstance(luc, (int, float)): return float(luc)
    m = re.fullmatch(r'(S\d+)(?:\.(\w+))?([+-][\d.]+)?', str(luc).strip())
    if not m: raise SystemExit(f'mốc hỏng: {luc}')
    sh = next((s for s in shots if s['id'] == m.group(1)), None)
    if not sh: raise SystemExit(f'không có cảnh {m.group(1)}')
    t = sh['t0'] if not m.group(2) else (sh.get('ev') or {}).get(m.group(2))
    if t is None: raise SystemExit(f'cảnh {m.group(1)} không có mốc "{m.group(2)}"')
    return round(float(t) + float(m.group(3) or 0), 3)


def bang(da):
    B = doc_json(os.path.join(da, 'tieng', 'bang-tieng.json'))
    if not B: raise SystemExit('thiếu tieng/bang-tieng.json')
    shots = doc_json(os.path.join(da, 'out', 'shots.json'), [])
    ds = []
    for i, x in enumerate(B['tieng']):
        if not isinstance(x, dict) or 'ten' not in x: continue          # dòng ghi chú
        y = {k: v for k, v in x.items() if not k.startswith('_')}; y['t'] = giay(x['luc'], shots); y['seed'] = 1000 + i * 17
        if y['kieu'] not in CONG_THUC: raise SystemExit(f'{x["ten"]}: không có công thức "{y["kieu"]}" — xem danh sách: python -I tieng/may/tieng_code.py kieu')
        ds.append(y)
    return ds, shots


def ghi_wav(p, x):
    import scipy.io.wavfile as WF
    os.makedirs(os.path.dirname(p), exist_ok=True)
    WF.write(p, SR, (np.clip(x.T, -1, 1) * 32767).astype(np.int16))


def doc_am(p):
    """đọc mọi tệp tiếng qua ffmpeg → stereo float 48 kHz"""
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    if r.returncode: raise SystemExit(f'không đọc được {p}')
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).T.astype(float)


def lenh_tao(da):
    ds, shots = bang(da)
    T = shots[-1]['t1'] if shots else 0
    for x in ds:
        y = tao_mot(x['kieu'], float(x.get('dai', 1.0)), x.get('kg', 'phong'), x['seed'])
        ghi_wav(os.path.join(da, 'tieng', 'code', x['ten'] + '.wav'), y)
    hop = {'_ghi': 'sinh từ tieng/bang-tieng.json bằng tieng_code.py tao — cùng bảng với tầng code (giây đã đổi từ mốc cảnh)',
           'tieng': [{'ten': x['ten'], 'ta': x['ta'], 'dai': max(0.5, round(float(x.get('dai', 1.0)), 1)), 'giay': x['t'], 'muc': x['muc']} for x in ds]}
    with open(os.path.join(da, 'tieng-dong.json'), 'w', encoding='utf-8') as f: json.dump(hop, f, ensure_ascii=False, indent=1)
    n_phut = len(ds) / (T / 60) if T else 0
    print(f'tạo {len(ds)} tiếng code → tieng/code/ · {n_phut:.1f} tiếng / phút (luật ≤ 15) · tieng-dong.json cho tầng ElevenLabs')
    if n_phut > 15: print('  ⚠ VƯỢT 15 tiếng / phút — bớt tiếng')


def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)


def lenh_tron(da, lop, ra, nhac=None, nhac_db=-15.0):
    ds, shots = bang(da)
    v = doc_am(os.path.join(da, 'audio', 'voice.wav'))
    T = max(shots[-1]['t1'] if shots else 0, v.shape[1] / SR)
    N = int(T * SR) + SR
    V = np.zeros((2, N)); V[:, : v.shape[1]] = v
    # mức giọng = RMS các khung 50 ms đang nói (trên đỉnh − 35 dB)
    fr = int(0.05 * SR); m = V[0, : N // fr * fr].reshape(-1, fr); e = 20 * np.log10(np.sqrt((m ** 2).mean(1)) + 1e-12)
    noi = e > e.max() - 35; Vdb = 10 * np.log10(np.mean(10 ** (e[noi] / 10)))
    # nhạc: dưới giọng nhac_db (đo lúc đang nói), không né
    out = V.copy()
    pn = nhac or os.path.join(da, 'out', 'nhac-nen.wav')
    if os.path.isfile(pn):
        mz = doc_am(pn); M = np.zeros((2, N)); M[:, : min(N, mz.shape[1])] = mz[:, :N]
        mm = M[0, : N // fr * fr].reshape(-1, fr); em = (mm ** 2).mean(1)
        Mdb = 10 * np.log10(np.mean(em[noi[: len(em)]]) + 1e-12)
        out += M * 10 ** ((Vdb + nhac_db - Mdb) / 20)
    # lớp tiếng động
    S = np.zeros((2, N)); bao = []
    kho = doc_json(os.path.join(da, '02-tieng-dong', 'kho.json'), {}) or {}
    hopj = {x['ten']: x for x in (doc_json(os.path.join(da, 'tieng-dong.json'), {}) or {}).get('tieng', [])}
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    for x in ds:
        if lop == 'code': p = os.path.join(da, 'tieng', 'code', x['ten'] + '.wav')
        else:
            import dung_chung as C
            h = hopj.get(x['ten']); b = C.bam('td1', ' '.join(h['ta'].split()), h['dai'], 'eleven_text_to_sound_v2', 0.45) if h else None
            p = os.path.join(da, '02-tieng-dong', 'kho', b + '.mp3') if b else ''
            if not os.path.isfile(p): bao.append(f'  ✗ {x["ten"]}: chưa có tệp ElevenLabs (bỏ qua)'); continue
        if not os.path.isfile(p): bao.append(f'  ✗ {x["ten"]}: thiếu {p}'); continue
        y = doc_am(p); y = np.stack([hp(c, 90) for c in y])
        dmax = float(x.get('dai', 1.0)) + 2.5   # 11lab trả đúng độ dài; code có đuôi vang
        y = y[:, : int(dmax * SR)]
        # mức: RMS phần to (khung trong 20 dB của khung to nhất) = giọng + muc
        yy = y[0][: len(y[0]) // fr * fr].reshape(-1, fr) if len(y[0]) >= fr else y[0][None, :]
        ey = 20 * np.log10(np.sqrt((yy ** 2).mean(1)) + 1e-12); Sdb = 10 * np.log10(np.mean(10 ** (ey[ey > ey.max() - 20] / 10)))
        g = 10 ** ((Vdb + float(x['muc']) - Sdb) / 20)
        # 11lab: tiếng có thể có khoảng lặng đầu → dời cho cú đánh trùng mốc hình
        lech = 0
        if lop != 'code':
            on_ = np.where(np.abs(y[0]) > np.abs(y[0]).max() * 0.25)[0]; lech = int(on_[0]) if len(on_) else 0
            lech = min(lech, int(0.3 * SR)) if x.get('danh_dau', True) else 0
        i = int(x['t'] * SR) - lech
        for c in range(2):
            a = max(0, i); b2 = min(N, i + y.shape[1])
            if b2 > a: S[c, a:b2] += y[c, a - i: b2 - i] * g
        bao.append(f'  {x["t"]:6.2f}s  {x["ten"]:<14} {x["muc"]:+.0f} dB')
    # cả lớp tự né −3 dB khi đang có lời (mượt 80 ms)
    duck = np.repeat(np.where(noi, 10 ** (-3 / 20), 1.0), fr); duck = np.pad(duck, (0, max(0, N - len(duck))), constant_values=1.0)[:N]
    k = int(0.08 * SR); duck = np.convolve(duck, np.ones(k) / k, mode='same')
    out += S * duck
    tam = ra + '.tam.wav'; ghi_wav(tam, np.clip(out / max(1.0, np.abs(out).max()), -1, 1) * 0.99)
    # đo LUFS → kéo về −18 · chặn đỉnh −1 dBTP
    r = subprocess.run([FF, '-hide_banner', '-nostats', '-i', tam, '-af', 'loudnorm=I=-18:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    j = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S).group(0))
    g = -18.0 - float(j['input_i'])
    subprocess.run([FF, '-y', '-v', 'error', '-i', tam, '-af', f'volume={g:.2f}dB,alimiter=limit=0.85:attack=2:release=60:level=disabled', '-ar', str(SR), '-c:a', 'pcm_s16le', ra], check=True)
    os.remove(tam)
    r = subprocess.run([FF, '-hide_banner', '-nostats', '-i', ra, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    tail = r.stderr[r.stderr.rfind('Summary:'):]
    I = re.search(r'I:\s+(-?[\d.]+)', tail); L = re.search(r'LRA:\s+(-?[\d.]+)', tail); P = re.search(r'Peak:\s+(-?[\d.]+)', tail)
    print(f'trộn lớp "{lop}" → {ra}')
    print('\n'.join(bao))
    print(f'  tổng: {I.group(1) if I else "?"} LUFS · LRA {L.group(1) if L else "?"} · đỉnh thật {P.group(1) if P else "?"} dBTP · {len(ds)} tiếng / {T:.1f} s = {len(ds) / (T / 60):.1f} / phút')
    # v1.3: chấm theo sách 13.8 (−18 LUFS, LRA 3–4,5, đỉnh ≤ −1 dBTP)
    def _xet(v, a, b): return '?' if v is None else ('ĐẠT' if a <= v <= b else f'TRƯỢT (dải {a}…{b})')
    fI, fL, fP = [float(m.group(1)) if m else None for m in (I, L, P)]
    print(f'  KẾT LUẬN tiếng: LUFS {_xet(fI, -18.5, -17.5)} · LRA {_xet(fL, 3, 4.5)} · đỉnh {_xet(fP, -99, -1)}')
    if fL is not None and fL < 3: print('  LRA thấp (tiếng phẳng quá): tăng độ chênh nhạc giữa đoạn mỏng / đoạn dày (bảng nhạc: đoạn sau bùm, đoạn kết), bùm cuối móc to hơn (−8 dB so với giọng), hoặc giảm nén. Đoạn 60 s LRA thường thấp hơn video dài, sát 3 thì chấp nhận được.')
    # v1.4: đuôi không lời. Đoạn ngắn (< 2 phút) kết nhạc ≤ 3 s; luật kết 12–15 s (sách 13.7) chỉ cho video trọn
    k_noi = np.nonzero(noi)[0]; het_loi = (k_noi[-1] + 1) * fr / SR if len(k_noi) else 0.0; duoi = T - het_loi
    doan_ngan = T < 120
    if doan_ngan and duoi > 3: print(f'  ⚠ ĐUÔI KHÔNG LỜI {duoi:.1f} s > 3 s (hết lời ở {het_loi:.1f} s / {T:.1f} s): đoạn ngắn kết nhạc ≤ 3 s. Cắt video ngắn lại (`-t`), hoặc cho đoạn nhạc kết vào ngay sau câu cuối. Đuôi dài là lý do hay gặp của LRA cao ở đoạn ngắn.')
    else: print(f'  đuôi không lời {duoi:.1f} s ({"đoạn ngắn: ≤ 3 s ĐẠT" if doan_ngan else "video trọn: kết nhạc 12–15 s theo sách 13.7"})')
    if fL is not None and fL > 4.5:
        if doan_ngan and duoi > 3: print('  LRA cao: trước hết là do đuôi nhạc không lời dài (nhạc không lời thấp hơn đoạn có lời ~10 dB). Rút đuôi ≤ 3 s, cho đoạn kết vào ngay sau câu cuối.')
        else: print('  LRA cao: nhạc / tiếng động chênh quá; hạ bùm, hạ đoạn nhạc dày, hoặc nâng đoạn nhạc mỏng.')


def lenh_bang(da):
    ds, _ = bang(da)
    print('| Giây | Hành động trên hình | Tiếng | Vì sao | Cách làm bản code | Mô tả gửi ElevenLabs | Mức |')
    print('|---|---|---|---|---|---|---|')
    for x in ds:
        cl = CACH_LAM.get(ten_chung(x['kieu']), '').split('\n')[0].replace('|', '/')
        print(f'| {x["t"]:.2f} | {x.get("hanh_dong", "")} | {x["ten"]} ({x["kieu"]}, {x.get("kg", "phong")}) | {x.get("vi_sao", "")} | {cl} | {x["ta"]} | {x["muc"]:+.0f} dB |')


def main(av):
    if len(av) >= 2 and av[1] == 'kieu':
        lenh_kieu(); return 0
    if len(av) < 3 or av[1] not in ('tao', 'tron', 'bang'):
        print(__doc__); return 1
    da = os.path.abspath(av[2])
    if av[1] == 'tao': lenh_tao(da)
    elif av[1] == 'bang': lenh_bang(da)
    else:
        lop = av[av.index('--lop') + 1] if '--lop' in av else 'code'
        ra = av[av.index('--ra') + 1] if '--ra' in av else os.path.join(da, 'out', f'tieng-{lop}.wav')
        nhac = av[av.index('--nhac') + 1] if '--nhac' in av else None
        ndb = float(av[av.index('--nhac-db') + 1]) if '--nhac-db' in av else -15.0
        lenh_tron(da, lop, os.path.abspath(ra), nhac, ndb)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
