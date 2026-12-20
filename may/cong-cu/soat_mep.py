# MÁY SOÁT HỞ MÉP: chụp 2 khung / giây với nền canvas hồng tím (#ff00ff), đếm điểm hồng tím = chỗ nền cảnh không phủ kín khung
# (hay gặp khi máy quay lùi / lia mà hàm nền chỉ vẽ vừa khung). Dùng ở bước tự soi, trước khi xuất.
# v1.4 — cùng lượt chụp còn SOÁT BẢN ĐỒ VIỆT NAM (sách 5.9.6): banDo báo LOI_BAN_DO khi khung nhìn có Biển Đông mà thiếu Hoàng Sa / Trường Sa
#        → in TRƯỢT kèm cảnh + giây.
# v1.5 — soát cả ĐỦ lẫn CÂN: banDo ghi mỗi khung (dòng BAN_DO_GHI) số đảo Hoàng Sa / Trường Sa, cỡ chấm, cỡ nhãn, có trong khung nhìn không;
#        LỆCH (bên ít < 3/4 số đảo bên nhiều · chỉ 1 quần đảo có nhãn khi cả 2 trong khung · cỡ nhãn chênh > 25 %) cũng là TRƯỢT.
#        Ghim sai cú pháp ([[kinh, vĩ], giây], thiếu số) in riêng thành CẢNH BÁO, không tính TRƯỢT.
#        Giới hạn: bản đồ / quần đảo / nhãn vẽ NGOÀI banDo (tự vẽ bằng ell, propText…) thì máy không đếm được — soát bằng mắt.
# chạy: python -I soat_mep.py <du-an> [--trang "index.html?bd=bac-my"] [--mo-phong v14]
#   --mo-phong v14: vẽ lại 2 quần đảo kiểu bộ v1.4 (Hoàng Sa gom 3 chấm khi cụm hẹp, nhãn 16 / 26) để xem máy có bắt được lệch ở bản cũ không
#   (trang dựng: <du-an>/dung/index.html; mốc cảnh: canh.json). Chỉ ghi vào thư mục tạm của chính nó, xoá khi xong.
import os, sys, subprocess, tempfile, glob, shutil, re, json
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')
args = sys.argv[1:]
TRANG = args[args.index('--trang') + 1] if '--trang' in args else 'index.html'
MO_PHONG = args[args.index('--mo-phong') + 1] if '--mo-phong' in args else ''
if MO_PHONG: TRANG += ('&' if '?' in TRANG else '?') + 'bd_cu=' + MO_PHONG
DA = os.path.abspath(args[0]); cj = canh.doc(DA); MAY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T0 = cj['canh'][0]['t0']; T = cj['canh'][-1]['t1']; khung = list(range(0, int(round((T - T0) * 30)), 15))   # khung tính từ t0 cảnh đầu
tam = tempfile.mkdtemp(prefix='soat_mep_')
env = dict(os.environ, HTML=TRANG, SOAT_MEP='1')
canh_cua = lambda g: next((c['ma'] for c in cj['canh'] if g is not None and c['t0'] <= g + 1e-6 < c['t1']), '?')
loi_bd = {}     # cảnh -> {mô tả: [giây, ...]}  (LOI_BAN_DO: thiếu / lệch)
canh_bao = {}   # cảnh -> {mô tả: [giây, ...]}  (LOI_BAN_DO: ghim sai cú pháp)
ghi_bd = {}     # cảnh -> [bản ghi BAN_DO_GHI, ...]
for i in range(0, len(khung), 40):   # chia lô cho lệnh không quá dài
    r = subprocess.run(['node', os.path.join(MAY, 'render.js'), 'preview', ','.join(map(str, khung[i:i + 40])), tam], cwd=os.path.join(DA, 'dung'), env=env, check=True, capture_output=True)
    for dong in r.stdout.decode('utf-8', 'replace').splitlines():
        if 'BAN_DO_GHI ' not in dong: continue
        try: b = json.loads(dong.split('BAN_DO_GHI ', 1)[1])
        except ValueError: continue
        ghi_bd.setdefault(canh_cua(b.get('giay')), []).append(b)
    for dong in r.stderr.decode('utf-8', 'replace').splitlines():
        if 'LOI_BAN_DO' not in dong: continue
        m = re.search(r'giây\s+(-?[\d.]+)', dong); g = float(m.group(1)) if m else None
        mo_ta = dong.split('LOI_BAN_DO:', 1)[-1].rsplit(' · giây', 1)[0].strip()
        dich = canh_bao if mo_ta.startswith('ghim sai cú pháp') else loi_bd
        dich.setdefault(canh_cua(g), {}).setdefault(mo_ta, []).append(g)
