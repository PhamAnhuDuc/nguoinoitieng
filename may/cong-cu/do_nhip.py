# -*- coding: utf-8 -*-
"""Máy đo nhịp + máy quay + "cái mới mỗi giây" — đọc MỌI khung (30 hình/giây).

Dùng cho cả hai việc: học video kênh mẫu, và soát video mình dựng (cùng một thước).

Chạy:  python -I may/cong-cu/do_nhip.py <video.mp4> <ra.json> [--du-an <thư mục dự án>] [--rong 320]
Cách đo (mỗi cặp khung liền nhau, ảnh xám thu nhỏ 320x180):
  1. Ước phép biến hình giống nhau (dời + phóng, không xoay) bằng ORB + RANSAC.
  2. CẮT CỨNG: không khớp được, hoặc sau khi bù máy quay mà > 35 % điểm ảnh vẫn đổi.
  3. MÁY QUAY: hệ số phóng / dời mỗi khung → %/giây, px/giây (quy về khung 1280x720).
  4. CÚ BẬT (cái mới trong cảnh: đồ hiện ra, đổi dáng, đổi miệng lớn): sau khi bù máy quay,
     0,6–35 % điểm ảnh đổi rõ (> 40 mức xám).
  5. PHÓNG CHẬM (v1.2): so khung cách nhau 0,5 s (thay vì khung liền nhau) để thấy phóng chậm 1–2 %/s — mỗi khung liền nhau
     chỉ đổi ~0,04 % nên thước khung liền nhau coi là "yên". Ra thêm `phong_cham_tv` mỗi cảnh, `may_yen_cua_so`, `canh_co_phong_cua_so`.
     Từ v1.3 máy CHẤM ĐẠT / TRƯỢT theo thước cửa sổ này: dải `may_yen_cua_so`, `canh_co_phong_cua_so` trong vo/SO-DICH.json →
     dich_ban_dung đo lại trên 5 video kênh mẫu đời mới bằng đúng thước này (khớp sách 4.1: phóng chậm 1–1,8 %/s là "có phóng").
     Thước cũ (khung liền nhau) vẫn in để so, không chấm. Số nhịp (cảnh tv, cắt / phút, bật / phút) in kèm dải kênh mẫu video dài
     để tham khảo, không chấm: đoạn 60 s dao động hơn video 15 phút.
  6. In cảnh dài hơn 5 s (cần cắt, hoặc ≥ 2 cú bật / 1 cú đẩy máy).
  7. MỐC CẢNH (v1.3): thêm `--du-an <thư mục dự án>` thì lấy mốc cảnh từ canh.json của dự án thay vì tự dò cú cắt
     (máy dò có thể gộp 2–3 cảnh liền nhau có nền giống nhau thành 1 cảnh dài). Máy vẫn in số cú cắt tự dò để so.
Ra JSON: danh sách cảnh (giây bắt đầu / kết thúc, phóng %/s trung vị, dời px/s, % thời gian máy đứng yên,
số cú bật, giây các cú bật) + tóm tắt cả video.
"""
import sys, json, subprocess, argparse
import numpy as np, cv2
sys.stdout.reconfigure(encoding="utf-8")

ap = argparse.ArgumentParser()
ap.add_argument('video'); ap.add_argument('ra')
ap.add_argument('--rong', type=int, default=320)
ap.add_argument('--du-an', dest='du_an', default=None)
a = ap.parse_args()
W = a.rong; H = W * 9 // 16
fps_s = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate',
                        '-of', 'csv=p=0', a.video], capture_output=True, text=True).stdout.strip()
n_, d_ = fps_s.splitlines()[0].strip().strip(',').split('/'); FPS = float(n_) / float(d_)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'scale={W}:{H}', '-f', 'rawvideo',
                      '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
