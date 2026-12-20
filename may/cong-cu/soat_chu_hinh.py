# -*- coding: utf-8 -*-
"""MÁY SOÁT CHỮ TRÊN HÌNH (v1.3, v1.4 thêm chữ nhỏ): chụp các khung có chữ trên màn, tìm vùng chữ, phóng to, ghép thành MỘT tờ để
người soát dấu bằng mắt (dấu rơi, dấu đè dòng trên, chữ thiếu dấu, sai chính tả). Máy không chấm dấu: máy chỉ gom chữ cho người nhìn (sách 10.1.5).
  python -I may/cong-cu/soat_chu_hinh.py <du-an> [--ra <tệp .jpg>] [--khung 25,55,…] [--giay 33.5,34] [--k 2.5]
  python -I may/cong-cu/soat_chu_hinh.py --anh <thư mục / tệp .png,…> --ra <tệp .jpg> [--phong-vat <khoá> | --du-an <dự án>]   (soát ảnh có sẵn)
Khung lấy từ <du-an>/canh.json:
  · cảnh "the_den": true hoặc "chuong": true → khung gần cuối cảnh (chữ đã hiện đủ);
  · mỗi câu trong "noi" (mã: [vai, lời, giây đầu, giây cuối]) → khung gần cuối câu;
  · mỗi cảnh có "chu_man": [giây, …] (tuỳ chọn: lúc chữ địa danh / nhãn tên / năm / chữ trên vật đã hiện đủ) → đúng các giây đó;
  · mọi cảnh còn lại → khung gần cuối cảnh, chỉ giữ nếu máy thấy chữ (bắt địa danh, nhãn tên, chữ trên vật khi chưa ghi "chu_man").
--giay (v1.4): thêm khung bất kỳ theo giây giọng (cùng thang t0 / t1 của canh.json), bắt buộc lên tờ, ví dụ --giay 33.5,34.
--khung: tự chọn số khung (tính từ t0 cảnh đầu, 30 hình/giây), bỏ qua canh.json.
Ra: <du-an>/out/soat-chu-hinh.jpg (hoặc --ra; muốn không ghi gì vào dự án thì luôn đưa --ra). Ảnh chụp để ở thư mục tạm, xoá khi xong.
Tìm vùng chữ, hai lớp:
  1. CHỮ NỔI (phụ đề, thẻ đen, địa danh): điểm trắng (≥ 200, không màu) sát viền / nền đen (≤ 60), gom khối, giữ khối có dáng chữ
     (nét mảnh, nhiều lần đổi trắng ↔ đen theo hàng); mảng trắng to (mặt, áo) bị bỏ trước. v1.4: bỏ khối TRÒN ĐỀU (mặt đồng hồ, đĩa).
  2. CHỮ NHỎ (v1.4, tên tàu, biển hiệu, nhãn bản đồ, chữ trên giấy): nét sáng mảnh nổi trên nền tối hơn (top-hat trắng) và nét tối mảnh
     trên nền sáng hơn (top-hat đen), tách thành từng mẩu; giữ mẩu cỡ một con chữ (cao 9–60 px), bỏ vòng tròn / ô vuông kín (cửa sổ tàu,
     mặt đồng hồ), rồi gom mẩu theo hàng ngang: một nhóm phải có ≥ 3 mẩu cùng chân dòng, bề ngang ≥ 1,8 lần bề cao, bề rộng các mẩu
     KHÔNG đều nhau (một dãy cửa sổ giống hệt nhau không phải chữ). Nhãn khung ghi "chữ nhỏ".
Vẫn có thể lọt vật nhỏ có nhiều nét (bàn phím, hàng rào) — thừa thì bỏ qua. Không thấy khối nào ở khung bắt buộc → lấy nửa khung
(trên / dưới) có nhiều điểm trắng hơn. Đã thử: ví dụ đầy đủ 24 khung ~40 s; bài thử bàn giao 4 bắt đủ "LẠC LONG", "HỒNG BÀNG",
"Hoàng Sa", "Trường Sa", không còn bắt mặt đồng hồ.
v1.5 thêm hai dòng cuối:
  · "phông chữ trên vật đọc được ở 26 px: ĐẠT / TRƯỢT" — đo phông label / propText dự án đang dùng (KIEU.ngonNgu + KIEU.phongVatVi
    trong index.html; ghi đè: --phong-vat merienda | sriracha | patrick …) bằng doc_chu_nho.py (râu ư / ơ, mũ, dấu tách rõ).
  · "dấu chạm mép khung: ĐẠT / TRƯỢT" — khối chữ cách mép khung < 0,35 chiều cao chữ hoa (≈ 1 chiều cao dấu) hoặc chạm hẳn
    mép (CẮT); in khung, toạ độ khối, mép nào, cách bao nhiêu px; nhãn mảnh trên tờ ghi "MÉP CẮT TRÊN" / "SÁT MÉP …".
    Bắt được biển "TIỆM CẦM ĐỒ" của bài thử bàn giao 5 (S11 cuối cảnh, khối chữ chạm mép trên)."""
