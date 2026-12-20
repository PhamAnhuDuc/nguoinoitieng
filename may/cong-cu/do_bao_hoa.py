# đo màu TỪNG CẢNH (khung giữa cảnh, bỏ thẻ đen) + so khung kênh mẫu cùng loại ("so" trong canh.json, nếu có khoá khung_kenh_mau)
# Mỗi cảnh: bão hoà (S HSV trung vị %) · ấm-lạnh (trung bình R − B, 0–255) · xám trung tính (% điểm ảnh S < 12 %, sáng vừa)
#           · mật độ nét (% điểm ảnh là nét, Canny 50/150 trên ảnh 480×270 — cùng cách giám khảo đo) · độ dài cảnh.
# Cảnh lệch dải (vo/SO-DICH.json → dich_ban_dung) bị ĐÁNH DẤU: trung bình cả đoạn ĐẠT vẫn có thể có vài cảnh lệch xa.
# chạy: python -I do_bao_hoa.py <video.mp4> <du-an> [S01 S02 ...] [--mau]    --mau: in 6 màu chính (lấy mẫu thật) của khung kênh mẫu và của mình
import sys, os
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')

def do(im):
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
    am = float((im[..., 2].astype(np.float32) - im[..., 0].astype(np.float32)).mean())   # ấm-lạnh: trung bình R − B
    S, Vv = hsv[..., 1].astype(np.float32), hsv[..., 2].astype(np.float32)
    xam = float(((S < 0.12 * 255) & (Vv > 50) & (Vv < 230)).mean() * 100)               # xám trung tính, bỏ nét đen và trắng
    g = cv2.cvtColor(cv2.resize(im, (480, 270), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    net = float((cv2.Canny(g, 50, 150) > 0).mean() * 100)
    return {'S': round(float(np.median(S) / 255 * 100), 1), 'chroma': round(float(np.median(np.hypot(lab[..., 1] - 128, lab[..., 2] - 128))), 1),
            'L': round(float((lab[..., 0] * 100 / 255).mean()), 1), 'am': round(am, 1), 'xam': round(xam, 1), 'net': round(net, 2)}

def mau(im, n=6):
    z = im.reshape(-1, 3).astype(np.float32)[::7]
    _, lab, c = cv2.kmeans(z, n, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 2, cv2.KMEANS_PP_CENTERS)
    cnt = np.bincount(lab.ravel(), minlength=n); o = np.argsort(-cnt)
    return ' '.join('#%02x%02x%02x %d%%' % (int(c[i][2]), int(c[i][1]), int(c[i][0]), round(100 * cnt[i] / cnt.sum())) for i in o)

V = sys.argv[1]; cj = canh.doc(os.path.abspath(sys.argv[2])); chon = [a for a in sys.argv[3:] if a.startswith('S')]; inmau = '--mau' in sys.argv
dd = canh.dich(); co_khung = canh.co_khung()
r_am = dd.get('am_lanh', {}).get('dai', [-10, 17]); r_S = dd.get('bao_hoa', {}).get('dai', [20, 31])
r_net = dd.get('mat_do_net', {}).get('dai', [7.9, 9.2]); dai_max = dd.get('canh_dai_toi_da', {}).get('giay', 5)
cl = dd.get('canh_le') or {'am_lanh': [-18, 40], 'xam_lanh': {'xam_tren': 25, 'am_duoi': 0}, 'xam_toi_da': 45, 'bao_hoa_toi_da': 48, 'net_toi_thieu': 5.5}
if not co_khung: print('(chưa khai khoá khung_kenh_mau → bỏ qua phần so khung kênh mẫu, vẫn đo bản của bạn)')
print('cảnh | dài s | bão hoà S% | ấm-lạnh | xám % | nét % | khung kênh mẫu S / ấm / nét | cờ')
rows = []
for c in cj['canh']:
    if c.get('the_den') or (chon and c['ma'] not in chon): continue
    me = canh.lay_khung(V, (c['t0'] + c['t1']) / 2); b = do(me); dai = round(c['t1'] - c['t0'], 2); rows.append(b)
    co = []
    if b['am'] < cl['am_lanh'][0]: co.append('LẠNH')
    if b['am'] > cl['am_lanh'][1]: co.append('ẤM QUÁ')
    if (b['xam'] > cl['xam_lanh']['xam_tren'] and b['am'] < cl['xam_lanh']['am_duoi']) or b['xam'] > cl['xam_toi_da']: co.append(f"XÁM ({b['xam']:.0f} %)")
    if b['S'] > cl['bao_hoa_toi_da']: co.append('RỰC')
    if b['net'] < cl['net_toi_thieu']: co.append('NỀN MỎNG (ít nét)')
    if dai > dai_max: co.append(f'DÀI > {dai_max}s: cắt, hoặc ≥ 2 cú bật / 1 cú đẩy máy')
    so = '—'
    if co_khung and c.get('so'):
        cr = cv2.imread(canh.khung_mau(cj, *c['so']))
        if cr is not None:
            a = do(cr); so = f"{c['so'][0]} {c['so'][1]}: {a['S']} / {a['am']:+.1f} / {a['net']}"
            # khung kênh mẫu cùng loại cũng lệch dải cùng hướng (vd bản đồ biển xanh: lạnh + rực) → chấp nhận
            if 'LẠNH' in co and a['am'] < r_am[0] and b['am'] >= a['am'] - 10: co[co.index('LẠNH')] = 'lạnh như khung mẫu (được)'   # v1.3: lạnh bằng hoặc ít hơn khung mẫu lạnh (vd bản đồ biển) → được
            for x in [x for x in co if x.startswith('XÁM')]:
                if a['xam'] > 25 and b['am'] >= 0: co[co.index(x)] = f"xám như khung mẫu ({b['xam']:.0f} %, được)"
            if 'NỀN MỎNG (ít nét)' in co and (a['net'] < 6.4 or b['net'] >= a['net'] - 1.5): co[co.index('NỀN MỎNG (ít nét)')] = 'ít nét như khung mẫu (được)'
            # ấm quá thì KHÔNG miễn: kênh mẫu trung bình không quá +17, một khung mẫu đỏ ấm không đủ để cả cảnh mình ấm
            if 'RỰC' in co and a['S'] > cl['bao_hoa_toi_da']: co[co.index('RỰC')] = 'rực như khung mẫu (được)'
            if inmau: so += '\n   kênh mẫu: ' + mau(cr) + '\n   mình    : ' + mau(me)
    canh_bao = [x for x in co if 'được)' not in x]
    print(f"{c['ma']} | {dai} | {b['S']} | {b['am']:+.1f} | {b['xam']} | {b['net']} | {so} | {('⚠ ' if canh_bao else '') + ' · '.join(co) if co else 'ổn'}")
if rows:
    tv = lambda k: float(np.median([r[k] for r in rows]))
    s_tv, a_tv, n_tv = tv('S'), tv('am'), tv('net')
    print(f'KẾT LUẬN (trung vị cảnh, bỏ thẻ đen): bão hoà {s_tv:.1f} {canh.xet(s_tv, "bao_hoa")} · ấm-lạnh {a_tv:+.1f} {canh.xet(a_tv, "am_lanh")} · mật độ nét {n_tv:.2f} {canh.xet(n_tv, "mat_do_net")}')
    print('  (cảnh có cờ ⚠ phải sửa dù trung vị ĐẠT: lạnh/ấm quá → đổi màu nền theo khung cùng loại; xám → thêm màu ấm, vật màu; nền mỏng → thêm vật kể chuyện theo khung mẫu)')