orb = cv2.ORB_create(600, fastThreshold=10)
QUY = 1280 / W  # quy dời về khung 1280
truoc = None; kp0 = des0 = None; i = 0
CUA_SO = 15; mau_khung = {}   # giữ 1 khung mỗi 0,5 s để đo phóng chậm
ban_ghi = []  # (i, loai, phong, dx, dy, doi)
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    f = np.frombuffer(b, np.uint8).reshape(H, W)
    kp, des = orb.detectAndCompute(f, None)
    if truoc is not None:
        loai = 'cat'; s = 1.0; dx = dy = 0.0; doi = 1.0
        if des is not None and des0 is not None and len(kp) > 12 and len(kp0) > 12:
            m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(des0, des)
            if len(m) >= 12:
                A = np.float32([kp0[x.queryIdx].pt for x in m]); B = np.float32([kp[x.trainIdx].pt for x in m])
                M, inl = cv2.estimateAffinePartial2D(A, B, method=cv2.RANSAC, ransacReprojThreshold=2.0)
                if M is not None and inl is not None and inl.sum() >= 10:
                    s = float(np.hypot(M[0, 0], M[1, 0])); dx, dy = float(M[0, 2]), float(M[1, 2])
                    wp = cv2.warpAffine(truoc, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
                    vien = 6
                    diff = np.abs(wp.astype(int) - f.astype(int))[vien:-vien, vien:-vien]
                    doi = float((diff > 40).mean())
                    loai = 'cat' if doi > 0.35 else ('bat' if doi > 0.006 else 'lien')
        else:
            # khung trơn (trắng / đen): so thẳng
            diff = np.abs(truoc.astype(int) - f.astype(int)); doi = float((diff > 40).mean())
            loai = 'cat' if doi > 0.35 else ('bat' if doi > 0.006 else 'lien')
        ban_ghi.append((i, loai, s, dx, dy, doi))
    if i % CUA_SO == 0: mau_khung[i] = f.copy()
    truoc, kp0, des0 = f, kp, des
    i += 1
p.wait()
N = i; T = N / FPS

# gom cảnh
cat = [0] + [r[0] for r in ban_ghi if r[1] == 'cat']
# bỏ cắt dính nhau (< 3 khung, thường là khung chớp / nhoè)
gon = [cat[0]]
for c in cat[1:]:
    if c - gon[-1] >= 3: gon.append(c)
gon.append(N)
so_cat_tu_do = len(gon) - 1
if a.du_an:   # v1.3: mốc cảnh lấy từ canh.json của dự án
    import os
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh as _canh
    _cj = _canh.doc(os.path.abspath(a.du_an))
    gon = sorted(set([0] + [min(N, int(round(c['t0'] * FPS))) for c in _cj['canh']] + [N]))
    gon = [g for k, g in enumerate(gon) if k == 0 or g - gon[k - 1] >= 3 or g == N]
canh = []
by_i = {r[0]: r for r in ban_ghi}
for k in range(len(gon) - 1):
    i0, i1 = gon[k], gon[k + 1]
    rs = [by_i[j] for j in range(i0 + 1, i1) if j in by_i and by_i[j][1] != 'cat']
    if rs:
        ph = np.array([(r[2] - 1) * 100 * FPS for r in rs])          # %/giây
        dv = np.array([np.hypot(r[3], r[4]) * QUY * FPS for r in rs])  # px/giây @1280
        yen = float(np.mean((np.abs(ph) < 0.3) & (dv < 3)))
        bat = [round(r[0] / FPS, 2) for r in rs if r[1] == 'bat']
        # gom cú bật liền nhau (chuyển động kéo dài nhiều khung) thành 1
        bat_gon = []
        for t in bat:
            if not bat_gon or t - bat_gon[-1][-1] > 0.2: bat_gon.append([t])
            else: bat_gon[-1].append(t)
        canh.append({'t0': round(i0 / FPS, 2), 't1': round(i1 / FPS, 2), 'dai': round((i1 - i0) / FPS, 2),
                     'phong_tv': round(float(np.median(ph)), 2), 'phong_max': round(float(np.max(np.abs(ph))), 1),
                     'doi_tv': round(float(np.median(dv)), 1), 'yen': round(yen, 2),
                     'bat': len(bat_gon), 'bat_giay': [g[0] for g in bat_gon], 'bat_dai_khung': [len(g) for g in bat_gon]})
    else:
        canh.append({'t0': round(i0 / FPS, 2), 't1': round(i1 / FPS, 2), 'dai': round((i1 - i0) / FPS, 2),
                     'phong_tv': 0, 'phong_max': 0, 'doi_tv': 0, 'yen': 1, 'bat': 0, 'bat_giay': [], 'bat_dai_khung': []})
# phóng chậm theo cửa sổ 0,5 s (trong từng cảnh, bỏ cặp vắt qua cú cắt)
orb2 = cv2.ORB_create(1500, fastThreshold=8)
def ti_le(f0, f1):
    k0, d0 = orb2.detectAndCompute(f0, None); k1, d1 = orb2.detectAndCompute(f1, None)
    if d0 is None or d1 is None or len(k0) < 20 or len(k1) < 20: return None
    m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d0, d1)
    if len(m) < 20: return None
    A = np.float32([k0[x.queryIdx].pt for x in m]); B = np.float32([k1[x.trainIdx].pt for x in m])
    M, inl = cv2.estimateAffinePartial2D(A, B, method=cv2.RANSAC, ransacReprojThreshold=1.5)
    if M is None or inl is None or inl.sum() < 15: return None
    return float(np.hypot(M[0, 0], M[1, 0])), float(np.hypot(M[0, 2], M[1, 2]))
