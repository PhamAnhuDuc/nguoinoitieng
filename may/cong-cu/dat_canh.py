# ảnh đặt cạnh: mỗi hàng = khung kênh mẫu · khung bản so sánh (nếu có) · khung bản mới, cùng loại cảnh, cùng cỡ -> <du-an>/out/dat-canh.png
# chạy: python -I dat_canh.py <du-an> [tên tệp ra]   (hàng ở canh.json "dat_canh": [loại cảnh, [mã, giây kênh mẫu], giây bản so, giây bản mới, mạnh/yếu];
#        bản so ở "video_so" / "ten_so"; bản mới = <du-an>/out/video.mp4)
import os, sys, subprocess, io
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')
DA = os.path.abspath(sys.argv[1]); cj = canh.doc(DA); RA = sys.argv[2] if len(sys.argv) > 2 else 'dat-canh.png'
MOI = os.path.join(DA, 'out', 'video.mp4'); SO = cj.get('video_so'); co_so = bool(SO and os.path.exists(SO))
W, H = 640, 360; cot = 3 if co_so else 2
def grab(p, s):
    r = subprocess.run([canh.FF, '-v', 'error', '-ss', str(s), '-i', p, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True)
    return Image.open(io.BytesIO(r.stdout)).convert('RGB').resize((W, H))
try: fnt = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 18); fb = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 22)
except Exception: fnt = fb = ImageFont.load_default()
rows = cj['dat_canh']; top = 40
if not canh.co_khung(): print('chưa khai khoá khung_kenh_mau → bỏ qua phần so khung (cột kênh mẫu để trống)')
im = Image.new('RGB', (W * cot + 4 * (cot - 1), top + len(rows) * (H + 30)), (28, 28, 30)); d = ImageDraw.Draw(im)
heads = ['KÊNH MẪU'] + ([f"BẢN {cj.get('ten_so', 'SO')}"] if co_so else []) + ['BẢN MỚI']
for i, t in enumerate(heads): d.text((i * (W + 4) + 10, 9), t, fill=(255, 220, 90), font=fb)
for r, (ten, (vid, sec), sa, sm, muc) in enumerate(rows):
    y = top + r * (H + 30); d.text((10, y + 4), f'{r + 1}. {ten}  ·  cảnh {muc}', fill=(235, 235, 235), font=fnt)
    pk = canh.khung_mau(cj, vid, sec)
    if pk and os.path.exists(pk): km = Image.open(pk).convert('RGB').resize((W, H)); nhan = f'{vid} {sec}s'
    else: km = Image.new('RGB', (W, H), (60, 60, 64)); ImageDraw.Draw(km).text((20, H // 2 - 10), f'(không có khung kênh mẫu · {vid} {sec}s — xem dung/CHI-MUC-KHUNG.md)', fill=(230, 230, 230), font=fnt); nhan = 'bỏ qua phần so khung'
    imgs = [(km, nhan)]
    if co_so: imgs.append((grab(SO, sa), f"{cj.get('ten_so', 'so')} {sa}s"))
    imgs.append((grab(MOI, sm), f'mới {sm}s'))
    for c, (img, lab) in enumerate(imgs):
        im.paste(img, (c * (W + 4), y + 26)); d.text((c * (W + 4) + 6, y + 26 + H - 24), lab, fill=(255, 255, 0), font=fnt, stroke_width=2, stroke_fill=(0, 0, 0))
os.makedirs(os.path.join(DA, 'out'), exist_ok=True); im.save(os.path.join(DA, 'out', RA)); print(RA, im.size)
