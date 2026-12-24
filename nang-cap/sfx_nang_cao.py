# -*- coding: utf-8 -*-
"""KHO SOUND EFFECTS MỞ RỘNG & TRỘN ÂM THANH v3.0 (48 công thức SFX + Music Drop — không sửa tieng/).
  python -I nang-cap/sfx_nang_cao.py kieu
  python -I nang-cap/sfx_nang_cao.py tao  <du-an>
  python -I nang-cap/sfx_nang_cao.py tron <du-an> --ra <du-an>/audio/tron.wav [--nhac <du-an>/out/nhac-nen.wav] [--nhac-db -15]

Tương thích 100% với 22 công thức gốc của tieng/may/tieng_code.py + 26 công thức mở rộng (v2.0 + v2.8 + v3.0):
  v2.0: coi_bao_dong · loa_thong_bao · dam_manh · cao_cua · tim_dap · chuong_dien_thoai ·
        tut_mat_song · khoa_cua · voi_nuoc_kho · xe_ve_chai · cho_bep · buoc_chay
  v2.8: quat_tran · kinh_vo · xit_co2 · zombie_gam · kim_loai_va · mua_mai_ton ·
        cat_xich · phanh_xe · dap_cua_go · den_cup
  v3.0: vut_canh (whip-pan whoosh) · tim_dung (sub-bass drop khi ngắt nhạc/twist) ·
        tay_nam_cua (vặn tay nắm cửa lạch cạch) · tho_doc (thở dốc hồi hộp)
  + Tự động cắt nhạc nền đột ngột (Music Drop) theo `<du-an>/audio/ngat-nhac.json` khi trộn `--nhac`!
"""
import importlib.util, json, os, subprocess, sys
import numpy as np
from scipy import signal

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(GOC, "tieng", "may"))
_sp = importlib.util.spec_from_file_location("tc", os.path.join(GOC, "tieng", "may", "tieng_code.py"))
tc = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(tc)

SR = tc.SR

# ═════════════ 12 CÔNG THỨC SFX MỚI (v2.0) ═════════════

