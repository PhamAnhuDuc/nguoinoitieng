// ===== LỚP VỎ KÊNH MẪU · chu.js — phông + cách đặt chữ trên màn (đời mới: Kaushan; đề Việt: Sriracha, v1.3) =====
// ---- v1.3 · NGÔN NGỮ CHỮ TRÊN MÀN (sách 10.1.2) ----
// KIEU.ngonNgu = 'vi' (một dòng trong index.html của dự án, sau dòng nạp kieu.js) → mọi chữ nổi trên màn (sayText, sayNguoi, typeOn,
// nameTag, blackCard, theChuong, caption, titleText/typeTitle) đổi Kaushan / Kalam → Sriracha (đủ dấu; v1.4: KIEU.phongVi), nghiêng thêm
// KIEU.nghiengVi (v1.4 mặc định 9°, v1.3 là 4°) và làm mảnh bằng một viền màu nền ≈ 2,2 % cỡ chữ (Sriracha đậm hơn chữ gốc). Chữ trên vật (label / propText): v1.5 đổi sang KIEU.phongVatVi (mặc định Merienda nét 500), xem PHONG_VAT_VI.
// Mọi chuỗi được chuẩn hoá NFC trước khi vẽ (dấu dính vào chữ, không rơi). Tiếng Anh (mặc định): vẽ y như v1.2, trùng điểm ảnh.
// v1.4: phông Việt chọn bằng KIEU.phongVi; góc nghiêng KIEU.nghiengVi (bỏ trống = số của phông); làm mảnh theo từng phông (KIEU.manhVi ghi đè).
// So dáng các phương án: vo/phong/SO-PHONG-VIET.png.
const VI_MANH = 0.022;
const PHONG_VI = {           // ten = họ phông (kieu.js nạp) · manh = viền màu nền / cỡ chữ · nghieng = góc nghiêng thêm mặc định (độ)
  sriracha: { ten: 'Sriracha', manh: 0.022, nghieng: 9 },          // đứng thẳng sẵn → nghiêng 9° cho gần Kaushan kênh mẫu
  merienda: { ten: 'Merienda', manh: 0.018, nghieng: 9 },          // Bold, mặt chữ to → kieu.js size-adjust 87 %
  dancing: { ten: 'Dancing', manh: 0, nghieng: 0 },                // Bold nét mảnh sẵn, đã nghiêng sẵn → không làm mảnh, không nghiêng thêm
};
function laViet() { return KIEU.ngonNgu === 'vi'; }
function phongViCfg() { return PHONG_VI[KIEU.phongVi] || PHONG_VI.sriracha; }
function viManh() { return KIEU.manhVi !== undefined ? KIEU.manhVi : phongViCfg().manh; }
function viNghieng() { return Math.tan((KIEU.nghiengVi !== undefined ? KIEU.nghiengVi : phongViCfg().nghieng) * Math.PI / 180); }
function phongNoi() { return laViet() ? phongViCfg().ten : 'Kaushan'; }   // phông chữ nổi trên màn
function phongCu() { return laViet() ? phongViCfg().ten : 'Kalam'; }      // phông chữ đời cũ (titleText / typeTitle)
// v1.4 CẢNH BÁO CHỮ GÕ XONG MUỘN: chữ gõ (typeOn, nameTag, typeTitle) phải hiện trọn ≥ 0,8 s trước khi cắt cảnh, người xem mới kịp đọc.
// Lúc vẽ, so giây gõ xong (t0 + số ký tự / cps) với t1 của cảnh đang chạy; thiếu thì ghi vào window.CANH_BAO_CHU (+ một dòng console).
// Không vẽ gì → không đổi điểm ảnh. Soát cả đoạn: python -I may/cong-cu/soat_chu_go.py <du-an>
const GO_DU = 0.8;
function baoGoMuon(txt, t0, cps) {
  if (!txt || !cps || typeof SHOTS === 'undefined' || !SHOTS.length) return;
  let s = SHOTS[0], i = 0; SHOTS.forEach((q, k) => { if (GT >= q.t0 - 1e-6) { s = q; i = k; } });
  const xong = t0 + txt.length / cps;
  if (t0 >= s.t1 || xong <= s.t1 - GO_DU) return;
  const B = window.CANH_BAO_CHU = window.CANH_BAO_CHU || {}, k = i + '|' + txt;
  if (B[k]) return;
  B[k] = { canh: i, t0: s.t0, t1: s.t1, chu: txt, batDau: t0, xong, du: s.t1 - xong };
  console.warn(`chữ gõ xong muộn: cảnh ${s.t0.toFixed(2)}–${s.t1.toFixed(2)} s "${txt}" gõ xong ${xong.toFixed(2)} s, cắt ${s.t1.toFixed(2)} s (còn ${(s.t1 - xong).toFixed(2)} s, cần ≥ ${GO_DU})`);
}
function chuNFC(s) { return typeof s === 'string' ? s.normalize('NFC') : s; }
// Ngắt dòng theo KHOẢNG TRẮNG (không bao giờ cắt giữa một tiếng), đo bằng ctx.measureText với phông thật: đếm số dòng cần cho
// bề ngang rong, rồi chia lại cho các dòng CÂN nhau (chiaCan). font (tuỳ chọn) = '58px Sriracha'; bỏ trống thì dùng phông + giãn chữ
// đang đặt trên ctx. giu (tuỳ chọn) = các cụm không được tách dòng, ví dụ ['phá sản', 'khổng lồ']. Trả mảng dòng (chuỗi).
// Ví dụ: ngatDong('Mười năm sau, gã khổng lồ phá sản.', 520, `58px ${phongNoi()}`, ['phá sản'])
function ngatDong(txt, rong, font, giu) {
  ctx.save(); if (font) ctx.font = font;
  const ws = chuNFC(String(txt)).trim().split(/\s+/).filter(Boolean);
  let n = ws.length ? 1 : 0, cur = '';
  ws.forEach(w => { const thu = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(thu).width > rong) { n++; cur = w; } else cur = thu; });
  const out = n > 1 ? chiaCan(ws, n, giu).map(d => d.join(' ')) : (n ? [ws.join(' ')] : []);
  ctx.restore(); return out;
}
// Chia một dãy chữ thành n dòng CÂN (dòng dài nhất ngắn nhất có thể), cắt ở khoảng trắng. ws = mảng chữ (hoặc mảng [chữ, giây]).
// Trả mảng n dòng, mỗi dòng là mảng phần tử của ws (giữ nguyên [chữ, giây] để thẻ đen vẫn hiện theo lời).
// Tiếng Việt một từ có thể gồm nhiều tiếng ("phá sản"): máy không tự biết, nên (1) ưu tiên cắt sau dấu câu (, . ; : ? !) nếu dòng
// dài nhất chỉ dài hơn ≤ 12 %, (2) giu = các cụm không được tách, ví dụ ['phá sản'] (2 dòng; nhiều dòng hơn thì chỉ cân bề ngang).
function chiaCan(ws, n = 2, giu) {
  const chu = ws.map(w => Array.isArray(w) ? w[0] : w), rongDoan = (a, b) => ctx.measureText(chu.slice(a, b).join(' ')).width;
  if (n <= 1 || ws.length <= 1) return [ws.slice()];
  if (n === 2) {
    const cam = new Set((giu || []).map(g => chuNFC(g).toLowerCase().replace(/\s+/g, ' ')));
    const bi = k => [...cam].some(g => { const t = g.split(' '); for (let a = 0; a < t.length - 1; a++) { const i0 = k - 1 - a; if (i0 >= 0 && t.every((x, j) => (chu[i0 + j] || '').toLowerCase().replace(/[.,;:?!…"]+$/, '') === x)) return true; } return false; });
    let best = 0, bw = Infinity;
    for (let k = 1; k < ws.length; k++) {
      if (bi(k)) continue;
      const m = Math.max(rongDoan(0, k), rongDoan(k, ws.length)) / (/[,.;:?!…]$/.test(chu[k - 1]) ? 1.12 : 1);
      if (m < bw - 0.01) { bw = m; best = k; }
    }
    if (!best) best = Math.ceil(ws.length / 2);
    return [ws.slice(0, best), ws.slice(best)];
  }
  let lo = Math.max(...chu.map((_, i) => rongDoan(i, i + 1))), hi = rongDoan(0, ws.length), cat = null;
  const thu = W => { const c = [0]; for (let i = 1; i < ws.length; i++) if (rongDoan(c[c.length - 1], i + 1) > W) c.push(i); return c; };
  for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2, c = thu(mid); if (c.length <= n) { hi = mid; cat = c; } else lo = mid; }
  cat = cat || thu(hi);
  return cat.map((a, i) => ws.slice(a, i + 1 < cat.length ? cat[i + 1] : ws.length));
}
// Khoảng dòng đủ cho dấu: dòng dưới có chữ hoa 2 tầng dấu (Ế, Ỗ…) không chạm chân chữ dòng trên (g, y, dấu nặng). Đo bằng phông
// đang đặt trên ctx; trả max(coSo, chân dòng trên + đầu dòng dưới + 12 % cỡ chữ).
function khoangDong(lines, coSo, size) {
  let can = 0;
  for (let i = 0; i + 1 < lines.length; i++) can = Math.max(can, ctx.measureText(lines[i]).actualBoundingBoxDescent + ctx.measureText(lines[i + 1]).actualBoundingBoxAscent);
  return Math.max(coSo, can + size * 0.12);
}
// Vẽ một dòng chữ nổi trắng tại (x, y) với phông / canh lề đang đặt. vien > 0: viền đen trước (độ rộng vien).
// Đề Việt: nghiêng thêm ~4° quanh chân chữ + làm mảnh bằng viền mauManh rộng manh (0 = không làm mảnh).
function veChuNoi(s, x, y, vien, manh = 0, mauManh = '#000') {
  const vi = laViet();
  if (vi) { ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -viNghieng(), 1, 0, 0); x = 0; y = 0; }
  if (vien) { ctx.lineWidth = vien; ctx.strokeStyle = '#000'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = '#fff'; ctx.fillText(s, x, y);
  if (vi && manh) { ctx.lineWidth = manh; ctx.strokeStyle = mauManh; ctx.strokeText(s, x, y); }
  if (vi) ctx.restore();
}

// ---- chữ ----
// phụ đề lời nói cạnh đầu người nói (Kaushan trắng viền đen + vạch trắng chỉ miệng) — giữ của 2-A (khớp cả đời mới 1GowFT 108.5)
// v1.3: lines là chuỗi thì tự ngắt dòng theo khoảng trắng (bề ngang tối đa 560).
function sayText(lines, x, y, align = 'left', tick = null, size = 58) {
  screen();
  const vi = laViet();
  ctx.font = `${size}px ${phongNoi()}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = '2px'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (typeof lines === 'string') lines = ngatDong(lines, 560);
  if (vi) lines = lines.map(chuNFC);
  const lh = vi ? khoangDong(lines, size * 1.2, size) : 0;
  lines.forEach((ln, i) => { const yy = vi ? y + i * lh : y + i * size * 1.2; veChuNoi(ln, x, yy, size * 0.1, size * viManh()); });
  ctx.letterSpacing = '0px';
  if (tick) line([[tick[0], tick[1]], [tick[2], tick[3]]], 5, '#fff');
}
// chữ gõ ra từng ký tự (địa danh góc dưới trái, nhãn tên) — Kaushan trắng viền đen (PJ4QiF 1.0, tsZIyy 24.0)
function typeOn(txt, x, y, t0, size = 50, cps = 16, align = 'left', outline = true) {
  txt = chuNFC(txt); baoGoMuon(txt, t0, cps);
  const n = Math.floor(clamp((GT - t0) * cps, 0, txt.length)); if (!n) return;
  screen(); ctx.font = `${size}px ${phongNoi()}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1.5px'; ctx.lineJoin = 'round';
  const s = txt.slice(0, n);
  veChuNoi(s, x, y, outline ? size * 0.11 : 0, outline ? size * viManh() : 0); ctx.letterSpacing = '0px';
}
// thẻ đen: chữ trắng Kaushan, KHÔNG viền, hiện theo từng chữ của lời (eS1zZK 22.5 "But he", tsZIyy 21.0)
function blackCard(words, x, y, size = 62, align = 'center', opt = {}) {
  // thẻ đen (sách 10.2.1–10.2.3): words = [[chữ, giây], ...] (1 dòng) hoặc [[[chữ, giây], ...], [[chữ, giây], ...]] (nhiều dòng).
  // Bố cục tính cho CẢ câu: mỗi dòng neo cố định theo bề ngang trọn dòng, chữ hiện dần từ trái — dòng không trôi khi thêm chữ.
  // y = đường chân chữ ở giữa khối dòng; opt.cach = khoảng dòng (mặc định 1,25 × cỡ chữ; đề Việt tự nới cho đủ chỗ dấu).
  // v1.3 opt.tuChia (mặc định BẬT khi KIEU.ngonNgu = 'vi', TẮT với tiếng Anh): câu 1 dòng rộng hơn opt.rong (960 = 75 % khung)
  //   → tự chia 2 dòng cân ở khoảng trắng; vẫn quá rộng thì thu cỡ chữ (không dưới opt.coNho = 32, sách 10.2.2).
  //   opt.giu = cụm không được tách dòng (từ nhiều tiếng), ví dụ ['phá sản', 'khổng lồ'].
  screen(); ctx.fillStyle = '#000'; ctx.fillRect(-10, -10, 1300, 740);
  const vi = laViet();
  ctx.font = `${size}px ${phongNoi()}`; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1.5px'; ctx.textAlign = 'left';
  let dong = Array.isArray(words[0] && words[0][0]) ? words : [words];
  if (vi) dong = dong.map(ws => ws.map(([w, tt]) => [chuNFC(w), tt]));
  if (opt.tuChia !== undefined ? opt.tuChia : vi) {
    const rongMax = opt.rong || 960, doDong = ws => ctx.measureText(ws.map(w => w[0]).join(' ')).width;
    if (dong.length === 1 && dong[0].length > 1 && doDong(dong[0]) > rongMax) dong = chiaCan(dong[0], 2, opt.giu);
    const wMax = Math.max(...dong.map(doDong));
    if (wMax > rongMax) { size = Math.max(opt.coNho || 32, Math.floor(size * rongMax / wMax)); ctx.font = `${size}px ${phongNoi()}`; }
  }
  const lh = opt.cach || (vi ? khoangDong(dong.map(ws => ws.map(w => w[0]).join(' ')), size * 1.25, size) : size * 1.25), y0 = y - (dong.length - 1) * lh / 2;
  ctx.fillStyle = '#fff';
  dong.forEach((ws, i) => {
    const full = ws.map(w => w[0]).join(' '), wf = ctx.measureText(full).width;
    const x0 = align === 'center' ? x - wf / 2 : align === 'right' ? x - wf : x;
    let s = ''; ws.forEach(([w, tt]) => { if (GT >= tt) s += (s ? ' ' : '') + w; });
    if (s) veChuNoi(s, x0, y0 + i * lh, 0, size * viManh());
  });
  ctx.letterSpacing = '0px';
}
// nhãn tên + mũi tên cong trắng (PJ4QiF 1.0 "Pablo Escobar")
function nameTag(txt, x, y, t0, ax0, ay0, ax1, ay1, size = 46) {
  txt = chuNFC(txt);
  if (GT < t0) return;
  typeOn(txt, x, y, t0, size, 30);
  if (GT < t0 + txt.length / 30) return;
  screen();
  const mx = (ax0 + ax1) / 2 + (ay1 - ay0) * 0.25, my = (ay0 + ay1) / 2 - (ax1 - ax0) * 0.25;
  ctx.beginPath(); ctx.moveTo(ax0, ay0); ctx.quadraticCurveTo(mx, my, ax1, ay1); ctx.lineWidth = 9; ctx.strokeStyle = '#000'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
  const an = Math.atan2(ay1 - my, ax1 - mx);
  [-0.5, 0.5].forEach(d => { const hx = ax1 - Math.cos(an + d) * 16, hy = ay1 - Math.sin(an + d) * 16; line([[ax1, ay1], [hx, hy]], 9, '#000'); });
  [-0.5, 0.5].forEach(d => { const hx = ax1 - Math.cos(an + d) * 16, hy = ay1 - Math.sin(an + d) * 16; line([[ax1, ay1], [hx, hy]], 5, '#fff'); });
}
// chữ trên vật: Patrick Hand nghiêng
// ---- v1.5 · CHỮ TRÊN VẬT ĐỀ VIỆT (sách 10.1.3) ----
// Patrick Hand có glyph ư / ơ nhưng râu thấp ngang đầu chữ thường: ở cỡ 26 "Phương" đọc ra "Phuong" (bài thử bàn giao 5).
// KIEU.ngonNgu = 'vi' → label / propText đổi sang KIEU.phongVatVi (mặc định 'merienda' = Merienda nét 500, size-adjust 78 %:
// đầu chữ thường + chữ hoa cao bằng Patrick, râu ư / ơ nhô lên khỏi đầu chữ). Đo: python -I -X utf8 may/cong-cu/doc_chu_nho.py
// xien = độ xiên (tan góc) thêm vào chữ để tổng nghiêng ~11° như Patrick + 0,2: Merienda tự nghiêng ~6,5° → thêm 0,09.
// Tiếng Anh: Patrick + 0,2 y như cũ (trùng điểm ảnh). 'patrick' = tắt đổi phông cho đề Việt.
const PHONG_VAT_VI = {
  merienda: { ten: 'MeriendaVat', xien: 0.09 },      // mặc định đề Việt: râu ư / ơ nhô ≥ 3 px ở cỡ 26, nét gần Patrick
  sriracha: { ten: 'Sriracha', xien: 0.1 },          // râu đậm, nét đậm hơn Patrick ~1,5 lần (chữ trên vật nặng tay hơn)
  dancing: { ten: 'Dancing', xien: 0 },              // TRƯỢT kiểm 26 px (râu ư không nhô, dấu mảnh): chỉ dùng chữ to ≥ 40
  patrick: { ten: 'Patrick', xien: 0.2 },            // như tiếng Anh (TRƯỢT ư / ơ ở 26 px)
};
function phongVat() { return laViet() ? (PHONG_VAT_VI[KIEU.phongVatVi] || PHONG_VAT_VI.merienda) : PHONG_VAT_VI.patrick; }
function label(txt, x, y, size, col = '#2a2420', align = 'center', heavy = 0.6) { propText(txt, x, y, size, col, align, heavy); }

// ---- chữ của máy 2-A (đời cũ, giữ để dùng lại) ----
// hand lettering on props (Patrick Hand caps, slanted ~11deg) · v1.5 đề Việt: phông theo KIEU.phongVatVi (phongVat())
function propText(txt, x, y, size, col = '#1d1813', align = 'center', heavy = 0) {
  const pv = phongVat();
  txt = chuNFC(txt); ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -pv.xien, 1, 0, 0);
  ctx.font = `${size}px ${pv.ten}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (heavy) { ctx.lineWidth = heavy; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(txt, 0, 0); ctx.restore();
}


// ---------- text overlays (screen space, 720 units) ----------
// Dialogue caption: Kaushan (loose tracking so letters do not merge), white fill + thin black outline,
// next to the speaker's head, plain white tick (no outline) pointing to the mouth
function caption(lines, x, y, align = 'left', tick = null) {
  screen();
  const vi = laViet();
  ctx.font = `58px ${phongNoi()}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = '2.5px'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (vi) lines = lines.map(chuNFC);
  const lh = vi ? khoangDong(lines, 70, 58) : 70;
  lines.forEach((ln, i) => {
    const yy = y + i * lh;
    veChuNoi(ln, x, yy, 5.6, 58 * viManh());
  });
  ctx.letterSpacing = '0px';
  if (tick) line([[tick[0], tick[1]], [tick[2], tick[3]]], 5.5, '#fff'); // [x1,y1,x2,y2]
}
// Title / location font: thin slanted marker hand (Kalam slanted + thinned with a background-coloured stroke)
function titleText(txt, x, y, size, bg, align = 'center', thin = 3.4, sx = 1) {
  ctx.save(); ctx.translate(x, y); ctx.transform(sx, 0, -0.2 * sx, 1, 0, 0);
  ctx.font = `${size}px ${phongCu()}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1px';
  txt = chuNFC(txt); ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, 0);
  if (bg) { ctx.lineWidth = thin; ctx.strokeStyle = bg; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); }
  ctx.letterSpacing = '0px'; ctx.restore();
}

// type-on title / location / date card (thin slanted marker hand, white, no outline), screen space 1280x720 units.
// rows: [{txt, y}], tStart = absolute voice time when typing starts, bg = background colour behind the text
function typeTitle(rows, tStart, bg, opt = {}) {
  screen();
  const size = opt.size || 100, cps = opt.cps || 20, gap = opt.gap || 0.35;
  ctx.font = `${size}px ${phongCu()}`;
  let t0 = tStart;
  rows.forEach(row => {
    row = Object.assign({}, row, { txt: chuNFC(row.txt) }); baoGoMuon(row.txt, t0, cps);
    const w = ctx.measureText(row.txt).width * 0.8;
    const n = Math.floor(clamp((GT - t0) * cps, 0, row.txt.length));
    const x = (row.x !== undefined ? row.x : 640) - w / 2;
    if (n) titleText(row.txt.slice(0, n), x, row.y, size, bg, 'left', 3.6 * size / 100, 0.8);
    t0 += row.txt.length / cps + gap;
  });
}


// ---- v1.2 ----
// THẺ CHƯƠNG (sách 10.2.6, tsZIyy 21.0): nền đen, tên chương Kaushan trắng KHÔNG viền, hiện TRỌN một lần (không gõ từng chữ).
// Cảnh dùng: const S10 = { t0, t1, noTone: true, draw(t) { theChuong('The Late Fee'); } }; và ghi "chuong": true cho cảnh đó trong canh.json.
// v1.3 đề Việt: tên chương rộng hơn 1180 thì tự thu cỡ cho vừa (tiếng Anh giữ nguyên như v1.2).
function theChuong(ten, x = 640, y = 372, size = 82) {
  screen(); ctx.fillStyle = '#000'; ctx.fillRect(-10, -10, 1300, 740);
  ten = chuNFC(ten);
  ctx.font = `${size}px ${phongNoi()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1.5px';
  if (laViet()) { const w = ctx.measureText(ten).width; if (w > 1180) { size = Math.max(40, Math.floor(size * 1180 / w)); ctx.font = `${size}px ${phongNoi()}`; } }
  veChuNoi(ten, x, y, 0, size * viManh()); ctx.letterSpacing = '0px';
}
// PHỤ ĐỀ CẠNH ĐẦU tự đặt theo nhân vật (sách 10.3.1, 1GowFT 108.5): lấy toạ độ miệng + đầu + mũ từ nv2 (diemDau), đổi sang toạ độ màn
// theo máy quay HIỆN TẠI (gọi sau camera()). Chữ đặt BÊN CẠNH đầu, nửa trên khung, phía còn chỗ; vạch trắng ngắn từ chữ tới mép đầu
// ngang miệng, không cắt qua đầu hay mũ.
// opt: { phia: 1 | -1 (phía MUỐN đặt chữ: phải / trái đầu; mặc định phía rộng hơn của khung), size: 58, rong: 520 }
//   v1.3 (vấp 13): ghi opt.phia KHÔNG còn tắt việc tự đổi phía. Phía đã chọn mà chữ sẽ tràn mép khung (ngoài 10…1270) thì vẫn sang
//   bên kia nếu bên kia đủ chỗ; hai bên đều thiếu thì đặt ở phía rộng hơn, thu cỡ chữ (không dưới 75 %) rồi dồn chữ vào trong khung.
//   Không tràn thì vẽ y như cũ (phía ghi trong opt được giữ).
//   lines là chuỗi thì tự ngắt dòng theo khoảng trắng, mỗi dòng rộng tối đa opt.rong (520), các dòng cân nhau; opt.giu như blackCard.
function sayNguoi(lines, ch, opt = {}) {
  const d = diemDau(ch), M = ctx.getTransform();
  const man = ([x, y]) => [(M.a * x + M.c * y + M.e) / U, (M.b * x + M.d * y + M.f) / U];   // thế giới → màn 1280×720
  const [mx, my] = man(d.mieng), [tx, ty] = man(d.dinh), rMan = d.r * M.a / U, cy = my - 0.52 * rMan;
  let size = opt.size || 58, lh = size * 1.2;
  const vi = laViet(), phongDo = s => { ctx.font = `${s}px ${phongNoi()}`; ctx.letterSpacing = '2px'; };
  ctx.save(); screen(); phongDo(size);
  if (typeof lines === 'string') lines = ngatDong(lines, opt.rong || 520, null, opt.giu);
  if (vi) lines = lines.map(chuNFC);
  let rong = Math.max(...lines.map(l => ctx.measureText(l).width));
  const cho = p => p > 0 ? 1270 - (tx + rMan + 24) : (tx - rMan - 24) - 10;   // chỗ trống từ mép đầu tới mép khung
  let phia = opt.phia || (tx > 640 ? -1 : 1);
  if (rong > cho(phia)) {                                                  // phía này không đủ chỗ (kể cả phía ghi trong opt)
    if (!opt.phia || rong <= cho(-phia)) phia = -phia;                     // sang bên kia (opt.phia: chỉ khi bên kia đủ chỗ)
    if (rong > cho(phia)) {                                                // hai bên đều thiếu: phía rộng hơn + thu cỡ chữ
      if (cho(-phia) > cho(phia)) phia = -phia;
      const c = Math.max(cho(phia), 1);
      if (rong > c) { size = Math.max(Math.round(size * 0.75), Math.floor(size * c / rong)); phongDo(size); rong = Math.max(...lines.map(l => ctx.measureText(l).width)); }
    }
  }
  lh = vi ? khoangDong(lines, size * 1.2, size) : size * 1.2;
  ctx.restore();
  let x = tx + phia * (rMan + 24);                                         // mép chữ gần đầu
  if (phia > 0 && x + rong > 1270) x = Math.max(10, 1270 - rong);          // vẫn tràn sau khi thu cỡ: dồn vào trong khung
  if (phia < 0 && x - rong < 10) x = Math.min(1270, 10 + rong);
  const yTren = Math.max(size + 4, Math.min(cy - rMan * 0.4, ty + size));   // ngang nửa trên đầu, không cao quá mép khung
  const y0 = Math.max(size + 4, yTren - (lines.length - 1) * lh * 0.5);
  const canhX = Math.sqrt(Math.max(0, rMan * rMan - (my - cy) * (my - cy)));
  const vx1 = tx + phia * (canhX + 8), vy1 = my - rMan * 0.08;            // mép đầu ngang miệng
  const vx0 = x + phia * 6, vy0 = y0 + (lines.length - 1) * lh + 12;      // chân khối chữ, phía gần đầu
  sayText(lines, x, y0, phia > 0 ? 'left' : 'right', [vx0, vy0, vx1, vy1], size);
}
