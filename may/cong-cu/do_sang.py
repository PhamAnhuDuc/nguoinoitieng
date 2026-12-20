# đo độ sáng như do_mau.py (khung giữa mỗi cảnh, 1280x720): sáng L, viền/giữa (15 % mỗi mép), điểm trắng p98, % khung có trắng thật, % cảnh tối
# chạy: python -I do_sang.py <video.mp4> <du-an>      (mốc cảnh + thẻ đen lấy ở canh.json)
# In BẢNG TỪNG CẢNH (cảnh lệch xa có ⚠) rồi dòng KẾT LUẬN ở CUỐI CÙNG (dùng `tail -1` hoặc grep "KẾT LUẬN"); số đủ ghi vào <du-an>/out/do-sang.json
import sys, os, json
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
sys.stdout.reconfigure(encoding='utf-8')
V = sys.argv[1]; cj = canh.doc(os.path.abspath(sys.argv[2]))
rows, ks = [], []
for c in cj['canh']:
    im = canh.lay_khung(V, (c['t0'] + c['t1']) / 2)
    L = cv2.cvtColor(im, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32) * 100 / 255
    m = np.zeros(L.shape, bool); bh, bw = int(720 * .15), int(1280 * .15); m[:bh] = m[-bh:] = True; m[:, :bw] = m[:, -bw:] = True
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    r = {'canh': c['ma'], 'sang': round(float(L.mean()), 1), 'vien_giua': round(float(L[m].mean() / max(1e-3, L[~m].mean())), 2),
         'trang_p98': int(np.percentile(g, 98)), 'pct_diem_trang': round(float((im.min(2) >= 235).mean() * 100), 2)}
    rows.append(r)
    if not c.get('the_den'): ks.append(r)
out = {'sang_tv_bo_the_den': float(np.median([r['sang'] for r in ks])), 'sang_tv_ca_doan': float(np.median([r['sang'] for r in rows])),
       'vien_giua_tv': float(np.median([r['vien_giua'] for r in ks])), 'pct_toi_vien_lt_0.8': round(100 * sum(r['vien_giua'] < 0.8 for r in ks) / len(ks)),
       'trang_p98_tv': float(np.median([r['trang_p98'] for r in ks])), 'pct_khung_co_trang_235': round(100 * sum(r['pct_diem_trang'] >= 0.5 for r in ks) / len(ks)),
       'pct_canh_toi_L_lt_35_bo_the_den': round(100 * sum(r['sang'] < 35 for r in ks) / len(ks)), 'canh': rows}
dd = canh.dich()
out['xet'] = {k: canh.xet(out[m], k, dd) for k, m in [('sang', 'sang_tv_bo_the_den'), ('vien_giua', 'vien_giua_tv'), ('trang_p98', 'trang_p98_tv'), ('pct_khung_co_trang', 'pct_khung_co_trang_235'), ('pct_canh_toi_vien', 'pct_toi_vien_lt_0.8')]}
os.makedirs(os.path.join(os.path.abspath(sys.argv[2]), 'out'), exist_ok=True)
json.dump(out, open(os.path.join(os.path.abspath(sys.argv[2]), 'out', 'do-sang.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('cảnh | dài s | sáng L | viền/giữa | p98 | % trắng | cờ')
dai_max = dd.get('canh_dai_toi_da', {}).get('giay', 5)
for c, r in zip(cj['canh'], rows):
    if c.get('the_den'): print(f"{r['canh']} | {c['t1'] - c['t0']:.2f} | (thẻ đen)"); continue
    co = []
    if r['sang'] > 56: co.append('SÁNG QUÁ: hạ màu tường / trời / sàn theo khung cùng loại')
    if r['vien_giua'] > 1.0: co.append('VIỀN SÁNG HƠN GIỮA: thêm mảng tối ở mép / tiền cảnh (cây, đá, người tiền cảnh)')
    if c['t1'] - c['t0'] > dai_max: co.append(f'DÀI > {dai_max}s')
    print(f"{r['canh']} | {c['t1'] - c['t0']:.2f} | {r['sang']} | {r['vien_giua']} | {r['trang_p98']} | {r['pct_diem_trang']} | {'⚠ ' + ' · '.join(co) if co else 'ổn'}")
if 'TRƯỢT' in out['xet'].get('sang', ''): print('  sáng quá dải → hạ màu tường / trời / sàn theo khung kênh mẫu cùng loại (do_bao_hoa.py --mau, bảng mau_nen_mac_dinh trong vo/SO-DICH.json). Không phủ xám cả khung.')
if 'TRƯỢT' in out['xet'].get('vien_giua', ''): print('  viền/giữa ngoài dải → hạ sáng bằng MẢNG TỐI Ở MÉP và TIỀN CẢNH (cây, đá, rèm, tủ, người tiền cảnh bị mép cắt). Không xám hoá cả cảnh, không tăng tối góc ở cảnh ngày.')
x = out['xet']
if 'TRƯỢT' in x.get('pct_canh_toi_vien', '') and out['pct_toi_vien_lt_0.8'] > 30: print('  quá nhiều cảnh tối viền → bỏ VIG_DEM ở cảnh không phải đêm, hạ tối góc (trần KIEU.tone.vigMax 0,30); khối tối ở mép chỉ cần ở 1/3 số cảnh.')
if 'TRƯỢT' in x.get('pct_khung_co_trang', '') and out['pct_khung_co_trang_235'] > 50: print('  quá nhiều cảnh có trắng thật (≥ 0,5 % điểm ảnh R, G, B ≥ 235) → ở vài cảnh sáng nhất: hạ tường kem / giấy / trời từ trắng xuống kem (#f0ece1 → #e6dfcf), hoặc bớt mảng trắng to (áo trắng, giấy). Giữ trắng ở da / mắt / chữ.')
if 'TRƯỢT' in x.get('pct_khung_co_trang', '') and out['pct_khung_co_trang_235'] <= 50: print('  quá ít cảnh có trắng thật → để điểm trắng giữ trắng (mắt, giấy, chữ, áo trắng); không nhân xám lên cả khung.')
_so = {'sang': out['sang_tv_bo_the_den'], 'vien_giua': out['vien_giua_tv'], 'trang_p98': out['trang_p98_tv'], 'pct_khung_co_trang': out['pct_khung_co_trang_235'], 'pct_canh_toi_vien': out['pct_toi_vien_lt_0.8']}
print('KẾT LUẬN (trung vị cảnh, bỏ thẻ đen):', ' · '.join(f'{k} {_so[k]:g} {v}' for k, v in out['xet'].items()))