for c, k in zip(canh, range(len(gon) - 1)):
    i0, i1 = gon[k], gon[k + 1]; ds = sorted(j for j in mau_khung if i0 < j and j + CUA_SO < i1)
    tl = []
    for j in ds:
        r = ti_le(mau_khung[j], mau_khung[j + CUA_SO]) if (j + CUA_SO) in mau_khung else None
        if r: tl.append(((r[0] - 1) * 100 / (CUA_SO / FPS), r[1] * QUY / (CUA_SO / FPS)))
    if tl:
        c['phong_cham_tv'] = round(float(np.median([x[0] for x in tl])), 2)
        c['yen_cua_so'] = round(float(np.mean([(abs(x[0]) < 0.3) and (x[1] < 3) for x in tl])), 2)
    else:
        c['phong_cham_tv'] = None; c['yen_cua_so'] = None
dai = np.array([c['dai'] for c in canh])
tong_bat = sum(c['bat'] for c in canh)
# khoảng giữa 2 "cái mới" (cắt hoặc bật)
moi = sorted([c['t0'] for c in canh] + [t for c in canh for t in c['bat_giay']])
kc = np.diff(moi) if len(moi) > 1 else np.array([T])
w = dai / dai.sum()
tom = {'video': a.video, 'fps': FPS, 'giay': round(T, 1), 'so_canh': len(canh),
       'canh_tv': round(float(np.median(dai)), 2), 'canh_tb': round(float(dai.mean()), 2),
       'canh_p10': round(float(np.percentile(dai, 10)), 2), 'canh_p90': round(float(np.percentile(dai, 90)), 2),
       'cat_moi_phut': round(len(canh) / T * 60, 1), 'bat_moi_phut': round(tong_bat / T * 60, 1),
       'cai_moi_kc_tv': round(float(np.median(kc)), 2), 'cai_moi_kc_p90': round(float(np.percentile(kc, 90)), 2),
       'thoi_gian_may_yen': round(float(np.sum(w * np.array([c['yen'] for c in canh]))), 2),
       'canh_co_phong': round(float(np.mean([abs(c['phong_tv']) >= 0.3 for c in canh])), 2),
       'phong_tv_cac_canh': round(float(np.median([abs(c['phong_tv']) for c in canh])), 2)}
