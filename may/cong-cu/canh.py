# đọc tờ cảnh <du-an>/canh.json (dùng chung cho mọi công cụ của bộ dựng chính)
import json, os, subprocess
import numpy as np
import sys as _s; _s.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import duong_dan
import hop as _hop
FF = _hop.tim('ffmpeg', bat_buoc=False) or 'ffmpeg'   # v1.6.8: tìm như hop.tim, không ghi cứng C:/ffmpeg
# khung kênh mẫu 1280x720, 2 hình/giây: <mã video>/khung/fNNNNN.jpg (NNNNN = giây*2+1) — đường dẫn ở may/cau-hinh/duong-dan.local.json, khoá khung_kenh_mau
KHUNG = duong_dan.lay('khung_kenh_mau', bat_buoc=False) or ''

def doc(da):
    return json.load(open(os.path.join(da, 'canh.json'), encoding='utf-8'))

def co_khung():
    """đã khai khoá khung_kenh_mau và thư mục có thật? (thành viên không có khung kênh mẫu thì mọi công cụ vẫn chạy, chỉ bỏ phần so khung)"""
    return bool(KHUNG) and os.path.isdir(KHUNG)

def khung_mau(cj, ma, giay):
    """đường tệp khung kênh mẫu, hoặc None nếu chưa khai khoá khung_kenh_mau"""
    if not co_khung(): return None
    v = cj['ma_video'].get(ma, ma)
    return f'{KHUNG}/{v}/khung/f{int(round(giay * 2)) + 1:05d}.jpg'

def lay_khung(video, giay, w=1280, h=720):
    r = subprocess.run([FF, '-v', 'error', '-ss', f'{giay:.3f}', '-i', video, '-frames:v', '1', '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(h, w, 3)

def dich():
    """dải đích bản dựng: vo/SO-DICH.json mục dich_ban_dung"""
    p = os.path.join(duong_dan.GOC_KHO, 'vo', 'SO-DICH.json')
    return json.load(open(p, encoding='utf-8')).get('dich_ban_dung', {}) if os.path.exists(p) else {}

def xet(gt, khoa, dd=None):
    """'ĐẠT' / 'TRƯỢT' theo dải [a, b] của khoá"""
    dd = dd if dd is not None else dich(); r = (dd.get(khoa) or {}).get('dai')
    if not r: return ''
    return 'ĐẠT' if r[0] <= gt <= r[1] else f'TRƯỢT (dải {r[0]}–{r[1]})'