import os, sys, subprocess, tempfile, glob, shutil, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass

FPS = 30


# ---- tìm vùng chữ ----
def tron_deu(trang, box):
    """khối trắng trong box là một đĩa tròn / bầu dục gần kín (mặt đồng hồ, đĩa, mặt trăng) → không phải chữ"""
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0
    if not (0.7 <= w / max(1, h) <= 1.45): return False
    o = ndimage.binary_fill_holes(trang[y0:y1, x0:x1])
    nh, n = ndimage.label(o)
    if not n: return False
    sz = ndimage.sum(o, nh, range(1, n + 1)); k = int(np.argmax(sz)) + 1; lon = nh == k
    if sz[k - 1] < 0.35 * w * h: return False
    ys, xs = np.where(lon); bw, bh = xs.max() - xs.min() + 1, ys.max() - ys.min() + 1
    return 0.75 <= bw / bh <= 1.33 and sz[k - 1] / (np.pi / 4 * bw * bh) >= 0.82


def vung_chu(im):
    """lớp 1: chữ nổi trắng có viền đen / trên nền đen"""
    x = np.asarray(im).astype(np.int16)
    trang0 = (x.min(2) >= 200) & (x.max(2) - x.min(2) <= 24); den = x.max(2) <= 60   # trắng hơi tối ở góc (tối góc) vẫn tính
    mang = ndimage.binary_dilation(ndimage.binary_opening(trang0, structure=np.ones((27, 27), bool)), iterations=3)
    trang = trang0 & ~mang                                            # bỏ mảng trắng to (mặt, áo, giấy): nét chữ mảnh hơn 27 px
    sat = trang & ndimage.binary_dilation(den, iterations=5)          # trắng sát viền / nền đen
    if sat.sum() < 150: return []
    gom = ndimage.binary_dilation(sat, structure=np.ones((11, 31), bool))  # nối các nét trong một chữ / một từ
    nhan, n = ndimage.label(gom); out = []
    for i, sl in enumerate(ndimage.find_objects(nhan), 1):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        h, w = y1 - y0, x1 - x0
        if h < 24 or w < 40 or h > 700: continue
        o = trang[y0:y1, x0:x1] & (nhan[y0:y1, x0:x1] == i); ti = o.mean()
        if o.sum() < 150: continue
        doi = np.abs(np.diff(o.astype(np.int8), axis=1))
        chay = o.sum() / max(1, doi.sum() / 2)                                 # độ dài trung bình một đoạn trắng theo hàng (nét chữ ~6–20 px)
        dong_chu = (doi.sum(1) >= 6).mean()                                    # tỉ lệ hàng có nhiều lần đổi trắng ↔ không trắng
        ti_sat = (sat[y0:y1, x0:x1] & o).sum() / o.sum()                       # trắng nằm sát viền đen (chữ có viền / nền đen)
        if not (0.03 <= ti <= 0.55 and chay <= 26 and dong_chu >= 0.2 and ti_sat >= 0.6): continue
        if tron_deu(trang0, (x0, y0, x1, y1)): continue                        # v1.4: mặt đồng hồ, đĩa tròn
        out.append((x0, y0, x1, y1))
    return out


