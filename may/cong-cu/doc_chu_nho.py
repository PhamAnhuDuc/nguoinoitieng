# -*- coding: utf-8 -*-
"""KIỂM CHỮ NHỎ ĐỌC ĐƯỢC (v1.5): phông CÓ glyph ư / ơ chưa đủ — râu, mũ, dấu phải tách rõ khỏi chữ gốc ở cỡ nhỏ.
Bài thử bàn giao 5: Patrick Hand đủ 11/11 chữ thử, nhưng râu ư / ơ nằm ngang đầu chữ thường, ở cỡ 26 "Phương" đọc ra "Phuong".
Cách đo: dựng từng cặp chữ ở cỡ px (mặc định 26) đúng tệp phông + độ đậm + size-adjust + độ xiên trang dựng dùng, siêu mẫu ×4
rồi thu nhỏ, so ảnh chữ có dấu với chữ gốc (cùng gốc, cùng chân chữ):
  "ư"↔"u", "ơ"↔"o", "ă" "â"↔"a", "ê"↔"e", "ô"↔"o", "đ"↔"d", 7 cặp chữ hoa tương ứng, 5 dấu thanh trên "a", "ả"↔"ã", "à"↔"á".
  · mực khác = tổng |ảnh A − ảnh B| (đơn vị: điểm ảnh đậm trọn). Hai chữ cùng thân nên phần khác chính là râu / mũ / dấu.
  · cặp thường ĐẠT khi mực khác ≥ DAU × (cỡ / 26)²  (dấu đủ mực để mắt thấy; chấm nặng Patrick ở 26 px ≈ 4,2).
  · cặp có râu (ư ơ Ư Ơ) ĐẠT khi thêm một trong hai: râu NHÔ LÊN khỏi đầu chữ gốc ≥ RAU_LEN × cỡ / 26 px,
    hoặc râu ĐẬM (mực khác ≥ RAU_DAM × (cỡ / 26)²). Râu ngang đầu chữ mà mảnh (Patrick: nhô 0 px, mực 8) = TRƯỢT.
  python -I -X utf8 may/cong-cu/doc_chu_nho.py [patrick sriracha merienda dancing …] [--co 20,26,32] [--vo <thư mục vỏ>] [--chi-truot]
  python -I -X utf8 may/cong-cu/doc_chu_nho.py --du-an <thư mục dự án>      (phông chữ trên vật dự án đang dùng)
  python -I -X utf8 may/cong-cu/doc_chu_nho.py <tệp.ttf>[@wght][%size-adjust] …   (phông bất kỳ, xiên 0,2; ví dụ x.ttf@500%78)
Tên phông: trước hết là khoá KIEU.phongVatVi (PHONG_VAT_VI trong <vỏ>/chu.js: họ phông + độ xiên), sau đó là họ phông khai
trong <vỏ>/kieu.js (kaushan, meriendavat…; xiên 0,2). Vỏ mặc định: vo/ cạnh may/.
In ĐẠT / TRƯỢT từng cặp và một dòng tổng mỗi phông × cỡ. Mã thoát 1 nếu có phông TRƯỢT ở cỡ 26.
Hàm dùng lại: doc_duoc(ten, co, vo) · phong_vat_du_an(<dự án>) — soat_chu_hinh.py gọi hai hàm này."""
import os, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass

DAU = 4.0          # mực khác tối thiểu của một dấu / mũ ở cỡ 26
RAU_LEN = 1.8      # râu ư / ơ nhô lên khỏi đầu chữ gốc tối thiểu ở cỡ 26 (px, ≈ 0,07 cỡ chữ) …
RAU_DAM = 11.0     # … hoặc râu đậm: mực khác tối thiểu ở cỡ 26
XIEN = 0.2         # propText tiếng Anh: ctx.transform(1, 0, -0.2, 1, …) ≈ 11°
SS = 4             # siêu mẫu ×4 rồi thu nhỏ (gần cách trình duyệt khử răng cưa)
CAP = [('ư', 'u'), ('ơ', 'o'), ('ă', 'a'), ('â', 'a'), ('ê', 'e'), ('ô', 'o'), ('đ', 'd'),
       ('Ư', 'U'), ('Ơ', 'O'), ('Ă', 'A'), ('Â', 'A'), ('Ê', 'E'), ('Ô', 'O'), ('Đ', 'D'),
       ('à', 'a'), ('á', 'a'), ('ả', 'a'), ('ã', 'a'), ('ạ', 'a'), ('ả', 'ã'), ('à', 'á')]