loi = []
for f in sorted(glob.glob(os.path.join(tam, 'f*.png'))):
    a = np.asarray(Image.open(f).convert('RGB')).astype(int)
    m = (a[..., 0] > 150) & (a[..., 2] > 150) & (a[..., 1] < 40) & (np.abs(a[..., 0] - a[..., 2]) < 40)   # hồng tím (kể cả khi bị tối góc)
    pct = m.mean() * 100
    if pct > 0.01:
        g = T0 + int(os.path.basename(f)[1:5]) / 30; c = next((c['ma'] for c in cj['canh'] if c['t0'] <= g < c['t1']), '?')
        ys, xs = np.nonzero(m); mep = ('trên ' if ys.min() < 5 else '') + ('dưới ' if ys.max() > a.shape[0] - 6 else '') + ('trái ' if xs.min() < 5 else '') + ('phải' if xs.max() > a.shape[1] - 6 else '')
        loi.append(f'{c} {g:.1f}s: hở {pct:.2f} % khung ({("mép " + mep.strip()) if mep.strip() else "lỗ trong khung, không chạm mép"})')
shutil.rmtree(tam, ignore_errors=True)
print(f'soát hở mép: {len(khung)} khung · {"ĐẠT, không hở" if not loi else f"TRƯỢT, {len(loi)} khung hở"}')
for l in loi: print('  ' + l)
print('  sửa: vẽ nền bằng hàm trong vo/nen.js (đã phủ khung + biên 20 %) hoặc gọi nenPhu(màu) đầu cảnh.' if loi else '')

# ---- bản đồ Việt Nam: đủ + cân ----
def khoang(vs):
    vs = [v for v in vs if v is not None]
    if not vs: return '?'
    a, b = min(vs), max(vs)
    return f'{a:g}' if a == b else f'{a:g}–{b:g}'
def tom_tat(c, bs):
    hs = [b['hs'] for b in bs]; ts = [b['ts'] for b in bs]
    nhan = lambda q: 'ngoài banDo (không đo được)' if all(x['nhan'] is None for x in q) else ('không' if all(not x['nhan'] for x in q) else khoang([x['nhan'] for x in q if x['nhan']]))
    ca2 = sum(1 for b in bs if b['hs']['thay'] and b['ts']['thay'])
    tang = ', '.join(sorted({b.get('tang', '?') for b in bs})); vung = ', '.join(sorted({b.get('vung', '?') for b in bs}))
    nguon = ' · đảo đếm từ `dao` của vùng tự thêm' if any(b.get('nguon') == 'dao' for b in bs) else ''
    return (f'  {c} ({len(bs)} khung, vùng {vung}, tầng {tang}): Hoàng Sa {khoang([x["dao"] for x in hs])} đảo (chấm {khoang([x["r"] for x in hs])} px), '
            f'Trường Sa {khoang([x["dao"] for x in ts])} đảo (chấm {khoang([x["r"] for x in ts])} px) · nhãn HS {nhan(hs)} / TS {nhan(ts)} · cả 2 trong khung {ca2}/{len(bs)} khung{nguon}')
print(f'soát bản đồ Việt Nam (Hoàng Sa + Trường Sa đủ và cân, sách 5.9.6){" · MÔ PHỎNG " + MO_PHONG if MO_PHONG else ""}: {"ĐẠT" if not loi_bd else f"TRƯỢT, {len(loi_bd)} cảnh thiếu / lệch"}')
for c in sorted(set(ghi_bd) | set(loi_bd), key=lambda c: next((i for i, x in enumerate(cj['canh']) if x['ma'] == c), 999)):
    if c in ghi_bd: print(tom_tat(c, ghi_bd[c]))
    for mo_ta, gs in loi_bd.get(c, {}).items():
        gs = sorted(x for x in gs if x is not None)
        print(f'  TRƯỢT {c} giây {gs[0]:.1f}–{gs[-1]:.1f} ({len(gs)} khung): {mo_ta}' if gs else f'  TRƯỢT {c}: {mo_ta}')
if not ghi_bd and not loi_bd: print('  (không khung nào có Biển Đông qua banDo)')
if loi_bd:
    print('  sửa: dùng vùng có 2 quần đảo (banDo vung \'viet-nam\' hoặc \'the-gioi\'), không tắt quanDao / hoangSa / truongSa, không đặt cỡ nhãn riêng cho 1 quần đảo;')
    print('       vùng tự thêm: khai quanDao: { thuoc: [...] } để bộ vẽ đủ 12 + 12 đảo; vùng khác thì dời tâm cho khung không chạm Biển Đông.')
if canh_bao:
    print('cảnh báo cú pháp ghim (không phải TRƯỢT quần đảo; đúng là [kinh, vĩ, giây] · [x, y, giây] (0..1) · [\'tên\', giây]):')
    for c, ds in canh_bao.items():
        for mo_ta, gs in ds.items(): print(f'  {c} ({len(gs)} khung): {mo_ta}')
print('  ghi chú: bản đồ / quần đảo / nhãn vẽ ngoài banDo thì máy không đếm được — soát bằng mắt.' if ghi_bd or loi_bd else '')