def _nhom_chu(mask):
    """mẩu cỡ con chữ trong mask → các nhóm có dáng một dòng chữ. Trả [(x0, y0, x1, y1)]"""
    nh, n = ndimage.label(mask, structure=np.ones((3, 3), bool))
    if not n: return []
    sls = ndimage.find_objects(nh); manh = []
    for i, sl in enumerate(sls, 1):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        h, w = y1 - y0, x1 - x0
        if not (9 <= h <= 60 and 2 <= w <= min(220, max(75, 4.5 * h))) or max(h, w) / max(1, min(h, w)) > 8: continue   # chữ nghiêng hay dính 3–4 con
        c = nh[sl] == i; a = int(c.sum())
        if a < 14 or a > 0.75 * h * w and h * w > 120: continue                      # chấm lẻ · mảng đặc (ô màu, cửa sổ tô kín)
        f = ndimage.binary_fill_holes(c); af = int(f.sum())
        if af >= 0.6 * h * w and 0.7 <= w / h <= 1.45 and af - a >= 0.3 * af: continue   # vòng / ô kín (cửa sổ tàu, mặt đồng hồ)
        manh.append((x0, y0, x1, y1))
    if len(manh) < 3: return []
    # gom theo hàng ngang: hai mẩu cùng nhóm nếu chồng nhau theo chiều dọc và cách nhau ≤ 0,8 lần bề cao
    manh.sort(); cha = list(range(len(manh)))
    def goc(i):
        while cha[i] != i: cha[i] = cha[cha[i]]; i = cha[i]
        return i
    for i, p in enumerate(manh):
        hp = p[3] - p[1]
        for j in range(i + 1, len(manh)):
            q = manh[j]
            if q[0] - p[2] > 0.8 * max(hp, q[3] - q[1]): break
            if min(p[3], q[3]) - max(p[1], q[1]) > 0.3 * min(hp, q[3] - q[1]) or (abs(p[0] - q[0]) < hp and abs(q[3] - p[1]) < 0.5 * hp):  # cùng hàng · hoặc dấu ngay trên chữ
                cha[goc(j)] = goc(i)
    nhom = {}
    for i in range(len(manh)): nhom.setdefault(goc(i), []).append(manh[i])
    out = []
    for ms in nhom.values():
        if len(ms) < 3: continue
        hs = np.array([m[3] - m[1] for m in ms]); hm = hs.max()
        than = [m for m in ms if m[3] - m[1] >= 0.55 * hm]                        # thân chữ (bỏ dấu, chấm)
        if len(than) < 3: continue
        day = np.array([m[3] for m in than]); ws = np.array([m[2] - m[0] for m in than])
        if day.std() > 0.3 * hm: continue                                          # không cùng chân dòng
        if ws.std() / max(1, ws.mean()) < 0.12 and hs.std() / max(1, hs.mean()) < 0.08: continue   # mẩu đều nhau: dãy cửa sổ, hàng rào
        x0, y0 = min(m[0] for m in ms), min(m[1] for m in ms); x1, y1 = max(m[2] for m in ms), max(m[3] for m in ms)
        if (x1 - x0) < 1.8 * (y1 - y0) or (y1 - y0) > 110 or (x1 - x0) > 1400: continue
        out.append((x0, y0, x1, y1))
    return out


def vung_chu_nho(im):
    """lớp 2 (v1.4): chữ nhỏ trên vật / bản đồ — nét sáng trên nền tối hơn và nét tối trên nền sáng hơn"""
    x = np.asarray(im).astype(np.int16); g = x.mean(2); sat = x.max(2) - x.min(2)
    sang = (g - ndimage.grey_opening(g, size=(15, 15)) >= 55) & (g >= 165) & (sat <= 80)   # nét sáng mảnh hơn 15 px
    toi = (ndimage.grey_closing(g, size=(15, 15)) - g >= 70) & (g <= 95)                    # nét tối mảnh hơn 15 px
    return _nhom_chu(sang) + _nhom_chu(toi)


def sat_mep(box, W, H):
    """v1.5 DẤU CHẠM MÉP: khối chữ cách mép khung ít hơn một chiều cao dấu (≈ 0,35 chiều cao chữ hoa) → dấu dễ bị cắt.
    Chiều cao chữ hoa ước = cao khối / 1,35 (khối gồm cả dấu), không quá 6 % bề cao khung (khối nhiều dòng).
    Trả [] hoặc [(mép, cách px, cần px, 'CẮT' | 'SÁT')]: CẮT = khối chạm hẳn mép (≤ 1 px, chữ / dấu đã mất một phần)."""
    x0, y0, x1, y1 = box
    cap = min((y1 - y0) / 1.35, 0.06 * H); can = max(2, 0.35 * cap); out = []
    for ten, cach in (('trên', y0), ('dưới', H - y1), ('trái', x0), ('phải', W - x1)):
        if cach <= 1: out.append((ten, cach, can, 'CẮT'))
        elif cach < can: out.append((ten, cach, can, 'SÁT'))
    return out


