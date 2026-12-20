// ===== soat_tay.js — MÁY SOÁT ĐỘ DÀI TAY QUE (LỚP MÁY, bộ v1.6; chỗ đặt: may/cong-cu/) =====
// Luật (sách kiểu 5.1.8, danh sách kiểm K14): tay que vươn tối đa ≈ 1 lần chiều cao thân (NV_T.bot − NV_T.top = 246 đơn vị người).
// Xa hơn thì người BƯỚC LẠI GẦN hoặc cầm QUE CHỈ, không kéo dài tay.
//
// Cách máy làm: mở trang dựng của dự án bằng playwright (giống render.js), bọc hàm nvArm / drawChar của vỏ
// TRƯỚC khung đầu tiên, rồi chạy renderFrame qua MỌI khung (không xuất ảnh nên rẻ: 84 s video ≈ 30 s soát; --hinh-giay 2 để
// soát nhanh ~3 s). Mỗi lần vẽ tay: đo độ dài thẳng vai → đầu tay theo đơn vị người = hypot(ex − sx, ey − sy), chia cho thân.
//   > ngưỡng (mặc định 1,05 × thân ≈ 258)               → LỖI "tay dài" (cả tay `to:` lẫn tay `a` + `L`)
//   < 0,4 × thân (≈ 98) và là tay `to:`                  → NÊN XEM "tay ngắn / gãy"
//   tay có cờ `dai: true` (cố ý cho phép, v1.6)        → không tính LỖI, ghi ở mục "cố ý"
// Máy tiêm từ ngoài: bọc nvArm / drawChar trong trang lúc soát, KHÔNG sửa vỏ, KHÔNG đổi hình (nv2.js v1.6 cũng không kẹp tay).
// Vỏ không có nvArm (kiểu khác) → mã 2. Soát MỌI khung là mặc định (bài học L-29: máy soát luật cứng phải soát mọi khung).
// Ra (mặc định <du-an>/out/soat-tay): <ra>/SOAT-TAY.md (bảng), <ra>/soat-tay.json (số thô), ảnh khung tệ nhất mỗi lỗi (vòng xanh = tầm tay cho phép).
// Mã thoát: 0 = sạch · 1 = có LỖI · 2 = máy hỏng.
//
// Lệnh (chạy từ thư mục gốc bộ — thư mục chứa README.md):
//   node may/cong-cu/soat_tay.js --du-an _lam/<tên> [--ra <thư mục>] [--nguong 1.05] [--ngan 0.4]
//        [--hinh-giay 2] [--html dung/index.html] [--khong-anh] [--bo <thư mục gốc bộ>]
//   ví dụ đầy đủ: node may/cong-cu/soat_tay.js --du-an vo/vi-du-day-du --ra _lam/soat-tay-vi-du
// Playwright lấy ở <bộ>/may/node_modules (tự dò: cạnh tệp này, hoặc đi ngược từ dự án lên, hoặc --bo).
'use strict';
const fs = require('fs'), path = require('path');

// ---------- tham số ----------
function docThamSo(argv) {
  const o = { nguong: 1.05, ngan: 0.4, hinhGiay: 30, moiKhung: true, html: 'dung/index.html', anh: true };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i], v = argv[i + 1];
    if (k === '--du-an') { o.duAn = v; i++; }
    else if (k === '--ra') { o.ra = v; i++; }
    else if (k === '--nguong') { o.nguong = parseFloat(String(v).replace(',', '.')); i++; }
    else if (k === '--ngan') { o.ngan = parseFloat(String(v).replace(',', '.')); i++; }
    else if (k === '--hinh-giay') { o.hinhGiay = parseFloat(String(v).replace(',', '.')); o.moiKhung = false; i++; }
    else if (k === '--moi-khung') o.moiKhung = true;
    else if (k === '--html') { o.html = v; i++; }
    else if (k === '--bo') { o.bo = v; i++; }
    else if (k === '--khong-anh') o.anh = false;
    else if (k === '-h' || k === '--help') { o.help = true; }
    else { console.error('Tham số lạ:', k); process.exit(2); }
  }
  return o;
}
const TS = docThamSo(process.argv.slice(2));
if (TS.help || !TS.duAn) {
  console.log('node soat_tay.js --du-an <thư mục dự án> [--ra <thư mục>] [--nguong 1.05] [--ngan 0.4] [--hinh-giay 2] [--html dung/index.html] [--khong-anh] [--bo <gốc bộ>]');
  process.exit(TS.help ? 0 : 2);
}
const DU_AN = path.resolve(TS.duAn);
const RA = path.resolve(TS.ra || path.join(DU_AN, 'out', 'soat-tay'));   // mặc định <du-an>/out/soat-tay (out/ không đi theo gói)
const HTML = path.resolve(DU_AN, TS.html);
if (!fs.existsSync(HTML)) { console.error('Không thấy trang dựng:', HTML); process.exit(2); }

