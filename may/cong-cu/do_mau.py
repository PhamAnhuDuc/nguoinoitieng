# -*- coding: utf-8 -*-
"""Máy đo màu + ánh sáng từng cảnh (dùng chung: học kênh mẫu và soát video mình).

Chạy:  python do_mau.py <nhip.json> <thư mục khung 2 hình/giây> <ra.json>
Mỗi cảnh lấy khung giữa cảnh (1280x720), đo:
  sang        độ sáng trung bình L (0-100, Lab)
  tuong_phan  độ lệch chuẩn L
  vien_giua   L viền ngoài (15 % mỗi mép) / L vùng giữa  (< 1 = tối dồn quanh viền, sáng dồn giữa)
  so_mau      số màu chiếm ≥ 0,2 % khung (lượng tử 4 bit / kênh)
  mau_chinh   5 màu chiếm nhiều nhất (hex, %)
  net         % điểm ảnh là nét (Canny 80/160)
  muot        % điểm ảnh nằm trong vùng chuyển màu mịn (đạo hàm nhỏ nhưng khác 0 trong cửa sổ 9x9,
              không phải mảng phẳng) — đo "có tô chuyển màu / quầng sáng" hay không
  trang_den   % khung gần trắng (L>95) · gần đen (L<8)
"""
import sys, json, os
import numpy as np, cv2

nhip, kd, ra = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(nhip, encoding='utf-8'))
kq = []
for c in d['canh']:
    g = (c['t0'] + c['t1']) / 2
    k = int(round(g * 2)) + 1
    p = os.path.join(kd, f'f{k:05d}.jpg')
    if not os.path.exists(p): continue
    im = cv2.imread(p)
    if im is None: continue
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
    L = lab[..., 0] * 100 / 255
    h, w = L.shape; mh, mw = int(h * .15), int(w * .15)
    giua = L[mh:h - mh, mw:w - mw].mean()
    mask = np.ones_like(L, bool); mask[mh:h - mh, mw:w - mw] = False
    vien = L[mask].mean()
    q = (im // 16).astype(np.int32); key = q[..., 0] * 256 + q[..., 1] * 16 + q[..., 2]
    u, n = np.unique(key, return_counts=True); fr = n / key.size
    so_mau = int((fr >= 0.002).sum())
    top = np.argsort(-n)[:5]
    mau = []
    for t in top:
        kk = u[t]; b_, g_, r_ = (kk // 256) * 16 + 8, ((kk // 16) % 16) * 16 + 8, (kk % 16) * 16 + 8
        mau.append([f'#{r_:02x}{g_:02x}{b_:02x}', round(float(fr[t]) * 100, 1)])
    gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    net = float((cv2.Canny(gray, 80, 160) > 0).mean() * 100)
    gl = cv2.GaussianBlur(gray, (3, 3), 0).astype(np.float32)
    gx = cv2.Sobel(gl, cv2.CV_32F, 1, 0); gy = cv2.Sobel(gl, cv2.CV_32F, 0, 1); gm = np.hypot(gx, gy)
    # vùng mịn: độ dốc nhỏ (2-20) liên tục trong cửa sổ, không phải nét (>60) cũng không phẳng (<2)
    nho = ((gm > 2) & (gm < 20)).astype(np.float32)
    phan = cv2.blur(nho, (9, 9))
    muot = float((phan > 0.8).mean() * 100)
    kq.append({'t0': c['t0'], 't1': c['t1'], 'khung': os.path.basename(p), 'sang': round(float(L.mean()), 1),
               'tuong_phan': round(float(L.std()), 1), 'vien_giua': round(float(vien / max(giua, 1)), 2),
               'so_mau': so_mau, 'mau_chinh': mau, 'net': round(net, 2), 'muot': round(muot, 2),
               'trang': round(float((L > 95).mean() * 100), 1), 'den': round(float((L < 8).mean() * 100), 1)})
def tv(k): return round(float(np.median([x[k] for x in kq])), 2)
def pc(k, q): return round(float(np.percentile([x[k] for x in kq], q)), 2)
tom = {k: {'tv': tv(k), 'p10': pc(k, 10), 'p90': pc(k, 90)} for k in ['sang', 'tuong_phan', 'vien_giua', 'so_mau', 'net', 'muot', 'trang', 'den']}
tom['canh_toi_vien'] = round(float(np.mean([x['vien_giua'] < 0.8 for x in kq])), 2)
tom['canh_nen_trang'] = round(float(np.mean([x['trang'] > 50 for x in kq])), 2)
json.dump({'tom': tom, 'canh': kq}, open(ra, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(json.dumps(tom, ensure_ascii=False))
