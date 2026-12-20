# Đo số từng thumbnail (kênh mẫu hoặc của mình), mỗi tấm một dòng.
# Dùng: python do_so.py mau   -> đo 37 thumbnail kênh mẫu, ghi mau/so-do.json + in bảng
#       python do_so.py a.png b.png ...  -> đo ảnh của mình
import json, sys
import numpy as np
from PIL import Image, ImageFilter

import os as _o, sys as _s; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..', '..', 'may', 'cong-cu')); import duong_dan   # đường dẫn tư liệu: may/cau-hinh/duong-dan.local.json
ANH = duong_dan.lay('thumb_anh') + '/'
NHOM = duong_dan.lay('thumb_nhom')


def do(path):
    im = Image.open(path).convert('RGB').resize((1280, 720), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    # độ sáng gần đúng L* (0..100)
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    Y = 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]
    L = np.where(Y > 0.008856, 116 * np.cbrt(Y) - 16, 903.3 * Y)
    do_manh = ((r > 0.6) & (g < 0.3) & (b < 0.3)).mean() * 100
    # chữ trắng ở dải trên (32 % trên): điểm rất trắng, ít màu
    trang = (mn > 0.9) & (sat < 0.08)
    tren = trang[:230]
    hang = np.where(tren.sum(1) > 25)[0]
    cot = np.where(tren.sum(0) > 3)[0]
    if len(hang) > 8 and len(cot) > 50:
        chu_cao = int(hang[-1] - hang[0]); chu_rong = int(cot[-1] - cot[0]); chu_tren = int(hang[0])
    else:
        chu_cao = chu_rong = chu_tren = 0
    # nét ở cỡ 168 px
    nho = im.resize((168, 94), Image.LANCZOS).convert('L').filter(ImageFilter.FIND_EDGES)
    net = (np.asarray(nho) > 40).mean() * 100
    # viền tối: sáng viền / sáng giữa
    h, w = L.shape
    giua = L[h // 4:3 * h // 4, w // 4:3 * w // 4].mean()
    vien = np.concatenate([L[:h // 8].ravel(), L[-h // 8:].ravel(), L[:, :w // 10].ravel(), L[:, -w // 10:].ravel()]).mean()
    den = (mx < 0.08).mean() * 100  # mực đen (nét viền + bóng tối)
    return dict(sang=round(float(L.mean()), 1), bao_hoa=round(float(sat.mean()) * 100, 1), do=round(float(do_manh), 1),
                net168=round(float(net), 1), vien_giua=round(float(vien / max(giua, 1)), 2), den=round(float(den), 1),
                chu_cao=chu_cao, chu_rong=chu_rong, chu_tren=chu_tren)


if __name__ == '__main__':
    if sys.argv[1] == 'mau':
        ds = json.load(open(NHOM, encoding='utf8'))
        ra = []
        for i, v in enumerate(ds):
            s = do(ANH + v['id'] + '.jpg')
            s.update(i=i, id=v['id'], nhom=v['nhom'], x=v.get('x'), title=v['title'], doi='mới' if i <= 20 else 'cũ')
            ra.append(s)
            print(i, s['doi'], v['nhom'], s['sang'], s['bao_hoa'], s['do'], s['net168'], s['vien_giua'], s['den'], s['chu_cao'], s['chu_rong'], s['chu_tren'], v['title'][:40])
        json.dump(ra, open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '..', 'mau', 'so-do.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        for doi in ('mới', 'cũ'):
            nh = [x for x in ra if x['doi'] == doi]
            print(doi, len(nh), {k: round(float(np.median([x[k] for x in nh])), 2) for k in ('sang', 'bao_hoa', 'do', 'net168', 'vien_giua', 'den')})
    else:
        for p in sys.argv[1:]:
            print(p, do(p))