// ---------- tìm playwright ----------
function timPlaywright() {
  const thu = [];
  if (TS.bo) thu.push(path.join(path.resolve(TS.bo), 'may', 'node_modules', 'playwright'));
  thu.push(path.join(__dirname, '..', 'node_modules', 'playwright'));          // đặt ở may/cong-cu/
  thu.push(path.join(__dirname, 'node_modules', 'playwright'));
  let d = DU_AN;                                                                 // _lam/<tên> → đi ngược lên tìm may/node_modules
  for (let i = 0; i < 8; i++) { thu.push(path.join(d, 'may', 'node_modules', 'playwright')); const p = path.dirname(d); if (p === d) break; d = p; }
  thu.push(path.join(process.cwd(), 'may', 'node_modules', 'playwright'));
  for (const p of thu) if (fs.existsSync(p)) return require(p);
  try { return require('playwright'); } catch (e) { /* bỏ qua */ }
  console.error('Không tìm thấy playwright (may/node_modules). Chạy từ gốc bộ hoặc thêm --bo <gốc bộ>; cài: README mục 0 của may/HUONG-DAN.md.'); process.exit(2);
}
const { chromium } = timPlaywright();

// ---------- đoạn tiêm vào trang (chạy sau khi trang nạp xong, trước khung đầu tiên) ----------
// Bọc drawChar để biết "người nào" đang vẽ; bọc nvArm để đo tay rồi gọi hàm gốc (hình vẽ không đổi).
function tiem(cfg) {
  if (typeof nvArm !== 'function' || typeof drawChar !== 'function') return { loi: 'Trang không có nvArm / drawChar (vỏ không phải nv2.js?)' };
  const THAN = (typeof NV_T !== 'undefined') ? (NV_T.bot - NV_T.top) : 246;
  const S = window.__SOAT = { THAN, f: -1, ch: null, rec: [], dem: 0, maxCanh: {}, ten: [] };
  Error.stackTraceLimit = 60;
  // tên cảnh: thử tên biến toàn cục (S01, S02…) theo canh.json, không được thì lấy thứ tự canh.json
  const ge = eval;
  S.ten = SHOTS.map((sh, i) => {
    for (const m of cfg.ma) { try { if (ge(m) === sh) return m; } catch (e) { /* không có biến */ } }
    return cfg.ma[i] || ('#' + (i + 1));
  });
  // thư mục thư viện (máy + vỏ): khung stack trong đó không phải "chỗ gọi" của dự án
  const libs = [];
  for (const sc of document.scripts) {
    const src = sc.src || '';
    if (/\/may\/may\.js$/.test(src)) libs.push(src.replace(/may\.js$/, ''));
    if (/\/vo\/kieu\.js$/.test(src)) libs.push(src.replace(/kieu\.js$/, ''));
    if (/\/nhan-vat\/nv2\.js$/.test(src)) libs.push(src.replace(/nv2\.js$/, ''));
  }
  S.libs = libs;
  const CLOTH_TEN = (typeof CLOTH !== 'undefined') ? Object.entries(CLOTH).map(([k, v]) => [k, JSON.stringify(v)]) : [];
  const moTa = ch => {
    if (!ch) return null;
    const cl = ch.cloth ? (CLOTH_TEN.find(([, j]) => j === JSON.stringify(ch.cloth)) || [null])[0] : null;
    return { x: ch.x, y: ch.y, s: ch.s, facing: ch.facing || 1, back: !!ch.back, outfit: ch.outfit || null, cloth: cl,
      cap: ch.cap || null, crown: !!ch.crown, hairStyle: ch.hairStyle || null, legs: ch.legs !== false };
  };
  const gocArm = window.nvArm, gocChar = window.drawChar;
  window.drawChar = function (ch) { const truoc = S.ch; S.ch = ch; try { return gocChar.apply(this, arguments); } finally { S.ch = truoc; } };
  window.nvArm = function (arm, lw) {
    try {
      const [sx, sy] = arm.from || [0, 0]; let ex, ey, kieu;
      if (arm.to) { [ex, ey] = arm.to; kieu = 'to'; }
      else { const L = arm.L || 175; ex = sx + Math.cos(arm.a * D2R) * L; ey = sy + Math.sin(arm.a * D2R) * L; kieu = 'a+L'; }
      const dai = Math.hypot(ex - sx, ey - sy), r = dai / S.THAN;
      if (isFinite(r)) {
        S.dem++;
        let ic = -1; try { ic = SHOTS.indexOf(findShot(S.f)[0]); } catch (e) { /* bỏ qua */ }
        const m = S.maxCanh[ic]; if (!m || r > m.r) S.maxCanh[ic] = { r, gt: GT, kieu };
        const loi = r > cfg.nguong && !arm.dai, coY = r > cfg.nguong && !!arm.dai, ngan = kieu === 'to' && r < cfg.ngan;
        if (loi || coY || ngan) {
          const T = ctx.getTransform(), P = (x, y) => { const p = T.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
          S.rec.push({ f: S.f, gt: GT, canh: ic, r, dai, kieu, muc: loi ? 'LOI' : coY ? 'CO_Y' : 'XEM',
            ch: moTa(S.ch), b: arm.b || 0, que: arm.que || null,
            vai: P(sx, sy), dau: P(ex, ey), tl: Math.hypot(T.a, T.b), stack: new Error().stack });
        }
      }
    } catch (e) { /* máy soát không được làm hỏng hình */ }
    return gocArm.apply(this, arguments);
  };
  return { ok: true, THAN, ten: S.ten, total: window.TOTAL, libs };
}

// ---------- dò chỗ gọi trong mã dự án từ stack ----------
const docTep = {};
function dongMa(file, dong) {
  try { if (!docTep[file]) docTep[file] = fs.readFileSync(file, 'utf8').split(/\r?\n/); return docTep[file][dong - 1] || ''; } catch (e) { return ''; }
}
function choGoi(stack, libs) {
  const ra = [];
  for (const l of String(stack).split('\n')) {
    const m = l.match(/(file:\/\/\/[^)\s]+?):(\d+):(\d+)/); if (!m) continue;
    const ham = (l.match(/at\s+(?:Object\.)?([A-Za-z_$][\w$.]*)\s+\(/) || [])[1] || null;
    let file; try { file = decodeURIComponent(m[1].replace(/^file:\/\/\//, '')); } catch (e) { file = m[1]; }
    const trongDuAn = path.resolve(file).toLowerCase().startsWith(DU_AN.toLowerCase() + path.sep);   // dự án nằm trong vo/ (ví dụ đầy đủ) vẫn là mã dự án
    if (!trongDuAn && libs.some(p => m[1].startsWith(p))) continue;
    const k = file + ':' + m[2];
    if (!ra.find(x => x.k === k)) ra.push({ k, file, dong: +m[2], cot: +m[3], ham });
    if (ra.length >= 2) break;
  }
  return ra;
}
const tuongDoi = f => { const r = path.relative(DU_AN, f); return (r.startsWith('..') ? f : r).replace(/\\/g, '/'); };
const so = (x, n = 2) => Number(x).toFixed(n).replace('.', ',');
const giay = x => so(x, 1) + 's';

function moTaNguoi(ch, vai) {
  if (!ch) return 'tay vẽ ngoài drawChar';
  const p = [];
  if (vai) p.push(vai);
  if (ch.outfit) p.push(ch.outfit + (ch.cloth ? ' ' + ch.cloth : ''));
  if (ch.cap) p.push('đội mũ ' + ch.cap);
  if (ch.crown) p.push('vương miện');
  if (ch.back) p.push('quay lưng');
  p.push((ch.facing < 0 ? 'nhìn trái' : 'nhìn phải'));
  p.push(`x ${Math.round(ch.x)} y ${Math.round(ch.y)} s ${so(ch.s)}`);
  return p.join(' · ');
}

(async () => {
  let canhJson = null; try { canhJson = JSON.parse(fs.readFileSync(path.join(DU_AN, 'canh.json'), 'utf8')); } catch (e) { /* không có tờ cảnh */ }
  const ma = canhJson && Array.isArray(canhJson.canh) ? canhJson.canh.map(c => c.ma) : [];
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  let maThoat = 0;
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const loiTrang = [];
    page.on('pageerror', e => loiTrang.push(e.message));
    await page.goto('file:///' + HTML.replace(/\\/g, '/'));
    const ok = await page.evaluate(() => window.READY);
    if (!ok) console.log('[cảnh báo] phông chưa nạp đủ — độ dài tay không phụ thuộc phông, vẫn soát tiếp');
    const kq = await page.evaluate(tiem, { nguong: TS.nguong, ngan: TS.ngan, ma });
    if (kq.loi) throw new Error(kq.loi);
    const total = kq.total, buoc = TS.moiKhung ? 1 : Math.max(1, Math.round(30 / TS.hinhGiay));
    const khung = []; for (let f = 0; f < total; f += buoc) khung.push(f);
    if (khung[khung.length - 1] !== total - 1) khung.push(total - 1);
    const t0 = Date.now();
    for (let i = 0; i < khung.length; i += 30) {
      await page.evaluate(ds => { for (const f of ds) { window.__SOAT.f = f; renderFrame(f); } }, khung.slice(i, i + 30));
    }
    const S = await page.evaluate(() => ({ rec: window.__SOAT.rec, dem: window.__SOAT.dem, maxCanh: window.__SOAT.maxCanh }));
    console.log(`soát ${khung.length} khung / ${total} (${TS.moiKhung ? 'mọi khung' : TS.hinhGiay + ' hình/giây'}) trong ${((Date.now() - t0) / 1000).toFixed(1)}s · ${S.dem} lượt vẽ tay`);

    // ---------- gom: (mức, cảnh, chỗ gọi, người, kiểu tay) ----------
    const nhom = new Map();
    for (const r of S.rec) {
      const cg = choGoi(r.stack, kq.libs);
      const g0 = cg[0], g1 = cg[1];
      const code = g0 ? dongMa(g0.file, g0.dong) : '';
      let vaiM = (code.slice(Math.max(0, (g0 ? g0.cot : 1) - 1)).match(/P\(\s*([A-Za-z_]\w*)/) || code.match(/P\(\s*([A-Za-z_]\w*)/) || [])[1] || null;
      if (!vaiM && g1) vaiM = (dongMa(g1.file, g1.dong).match(/P\(\s*([A-Za-z_]\w*)/) || [])[1] || null;
      if (!vaiM && g0 && g0.ham && g0.ham !== 'draw') vaiM = g0.ham + '()';
      const nguoi = moTaNguoi(r.ch && { ...r.ch, x: r.ch.x, y: r.ch.y }, vaiM);
      const k = [r.muc, r.canh, g0 ? g0.k : '?', vaiM, r.ch ? r.ch.outfit + r.ch.cloth + r.ch.cap + r.ch.s : '-', r.kieu].join('|');
      let n = nhom.get(k);
      if (!n) { n = { muc: r.muc, canh: r.canh, tenCanh: kq.ten[r.canh] || '?', kieu: r.kieu, nguoi, g0, g1, code, khung: new Set(), gtMin: r.gt, gtMax: r.gt, xau: r }; nhom.set(k, n); }
      n.khung.add(r.f); n.gtMin = Math.min(n.gtMin, r.gt); n.gtMax = Math.max(n.gtMax, r.gt);
      if ((r.muc === 'XEM' ? r.r < n.xau.r : r.r > n.xau.r)) { n.xau = r; n.nguoi = nguoi; }
    }
    const ds = [...nhom.values()].sort((a, b) => a.gtMin - b.gtMin);
    const LOI = ds.filter(n => n.muc === 'LOI'), XEM = ds.filter(n => n.muc === 'XEM'), COY = ds.filter(n => n.muc === 'CO_Y');

    // ---------- ảnh khung tệ nhất mỗi lỗi: vạch đỏ vai → đầu tay, vòng xanh = tầm tay cho phép ----------
    fs.mkdirSync(RA, { recursive: true });
    try { const cu = JSON.parse(fs.readFileSync(path.join(RA, 'soat-tay.json'), 'utf8')); (cu.nhom || []).forEach(n => { if (n.anh && /^tay-[\w-]+\.png$/.test(n.anh)) { try { fs.unlinkSync(path.join(RA, n.anh)); } catch (e) { /* đã xoá */ } } }); } catch (e) { /* lần đầu */ }
    if (TS.anh) {
      for (const n of LOI) {
        const r = n.xau, ten = `tay-${n.tenCanh}-${so(r.gt, 1).replace(',', '_')}s.png`;
        const b64 = await page.evaluate(([f, vai, dau, R]) => {
          window.__SOAT.f = f; renderFrame(f);
          ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.lineWidth = 5; ctx.setLineDash([16, 10]); ctx.strokeStyle = '#18a558';
          ctx.beginPath(); ctx.arc(vai[0], vai[1], R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = '#e3263b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(vai[0], vai[1]); ctx.lineTo(dau[0], dau[1]); ctx.stroke();
          ctx.fillStyle = '#e3263b'; ctx.beginPath(); ctx.arc(dau[0], dau[1], 12, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          return document.getElementById('c').toDataURL('image/png').split(',')[1];
        }, [r.f, r.vai, r.dau, TS.nguong * kq.THAN * r.tl]);
        fs.writeFileSync(path.join(RA, ten), Buffer.from(b64, 'base64')); n.anh = ten;
      }
    }

    // ---------- SOAT-TAY.md ----------
    const THAN = kq.THAN, NG = TS.nguong * THAN, NGN = TS.ngan * THAN;
    const viTri = n => n.g0 ? `${tuongDoi(n.g0.file)}:${n.g0.dong}` + (n.g1 ? ` (gọi từ ${tuongDoi(n.g1.file)}:${n.g1.dong})` : '') : '?';
    const cat = s => { s = String(s).trim().replace(/\|/g, '\\|'); return s.length > 110 ? s.slice(0, 110) + '…' : s; };
    const hang = n => `| ${n.gtMin === n.gtMax ? giay(n.gtMin) : giay(n.gtMin) + '–' + giay(n.gtMax)} | ${n.tenCanh} | ${n.nguoi} | **${so(n.xau.r)}** (${Math.round(n.xau.dai)} đv, tệ nhất ở ${giay(n.xau.gt)}) | \`${n.kieu}\` | ${viTri(n)} | \`${cat(n.code)}\` |`;
    const L = [];
    L.push('# SOÁT TAY — độ dài tay que', '');
    L.push(`- Dự án: \`${DU_AN.replace(/\\/g, '/')}\` · trang dựng \`${tuongDoi(HTML)}\``);
    L.push(`- Lúc chạy: ${new Date().toLocaleString('vi-VN')} · máy: \`soat_tay.js\``);
    L.push(`- Thân người (NV_T.bot − NV_T.top) = **${THAN} đơn vị**. Ngưỡng LỖI: tay > ${so(TS.nguong)} × thân = **${Math.round(NG)} đv**. NÊN XEM: tay \`to:\` < ${so(TS.ngan)} × thân = ${Math.round(NGN)} đv.`);
    L.push(`- Đã soát ${khung.length} / ${total} khung (${TS.moiKhung ? 'mọi khung' : TS.hinhGiay + ' hình/giây'}), ${S.dem} lượt vẽ tay. Độ dài đo **thẳng** vai → đầu tay (không tính độ cong \`b\`).`);
    L.push('', `## Kết luận: ${LOI.length ? `**TRƯỢT — ${LOI.length} chỗ tay dài**` : '**ĐẠT — không có tay dài**'} · ${XEM.length} chỗ nên xem · ${COY.length} chỗ cố ý (\`dai: true\`)`, '');
    L.push('Luật: tay vươn tối đa ≈ 1 thân. Vật ở xa thì **cho người bước lại gần** (dời `x` / `y` của người, hoặc thêm `walk`) hoặc **cầm que chỉ** (`arm.que`, `queChi`; sách 5.1.8). Cố ý dài (bàn tay vô hình, tay khuất sau bàn) thì `dai: true`. Không kéo dài tay.', '');
    L.push('## LỖI — tay dài', '');
    if (LOI.length) {
      L.push('| Giây | Cảnh | Người | Dài / thân | Kiểu tay | Tệp : dòng | Mã |', '|---|---|---|---|---|---|---|');
      LOI.forEach(n => L.push(hang(n)));
      L.push('');
      LOI.filter(n => n.anh).forEach(n => L.push(`- Ảnh ${n.tenCanh} ở ${giay(n.xau.gt)}: [\`${n.anh}\`](${n.anh}) — vạch đỏ = tay hiện tại, vòng xanh đứt = tầm tay cho phép.`));
    } else L.push('Không có.');
    L.push('', '## NÊN XEM — tay `to:` quá ngắn (dễ trông gãy / cụt)', '');
    if (XEM.length) {
      L.push('| Giây | Cảnh | Người | Dài / thân | Kiểu tay | Tệp : dòng | Mã |', '|---|---|---|---|---|---|---|');
      XEM.forEach(n => L.push(hang(n)));
    } else L.push('Không có.');
    if (COY.length) {
      L.push('', '## Cố ý cho phép (`dai: true`) — không tính lỗi', '', '| Giây | Cảnh | Người | Dài / thân | Kiểu tay | Tệp : dòng | Mã |', '|---|---|---|---|---|---|---|');
      COY.forEach(n => L.push(hang(n)));
    }
    L.push('', '## Tay dài nhất từng cảnh (tham khảo)', '', '| Cảnh | Dài / thân | Ở giây | Kiểu tay |', '|---|---|---|---|');
    Object.entries(S.maxCanh).map(([i, m]) => [+i, m]).sort((a, b) => a[0] - b[0])
      .forEach(([i, m]) => L.push(`| ${kq.ten[i] || '?'} | ${m.r > TS.nguong ? '**' + so(m.r) + '**' : so(m.r)} | ${giay(m.gt)} | \`${m.kieu}\` |`));
    const coTay = new Set(Object.keys(S.maxCanh).map(Number));
    const khongTay = kq.ten.filter((t, i) => !coTay.has(i));
    if (khongTay.length) L.push('', `Cảnh không có tay vẽ qua \`nvArm\` (không soát được bằng máy này): ${khongTay.join(', ')}.`);
    if (loiTrang.length) L.push('', '## Lỗi trang lúc soát', '', ...[...new Set(loiTrang)].slice(0, 10).map(e => '- ' + e));
    L.push('', '---', 'Giới hạn: máy chỉ thấy tay vẽ qua `nvArm` (tay trong `drawChar` và gọi thẳng). Nét tay tự vẽ bằng `line` / `shp` trong `after` hay trong cảnh thì không thấy. Chạy `--hinh-giay 2` (soát nhanh) có thể lỡ tay vươn chớp nhoáng < 0,5 s; mặc định soát mọi khung.');
    fs.writeFileSync(path.join(RA, 'SOAT-TAY.md'), L.join('\n') + '\n', 'utf8');
    fs.writeFileSync(path.join(RA, 'soat-tay.json'), JSON.stringify({ than: THAN, nguong: TS.nguong, ngan: TS.ngan, khung: khung.length, total, demTay: S.dem,
      nhom: ds.map(n => ({ muc: n.muc, canh: n.tenCanh, gtMin: n.gtMin, gtMax: n.gtMax, soKhung: n.khung.size, rMax: n.xau.r, dai: n.xau.dai, kieu: n.kieu, nguoi: n.nguoi, cho: viTri(n), ma: n.code.trim(), anh: n.anh || null })),
      maxCanh: Object.fromEntries(Object.entries(S.maxCanh).map(([i, m]) => [kq.ten[i] || i, m])) }, null, 1), 'utf8');
    LOI.forEach(n => console.log(`LỖI  ${n.tenCanh} ${giay(n.gtMin)}–${giay(n.gtMax)}  tay ${so(n.xau.r)} × thân  ${viTri(n)}`));
    XEM.forEach(n => console.log(`XEM  ${n.tenCanh} ${giay(n.gtMin)}–${giay(n.gtMax)}  tay ${so(n.xau.r)} × thân  ${viTri(n)}`));
    console.log(`KẾT LUẬN: ${LOI.length ? 'TRƯỢT — ' + LOI.length + ' chỗ tay dài' : 'ĐẠT'} · ${XEM.length} nên xem → ${path.join(RA, 'SOAT-TAY.md')}`);
    maThoat = LOI.length ? 1 : 0;
  } finally { await browser.close(); }
  process.exit(maThoat);
})().catch(e => { console.error('[soat_tay hỏng]', e); process.exit(2); });