RAU = {'ư', 'ơ', 'Ư', 'Ơ'}
MAY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO_MD = os.path.join(os.path.dirname(MAY), 'vo')


def khai_phong(vo=None):
    """{họ phông viết thường: (tệp, wght, size-adjust)} đọc từ mảng @font-face trong <vỏ>/kieu.js"""
    vo = vo or VO_MD
    src = open(os.path.join(vo, 'kieu.js'), encoding='utf-8').read()
    return {n.lower(): (os.path.join(vo, f), int(w) if w else None, int(sa) / 100 if sa else 1.0)
            for n, f, w, sa in re.findall(r"\['(\w+)',\s*'([^']+\.ttf)'(?:,\s*(\d+))?(?:,\s*'(\d+)%')?\]", src)}


def phong_vat(vo=None):
    """{khoá KIEU.phongVatVi: (họ phông, xiên)} đọc từ PHONG_VAT_VI trong <vỏ>/chu.js"""
    src = open(os.path.join(vo or VO_MD, 'chu.js'), encoding='utf-8').read()
    m = re.search(r'const PHONG_VAT_VI = \{(.*?)\n\};', src, re.S)
    return {k: (t, float(x)) for k, t, x in re.findall(r"(\w+): \{ ten: '(\w+)', xien: ([\d.]+)", m.group(1))} if m else {}


def mo_phong(ten, vo=None):
    """→ (tên in, tệp, wght, size-adjust, xiên)"""
    m = re.match(r'^(.*?\.ttf)(?:@(\d+))?(?:%(\d+))?$', ten, re.I)
    if m: return os.path.basename(m.group(1)), m.group(1), int(m.group(2)) if m.group(2) else None, int(m.group(3)) / 100 if m.group(3) else 1.0, XIEN
    k, pv, t = khai_phong(vo), phong_vat(vo), ten.lower()
    if t in pv:
        ho, xien = pv[t]
        return (f'{ten} ({ho}, xiên {xien:g})',) + k[ho.lower()] + (xien,)
    if t in k: return (ten,) + k[t] + (XIEN,)
    raise SystemExit(f'không có phông "{ten}" (khoá chữ trên vật: {", ".join(pv)}; họ phông kieu.js: {", ".join(k)})')


def phong_vat_du_an(da):
    """(khoá phông chữ trên vật, ngôn ngữ, thư mục vỏ) của một dự án: đọc dòng nạp kieu.js + KIEU.ngonNgu / KIEU.phongVatVi
    trong <dự án>/dung/index.html (hoặc <dự án>/index.html). Tiếng Anh → 'patrick'."""
    dung = os.path.join(da, 'dung') if os.path.isfile(os.path.join(da, 'dung', 'index.html')) else da
    src = open(os.path.join(dung, 'index.html'), encoding='utf-8').read()
    vo = VO_MD
    m = re.search(r'<script src="([^"]*?)kieu\.js"', src)
    if m and not re.search(r'vo-trong', m.group(1)): vo = os.path.normpath(os.path.join(dung, m.group(1)))
    nn = (re.findall(r"KIEU\.ngonNgu\s*=\s*['\"](\w+)", src) or ['en'])[-1]
    pv = (re.findall(r"KIEU\.phongVatVi\s*=\s*['\"](\w+)", src) or ['merienda'])[-1]
    return (pv if nn == 'vi' else 'patrick'), nn, vo