def k_coi_bao_dong(d, s):
    """Còi báo động khẩn cấp (quét 520 → 920 Hz 2 nhịp + nền rè loa)."""
    t = tc.t_(d)
    f = 680 + 210 * np.sin(2 * np.pi * 1.15 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    sig = 0.65 * np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.12 * tc.bp(tc.on(d, s), 500, 3200)
    return tc.bp(sig, 350, 3600) * tc.env(len(t), 0.08, max(0.3, d * 0.65), giu=max(0, d * 0.35))

def k_loa_thong_bao(d, s):
    """Chuông tinh-toong mở đầu loa phát thanh + tiếng rè điện nhẹ."""
    y = tc.nen(d)
    n1 = tc.sine(784, 0.38) * tc.env(int(0.38 * SR), 0.006, 0.22)
    n2 = tc.sine(587, 0.55) * tc.env(int(0.55 * SR), 0.006, 0.34)
    tc.dat(y, n1 * 0.85, 0.02); tc.dat(y, n2 * 0.85, 0.34)
    re_ = tc.bp(tc.on(d, s), 600, 3400) * 0.12 * tc.env(len(y), 0.05, d * 0.7)
    return tc.cong(y, re_)

def k_dam_manh(d, s):
    """Cú đấm võ thuật MMA: vút gió + cú đánh trầm 95 Hz + tát giòn 2,4 kHz."""
    y = tc.nen(d)
    vut = tc.bp(tc.on(0.16, s), 450, 2600) * tc.env(int(0.16 * SR), 0.05, 0.06)
    danh = tc.chuan(tc.thung(95, 0.22, s + 1, rung=0.35), 1.0)
    tat = tc.chuan(tc.cham(s + 2, 2400, 0.014), 0.85)
    tc.dat(y, vut * 0.55, 0.0); tc.dat(y, danh, 0.09); tc.dat(y, tat, 0.095)
    return y

def k_cao_cua(d, s):
    """Tiếng móng / vật sắc cào sột soạt trên cửa gỗ (XOẸT... XOẸT...)."""
    y = tc.nen(d)
    for k, tt in enumerate([0.05, min(d * 0.48, 0.62)]):
        dur = min(0.45, max(0.2, d - tt - 0.05))
        if dur <= 0.12: continue
        x = tc.bp(tc.on(dur, s + k * 5), 1200, 5600)
        mod = 0.6 + 0.4 * np.sin(2 * np.pi * (28 + k * 7) * tc.t_(dur))
        tc.dat(y, x * mod * tc.env(len(x), 0.03, dur * 0.55), tt)
    return y

def k_tim_dap(d, s):
    """Nhịp tim đập thình-thịch (65–95 Hz), 2 nhịp một chu kỳ."""
    y = tc.nen(d)
    tt = 0.04
    while tt < d - 0.28:
        b1 = tc.sine(88, 0.12, 52) * tc.env(int(0.12 * SR), 0.008, 0.06)
        b2 = tc.sine(76, 0.10, 48) * tc.env(int(0.10 * SR), 0.008, 0.05) * 0.72
        tc.dat(y, b1, tt); tc.dat(y, b2, tt + 0.19)
        tt += 0.72
    return tc.hp(y, 45)

def k_chuong_dien_thoai(d, s):
    """Chuông điện thoại rung + reo trong (2 hồi ngắn)."""
    y = tc.nen(d)
    for tt in (0.04, 0.55):
        if tt + 0.35 > d: break
        t = tc.t_(0.32)
        bell = (np.sin(2 * np.pi * 1318 * t) + 0.6 * np.sin(2 * np.pi * 1760 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 22 * t))
        tc.dat(y, bell * tc.env(len(t), 0.01, 0.22) * 0.7, tt)
    return y

def k_tut_mat_song(d, s):
    """Tiếng tút dài điện thoại mất sóng (425 Hz) rồi tách ngắt máy."""
    t = tc.t_(d)
    tut = np.sin(2 * np.pi * 425 * t) * tc.env(len(t), 0.01, max(0.3, d * 0.75), giu=max(0, d * 0.35)) * 0.65
    tach = tc.cham(s + 3, 2800, 0.012) * 0.7
    return tc.dat(tut, tach, max(0.05, d - 0.08))

def k_khoa_cua(d, s):
    """Tiếng chốt khóa kim loại cạch – tách rõ nét."""
    y = tc.nen(d)
    c1 = tc.cong(tc.chuan(tc.cham(s, 3600, 0.008), 0.8), tc.chuan(tc.thung(920, 0.06, s + 1), 0.6))
    c2 = tc.cong(tc.chuan(tc.cham(s + 2, 4200, 0.006), 0.9), tc.chuan(tc.thung(1350, 0.08, s + 3), 0.5))
    tc.dat(y, c1, 0.05); tc.dat(y, c2, min(0.24, d * 0.4))
    return y

def k_voi_nuoc_kho(d, s):
    """Vặn van + ống nước khò khè rít gió khô khốc."""
    y = tc.nen(d)
    van = tc.chuan(tc.thung(640, 0.07, s), 0.5)
    rit = tc.bp(tc.on(max(0.2, d - 0.15), s + 1), 900, 4200)
    mod = 0.55 + 0.45 * np.sin(2 * np.pi * 14 * (np.arange(len(rit)) / SR))
    tc.dat(y, van, 0.02); tc.dat(y, rit * mod * tc.env(len(rit), 0.04, len(rit) / SR * 0.55) * 0.7, 0.12)
    return y

def k_xe_ve_chai(d, s):
    """Xe đẩy cô bán ve chai: bánh lọc cọc + chai nhựa / lon nhôm va lách cách."""
    y = tc.nen(d)
    rng = tc._r(s)
    # nền bánh lăn nhẹ
    lan = tc.bp(tc.nau(d, s), 110, 420) * 0.42
    tc.dat(y, lan, 0.0)
    tt = 0.08
    while tt < d - 0.12:
        f_lon = 1650 + rng.random() * 1400
        lon = tc.sine(f_lon, 0.09, f_lon * 0.96) * tc.env(int(0.09 * SR), 0.002, 0.045) * (0.35 + 0.35 * rng.random())
        tc.dat(y, lon, tt)
        if rng.random() > 0.45:
            tc.dat(y, tc.chuan(tc.thung(240, 0.05, s + int(tt * 100)), 0.35), tt + 0.03)
        tt += 0.18 + rng.random() * 0.22
    return y

def k_cho_bep(d, s):
    """Sáng sớm ngoài chợ / hàng bún: lao xao xa + tiếng xèo nồi & chạm bát đĩa."""
    y = tc.nen(d)
    nen_ = tc.bp(tc.nau(d, s), 200, 1400) * 0.45
    xeo = tc.bp(tc.on(d, s + 1), 2600, 7200) * 0.20 * (0.75 + 0.25 * np.sin(2 * np.pi * 1.4 * tc.t_(d)))
    tc.dat(y, nen_ + xeo, 0.0)
    rng = tc._r(s + 2)
    tt = 0.22
    while tt < d - 0.15:
        bat = tc.sine(2400 + rng.random() * 900, 0.08) * tc.env(int(0.08 * SR), 0.001, 0.035) * 0.28
        tc.dat(y, bat, tt)
        tt += 0.42 + rng.random() * 0.45
    return y

def k_buoc_chay(d, s):
    """Bước chân chạy gấp trên đường đá/sân trường (nhịp nhanh 0,19 s)."""
    return tc.k_buoc_chan(d, s, buoc=0.19)

# ═════════════ 10 CÔNG THỨC SFX THỰC TẾ MỚI (v2.8) ═════════════

def k_quat_tran(d, s):
    """Quạt trần cũ quay kẹt kẹt + tiếng gió ù đều phòng nóng."""
    t = tc.t_(d)
    gio = tc.bp(tc.nau(d, s), 90, 380) * (0.45 + 0.15 * np.sin(2 * np.pi * 2.2 * t))
    y = gio.copy()
    tt = 0.08
    while tt < d - 0.1:
        ket = tc.sine(1480, 0.07, 1320) * tc.env(int(0.07 * SR), 0.008, 0.04) * 0.28
        tc.dat(y, ket, tt)
        tt += 0.46
    return y

def k_kinh_vo(d, s):
    """Tiếng mặt kính vỡ choang + mảnh thủy tinh rơi lách tách."""
    y = tc.nen(d)
    rng = tc._r(s)
    choang_raw = tc.bp(tc.on(min(0.42, d), s), 1800, 9500)
    choang = choang_raw * tc.env(len(choang_raw), 0.003, 0.22) * 0.95
    va = tc.chuan(tc.thung(160, 0.14, s + 1), 0.65)
    tc.dat(y, choang, 0.01); tc.dat(y, va, 0.01)
    for k in range(18):
        tt = 0.04 + rng.random() * max(0.15, d - 0.14)
        f = 2800 + rng.random() * 5200
        m_raw = tc.sine(f, 0.06, f * 0.97)
        manh = m_raw * tc.env(len(m_raw), 0.001, 0.03) * (0.25 + 0.45 * rng.random())
        tc.dat(y, manh, tt)
    return y

def k_xit_co2(d, s):
    """Tiếng mở van cạch + luồng khí lạnh bình CO₂ xịt rít áp suất cao."""
    y = tc.nen(d)
    van = tc.chuan(tc.cham(s, 3200, 0.01), 0.65)
    xit = tc.bp(tc.on(max(0.2, d - 0.04), s + 1), 1600, 8800)
    xit = xit * tc.env(len(xit), 0.03, max(0.15, len(xit) / SR * 0.72)) * 0.92
    tc.dat(y, van, 0.01); tc.dat(y, xit, 0.03)
    return y

def k_zombie_gam(d, s):
    """Tiếng gầm gừ khò khè rùng rợn của xác sống (trầm khàn + hơi rít)."""
    t = tc.t_(d)
    f0 = 105 - 24 * (t / max(0.2, d)) + 14 * np.sin(2 * np.pi * 6.5 * t)
    ph = 2 * np.pi * np.cumsum(f0) / SR
    gam = (0.55 * np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.22 * np.sin(3 * ph)) * (0.65 + 0.35 * np.sin(2 * np.pi * 24 * t))
    kho = tc.bp(tc.on(d, s), 420, 2100) * 0.42
    sig = tc.bp(tc.cong(gam, kho), 75, 2200)
    return sig * tc.env(len(sig), 0.08, max(0.2, d * 0.7))

def k_kim_loai_va(d, s):
    """Thanh inox / bình sắt quật đập chát chúa (clang kim loại vang + trầm)."""
    y = tc.nen(d)
    vut_raw = tc.bp(tc.on(0.14, s), 550, 3200)
    vut = vut_raw * tc.env(len(vut_raw), 0.04, 0.05) * 0.5
    tram = tc.chuan(tc.thung(125, 0.22, s + 1), 0.95)
    h1 = tc.sine(940, min(0.65, d), 915)
    h1 = h1 * tc.env(len(h1), 0.002, max(0.05, len(h1) / SR * 0.78)) * 0.55
    h2 = tc.sine(1680, min(0.55, d), 1650)
    h2 = h2 * tc.env(len(h2), 0.002, max(0.05, len(h2) / SR * 0.65)) * 0.40
    h3 = tc.sine(2740, min(0.40, d))
    h3 = h3 * tc.env(len(h3), 0.001, max(0.04, len(h3) / SR * 0.52)) * 0.25
    vang = tc.cong(tc.cong(h1, h2), h3) * 0.85
    tc.dat(y, vut, 0.0); tc.dat(y, tram, 0.07); tc.dat(y, vang, 0.072)
    return y

def k_mua_mai_ton(d, s):
    """Mưa đêm rơi rào rào lên mái tôn nhà xe (nền đều + giọt gõ tôn)."""
    y = tc.cong(tc.bp(tc.on(d, s), 900, 6800) * 0.48, tc.bp(tc.nau(d, s + 1), 160, 750) * 0.36)
    rng = tc._r(s + 2)
    tt = 0.03
    while tt < d - 0.08:
        g_raw = tc.sine(1200 + rng.random() * 1400, 0.035)
        giot = g_raw * tc.env(len(g_raw), 0.001, 0.02) * (0.12 + 0.14 * rng.random())
        tc.dat(y, giot, tt)
        tt += 0.04 + rng.random() * 0.06
    return y * tc.env(len(y), 0.15, max(0.2, d * 0.85))

def k_cat_xich(d, s):
    """Kìm cộng lực siết sắt rít rồi đứt gãy cái CẠCH sắc gọn + xích rơi."""
    y = tc.nen(d)
    siet = tc.bp(tc.on(min(0.28, d * 0.45), s), 1400, 4800) * 0.35
    v_raw = tc.sine(1840, 0.18, 1720)
    tach = tc.cong(tc.chuan(tc.cham(s + 1, 4600, 0.008), 1.0), tc.chuan(v_raw * tc.env(len(v_raw), 0.001, 0.12), 0.85))
    roi = tc.chuan(tc.thung(380, 0.15, s + 2), 0.55)
    t_cat = min(0.26, d * 0.45)
    tc.dat(y, siet, 0.02); tc.dat(y, tach, t_cat); tc.dat(y, roi, min(d - 0.16, t_cat + 0.14))
    return y

def k_phanh_xe(d, s):
    """Tiếng lốp xe bán tải thắng kít rít trên đường ướt + máy gầm trầm."""
    t = tc.t_(d)
    f = 2450 - 720 * (t / max(0.2, d)) + 85 * np.sin(2 * np.pi * 16 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    rit_raw = tc.cong(0.6 * np.sin(ph), 0.3 * tc.bp(tc.on(d, s), 1600, 4400))
    rit = rit_raw * tc.env(len(rit_raw), 0.05, max(0.2, d * 0.72)) * 0.72
    may = tc.bp(tc.cong(tc.sine(68, d, 52), tc.nau(d, s + 1) * 0.6), 45, 240) * 0.62
    return tc.cong(rit, may)

def k_dap_cua_go(d, s):
    """Tiếng đập cửa gỗ / cửa sắt thình thình dồn dập (3–4 cú đập mạnh)."""
    y = tc.nen(d)
    tt = 0.04
    k = 0
    while tt < d - 0.22:
        cu = tc.cong(tc.chuan(tc.thung(112 + (k % 2) * 18, 0.18, s + k), 0.95), tc.chuan(tc.cham(s + k + 9, 1400, 0.015), 0.45))
        tc.dat(y, cu, tt)
        tt += 0.34
        k += 1
    return y

def k_den_cup(d, s):
    """Cầu dao nhảy tạch + điện cả tòa sập cái rụp (hạ tần 120→28 Hz)."""
    y = tc.nen(d)
    tach = tc.chuan(tc.cham(s, 3800, 0.008), 0.85)
    t = tc.t_(min(0.65, d))
    f = 125 * np.exp(-t * 3.8) + 28
    sup = np.sin(2 * np.pi * np.cumsum(f) / SR) * tc.env(len(t), 0.006, len(t) / SR * 0.85) * 0.85
    tc.dat(y, tach, 0.02); tc.dat(y, sup, 0.05)
    return y


# ═════════════ 4 CÔNG THỨC SFX CAO TRÀO & CHUYỂN CẢNH NHANH (v3.0) ═════════════

def k_vut_canh(d, s):
    """Tiếng gió vút sắc gọn cho whip-pan / punch-zoom chuyển cảnh nhanh."""
    dur = min(0.45, max(0.18, d))
    t = tc.t_(dur)
    env_w = np.sin(np.pi * (t / dur)) ** 1.4
    gio = tc.bp(tc.on(dur, s), 320, 2600) * env_w
    tram = tc.sine(160, dur, 75) * env_w * 0.45
    y = tc.nen(d)
    tc.dat(y, tc.cong(gio, tram), 0.0)
    return y

def k_tim_dung(d, s):
    """Sub-bass drop trầm rùng mình (90 -> 34 Hz) ngay cú twist / ngắt nhạc."""
    t = tc.t_(d)
    f = 92 * np.exp(-t * 2.6) + 32
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * tc.env(len(t), 0.012, max(0.2, d * 0.88)) * 0.95
    hit = tc.chuan(tc.thung(68, 0.28, s), 0.75)
    return tc.dat(sub, hit, 0.0)

def k_tay_nam_cua(d, s):
    """Tiếng vặn tay nắm cửa sắt lạch cạch căng thẳng từ bên ngoài."""
    y = tc.nen(d)
    for k, tt in enumerate([0.04, 0.28, 0.56]):
        if tt + 0.14 > d: break
        c1 = tc.cong(tc.chuan(tc.cham(s + k * 2, 2900, 0.01), 0.75), tc.chuan(tc.thung(780 + k * 90, 0.07, s + k * 2 + 1), 0.6))
        tc.dat(y, c1, tt)
    return y

def k_tho_doc(d, s):
    """Tiếng thở dốc gấp gáp sau khi chạy thoát hoặc nấp trong tối."""
    y = tc.nen(d)
    tt = 0.05
    k = 0
    while tt < d - 0.32:
        h = tc.bp(tc.on(0.24, s + k), 650, 2400) * tc.env(int(0.24 * SR), 0.05, 0.14) * (0.65 if k % 2 == 0 else 0.48)
        tc.dat(y, h, tt)
        tt += 0.44
        k += 1
    return y


MO_RONG = {
    "coi_bao_dong":      (k_coi_bao_dong,      "còi báo động khẩn cấp + rè loa"),
    "loa_thong_bao":     (k_loa_thong_bao,     "chuông tinh-toong mở đầu loa phát thanh"),
    "dam_manh":          (k_dam_manh,          "cú đấm võ thuật: vút + đánh trầm + tát giòn"),
    "cao_cua":           (k_cao_cua,           "tiếng cào XOẸT trên cửa gỗ"),
    "tim_dap":           (k_tim_dap,           "nhịp tim đập thình thịch"),
    "chuong_dien_thoai": (k_chuong_dien_thoai, "chuông điện thoại rung reo 2 hồi"),
    "tut_mat_song":      (k_tut_mat_song,      "tiếng tút dài điện thoại mất sóng rồi cúp"),
    "khoa_cua":          (k_khoa_cua,          "chốt khóa kim loại cạch-tách"),
    "voi_nuoc_kho":      (k_voi_nuoc_kho,      "vặn van ống nước rít gió khô khốc"),
    "xe_ve_chai":        (k_xe_ve_chai,        "xe đẩy ve chai lọc cọc lách cách"),
    "cho_bep":           (k_cho_bep,           "chợ sớm xèo nồi bát đĩa"),
    "buoc_chay":         (k_buoc_chay,         "bước chân chạy gấp nhịp 0,19 s"),
    "quat_tran":         (k_quat_tran,         "quạt trần cũ quay kẹt kẹt + gió phòng nóng"),
    "kinh_vo":           (k_kinh_vo,           "kính vỡ choang + mảnh thủy tinh rơi"),
    "xit_co2":           (k_xit_co2,           "van cạch + luồng khí CO₂ xịt áp suất cao"),
    "zombie_gam":        (k_zombie_gam,        "tiếng gầm gừ khò khè xác sống"),
    "kim_loai_va":       (k_kim_loai_va,       "thanh inox / bình sắt quật đập vang"),
    "mua_mai_ton":       (k_mua_mai_ton,       "mưa đêm rào rào trên mái tôn nhà xe"),
    "cat_xich":          (k_cat_xich,          "kìm cộng lực siết cắt đứt xích sắt cái cạch"),
    "phanh_xe":          (k_phanh_xe,          "lốp xe thắng kít đường ướt + máy gầm"),
    "dap_cua_go":        (k_dap_cua_go,        "tiếng đập cửa gỗ / sắt thình thình"),
    "den_cup":           (k_den_cup,           "cầu dao nhảy tạch + sập điện toàn tòa"),
    "vut_canh":          (k_vut_canh,          "gió vút sắc gọn cho whip-pan / punch-zoom"),
    "tim_dung":          (k_tim_dung,          "sub-bass drop trầm rùng mình ngay cú twist"),
    "tay_nam_cua":       (k_tay_nam_cua,       "tay nắm cửa sắt xoay lạch cạch ngoài phòng"),
    "tho_doc":           (k_tho_doc,           "thở dốc gấp gáp sau pha chạy thoát"),
}

# Đăng ký trực tiếp vào bảng công thức trong bộ nhớ của tieng_code (KHÔNG sửa tệp tieng/)
for k, (fn, mt) in MO_RONG.items():
    tc.CONG_THUC[k] = fn
    tc.CACH_LAM[k] = mt


def lenh_tao(da):
    """Sinh toàn bộ wav SFX vào <du-an>/tieng/code/ (vá luôn lỗi thiếu trường 'ta')."""
    p_bang = os.path.join(da, "tieng", "bang-tieng.json")
    raw = json.load(open(p_bang, encoding="utf-8"))
    # Tự điền 'ta' mặc định nếu thiếu để tieng_code.lenh_tao không bao giờ lỗi KeyError
    sua = False
    for it in raw.get("tieng", []):
        if "ten" in it and "ta" not in it:
            it["ta"] = it.get("hanh_dong") or it.get("kieu") or it["ten"]
            sua = True
    if sua:
        json.dump(raw, open(p_bang, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    tc.lenh_tao(da)


def ap_ngat_nhac(da, nhac_path):
    """v3.0: Nếu dự án có audio/ngat-nhac.json thì tạo bản nhạc nền đã cắt đột ngột (Music Drop)
    ở đúng các mốc cao trào/twist rồi trả về đường dẫn bản nhạc tạm đó."""
    p_nn = os.path.join(da, "audio", "ngat-nhac.json")
    if not os.path.isfile(p_nn) or not os.path.isfile(nhac_path):
        return nhac_path, None
    drops = json.load(open(p_nn, encoding="utf-8"))
    if not drops:
        return nhac_path, None
    conds = [f"between(t,{max(0.0, float(d['luc'])):.2f},{float(d['luc']) + max(0.25, float(d.get('dai', 0.75))):.2f})" for d in drops]
    af = f"volume=enable='{'+'.join(conds)}':volume=0.04"
    tmp_nhac = os.path.join(da, "audio", "_nhac_drop_tmp.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", nhac_path, "-af", af, tmp_nhac], check=True)
    print(f"→ áp dụng {len(drops)} mốc ngắt nhạc đột ngột (Music Drop) từ audio/ngat-nhac.json")
    return tmp_nhac, tmp_nhac


def main(av):
    if len(av) < 2 or av[1] == "kieu":
        print(f"=== {len(MO_RONG)} CÔNG THỨC SFX NÂNG CAO (v3.0) ===")
        for k, (_, mt) in MO_RONG.items():
            print(f"  {k:<20} {mt}")
        print("\n=== + 22 CÔNG THỨC GỐC CỦA BỘ ===")
        tc.lenh_kieu()
        return 0
    cmd = av[1]
    if cmd == "tao":
        lenh_tao(av[2])
        return 0
    if cmd == "tron":
        args_tr = list(av[1:])
        tmp_del = None
        if len(args_tr) >= 2 and "--nhac" in args_tr:
            i_nhac = args_tr.index("--nhac")
            if i_nhac + 1 < len(args_tr):
                nhac_moi, tmp_del = ap_ngat_nhac(os.path.abspath(args_tr[1]), args_tr[i_nhac + 1])
                args_tr[i_nhac + 1] = nhac_moi
        try:
            return tc.main(["tieng_code.py"] + args_tr)
        finally:
            if tmp_del and os.path.exists(tmp_del):
                os.remove(tmp_del)
    return tc.main(["tieng_code.py"] + av[1:])


if __name__ == "__main__":
    sys.exit(main(sys.argv))
