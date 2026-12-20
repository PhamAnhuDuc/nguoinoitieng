# -*- coding: utf-8 -*-
"""BÀI THỬ `giong.py --doc-lai` KHÔNG LẶP CÂU (v1.6.1 · ca 3–4 ở v1.6.2 · ca 5–6 ở v1.6.3 · ca 7 ở v1.6.7, 17/12/2026). Không gọi GenMax, không cần API key.

Tái hiện lỗi thật (reel D2 giây 31 lặp "Muốn đủ sáu"): mốc câu của máy nghe lệch ~0,7 s, khe nghỉ giữa câu ngắn (0,10 s,
dưới ngưỡng dò lặng mặc định 0,12 s) → bản cũ không thấy khoảng lặng trong cửa sổ, lùi sang "khung khẽ nhất" nằm GIỮA câu cũ
→ cắt sót đầu câu cũ rồi chèn câu mới = nghe lặp.

Cách thử: 3 câu giả, mỗi câu 1 cao độ riêng (câu 0: 200 Hz · câu 1: 300 Hz · câu 2: 500 Hz · câu đọc lại MỚI: 700 Hz), trong câu
được đọc lại có 1 chỗ khẽ / khe lặng ngắn. Đọc lại câu đó bằng --cau-moi (tệp 700 Hz) → đo trong voice.wav ra còn bao nhiêu khung
mang cao độ câu cũ. Đạt = 0 khung câu cũ còn sót, có câu mới 700 Hz, 2 câu kia còn nguyên.
7 ca (bảng CA): lỗi thật của v1.6 · ca thường · lỗi thật của v1.6.1 (reel D2 page A câu 6: dừng an toàn nhưng không ghép được) ·
ca phải dừng (câu mới dài gấp đôi) · lỗi thật của v1.6.2 (đọc lại câu 0 lần 2: đầu tệp hết khoảng lặng, sót chữ đầu) · cùng lỗi ở câu cuối · lỗi thật của v1.6.3 (đọc lại có đổi chữ, lẹm đuôi câu trước). Câu bên cạnh: so số khung trước / sau ghép.

  python -I may/cong-cu/thu_doc_lai.py                  → thử bản giong.py đang có (phải ĐẠT)
  python -I may/cong-cu/thu_doc_lai.py --giong-py <tệp>  → thử một bản khác (vd bản cũ: phải TRƯỢT = tái hiện được lỗi)
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
sys.stdout.reconfigure(encoding='utf-8')
CC = Path(__file__).resolve().parent            # may/cong-cu
SR = 48000


def song(f, giay, amp=0.3):
    t = np.arange(int(giay * SR)) / SR
    x = amp * np.sin(2 * np.pi * f * t) * (0.75 + 0.25 * np.sin(2 * np.pi * 3.1 * t))   # nhấp nhô như tiếng nói, không lặng
    g = min(480, len(x) // 4); x[:g] *= np.linspace(0, 1, g); x[-g:] *= np.linspace(1, 0, g)
    return x.astype(np.float32)


def lang(giay):
    return np.zeros(int(giay * SR), np.float32)


def ghi(x, p):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', str(p)],
                   input=x.astype(np.float32).tobytes(), check=True)


def doc(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                                        capture_output=True, check=True).stdout, np.float32)


def nang_luong(x, f):
    """số khung 50 ms có cao độ f trội (so với 3 cao độ kia)."""
    n = int(0.05 * SR); dem = 0
    for k in range(0, len(x) - n, n):
        w = x[k:k + n] * np.hanning(n); sp = np.abs(np.fft.rfft(w)); fr = np.fft.rfftfreq(n, 1 / SR)
        e = {g: sp[(fr > g - 15) & (fr < g + 15)].sum() for g in (200, 300, 500, 700)}
        if e[f] > 0.5 * max(e.values()) and e[f] > 1.0: dem += 1
    return dem


# Mọi ca: 3 câu (dài d), khe giữa câu g01 / g12, lặng đầu tệp "dau", lặng đuôi "duoi"; "doc" = câu đọc lại, "lo" = chỗ khẽ / khe trong câu đó
# (kiểu, giây tính từ đầu câu, dài, dB hoặc None = lặng thật). Mốc máy nghe: "lech" cộng vào mọi mốc; "dinh" = câu trước hết = câu đọc lại
# bắt đầu = (đầu thật + dinh) — kiểu lỗi reel D2.
CAO = (200, 300, 500)
CA = [
    # lỗi thật v1.6 (reel D2 giây 31): khe 0,10 s dưới ngưỡng dò, mốc lệch +0,7 s, trong câu cũ có chỗ khẽ −38 dB 40 ms
    dict(ten='lỗi thật v1.6: khe 0,10 s + mốc lệch 0,7 s', d=(1.94, 2.4, 2.0), g01=0.10, g12=0.10, lo=('khe', 0.6, 0.04, -38), lech=0.70),
    dict(ten='ca thường: khe 0,45 s + mốc đúng', d=(1.94, 2.4, 2.0), g01=0.45, g12=0.45, lo=('khe', 0.6, 0.04, -38)),
    # lỗi thật v1.6.1 (reel D2 page A câu 6, số đo B-62): máy nghe ghi câu 5 hết = câu 6 bắt đầu 30,21 s, thật 29,43 s;
    # khe thật 28,91–29,43 (0,52 s) nằm ngoài cửa sổ hẹp; trong câu cũ có khe LẶNG THẬT 30,66–30,78 (0,12 s) điểm cao hơn
    # → v1.6.1 chọn khe giữa câu, tỉ lệ 0,68 → dừng, câu không được thay
    dict(ten='lỗi thật v1.6.1: khe thật xa mốc 0,78 s, khe giữa câu gần mốc hơn', d=(1.94, 4.5, 2.0), g01=0.52, g12=0.30, dai_moi=4.6,
         lo=('lang', 1.23, 0.12, None), dinh=0.78),
    # ca PHẢI DỪNG: câu mới dài gấp đôi câu cũ (chữ khác hẳn) → không cặp khoảng lặng nào khớp → dừng, voice.wav giữ nguyên
    dict(ten='phải dừng: câu mới dài gấp đôi', d=(1.94, 2.4, 2.0), g01=0.45, g12=0.45, dai_moi=4.8, lo=('khe', 0.6, 0.04, -38), phai_dung=True),
    # lỗi thật v1.6.2 (reel D2 câu 0 đọc lại lần 2, B-62): đầu tệp không còn lặng (tiếng từ 0,02 s), khe ngắn sau chữ đầu
    # → v1.6.2 lấy khe đó làm đầu câu, chữ đầu câu cũ còn sót = "Gõ Gõ gạch chéo", tỉ lệ vẫn lọt 0,82–1,3
    dict(ten='lỗi thật v1.6.2: đọc lại câu 0, đầu tệp hết lặng, khe sau chữ đầu', doc=0, dau=0.02, d=(2.4, 2.4, 2.0), g01=0.45, g12=0.45,
         lo=('lang', 0.18, 0.10, None)),
    dict(ten='cùng lỗi ở câu cuối: đuôi tệp hết lặng, khe trước chữ cuối', doc=2, duoi=0.02, d=(1.94, 2.4, 2.4), g01=0.45, g12=0.45,
         lo=('lang', 2.12, 0.10, None)),
    # lỗi thật v1.6.3 (reel page B câu 5, 17/12, B-62): đọc lại có ĐỔI CHỮ, câu mới dài hơn câu cũ ~1,3 lần; câu trước có khe dấu phẩy
    # 0,12 s sát đuôi → v1.6.3 chê cặp khe đúng "ngắn quá", lùi đầu câu sang khe dấu phẩy → mất đuôi câu trước ("nhịp cắt.")
    dict(ten='lỗi thật v1.6.3: đổi chữ, câu mới dài hơn, câu trước có khe dấu phẩy sát đuôi', d=(2.4, 2.14, 2.0), g01=0.36, g12=0.45, dai_moi=2.81,
         lo=('khe', 0.6, 0.04, -38), lo_truoc=('lang', 2.02, 0.12, None), chu_moi='Câu hai nói tiếp rồi đó.'),
]


def chay(giong_py, ca):
    d = Path(tempfile.mkdtemp(prefix='thu-doc-lai-'))
    try:
        du_an = d / 'du-an'; au = du_an / 'audio'; au.mkdir(parents=True)
        cau = ['Câu một ở đây.', 'Câu hai nói tiếp.', 'Câu ba là hết.']
        k_doc = ca.get('doc', 1)
        loi = list(cau)
        if 'chu_moi' in ca: loi[k_doc] = ca['chu_moi']   # đọc lại có đổi chữ: loi.md có chữ mới, lines-timed giữ chữ cũ
        (du_an / 'loi.md').write_text('\n'.join(loi) + '\n', encoding='utf-8'); dai = ca['d']; khe = (ca['g01'], ca['g12'])
        cs = [song(CAO[k], dai[k]) for k in range(3)]
        _, o, n, dbx = ca['lo']; a0, m = int(o * SR), int(n * SR)
        c = cs[k_doc]; c[a0:a0 + m] = 0 if dbx is None else c[a0:a0 + m] * (10 ** (dbx / 20) / 0.3)   # chỗ khẽ / khe lặng GIỮA câu cũ
        if 'lo_truoc' in ca:   # khe dấu phẩy trong câu đứng trước câu đọc lại
            _, o2, n2, _ = ca['lo_truoc']; cs[k_doc - 1][int(o2 * SR):int((o2 + n2) * SR)] = 0
        dau = ca.get('dau', 0.06); s0 = dau; s1 = s0 + dai[0] + khe[0]; s2 = s1 + dai[1] + khe[1]; st = (s0, s1, s2)   # chỗ thật
        x = np.concatenate([lang(dau), cs[0], lang(khe[0]), cs[1], lang(khe[1]), cs[2], lang(ca.get('duoi', 0.8))])
        ghi(x, au / 'voice.wav')
        truoc = {f: nang_luong(doc(au / 'voice.wav'), f) for f in CAO}   # số khung từng câu TRƯỚC khi ghép
        moi = d / 'cau-moi.wav'; ghi(np.concatenate([lang(0.05), song(700, ca.get('dai_moi', dai[k_doc])), lang(0.05)]), moi)
        le = ca.get('lech', 0.0)
        lt = [{'i': k, 'text': cau[k], 'bat_dau': st[k] + le, 'ket_thuc': st[k] + dai[k] + le} for k in range(3)]
        if 'dinh' in ca: lt[k_doc - 1]['ket_thuc'] = lt[k_doc]['bat_dau'] = st[k_doc] + ca['dinh']
        json.dump(lt, open(au / 'lines-timed.json', 'w', encoding='utf-8'), ensure_ascii=False)
        os.utime(au / 'lines-timed.json', None)
        r = subprocess.run([sys.executable, '-I', str(giong_py), str(du_an), '--giong', 'thu', '--ngon-ngu', 'vi',
                            '--doc-lai', str(k_doc), '--cau-moi', str(moi)], capture_output=True, text=True, encoding='utf-8', errors='replace')
        ra = (r.stdout + r.stderr).strip()
        y = doc(au / 'voice.wav')
        dem = {f: nang_luong(y, f) for f in (200, 300, 500, 700)}
        cu = dem[CAO[k_doc]]; khac = [(dem[CAO[k]], truoc[CAO[k]]) for k in range(3) if k != k_doc]
        nguyen = all(v >= t - 1 for v, t in khac)   # 2 câu kia còn nguyên: mất tối đa 1 khung 50 ms (v1.6.7: trước đây cho mất 15 % → lọt lỗi lẹm 0,3 s)
        if ca.get('phai_dung'): ok = r.returncode != 0 and 'DỪNG' in ra and cu >= 0.85 * dai[k_doc] / 0.05 and dem[700] == 0
        else: ok = r.returncode == 0 and cu == 0 and dem[700] > 0 and nguyen
        return ok, r.returncode, ra, cu, dem[700], [f'{v}/{t}' for v, t in khac]
    finally:
        shutil.rmtree(d, ignore_errors=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    gp = Path(a[a.index('--giong-py') + 1]).resolve() if '--giong-py' in a else CC / 'giong.py'
    tam = None
    if gp.parent != CC:   # bản khác phải nằm cạnh hop.py của bộ để import được → chép tạm vào cong-cu
        # tên riêng mỗi lượt (13/12, B-62: 2 lượt chạy cùng lúc với tên cố định xoá tệp của nhau)
        fd, ten = tempfile.mkstemp(prefix='_giong_thu_', suffix='.py', dir=CC); os.close(fd)
        tam = Path(ten); shutil.copy2(gp, tam); gp = tam
    ket = []
    try:
        for ca in CA:
            ok, ma, ra, cu, s700, khac = chay(gp, ca)
            print(f'{"ĐẠT " if ok else "TRƯỢT"} {ca["ten"]} · mã {ma} · câu cũ còn sót {cu} khung · câu mới {s700} · 2 câu kia {khac[0]} / {khac[1]}')
            if not ok and ra: print('   ', ra.splitlines()[-1][:240])
            ket.append(ok)
    finally:
        if tam: tam.unlink(missing_ok=True)
    print(f'thu_doc_lai: ĐẠT {sum(ket)}/{len(ket)}')
    sys.exit(0 if all(ket) else 1)
