# Đặt thumbnail của mình cạnh thumbnail thật cùng khuôn (mỗi tấm 640×360), thêm hàng cỡ điện thoại 168 px.
# Dùng: python so_canh.py <của mình.png> <id thật 1> [id thật 2] <ra.png>
import sys
from PIL import Image

import os as _o, sys as _s; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..', '..', 'may', 'cong-cu')); import duong_dan   # đường dẫn tư liệu: may/cau-hinh/duong-dan.local.json
GOC = duong_dan.lay('thumb_anh') + '/'
mine, ids, ra = sys.argv[1], sys.argv[2:-1], sys.argv[-1]
anh = [Image.open(mine).convert('RGB')] + [Image.open(GOC + i + '.jpg').convert('RGB') for i in ids]
w, h = 640, 360
to = Image.new('RGB', (len(anh) * (w + 8), h + 110), (18, 18, 18))
for k, im in enumerate(anh):
    to.paste(im.resize((w, h), Image.LANCZOS), (k * (w + 8), 0))
    to.paste(im.resize((168, 94), Image.LANCZOS), (k * (w + 8) + 10, h + 8))
to.save(ra)
print(ra)
