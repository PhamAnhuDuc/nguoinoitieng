# Ghép thumbnail kênh mẫu thành tờ lưới để soi bằng mắt (có lưới 1/3 + nhãn số thứ tự).
# Dùng: python to_luoi.py <thu_tu_bat_dau> <so_luong> <so_cot> <ra.png> [luoi]
import json, sys
from PIL import Image, ImageDraw, ImageFont

import os as _o, sys as _s; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..', '..', 'may', 'cong-cu')); import duong_dan   # đường dẫn tư liệu: may/cau-hinh/duong-dan.local.json
ANH = duong_dan.lay('thumb_anh') + '/'
NHOM = duong_dan.lay('thumb_nhom')
ds = json.load(open(NHOM, encoding='utf8'))
a, n, cot, ra = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
ke = len(sys.argv) > 5
w, h = 640, 360
chon = ds[a:a + n]
hang = (len(chon) + cot - 1) // cot
to = Image.new('RGB', (cot * w + (cot - 1) * 6, hang * (h + 26)), (20, 20, 20))
dr = ImageDraw.Draw(to)
f = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 16)
for i, v in enumerate(chon):
    im = Image.open(ANH + v['id'] + '.jpg').convert('RGB').resize((w, h), Image.LANCZOS)
    x, y = (i % cot) * (w + 6), (i // cot) * (h + 26)
    to.paste(im, (x, y))
    if ke:
        for k in (1, 2):
            dr.line([(x + w * k // 3, y), (x + w * k // 3, y + h)], fill=(0, 255, 255), width=1)
            dr.line([(x, y + h * k // 3), (x + w, y + h * k // 3)], fill=(0, 255, 255), width=1)
    dr.text((x + 4, y + h + 4), f"#{a + i} {v['nhom']} x{v.get('x')} {v['title'][:60]}", fill=(255, 220, 90), font=f)
to.save(ra)
print(ra, to.size)