def nua_khung(im):
    x = np.asarray(im).min(2) >= 200; h = x.shape[0] // 2
    return (0, 0, x.shape[1], h) if x[:h].sum() >= x[h:].sum() else (0, h, x.shape[1], x.shape[0])


def gop_khoi(vs, xa=110, doc_=50):
    """gộp các khối gần nhau (2 dòng của một câu, các chữ của một dòng)"""
    def gan(p, q):
        cung_dong = min(p[3], q[3]) - max(p[1], q[1]) > 0.4 * min(p[3] - p[1], q[3] - q[1]) and max(p[0], q[0]) - min(p[2], q[2]) < xa
        tren_duoi = max(p[1], q[1]) - min(p[3], q[3]) < doc_ and min(p[2], q[2]) - max(p[0], q[0]) > -60
        return cung_dong or tren_duoi
    gop = list(vs); doi = True
    while doi:
        doi = False
        for i in range(len(gop)):
            for j in range(i + 1, len(gop)):
                if gan(gop[i], gop[j]):
                    p, q = gop[i], gop[j]; gop[i] = (min(p[0], q[0]), min(p[1], q[1]), max(p[2], q[2]), max(p[3], q[3])); del gop[j]; doi = True; break
            if doi: break
    return sorted(gop, key=lambda b: (b[1], b[0]))


def tim_vung(im):
    """[(box, nhỏ?)]: chữ nổi trước, rồi chữ nhỏ không nằm trong khối chữ nổi"""
    to = gop_khoi(vung_chu(im))
    trong = lambda b, c: b[0] >= c[0] - 20 and b[1] >= c[1] - 20 and b[2] <= c[2] + 20 and b[3] <= c[3] + 20
    nho = [b for b in gop_khoi(vung_chu_nho(im), xa=60, doc_=12) if not any(trong(b, c) for c in to)]
    return [(b, False) for b in to] + [(b, True) for b in nho]


