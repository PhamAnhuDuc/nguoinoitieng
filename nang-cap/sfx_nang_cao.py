# -*- coding: utf-8 -*-
"""KHO SOUND EFFECTS MỞ RỘNG & TRỘN ÂM THANH v2.0 (lớp riêng của kênh, không sửa tieng/).
  python -I nang-cap/sfx_nang_cao.py kieu
  python -I nang-cap/sfx_nang_cao.py tao  <du-an>
  python -I nang-cap/sfx_nang_cao.py tron <du-an> --ra <du-an>/audio/tron.wav [--nhac <du-an>/out/nhac-nen.wav] [--nhac-db -15]

Tương thích 100% với 22 công thức sẵn của tieng/may/tieng_code.py (vá luôn lỗi KeyError 'ta'),
đồng thời bổ sung 12 công thức SFX sống động cho truyện kể đời thường, sinh tồn & hành động:
  coi_bao_dong · loa_thong_bao · dam_manh · cao_cua · tim_dap · chuong_dien_thoai ·
  tut_mat_song · khoa_cua · voi_nuoc_kho · xe_ve_chai · cho_bep · buoc_chay
"""
import importlib.util, json, os, sys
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


MO_RONG = {
    "coi_bao_dong":      (k_coi_bao_dong,      "còi báo động khẩn cấp + rè loa"),
    "loa_thong_bao":     (k_loa_thong_bao,     "chuông tinh-toong mở đầu loa phát thanh"),
    "dam_manh":          (k_dam_manh,          "cú đấm võ thuật: vút + đánh trầm + tát giòn"),
    "cao_cua":           (k_cao_cua,           "tiếng cào XOẸT trên cửa gỗ"),
    "tim_dap":           (k_tim_dap,           "nhịp tim đập thình thịch"),
    "chuong_dien_thoai": (k_chuong_dien_thoai, "chuông điện thoại rung reo 2 hồi"),
    "tut_mat_song":      (k_tut_mat_song,      "tiếng tút dài điện thoại mất sóng rồi cúp"),
    "khoa_cua":          (k_khoa_cua,          "chốt khóa kim loại cạch – tách"),
    "voi_nuoc_kho":      (k_voi_nuoc_kho,      "vặn vòi nước rít gió khô khốc"),
    "xe_ve_chai":        (k_xe_ve_chai,        "xe đẩy lọc cọc + lon chai lách cách"),
    "cho_bep":           (k_cho_bep,           "chợ sáng + tiếng xèo nồi & chạm bát"),
    "buoc_chay":         (k_buoc_chay,         "bước chân chạy gấp"),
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


def main(av):
    if len(av) < 2 or av[1] == "kieu":
        print("=== 12 CÔNG THỨC SFX NÂNG CAO (v2.0) ===")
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
        # Truyền tiếp cho tc.main sau khi đã đăng ký 12 công thức mới
        return tc.main(["tieng_code.py"] + av[1:])
    return tc.main(["tieng_code.py"] + av[1:])


if __name__ == "__main__":
    sys.exit(main(sys.argv))
