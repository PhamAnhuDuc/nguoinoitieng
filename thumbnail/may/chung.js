// ===== chung.js — máy quay, chữ, đồ dùng chung (kiểu kênh mẫu đời mới) =====
const q = t => Math.round(t * FPS) / FPS;              // lượng tử về khung nguyên (đồ hiện / đổi dáng không mờ ma)
const on = (t, ts) => q(t) >= ts;
const gest = (t, ks) => key(t, ks, E.inOut);           // cử chỉ: di chuyển êm 0,5–0,7 s giữa các lần GIỮ
function blink(t, tb) { const f = Math.round(t * FPS) - Math.round(tb * FPS); return ['half', 'closed', 'closed', 'half'][f] || null; }
// ---- máy quay đời mới: YÊN (23 % thời gian), phóng chậm tuyến tính, bật nhanh rồi dừng, lia êm có giữ ----
const CAM = {
  hold: (z = 1, cx = 640, cy = 360) => camera(z, cx, cy),
  zoom: (t, z0, rate, cx = 640, cy = 360) => camera(z0 * (1 + rate * t), cx, cy),               // rate = %/s (0.01 = 1 %/s)
  ease: (t, ks) => { // ks: [[t, z, cx, cy], ...] lia/phóng êm giữa các điểm giữ
    let a = ks[0], b = ks[0];
    for (let i = 1; i < ks.length; i++) if (t >= ks[i - 1][0]) { a = ks[i - 1]; b = ks[i]; }
    if (t >= ks[ks.length - 1][0]) { a = b = ks[ks.length - 1]; }
    const u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
    camera(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u));
  },
};
// ---- chữ ----
// phụ đề lời nói cạnh đầu người nói (Kaushan trắng viền đen + vạch trắng chỉ miệng) — giữ của 2-A (khớp cả đời mới 1GowFT 108.5)
function sayText(lines, x, y, align = 'left', tick = null, size = 58) {
  screen();
  ctx.font = `${size}px Kaushan`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = '2px'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  lines.forEach((ln, i) => { const yy = y + i * size * 1.2; ctx.lineWidth = size * 0.1; ctx.strokeStyle = '#000'; ctx.strokeText(ln, x, yy); ctx.fillStyle = '#fff'; ctx.fillText(ln, x, yy); });
  ctx.letterSpacing = '0px';
  if (tick) line([[tick[0], tick[1]], [tick[2], tick[3]]], 5, '#fff');
}
// chữ gõ ra từng ký tự (địa danh góc dưới trái, nhãn tên) — Kaushan trắng viền đen (PJ4QiF 1.0, tsZIyy 24.0)
function typeOn(txt, x, y, t0, size = 50, cps = 16, align = 'left', outline = true) {
  const n = Math.floor(clamp((GT - t0) * cps, 0, txt.length)); if (!n) return;
  screen(); ctx.font = `${size}px Kaushan`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1.5px'; ctx.lineJoin = 'round';
  const s = txt.slice(0, n);
  if (outline) { ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#000'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = '#fff'; ctx.fillText(s, x, y); ctx.letterSpacing = '0px';
}
// thẻ đen: chữ trắng Kaushan, KHÔNG viền, hiện theo từng chữ của lời (eS1zZK 22.5 "But he", tsZIyy 21.0)
function blackCard(words, x, y, size = 62, align = 'center') {
  screen(); ctx.fillStyle = '#000'; ctx.fillRect(-10, -10, 1300, 740);
  ctx.font = `${size}px Kaushan`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1.5px';
  let s = ''; words.forEach(([w, tt]) => { if (GT >= tt) s += (s ? ' ' : '') + w; });
  ctx.fillStyle = '#fff'; ctx.fillText(s, x, y); ctx.letterSpacing = '0px';
}
// nhãn tên + mũi tên cong trắng (PJ4QiF 1.0 "Pablo Escobar")
function nameTag(txt, x, y, t0, ax0, ay0, ax1, ay1, size = 46) {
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
function label(txt, x, y, size, col = '#2a2420', align = 'center', heavy = 0.6) { propText(txt, x, y, size, col, align, heavy); }

// ---- đồ dùng chung ----
function soft(x, y, rx, ry, a = 0.16) { ctx.fillStyle = `rgba(30,26,22,${a})`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function rect(x, y, w, h, fill, lw = 2.6) { shp(c => c.rect(x, y, w, h), fill, lw); }
function cone(x, y, wTop, wBot, h, a = 0.12) { // nón đèn trong suốt, mép cứng (1GowFT 380.0)
  ctx.fillStyle = `rgba(255,248,225,${a})`; ctx.beginPath(); ctx.moveTo(x - wTop / 2, y); ctx.lineTo(x + wTop / 2, y); ctx.lineTo(x + wBot / 2, y + h); ctx.lineTo(x - wBot / 2, y + h); ctx.closePath(); ctx.fill();
}
function plant(x, y, s = 1) {
  at(x, y, 0, s, () => {
    poly([[-34, 0], [34, 0], [42, -62], [-42, -62]], '#b8734e', 3); poly([[-46, -62], [46, -62], [46, -76], [-46, -76]], '#a5653f', 3);
    [[-50, -170, -0.5], [0, -200, 0], [46, -168, 0.5], [-26, -140, -0.3], [28, -134, 0.3]].forEach(([lx, ly, a]) => at(0, -74, a, 1, () => shp(c => { c.moveTo(0, 0); c.quadraticCurveTo(-22, ly * 0.5, 0, ly); c.quadraticCurveTo(22, ly * 0.5, 0, 0); c.closePath(); }, '#6f8f58', 2.6)));
  });
}
function frame(x, y, w, h, inner, rot = 0) { at(x, y, rot, 1, () => { rect(-w / 2, -h / 2, w, h, '#6f4c35', 3); rect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, '#e9e2cf', 2.4); if (inner) clipped(c => c.rect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18), () => inner(w - 18, h - 18)); }); }
function clock(x, y, r, t) { ell(x, y, r, r, '#f1ede2', 3); ell(x, y, r * 0.86, r * 0.86, null, 1.6); line([[x, y], [x, y - r * 0.62]], 3); const a = -1 + t * 0.05; line([[x, y], [x + Math.cos(a) * r * 0.48, y + Math.sin(a) * r * 0.48]], 3); }
function mug(x, y, col = '#e9e6dd', s = 1) { at(x, y, 0, s, () => { shp(c => { c.moveTo(14, -30); c.quadraticCurveTo(30, -26, 28, -14); c.quadraticCurveTo(26, -6, 14, -8); }, null, 3); poly([[-16, 0], [16, 0], [18, -36], [-18, -36]], col, 3); ell(0, -36, 18, 5, '#5a3a28', 2.4); }); }
function paperStack(x, y, n = 4, s = 1) { at(x, y, 0, s, () => { for (let i = 0; i < n; i++) poly([[-50 + i * 2, -i * 7], [50 + i, -i * 7 - 2], [54, -i * 7 - 9], [-46, -i * 7 - 7]], i % 2 ? '#f2f1ec' : '#e3e1d9', 2.2); }); }
// phong bì đỏ — chữ tuỳ chọn (mặc định không chữ), KHÔNG logo
function envelope(x, y, w, rot = 0, txt = '') {
  at(x, y, rot, 1, () => {
    const h = w * 0.58;
    rect(-w / 2, -h / 2, w, h, '#c4423b', Math.max(2.4, w / 50));
    shp(c => { c.moveTo(-w / 2, -h / 2); c.lineTo(0, h * 0.08); c.lineTo(w / 2, -h / 2); }, null, Math.max(2, w / 60), '#7c2622');
    if (txt) label(txt, 0, h * 0.26, w * 0.15, '#f4efe6', 'center', 0.5);
  });
}
// hộp băng VHS (gáy + nhãn)
function vhs(x, y, w, rot = 0, col = '#2f5e9e', lab = '#f0c84a') { at(x, y, rot, 1, () => { const h = w * 0.56; rect(-w / 2, -h / 2, w, h, col, 2.6); rect(-w * 0.36, -h * 0.3, w * 0.72, h * 0.34, lab, 2); line([[-w * 0.28, -h * 0.13], [w * 0.2, -h * 0.13]], 2, '#6a5a2a'); ell(-w * 0.2, h * 0.24, w * 0.08, w * 0.08, '#262626', 1.8); ell(w * 0.2, h * 0.24, w * 0.08, w * 0.08, '#262626', 1.8); }); }
// biển cửa hàng — chữ viết tay, không chép logo thật (dáng chữ nhật); mặc định chữ chung "STORE"
function storeSign(x, y, w, lit = true, txt = 'STORE') {
  const h = w * 0.24;
  rect(x - w / 2, y - h / 2, w, h, lit ? '#2f5f9f' : '#2b3646', 3);
  label(txt, x, y + 2, h * 0.52, lit ? '#f2c94c' : '#6b6a5a', 'center', 1.2);
  if (lit) { ctx.fillStyle = 'rgba(255,240,180,0.10)'; ctx.fillRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28); }
}
// bàn gỗ nhìn chéo (mặt + mép trước) — màu gỗ trầm của đời mới (1GowFT 234.0)
function deskBox(x0, y0, x1, y1, depth, front, opt = {}) {
  const top = opt.top || '#8f5a3c', side = opt.side || '#77492f', dk = opt.edge || '#6a4029';
  poly([[x0 + depth, y0], [x1 - depth * 0.2, y0], [x1, y1], [x0, y1]], top, 3);
  poly([[x0, y1], [x1, y1], [x1, y1 + front], [x0, y1 + front]], side, 3);
  line([[x0, y1 + 10], [x1, y1 + 10]], 2, dk);
  for (let i = 1; i < 4; i++) { const yy = lerp(y0, y1, i / 4); line([[lerp(x0 + depth, x0, i / 4) + 40, yy], [lerp(x1 - depth * 0.2, x1, i / 4) - 120 + i * 30, yy]], 1.6, '#7a4c33'); }
}
// ghế văn phòng lưng cao (sau người)
function chairBack(x, y, w, h, col = '#3a3b3e') { shp(c => rrect(c, x - w / 2, y - h, w, h, w * 0.3), col, 3); shp(c => rrect(c, x - w / 2 + 12, y - h + 14, w * 0.36, h - 40, w * 0.15), 'rgba(255,255,255,0.06)', 0); }
// tường có ván ốp (văn phòng đời mới)
function wallPanels(col, dk, x0, x1, y0, y1, n = 4) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); const w = (x1 - x0) / n; for (let i = 0; i < n; i++) shp(c => rrect(c, x0 + i * w + 22, y0 + 40, w - 44, (y1 - y0) - 80, 6), null, 2, dk); }
function floorPlank(col, ln, x0, x1, y0, y1) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); for (let y = y0 + 30; y < y1; y += 34) line([[x0, y], [x1, y]], 1.4, ln); }
// hạ tông NỀN của riêng một cảnh (gọi sau khi vẽ nền, trước người/đồ trắng): nhân màu lên những gì đã vẽ. Da, áo, đồ trắng vẽ sau giữ màu gốc.
function dimBg(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
