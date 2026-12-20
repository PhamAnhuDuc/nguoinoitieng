# Gộp ảnh đưa anh / giám khảo:
#   ra/3-thumb.png           3 thumbnail 1280×720 trong 1 ảnh
#   (nội bộ) _hoc/mau-kenh/thumb-noi-bo/dat-canh-3-thumb.png  3 hàng: thumbnail thắng thật của kênh mẫu | thumbnail của mình (cùng cỡ)
#   (nội bộ) _hoc/mau-kenh/thumb-noi-bo/trang-chu-gia.png trang chủ giả: lưới 4 cột cỡ máy tính + 2 cột cỡ điện thoại (CHỈ CHẤM NỘI BỘ)
import json
from PIL import Image, ImageDraw, ImageFont

import os as _o, sys as _s; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..', '..', 'may', 'cong-cu')); import duong_dan   # đường dẫn tư liệu: may/cau-hinh/duong-dan.local.json
ANH = duong_dan.lay('thumb_anh') + '/'
NHOM = duong_dan.lay('thumb_nhom')
TH = _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..') + '/'   # thư mục thumbnail/ của kho
NB = _o.path.join(TH, '..', '_hoc', 'mau-kenh', 'thumb-noi-bo') + '/'   # ảnh nội bộ (có thumbnail kênh mẫu): không đi theo kho
_o.makedirs(NB, exist_ok=True)
ds = {v['id']: v for v in json.load(open(NHOM, encoding='utf8'))}
F = lambda s, b=False: ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if b else 'segoeui.ttf'), s)
MINE = [('t1', 'npoPedEq3hs', 'ELON MUSK (thắng ×1,82) · chỉ học tay nghề, đổi nơi chốn'), ('t2', 'LuEcoqizj0o', 'The Great Depression (thắng ×2,92) · chép khuôn đường đỏ cắt phố'), ('t3', '1GowFTjbUnk', 'NVIDIA (thắng ×6,78) · khuôn dây đỏ, chữ như ROCKEFELLER')]
anh = lambda n: Image.open(TH + 'ra/' + n + '.png').convert('RGB')
that = lambda i: Image.open(ANH + i + '.jpg').convert('RGB').resize((1280, 720), Image.LANCZOS)

# 1) 3-thumb
to = Image.new('RGB', (1280 * 3 + 40, 720 + 20), (15, 15, 15))
for k, (n, _, _) in enumerate(MINE):
    to.paste(anh(n), (10 + k * 1290, 10))
to.save(TH + 'ra/3-thumb.png')

# 2) đặt cạnh: mỗi hàng thật | mình, mỗi ô 960×540
w, h = 960, 540
to = Image.new('RGB', (2 * w + 30, 60 + 3 * (h + 60)), (18, 18, 18))
d = ImageDraw.Draw(to)
d.text((10, 14), 'KÊNH MẪU (thumbnail thắng đã học)', fill=(255, 210, 80), font=F(28, True))
d.text((w + 20, 14), 'CỦA MÌNH (đề mẫu: cơn sốt hoa tulip 1637)', fill=(255, 210, 80), font=F(28, True))
for k, (n, rid, ten) in enumerate(MINE):
    y = 60 + k * (h + 60)
    to.paste(that(rid).resize((w, h), Image.LANCZOS), (10, y))
    to.paste(anh(n).resize((w, h), Image.LANCZOS), (w + 20, y))
    d.text((10, y + h + 8), f'{k + 1}. {ten}', fill=(220, 220, 220), font=F(24))
    d.text((w + 20, y + h + 8), f'{k + 1}. {n}.png', fill=(220, 220, 220), font=F(24))
to.save(NB + 'dat-canh-3-thumb.png')

# 3) trang chủ giả
TEN_KENH = 'Kênh Của Bạn'
REAL = ['1GowFTjbUnk', 'PJ4QiFvgr6E', 'npoPedEq3hs', 'tsZIyy18qIo', 'H5GYXhpE5yI', 'rkJ9v-GJzLw', '6X0ib0Jt9cs', 'sMH8WchxQR8', 'LuEcoqizj0o']
TD_MINE = {'t1': ("The Flower That Cost More Than a House", '17:48'),
           't2': ("How a Flower Crashed the Richest Country on Earth", '17:48'),
           't3': ("Tulip Mania: The First Bubble in History", '17:48')}
order = ['1GowFTjbUnk', 'PJ4QiFvgr6E', 't1', 'tsZIyy18qIo', 'H5GYXhpE5yI', 'npoPedEq3hs', 'rkJ9v-GJzLw', 't2', '6X0ib0Jt9cs', 'sMH8WchxQR8', 't3', 'LuEcoqizj0o']


def o(key):
    if key in TD_MINE:
        return anh(key), TD_MINE[key][0], TD_MINE[key][1]
    v = ds[key]; dur = int(v.get('dur') or 0)
    return that(key), v['title'], f'{dur // 60}:{dur % 60:02d}'


def wrap(d, txt, font, maxw, lines=2):
    words, out, cur = txt.split(), [], ''
    for wd in words:
        t = (cur + ' ' + wd).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: out.append(cur); cur = wd
    out.append(cur)
    if len(out) > lines: out = out[:lines]; out[-1] = out[-1][:-1] + '…'
    return out


def tile(cv, d, key, x, y, tw, fs):
    im, title, dur = o(key)
    th = round(tw * 9 / 16)
    m = Image.new('L', (tw, th), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, tw - 1, th - 1], radius=max(6, tw // 30), fill=255)
    cv.paste(im.resize((tw, th), Image.LANCZOS), (x, y), m)
    bf = F(max(11, fs - 3), True); bw = d.textlength(dur, font=bf) + 10
    d.rounded_rectangle([x + tw - bw - 6, y + th - fs - 10, x + tw - 6, y + th - 6], radius=4, fill=(0, 0, 0))
    d.text((x + tw - bw - 1, y + th - fs - 10), dur, fill=(255, 255, 255), font=bf)
    ay = y + th + 10; r = fs + 4
    d.ellipse([x, ay, x + 2 * r, ay + 2 * r], fill=(70, 90, 70))
    tf = F(fs, True)
    for i, ln in enumerate(wrap(d, title, tf, tw - 2 * r - 14)):
        d.text((x + 2 * r + 12, ay + i * (fs + 6)), ln, fill=(241, 241, 241), font=tf)
    d.text((x + 2 * r + 12, ay + 2 * (fs + 6) + 2), TEN_KENH, fill=(170, 170, 170), font=F(fs - 2))


DW, PW = 4 * 340 + 3 * 16 + 48, 2 * 390 + 40
cv = Image.new('RGB', (DW + PW + 40, 2000), (15, 15, 15))
d = ImageDraw.Draw(cv)
d.text((24, 16), 'MÁY TÍNH (lưới 4 cột)', fill=(255, 210, 80), font=F(24, True))
for k, key in enumerate(order):
    tile(cv, d, key, 24 + (k % 4) * 356, 60 + (k // 4) * 300, 340, 17)
px0 = DW + 40
d.text((px0, 16), 'ĐIỆN THOẠI (390 px, cuộn dọc)', fill=(255, 210, 80), font=F(24, True))
for col in range(2):
    x0 = px0 + col * 410
    d.rectangle([x0, 56, x0 + 390, 1990], fill=(10, 10, 10))
    for k, key in enumerate(order[col * 6:(col + 1) * 6]):
        tile(cv, d, key, x0, 60 + k * 320, 390, 17)
cv = cv.crop((0, 0, cv.width, 60 + 6 * 320 + 10))
cv.save(NB + 'trang-chu-gia.png')
print('xong')
