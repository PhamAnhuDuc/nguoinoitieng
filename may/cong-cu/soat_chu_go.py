# -*- coding: utf-8 -*-
"""SOÁT CHỮ GÕ XONG MUỘN (v1.4): chữ gõ từng ký tự (typeOn, nameTag, typeTitle) phải hiện TRỌN ít nhất 0,8 s trước khi cắt cảnh,
người xem mới kịp đọc. chu.js tự ghi cảnh báo vào window.CANH_BAO_CHU lúc vẽ; công cụ này chạy renderFrame mỗi 5 khung qua cả đoạn
(cộng khung đầu mỗi cảnh, không chụp ảnh, không ghi tệp nào vào dự án) rồi in các cảnh báo.
  python -I may/cong-cu/soat_chu_go.py <du-an> [--buoc 5]
In: cảnh · chữ · giây bắt đầu gõ · giây gõ xong · giây cắt · còn bao nhiêu giây · cps cần để kịp (giữ t0). Sửa: dời t0 của chữ sớm hơn,
tăng cps (tham số thứ 6 của typeOn), rút chữ, hoặc kéo dài cảnh. Không có cảnh báo → in "ĐẠT"."""
import os, sys, subprocess, tempfile, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import canh
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass

JS = r"""
const path = require('path');
const { chromium } = require(process.env.PW);
(async () => {
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on('pageerror', e => console.error('[pageerror]', e.message));
    await page.goto('file:///' + path.resolve(process.cwd(), 'index.html').replace(/\\/g, '/'));
    if (!(await page.evaluate(() => window.READY))) throw new Error('fonts failed to load');
    const kq = await page.evaluate(buoc => {
      const total = window.TOTAL, fs = new Set();
      for (let f = 0; f < total; f += buoc) fs.add(f);
      SHOTS.forEach(s => { const f = Math.round((s.t0 - SHOTS[0].t0) * FPS); if (f >= 0 && f < total) { fs.add(f); fs.add(Math.min(total - 1, f + 1)); } });
      fs.add(total - 1);
      [...fs].sort((a, b) => a - b).forEach(f => renderFrame(f));
      return { total, so: fs.size, bao: Object.values(window.CANH_BAO_CHU || {}) };
    }, Number(process.env.BUOC || 5));
    process.stdout.write('@@KQ' + JSON.stringify(kq) + '\n');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
"""


def main():
    a = sys.argv[1:]
    if not a or not os.path.isdir(a[0]): sys.exit('dùng: python -I may/cong-cu/soat_chu_go.py <thư mục dự án> [--buoc 5]')
    opt = lambda k, md=None: a[a.index(k) + 1] if k in a else md
    DA = os.path.abspath(a[0]); MAY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dung = os.path.join(DA, 'dung') if os.path.isfile(os.path.join(DA, 'dung', 'index.html')) else DA
    tam = tempfile.mkdtemp(prefix='soat_chu_go_'); js = os.path.join(tam, 'chay.js')
    open(js, 'w', encoding='utf-8').write(JS)
    try:
        r = subprocess.run(['node', js], cwd=dung, capture_output=True, text=True, encoding='utf-8', errors='replace',
                           env=dict(os.environ, PW=os.path.join(MAY, 'node_modules', 'playwright'), BUOC=str(int(opt('--buoc', 5)))))
    finally: shutil.rmtree(tam, ignore_errors=True)
    dong = [l for l in r.stdout.splitlines() if l.startswith('@@KQ')]
    if r.returncode or not dong: sys.exit('chạy không được:\n' + (r.stdout + r.stderr)[-1200:])
    kq = json.loads(dong[0][4:])
    C = []
    try: C = canh.doc(DA)['canh']
    except Exception: pass
    ten = lambda b: next((c['ma'] for c in C if abs(c['t0'] - b['t0']) < 0.02), f"cảnh thứ {b['canh'] + 1}")
    bao = sorted(kq['bao'], key=lambda b: (b['t0'], b['batDau']))
    print(f"soát chữ gõ: {kq['so']} / {kq['total']} khung chạy qua · {len(bao)} chữ gõ xong muộn (cần hiện trọn ≥ 0,8 s trước khi cắt)")
    for b in bao:
        n = len(b['chu']); cho = b['t1'] - 0.8 - b['batDau']; cps = n / max(1e-6, b['xong'] - b['batDau'])
        can = f"tăng cps lên ≥ {n / cho:.0f}" if cho > 0 and n / cho <= 40 else f"dời t0 về ≤ {b['t1'] - 0.8 - n / cps:.2f} s (giữ cps {cps:.0f})"
        print(f"  {ten(b)}  \"{b['chu']}\"  bắt đầu {b['batDau']:.2f} s · gõ xong {b['xong']:.2f} s · cắt {b['t1']:.2f} s · còn {b['du']:.2f} s  → {can}")
    print('  ĐẠT' if not bao else '  CẦN SỬA: dời t0 sớm hơn / tăng cps / rút chữ / kéo dài cảnh (sách 10.1.2)')


if __name__ == '__main__':
    main()
