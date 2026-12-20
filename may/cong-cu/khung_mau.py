# ghép khung mẫu kênh mẫu cho từng cảnh -> <du-an>/mau/Sxx.jpg (mỗi khung 960x540, có nhãn mã) — mở ra trước mặt khi dựng cảnh đó
# chạy: python -I khung_mau.py <du-an> [--ra <thư mục>]      (danh sách khung ở canh.json, trường "mau" của từng cảnh)
#   --ra (v1.5): ghi ảnh vào thư mục khác thay cho <du-an>/mau/ (ảnh có khung kênh mẫu là tư liệu nội bộ, vd để trong _nhap\)
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
DA = os.path.abspath(sys.argv[1]); cj = canh.doc(DA)
if not canh.co_khung():
    sys.stdout.reconfigure(encoding='utf-8')
    print('chưa khai khoá khung_kenh_mau (may/cau-hinh/duong-dan.local.json) → bỏ qua phần ghép khung kênh mẫu. Dùng dung/CHI-MUC-KHUNG.md làm chỉ dẫn bằng chữ (loại cảnh → nhìn thấy gì).'); sys.exit(0)
RA = os.path.abspath(sys.argv[sys.argv.index("--ra") + 1]) if "--ra" in sys.argv else os.path.join(DA, "mau")
os.makedirs(RA, exist_ok=True); n = 0
for c in cj['canh']:
    refs = c.get('mau') or []
    if not refs: continue
    im = Image.new('RGB', (960 * len(refs), 540), 'black'); d = ImageDraw.Draw(im)
    for i, (v, sec) in enumerate(refs):
        p = canh.khung_mau(cj, v, sec)
        if os.path.exists(p): im.paste(Image.open(p).resize((960, 540)), (960 * i, 0))
        d.rectangle((960 * i, 0, 960 * i + 190, 26), fill='black'); d.text((960 * i + 6, 6), f'{v} {sec}', fill='yellow')
    im.save(os.path.join(RA, c['ma'] + '.jpg'), quality=88); n += 1
sys.stdout.reconfigure(encoding='utf-8'); print('xong', n, '→', RA)
