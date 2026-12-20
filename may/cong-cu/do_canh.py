# ĐO MỘT (VÀI) CẢNH KHÔNG CẦN XUẤT LẠI CẢ ĐOẠN (v1.3): chụp khung giữa cảnh thẳng từ trang dựng (render.js preview),
# thu về 1280×720 rồi đo đúng các thước của do_sang.py + do_bao_hoa.py, gắn cùng cờ, so khung kênh mẫu ở trường "so".
# Dùng ở bước 14 "sửa theo số": sửa cảnh → đo lại cảnh đó trong ~10 giây, xong hết mới xuất và đo cả đoạn một lần.
# chạy (từ gốc kho): python -I may/cong-cu/do_canh.py <du-an> S05 [S12 ...] [--giay 12.4]   (không ghi mã cảnh = đo mọi cảnh)
#   --giay g: đo thêm đúng khung ở giây g (giây cả video) thay cho khung giữa cảnh
# Số của khung PNG khác số đo trên video.mp4 một chút (nén H.264 thêm nhiễu cạnh): lệch thường < 0,5 L; mật độ nét trên khung chụp THẤP hơn video ~0,1–0,2 điểm
# (bài thử 5: 8,12 → 8,33). Trung vị sát mép trên dải thì chừa biên ~0,2. Kết luận cuối vẫn là do_sang / do_bao_hoa trên video.
import os, sys, subprocess, tempfile, glob, shutil
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')
a = sys.argv[1:]
if not a or not os.path.isdir(a[0]): sys.exit('dùng: python -I may/cong-cu/do_canh.py <du-an> [S05 S12 ...] [--giay 12.4]')
DA = os.path.abspath(a[0]); cj = canh.doc(DA); MAY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
chon = [x for x in a[1:] if x.startswith('S')]; giay = float(a[a.index('--giay') + 1]) if '--giay' in a else None
T0 = cj['canh'][0]['t0']; dd = canh.dich()
cl = dd.get('canh_le') or {'am_lanh': [-18, 40], 'xam_lanh': {'xam_tren': 25, 'am_duoi': 0}, 'xam_toi_da': 45, 'bao_hoa_toi_da': 48, 'net_toi_thieu': 5.5}
ds = [c for c in cj['canh'] if (not chon or c['ma'] in chon) and not c.get('the_den')]
if giay is not None: ds = [dict(c, _g=giay) for c in cj['canh'] if c['t0'] <= giay < c['t1']]
if not ds: sys.exit('không có cảnh nào khớp')

def do(im):
    L = cv2.cvtColor(im, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32) * 100 / 255
    m = np.zeros(L.shape, bool); bh, bw = int(720 * .15), int(1280 * .15); m[:bh] = m[-bh:] = True; m[:, :bw] = m[:, -bw:] = True
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); S, Vv = hsv[..., 1].astype(np.float32), hsv[..., 2].astype(np.float32)
    g = cv2.cvtColor(cv2.resize(im, (480, 270), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    return {'sang': round(float(L.mean()), 1), 'vg': round(float(L[m].mean() / max(1e-3, L[~m].mean())), 2),
            'trang': round(float((im.min(2) >= 235).mean() * 100), 2), 'S': round(float(np.median(S) / 255 * 100), 1),
            'am': round(float((im[..., 2].astype(np.float32) - im[..., 0].astype(np.float32)).mean()), 1),
            'xam': round(float(((S < 0.12 * 255) & (Vv > 50) & (Vv < 230)).mean() * 100), 1),
            'net': round(float((cv2.Canny(g, 50, 150) > 0).mean() * 100), 2)}

khung = [int(round(((c.get('_g') if c.get('_g') is not None else (c['t0'] + c['t1']) / 2) - T0) * 30)) for c in ds]
tam = tempfile.mkdtemp(prefix='do_canh_')
subprocess.run(['node', os.path.join(MAY, 'render.js'), 'preview', ','.join(map(str, khung)), tam], cwd=os.path.join(DA, 'dung'),
               env=dict(os.environ, HTML='index.html'), check=True, capture_output=True)
r_vg = dd.get('vien_giua', {}).get('dai', [0.85, 0.96]); r_s = dd.get('sang', {}).get('dai', [40, 48]); r_n = dd.get('mat_do_net', {}).get('dai', [7.9, 9.2])
print(f'cảnh | giây | sáng L {r_s} | viền/giữa {r_vg} | % trắng | bão hoà S | ấm-lạnh | xám % | nét % {r_n} | khung kênh mẫu sáng / v-g / nét | cờ')
for c, k in zip(ds, khung):
    im = cv2.resize(cv2.imread(os.path.join(tam, f'f{k:04d}.png')), (1280, 720), interpolation=cv2.INTER_AREA); b = do(im)
    co = []
    if b['sang'] > 56: co.append('SÁNG QUÁ')
    if b['vg'] > 1.0: co.append('VIỀN SÁNG HƠN GIỮA')
    if b['am'] < cl['am_lanh'][0]: co.append('LẠNH')
    if b['am'] > cl['am_lanh'][1]: co.append('ẤM QUÁ')
    if (b['xam'] > cl['xam_lanh']['xam_tren'] and b['am'] < cl['xam_lanh']['am_duoi']) or b['xam'] > cl['xam_toi_da']: co.append('XÁM')
    if b['S'] > cl['bao_hoa_toi_da']: co.append('RỰC')
    if b['net'] < cl['net_toi_thieu']: co.append('NỀN MỎNG')
    so = '—'
    if canh.co_khung() and c.get('so'):
        cr = cv2.imread(canh.khung_mau(cj, *c['so']) or '')
        if cr is not None: x = do(cr); so = f"{x['sang']} / {x['vg']} / {x['net']}"
    print(f"{c['ma']} | {k / 30 + T0:.2f} | {b['sang']} | {b['vg']} | {b['trang']} | {b['S']} | {b['am']:+.1f} | {b['xam']} | {b['net']} | {so} | {'⚠ ' + ' · '.join(co) if co else 'ổn'}")
shutil.rmtree(tam, ignore_errors=True)
print('(số đo trên khung chụp thẳng: nét thấp hơn video ~0,1–0,2, sát mép trên dải thì chừa biên; chạy do_sang.py / do_bao_hoa.py trên video.mp4 để có ĐẠT / TRƯỢT cả đoạn)')