# ---- chạy ----
def main():
    a = sys.argv[1:]
    opt = lambda k, md=None: a[a.index(k) + 1] if k in a else md
    K = float(opt('--k', 2.5)); MAY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    tam = None; viec = []                                    # [(đường ảnh, nhãn, bắt buộc)]
    if opt('--anh'):
        if not opt('--ra'): sys.exit('--anh cần --ra <tệp .jpg>')
        RA = os.path.abspath(opt('--ra')); ps = []
        for p in opt('--anh').split(','):
            ps += sorted(glob.glob(os.path.join(p, '*.png'))) if os.path.isdir(p) else [p]
        viec = [(p, os.path.basename(p), True) for p in ps]
    else:
        if not a or not os.path.isdir(a[0]): sys.exit('dùng: python -I may/cong-cu/soat_chu_hinh.py <thư mục dự án> [--ra <tệp .jpg>] [--khung 25,55] [--giay 33.5,34] [--k 2.5]')
        DA = os.path.abspath(a[0]); RA = os.path.abspath(opt('--ra', os.path.join(DA, 'out', 'soat-chu-hinh.jpg')))
        # ---- 1. chọn khung: [(số khung, nhãn, bắt buộc)] ----
        kh = []
        if opt('--khung'):
            T0 = 0
            kh = [(int(f), f'khung {f}', True) for f in opt('--khung').split(',') if f.strip()]
        else:
            cj = canh.doc(DA); C = cj['canh']; T0 = C[0]['t0']
            fr = lambda g: max(0, int(round((g - T0) * FPS)))
            o_canh = lambda g: next((c['ma'] for c in C if c['t0'] <= g < c['t1']), C[-1]['ma'])
            da_co = set()
            for c in C:
                cuoi = max(c['t0'], c['t1'] - 0.2)
                if c.get('the_den') or c.get('chuong'):
                    kh.append((fr(cuoi), f"{c['ma']} {cuoi:.2f}s {'thẻ chương' if c.get('chuong') else 'thẻ đen'}", True)); da_co.add(c['ma'])
                for g in c.get('chu_man') or []:
                    kh.append((fr(g), f"{c['ma']} {g:.2f}s chữ màn", True))
            for ma, v in (cj.get('noi') or {}).items():
                g = max(v[2], v[3] - 0.2); kh.append((fr(g), f"{o_canh(g)} {g:.2f}s thoại {ma} ({v[0]})", True))
            for c in C:
                if c['ma'] in da_co: continue
                g = max(c['t0'], c['t1'] - 0.15); kh.append((fr(g), f"{c['ma']} {g:.2f}s (dò)", False))
            for g in (opt('--giay') or '').replace(';', ',').split(','):
                if g.strip(): g = float(g); kh.append((fr(g), f"{o_canh(g)} {g:.2f}s (--giay)", True))
        if opt('--giay') and opt('--khung'):
            kh += [(int(round(float(g) * FPS)), f'{float(g):.2f}s (--giay)', True) for g in opt('--giay').split(',') if g.strip()]
        seen, v2 = set(), []
        for f, n, b in kh:
            if f in seen:
                if b: v2 = [(ff, nn, True) if ff == f else (ff, nn, bb) for ff, nn, bb in v2]
                continue
            seen.add(f); v2.append((f, n, b))
        kh = sorted(v2)
        # ---- 2. chụp bằng render.js preview (thư mục tạm, không ghi vào dự án) ----
        tam = tempfile.mkdtemp(prefix='soat_chu_')
        dung = os.path.join(DA, 'dung') if os.path.isfile(os.path.join(DA, 'dung', 'index.html')) else DA
        ks = [f for f, _, _ in kh]
        for i in range(0, len(ks), 40):
            r = subprocess.run(['node', os.path.join(MAY, 'render.js'), 'preview', ','.join(map(str, ks[i:i + 40])), tam], cwd=dung, env=dict(os.environ, HTML='index.html'), capture_output=True, text=True, encoding='utf-8', errors='replace')
            if r.returncode: shutil.rmtree(tam, ignore_errors=True); sys.exit('chụp không được:\n' + (r.stdout + r.stderr)[-800:])
        viec = [(os.path.join(tam, f'f{f:04d}.png'), n, b) for f, n, b in kh]

    # ---- 3. tìm vùng chữ, cắt, phóng ----
    try: FONT = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 26)
    except Exception: FONT = ImageFont.load_default()
    manh, bo, so_nho, mep = [], [], 0, []
    for p, nhan_khung, bat_buoc in viec:
        if not os.path.exists(p): continue
        im = Image.open(p).convert('RGB'); W, H = im.size
        vs = tim_vung(im); nua = False
        if not vs:
            if not bat_buoc: bo.append(nhan_khung); continue
            vs = [(nua_khung(im), False)]; nhan_khung += ' · không thấy khối chữ, lấy nửa khung'; nua = True
        for (x0, y0, x1, y1), nho in vs:
            sm = [] if nua else sat_mep((x0, y0, x1, y1), W, H)                  # v1.5 dấu chạm mép khung
            if sm: mep.append((nhan_khung, (x0, y0, x1, y1), sm))
            le = 24 if nho else 14
            x0, y0, x1, y1 = max(0, x0 - le), max(0, y0 - le), min(W, x1 + le), min(H, y1 + le)
            c = im.crop((x0, y0, x1, y1)); k = min(K * (1.6 if nho else 1), 1800 / c.width)   # chữ nhỏ phóng thêm
            ghi = ''.join(f' · {"MÉP CẮT" if s[3] == "CẮT" else "SÁT MÉP"} {s[0].upper()}' for s in sm)
            manh.append((nhan_khung + (' · chữ nhỏ' if nho else '') + ghi, c.resize((int(c.width * k), int(c.height * k)), Image.LANCZOS)))
            so_nho += nho
    if tam: shutil.rmtree(tam, ignore_errors=True)
    if not manh: sys.exit(f'soát chữ trên hình: {len(viec)} khung, không thấy chữ nào')

    # ---- 4. ghép 1 tờ (nhiều cột nếu dài) ----
    CH = 34; rongCot = max(max(m.width for _, m in manh), 700) + 20
    cot, cur, hcur = [], [], 0
    for n, m in manh:
        h = m.height + CH + 14
        if cur and hcur + h > 4200: cot.append((cur, hcur)); cur, hcur = [], 0
        cur.append((n, m)); hcur += h
    cot.append((cur, hcur))
    to = Image.new('RGB', (rongCot * len(cot), max(h for _, h in cot) + 10), (255, 0, 160))   # nền hồng tím: nhìn rõ mép từng mảnh
    d = ImageDraw.Draw(to)
    for ci, (ms, _) in enumerate(cot):
        y = 6
        for n, m in ms:
            d.rectangle([ci * rongCot, y, ci * rongCot + rongCot - 10, y + CH - 4], fill=(20, 20, 20)); d.text((ci * rongCot + 8, y + 2), n, fill=(255, 255, 255), font=FONT)
            to.paste(m, (ci * rongCot, y + CH)); y += m.height + CH + 14
    if to.width > 3600: to = to.resize((3600, int(to.height * 3600 / to.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(RA), exist_ok=True); to.save(RA, quality=90)
    print(f'soát chữ trên hình: {len(viec)} khung chụp · {len(manh)} vùng chữ ({so_nho} chữ nhỏ; phóng ×{K:g}) → {RA}')
    if bo: print(f'  {len(bo)} khung dò không thấy chữ: ' + ', '.join(b.split(' ')[0] for b in bo))
    # ---- 5. v1.5: phông chữ trên vật đọc được ở 26 px · dấu chạm mép khung ----
    doc_chu_vat(a, opt, None if opt('--anh') else DA)
    if mep:
        print(f'  dấu chạm mép khung: TRƯỢT ({len(mep)} khối chữ cách mép < 0,35 chiều cao chữ hoa; nhãn "MÉP CẮT" / "SÁT MÉP" trên tờ — máy dò chữ có thể bắt nhầm vật nhiều nét, nhìn mảnh rồi bỏ qua nếu không phải chữ)')
        for n, (x0, y0, x1, y1), sm in mep:
            print(f'    {n} · khối ({x0}, {y0})–({x1}, {y1}) · ' + ' · '.join(f'{"CẮT" if s[3] == "CẮT" else "sát"} mép {s[0]}: cách {s[1]} px, cần ≥ {s[2]:.0f} px' for s in sm))
        print('    sửa: dời vật / chữ vào trong (chữ hoa có dấu: chừa ≥ 1 chiều cao dấu tới mép, tính cả máy quay phóng / lắc ở cuối cảnh).')
    else:
        print('  dấu chạm mép khung: ĐẠT (không khối chữ nào sát / chạm mép)')
    print('  mở tờ này, nhìn TỪNG dấu: dấu rơi khỏi chữ, dấu đè dòng trên, chữ thiếu dấu, sai chính tả (máy không chấm thay mắt).')


def doc_chu_vat(a, opt, DA):
    """v1.5: in "phông chữ trên vật đọc được ở 26 px: ĐẠT / TRƯỢT" cho phông dự án đang dùng (đọc KIEU.ngonNgu / KIEU.phongVatVi
    trong index.html) hoặc --phong-vat <khoá>. Soát ảnh có sẵn (--anh) mà không đưa --phong-vat / --du-an thì bỏ qua."""
    import doc_chu_nho as D
    try:
        k = opt('--phong-vat'); vo = None; nguon = '--phong-vat'
        if not k and opt('--du-an'): DA = os.path.abspath(opt('--du-an'))
        if not k and DA:
            k, nn, vo = D.phong_vat_du_an(DA); nguon = f'KIEU.ngonNgu = {nn}'
            if nn != 'vi': print('  phông chữ trên vật đọc được ở 26 px: (đề tiếng Anh, Patrick Hand: không cần râu / dấu Việt; muốn đo: --phong-vat <khoá>)'); return
        if not k: print('  phông chữ trên vật đọc được ở 26 px: (bỏ qua — soát ảnh rời, đưa --phong-vat <khoá> hoặc --du-an <thư mục>)'); return
        ok, kq, tenin = D.doc_duoc(k, 26, vo)
        truot = [c for c, _, _, o in kq if not o]
        print(f'  phông chữ trên vật đọc được ở 26 px: {"ĐẠT" if ok else "TRƯỢT"} · {tenin}, theo {nguon} ({len(kq) - len(truot)}/{len(kq)} cặp'
              + (f'; trượt {" ".join(truot)} → đề Việt đặt KIEU.phongVatVi = \'merienda\'' if truot else '') + ')')
    except SystemExit as e: print(f'  phông chữ trên vật đọc được ở 26 px: không đo được ({e})')
    except Exception as e: print(f'  phông chữ trên vật đọc được ở 26 px: không đo được ({type(e).__name__}: {e})')


if __name__ == '__main__':
    main()