co_cs = [c for c in canh if c.get('yen_cua_so') is not None]
if co_cs:
    wc = np.array([c['dai'] for c in co_cs]); wc = wc / wc.sum()
    tom['may_yen_cua_so'] = round(float(np.sum(wc * np.array([c['yen_cua_so'] for c in co_cs]))), 2)
    tom['canh_co_phong_cua_so'] = round(float(np.mean([abs(c['phong_cham_tv']) >= 0.3 for c in co_cs])), 2)
tom['canh_dai_hon_5s'] = [[c['t0'], c['t1'], c['dai'], c['bat']] for c in canh if c['dai'] > 5]
tom['moc_canh'] = 'canh.json' if a.du_an else 'tự dò'
tom['so_canh_tu_do'] = so_cat_tu_do
json.dump({'tom': tom, 'canh': canh}, open(a.ra, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(json.dumps(tom, ensure_ascii=False))
for t0, t1, d, nb in tom['canh_dai_hon_5s']: print(f'⚠ cảnh {t0}–{t1} s dài {d} s, {nb} cú bật: cắt, hoặc thêm ≥ 2 cú bật / 1 cú đẩy máy' if nb < 2 else f'cảnh {t0}–{t1} s dài {d} s, có {nb} cú bật (đạt luật K11; vẫn nên xem có cần cắt không)')
if a.du_an and so_cat_tu_do != len(canh): print(f"mốc cảnh lấy từ canh.json: {len(canh)} cảnh (máy tự dò ra {so_cat_tu_do} cảnh; lệch là do nền 2 cảnh liền nhau giống nhau, hoặc canh.json thiếu / thừa mốc)")
# chấm (v1.3): nhịp theo dải kênh mẫu, máy quay theo THƯỚC CỬA SỔ 0,5 s
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh as _c
dd = _c.dich()
try: _nh = json.load(open(os.path.join(_c.duong_dan.GOC_KHO, 'vo', 'SO-DICH.json'), encoding='utf-8')).get('nhip', {})
except Exception: _nh = {}
def _x(gt, r): return '' if not r else ('ĐẠT' if r[0] <= gt <= r[1] else f'TRƯỢT (dải {r[0]}–{r[1]})')
# nhịp: dải trong SO-DICH → nhip đo trên video kênh mẫu 15 phút; đoạn 60 s dao động hơn → chỉ in để so, không chấm (NANG-SAU F)
_tk = lambda k: (_nh.get(k) or {}).get('dai')
print(f"nhịp (tham khảo, dải video kênh mẫu dài): cảnh tv {tom['canh_tv']} s {_tk('canh_tv')} · cắt {tom['cat_moi_phut']} / phút {_tk('cat_moi_phut')} · bật {tom['bat_moi_phut']} / phút {_tk('bat_moi_phut')}")
xet = {}
if 'may_yen_cua_so' in tom:
    print(f"thước cửa sổ 0,5 s (CHẤM): máy yên {tom['may_yen_cua_so']:.0%} · cảnh có phóng {tom['canh_co_phong_cua_so']:.0%}  |  thước cũ khung liền nhau (chỉ để so): yên {tom['thoi_gian_may_yen']:.0%} · có phóng {tom['canh_co_phong']:.0%}")
    xet['máy yên'] = (tom['may_yen_cua_so'], _c.xet(tom['may_yen_cua_so'], 'may_yen_cua_so', dd))
    xet['cảnh có phóng'] = (tom['canh_co_phong_cua_so'], _c.xet(tom['canh_co_phong_cua_so'], 'canh_co_phong_cua_so', dd))
tom['xet'] = {k: v[1] for k, v in xet.items()}
json.dump({'tom': tom, 'canh': canh}, open(a.ra, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('KẾT LUẬN (máy quay, thước cửa sổ 0,5 s):', ' · '.join(f'{k} {v[0]} {v[1]}' for k, v in xet.items()))
