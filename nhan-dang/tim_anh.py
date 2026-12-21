#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""TÌM ẢNH TƯ LIỆU cho người thật có tên trong kịch bản, rồi ghép thành MỘT TỜ để soi một lượt.

    python -I nhan-dang/tim_anh.py _lam/<tên> "Donald Trump" "Letitia James" ...
    python -I nhan-dang/tim_anh.py _lam/<tên> --tu-loi        # tự nhặt tên người từ loi.md

Ra:  <dự án>/anh-tu-lieu/<ten>.jpg         ảnh gốc từng người
     <dự án>/anh-tu-lieu/TO-ANH.jpg        tờ ghép, MỞ RA NHÌN trước khi viết vai
     <dự án>/anh-tu-lieu/NGUON.md          ai lấy từ đâu, ai KHÔNG tìm được

Chỉ lấy ảnh ở Wikipedia / Wikimedia Commons (giấy phép tự do, đường dẫn ổn định).
Không tìm được thì ghi rõ "KHÔNG CÓ" — vai đó phải để tạo hình trung tính và nói thật
với chủ kênh, KHÔNG được đoán mặt người thật (luật N6).

Vì sao cần: Claude đọc được chữ trên mạng nhưng KHÔNG xem được ảnh trong kết quả tìm kiếm.
Phải tải ảnh về đĩa thì mới mở ra nhìn được. Bỏ bước này thì vai vẽ ra sai —
đã vấp: Lutnick bỏ sót cả bộ râu, Himes và Letitia James bị cho đeo kính mà đời thật không đeo.
"""
import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

UA = 'rx-style-que/1.0 (tra cuu anh tu lieu de ve nhan vat)'   # không gắn thông tin cá nhân của chủ kênh
API_WIKI = 'https://en.wikipedia.org/api/rest_v1/page/summary/'
API_COMMONS = 'https://commons.wikimedia.org/w/api.php'


def _tai(url, nhi_phan=False):
    rq = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(rq, timeout=25) as r:
        b = r.read()
    return b if nhi_phan else b.decode('utf-8', 'replace')


def anh_wikipedia(ten):
    """Trang Wikipedia tiếng Anh của người này có ảnh đại diện không."""
    try:
        d = json.loads(_tai(API_WIKI + urllib.parse.quote(ten.replace(' ', '_'))))
    except Exception:
        return None, None
    if d.get('type', '').endswith('disambiguation'):
        return None, None
    img = d.get('originalimage') or d.get('thumbnail') or {}
    u = img.get('source')
    if not u:
        return None, None
    return u.split('?')[0], d.get('content_urls', {}).get('desktop', {}).get('page', '')


def anh_commons(ten):
    """Không có trang riêng thì tìm trong kho ảnh Commons."""
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'list': 'search',
                                'srnamespace': 6, 'srlimit': 3, 'srsearch': ten})
    try:
        d = json.loads(_tai(API_COMMONS + '?' + q))
    except Exception:
        return None, None
    for x in d.get('query', {}).get('search', []):
        tp = x['title']
        if not re.search(r'\.(jpg|jpeg|png)$', tp, re.I):
            continue
        q2 = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo',
                                     'iiprop': 'url', 'titles': tp})
        try:
            d2 = json.loads(_tai(API_COMMONS + '?' + q2))
            for pg in d2.get('query', {}).get('pages', {}).values():
                u = pg['imageinfo'][0]['url']
                return u, 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(tp)
        except Exception:
            continue
    return None, None


def ten_tu_loi(da):
    """Nhặt tên riêng kiểu Tây (2–3 chữ hoa liền nhau) trong loi.md, đếm số lần nhắc."""
    s = io.open(os.path.join(da, 'loi.md'), encoding='utf-8').read()
    s = re.sub(r'^\[thoại:[^\]]*\]', '', s, flags=re.M)
    dem = {}
    for m in re.finditer(r'\b([A-Z][a-z]{2,}(?: [A-Z][a-z]{2,}){1,2})\b', s):
        dem[m.group(1)] = dem.get(m.group(1), 0) + 1
    bo = {'New York', 'Trung Quoc', 'The New', 'New York Times', 'Wall Street', 'Phu Wall'}
    ra = [t for t, n in sorted(dem.items(), key=lambda x: -x[1]) if n >= 2 and t not in bo]
    return ra[:14]


def main():
    if len(sys.argv) < 2:
        sys.exit('dùng: python -I nhan-dang/tim_anh.py <thư mục dự án> "Tên Một" "Tên Hai" | --tu-loi')
    da = os.path.abspath(sys.argv[1])
    tens = sys.argv[2:]
    if not tens or tens == ['--tu-loi']:
        tens = ten_tu_loi(da)
        print('nhặt từ loi.md:', ', '.join(tens))
    ra = os.path.join(da, 'anh-tu-lieu')
    os.makedirs(ra, exist_ok=True)

    co, khong = [], []
    for ten in tens:
        time.sleep(1.2)                       # Wikimedia chặn 429 nếu gọi dồn
        u, trang = anh_wikipedia(ten)
        if not u:
            u, trang = anh_commons(ten)
        slug = re.sub(r'[^a-z0-9]+', '-', ten.lower()).strip('-')
        if not u:
            print('  %-26s KHÔNG CÓ ảnh tự do' % ten)
            khong.append(ten)
            continue
        dich = os.path.join(ra, slug + os.path.splitext(u.split('?')[0])[1][:5].lower())
        try:
            b = _tai(u, nhi_phan=True)
            if len(b) < 8000:
                raise ValueError('tệp quá nhỏ, chắc là trang lỗi')
            open(dich, 'wb').write(b)
        except Exception as e:
            print('  %-26s tải hỏng: %s' % (ten, e))
            khong.append(ten)
            continue
        print('  %-26s %s' % (ten, os.path.basename(dich)))
        co.append((ten, dich, u, trang))

    # ---- ghép một tờ để soi một lượt ----
    if co:
        try:
            from PIL import Image, ImageDraw
        except ImportError:
            print('(thiếu pillow nên không ghép tờ ảnh; cứ mở từng tệp trong', ra, ')')
        else:
            W, H, C = 330, 430, 5
            hang = (len(co) + C - 1) // C
            to = Image.new('RGB', (W * C, H * hang), (20, 20, 20))
            v = ImageDraw.Draw(to)
            for i, (ten, f, _u, _t) in enumerate(co):
                try:
                    im = Image.open(f).convert('RGB')
                except Exception:
                    continue
                im.thumbnail((W - 10, H - 30))
                to.paste(im, (i % C * W + 5, i // C * H + 25))
                v.text((i % C * W + 8, i // C * H + 6), ten, fill=(255, 230, 120))
            to.save(os.path.join(ra, 'TO-ANH.jpg'), quality=88)
            print('→ tờ ảnh:', os.path.join(ra, 'TO-ANH.jpg'), '— MỞ RA NHÌN trước khi viết vai')

    with io.open(os.path.join(ra, 'NGUON.md'), 'w', encoding='utf-8') as f:
        f.write('# Nguồn ảnh tư liệu (ghi lại để kiểm chứng sau)\n\n')
        f.write('| Người | Tệp | Trang nguồn |\n|---|---|---|\n')
        for ten, d, u, trang in co:
            f.write('| %s | `%s` | %s |\n' % (ten, os.path.basename(d), trang or u))
        if khong:
            f.write('\n## KHÔNG tìm được ảnh tự do\n\n')
            for ten in khong:
                f.write('- **%s** — vai này phải để **tạo hình trung tính**, ghi rõ trong mã là '
                        'KHÔNG phải chân dung, và nói thật với chủ kênh (luật N6).\n' % ten)
    print('→ nguồn:', os.path.join(ra, 'NGUON.md'), '·', len(co), 'có ảnh ·', len(khong), 'không có')


if __name__ == '__main__':
    main()
