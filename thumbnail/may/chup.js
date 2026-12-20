// Chụp thumbnail: node chup.js t1 t2 ...  -> ../ra/<tên>.png (1280×720)
// Playwright của lớp máy (may/node_modules, có sẵn, không cài mới)
const { chromium } = require(require('path').join(__dirname, '..', '..', 'may', 'node_modules', 'playwright'));
const fs = require('fs'), path = require('path');
(async () => {
  const names = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on('console', m => console.log('[page]', m.text()));
    page.on('pageerror', e => console.log('[pageerror]', e.message));
    for (const n of names) {
      await page.goto('file:///' + path.join(__dirname, 'khung.html').replace(/\\/g, '/') + '?c=' + n);
      await page.evaluate(() => window.READY);
      const b64 = await page.evaluate(() => window.VE_RA());
      const out = path.join(__dirname, '..', 'ra', n + '.png');
      fs.writeFileSync(out, Buffer.from(b64, 'base64'));
      console.log('ok', out);
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