def dung_chu(ch, tep, w, sa, co, xien=XIEN, to=False):
    """ảnh mực [0..1] của một chữ ở cỡ co px, xiên như propText (gốc chữ + chân chữ cố định để so điểm ảnh); to = ảnh siêu mẫu ×SS"""
    f = ImageFont.truetype(tep, max(1, round(co * sa * SS)))
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    H = Wd = co * SS * 3; y0 = co * SS * 2
    im = Image.new('L', (Wd, H), 0)
    ImageDraw.Draw(im).text((co * SS, y0), ch, font=f, fill=255, anchor='ls')
    im = im.transform(im.size, Image.AFFINE, (1, xien, -xien * y0, 0, 1, 0), resample=Image.BICUBIC)
    if to: return np.asarray(im, dtype=np.float32) / 255
    return np.asarray(im.resize((Wd // SS, H // SS), Image.BOX), dtype=np.float32) / 255


def so_cap(a, b, tep, w, sa, co, xien=XIEN):
    """(mực khác, râu nhô lên px hoặc None)"""
    A, B = dung_chu(a, tep, w, sa, co, xien), dung_chu(b, tep, w, sa, co, xien)
    muc = float(np.abs(A - B).sum()); len_ = None
    if a in RAU:                                             # đo trên ảnh siêu mẫu cho khỏi làm tròn theo điểm ảnh
        A4, B4 = dung_chu(a, tep, w, sa, co, xien, True), dung_chu(b, tep, w, sa, co, xien, True)
        ya = np.where((A4 >= 0.5).any(1))[0]; yb = np.where((B4 >= 0.5).any(1))[0]
        len_ = float(max(0, yb.min() - ya.min())) / SS
    return muc, len_


def doc_duoc(ten, co=26, vo=None):
    """(đạt?, [(cặp, mực khác, râu nhô lên hoặc None, đạt?)], tên in) cho một phông ở cỡ co"""
    tenin, tep, w, sa, xien = mo_phong(ten, vo)
    k2 = (co / 26) ** 2; out = []
    for a, b in CAP:
        d, r = so_cap(a, b, tep, w, sa, co, xien)
        ok = d >= DAU * k2 and (r is None or r >= RAU_LEN * co / 26 or d >= RAU_DAM * k2)
        out.append((f'{a}↔{b}', d, r, ok))
    return all(o[3] for o in out), out, tenin


def main():
    a = sys.argv[1:]
    opt = lambda k, md=None: a[a.index(k) + 1] if k in a else md
    cos = [int(c) for c in opt('--co', '26').split(',')]; vo = opt('--vo'); chi_truot = '--chi-truot' in a
    bo = {opt('--co'), opt('--vo'), opt('--du-an')}
    tens = [x for x in a if not x.startswith('--') and x not in bo]
    if opt('--du-an'):
        k, nn, vo = phong_vat_du_an(os.path.abspath(opt('--du-an'))); tens = [k]
        print(f'dự án: KIEU.ngonNgu = {nn} → phông chữ trên vật "{k}" (vỏ {vo})')
    tens = tens or ['patrick', 'sriracha', 'merienda', 'dancing']
    truot26 = False
    for ten in tens:
        for co in cos:
            ok, kq, tenin = doc_duoc(ten, co, vo)
            print(f'{tenin} · {co} px: {"ĐẠT" if ok else "TRƯỢT"} ({sum(q[3] for q in kq)}/{len(kq)} cặp; dấu cần mực ≥ {DAU * (co / 26) ** 2:.1f}; '
                  f'râu cần nhô lên ≥ {RAU_LEN * co / 26:.1f} px hoặc mực ≥ {RAU_DAM * (co / 26) ** 2:.1f})')
            for c, d, r, o in kq:
                if chi_truot and o: continue
                print(f'    {c}  {"ĐẠT  " if o else "TRƯỢT"}  mực khác {d:5.1f}' + (f' · râu nhô lên {r:.1f} px' if r is not None else ''))
            if co == 26 and not ok: truot26 = True
    sys.exit(1 if truot26 else 0)


if __name__ == '__main__':
    main()
