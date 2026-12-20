# LƯỚI XEM: ghép ảnh chụp thử (thư mục PNG) hoặc video (2 khung / giây) thành 1 tờ có nhãn — không cần ffmpeg glob (Windows không chạy)
# chạy: python -I luoi.py <thư mục PNG | video.mp4> [ra.jpg] [--cot 6] [--rong 320]
import os, sys, glob, subprocess, io
from PIL import Image, ImageDraw
sys.stdout.reconfigure(encoding='utf-8')
a = sys.argv[1:]; vao = a[0]; ra = a[1] if len(a) > 1 and not a[1].startswith('--') else os.path.join(vao if os.path.isdir(vao) else os.path.dirname(vao), 'luoi.jpg')
opt = lambda k, md: int(a[a.index(k) + 1]) if k in a else md
COT, RONG = opt('--cot', 6), opt('--rong', 320); CAO = RONG * 9 // 16
anh = []
if os.path.isdir(vao):
    for f in sorted(glob.glob(os.path.join(vao, '*.png')) + glob.glob(os.path.join(vao, '*.jpg'))):
        if os.path.abspath(f) != os.path.abspath(ra): anh.append((os.path.basename(f), Image.open(f).convert('RGB')))
else:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import hop   # v1.6.8: tìm ffmpeg như hop.tim
    FF = hop.tim('ffmpeg', bat_buoc=False) or 'ffmpeg'
    r = subprocess.run([FF, '-v', 'error', '-i', vao, '-vf', f'fps=2,scale={RONG}:{CAO}', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True)
    b = r.stdout; i = 0; k = 0
    while True:
        j = b.find(b'\x89PNG', i + 1)
        anh.append((f'{k / 2:.1f}s', Image.open(io.BytesIO(b[i:j if j > 0 else None])).convert('RGB'))); k += 1
        if j < 0: break
        i = j
hang = (len(anh) + COT - 1) // COT
to = Image.new('RGB', (COT * RONG, max(1, hang) * CAO), (20, 20, 20)); d = ImageDraw.Draw(to)
for n, (ten, im) in enumerate(anh):
    x, y = (n % COT) * RONG, (n // COT) * CAO; to.paste(im.resize((RONG, CAO)), (x, y))
    d.rectangle((x, y, x + 8 * len(ten) + 6, y + 16), fill=(0, 0, 0)); d.text((x + 3, y + 2), ten, fill=(255, 230, 0))
to.save(ra, quality=85); print('luoi', ra, len(anh), 'ảnh')
