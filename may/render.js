// LỚP MÁY (may/). Chạy từ thư mục dung/ của dự án:
//   HTML=index.html node <đường tới>/may/render.js preview 0,45,120 [thư mục ra]   -> ảnh PNG từng khung
//   HTML=index.html node <đường tới>/may/render.js video ra.mp4                   -> cả đoạn, H.264 30 hình/giây
// HTML tính theo thư mục đang đứng (cwd); playwright lấy ở may/node_modules
const fs = require('fs'), path = require('path');
const { chromium } = require(path.join(__dirname, 'node_modules', 'playwright'));
const { spawn } = require('child_process');
// v1.6.8: tìm ffmpeg như hop.tim — biến FFMPEG → cau-hinh/may.json (để trống = tự tìm) → chỗ winget / C:\\ffmpeg / C:\\tools → 'ffmpeg' theo PATH
const FF = (() => {
  const co = (p) => p && fs.existsSync(p) ? p : null;
  let cfg = null; try { cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'cau-hinh', 'may.json'), 'utf8').replace(/^\uFEFF/, '')).ffmpeg; } catch { }
  const la = process.env.LOCALAPPDATA || '';
  const tools = (() => { try { return fs.readdirSync('C:\\tools').filter((d) => /^ffmpeg/i.test(d)).flatMap((d) => [path.join('C:\\tools', d, 'bin', 'ffmpeg.exe'), ...(() => { try { return fs.readdirSync(path.join('C:\\tools', d)).map((e) => path.join('C:\\tools', d, e, 'bin', 'ffmpeg.exe')); } catch { return []; } })()]); } catch { return []; } })();
  for (const p of [process.env.FFMPEG, cfg, path.join(la, 'Microsoft', 'WinGet', 'Links', 'ffmpeg.exe'), 'C:\\ffmpeg\\bin\\ffmpeg.exe', ...tools]) if (co(p)) return p;
  return 'ffmpeg';
})();

(async () => {
  const [mode, arg, outdir] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on('console', m => (m.type() === 'error' ? console.error : console.log)('[page]', m.text()));   // v1.4: console.error của trang (vd LOI_BAN_DO thiếu Hoàng Sa / Trường Sa) ra stderr cho máy soát bắt
    page.on('pageerror', e => console.log('[pageerror]', e.message));
    const HTML = process.env.HTML || 'index.html';
    await page.goto('file:///' + path.resolve(process.cwd(), HTML).replace(/\\/g, '/') + (process.env.SOAT_MEP ? (HTML.includes('?') ? '&' : '?') + 'soat_mep=1' : ''));   // SOAT_MEP=1: nền canvas hồng tím để dò hở mép (cong-cu/soat_mep.py); HTML có sẵn ?… thì nối bằng &
    const ok = await page.evaluate(() => window.READY);
    if (!ok) throw new Error('fonts failed to load');
    const total = await page.evaluate(() => window.TOTAL);
    const grab = f => page.evaluate(f => { renderFrame(f); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, f);
    if (mode === 'preview') {
      const dir = outdir || path.join(process.cwd(), 'xem'); fs.mkdirSync(dir, { recursive: true });
      for (const f of arg.split(',').map(Number)) { fs.writeFileSync(path.join(dir, `f${String(f).padStart(4, '0')}.png`), Buffer.from(await grab(f), 'base64')); }
      console.log('total frames', total);
    } else {
      const ff = spawn(FF, ['-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', arg], { stdio: ['pipe', 'inherit', 'inherit'] });
      const t0 = Date.now();
      for (let f = 0; f < total; f++) {
        const buf = Buffer.from(await grab(f), 'base64');
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (f % 60 === 0) console.log('frame', f, '/', total, ((Date.now() - t0) / 1000).toFixed(1) + 's');
      }
      ff.stdin.end(); await new Promise(r => ff.on('close', r));
      console.log('done', total, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's');
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
