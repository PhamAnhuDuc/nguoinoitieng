// ===== shots-b.js — nhóm B: S08..S13 (giây 20.00–37.80) — kiểu kênh mẫu đời mới — vòng sửa 1 =====
// Tên riêng: tiền tố b_ / B_.

// ---------- đồ riêng nhóm B ----------
// hộp băng nhìn từ trên (mặt + bề dày). kind 0..3 = các sắc xanh của CÙNG một tông (đống băng một màu), 4 = hộp xanh nhãn vàng (cầm tay / quầy), 5 = hộp đen
const B_TAPE = [['#3f6aa6', '#2f5288', '#dfe4ea'], ['#33598f', '#284673', '#cfd8e2'], ['#4b77b0', '#3a6094', '#e4e8ec'], ['#2c4f80', '#223e66', '#c3cedb'],
  ['#2f5e9e', '#24497c', '#f0c84a'], ['#2e2f31', '#1f2022', '#e9e6dc']];
function b_tape(x, y, w, rot, kind = 0, lw = 2.6) {
  const [c, cs, lab] = B_TAPE[kind % B_TAPE.length];
  at(x, y, rot, 1, () => {
    const h = w * 0.56, th = w * 0.12;
    poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 + th], [-w / 2, h / 2 + th]], cs, lw);
    rect(-w / 2, -h / 2, w, h, c, lw);
    rect(-w * 0.36, -h * 0.3, w * 0.72, h * 0.36, lab, lw * 0.75);
    line([[-w * 0.26, -h * 0.12], [w * 0.18, -h * 0.12]], lw * 0.7, 'rgba(40,30,20,0.4)');
    ell(-w * 0.2, h * 0.22, w * 0.075, w * 0.075, '#1e2733', lw * 0.7); ell(w * 0.2, h * 0.22, w * 0.075, w * 0.075, '#1e2733', lw * 0.7);
  });
}
// xấp tiền xanh (mặt + bề dày + đai giấy + $) — như đống tiền AKrjI9 202.0
function b_cash(x, y, w, rot = 0) {
  at(x, y, rot, 1, () => {
    const h = w * 0.46, th = w * 0.16;
    poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 + th], [-w / 2, h / 2 + th]], '#5f8f57', 2.6);
    for (let i = 1; i < 3; i++) line([[-w / 2 + 3, h / 2 + th * i / 3], [w / 2 - 3, h / 2 + th * i / 3]], 1.4, '#4b7445');
    rect(-w / 2, -h / 2, w, h, '#8cc47e', 2.6);
    rect(-w * 0.07, -h / 2, w * 0.14, h, '#e9e2cf', 2);
    label('$', -w * 0.27, 1, h * 0.62, '#3f6b3a', 'center', 1.2);
    label('$', w * 0.27, 1, h * 0.62, '#3f6b3a', 'center', 1.2);
  });
}
function b_pip(x, y, P) { let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; }
function b_path(c, P) { c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.closePath(); }
// người đám đông xám không mặt, dáng con rối đời mới (như đám đông AKrjI9 39.0–42.5)
const B_GREY = [['#c9c9c9', '#acacac', '#8a8a8a', '#7a7a7a', '#9a9a9a'], ['#b5b5b5', '#999999', '#6e6e6e', '#5f5f5f', '#808080'], ['#d6d6d6', '#bababa', '#9d9d9d', '#8b8b8b', '#ababab'], ['#a7a7a7', '#8c8c8c', '#5c5c5c', '#4f4f4f', '#6c6c6c']];
function b_grey(x, y, s, k, facing = 1, o = {}) {
  const g = B_GREY[k % B_GREY.length];
  drawChar(Object.assign({ x, y, s, facing, look: 0.3, skinC: [g[0], g[1]], cloth: [g[2], g[3], g[4]], outfit: 'sweater', hairStyle: 'none', eyes: 'none', mouth: 'none', shadow: false,
    arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: 80, L: 190, b: 0.2 }] }, o));
}

// ===================== S08 — ông trùm đội vương miện ngồi trên đống băng (AKrjI9 202.0) =====================
const b_mound = (x, top, amp, wid, cx = 560) => top - amp * Math.exp(-Math.pow((x - cx) / wid, 2));
const B_PILE = (() => {
  const r = rng(808), back = [], front = [];
  for (let i = 0; i < 170; i++) { const x = -80 + r() * 1440, w = 104 + r() * 30, yt = b_mound(x, 600, 200, 360, 520) + w * 0.25; back.push([x, yt + Math.pow(r(), 1.6) * (790 - yt), w, (r() - 0.5) * 1.3, Math.floor(r() * 4)]); }
  for (let i = 0; i < 90; i++) { const x = 140 + r() * 900, w = 110 + r() * 30, yt = b_mound(x, 760, 175, 300, 540) + w * 0.3; if (yt > 760) continue; front.push([x, yt + r() * (800 - yt), w, (r() - 0.5) * 1.3, Math.floor(r() * 4)]); }
  back.sort((a, b) => a[1] - b[1]); front.sort((a, b) => a[1] - b[1]);
  return { back, front };
})();
const S08 = { t0: 20.00, t1: 23.70, draw(t) {
  CAM.zoom(t, 1.04, 0.012, 610, 372);
  ctx.fillStyle = '#5a5c5b'; ctx.fillRect(-200, -200, 1700, 1100);
  B_PILE.back.forEach(([x, y, w, a, k]) => b_tape(x, y, w, a, k));
  // ghế văn phòng lưng cao, nghiêng, lệch phải (sau người)
  at(690, 610, 0.13, 1, () => { shp(c => rrect(c, -110, -390, 220, 390, 52), '#3a3b3e', 3.4); line([[-70, -300], [60, -300]], 2, '#2a2b2d'); line([[-70, -180], [65, -180]], 2, '#2a2b2d'); });
  const lk = on(t, 3.12);
  const boss = P(BOSS, { x: 540, y: 740, s: 1.05, legs: false, crown: true, facing: 1, look: lk ? 0.4 : 0.2,
    eyes: lk ? 'side' : (blink(t, 0.9) || 'open'), mouth: lk ? 'line' : 'D', brows: lk ? 'raised' : 'angry', headRot: lk ? 0.08 : 0,
    arms: [
      { from: SH_L, a: gest(t, [[1.6, 150], [2.1, 205]]), L: gest(t, [[1.6, 150], [2.1, 175]]), b: gest(t, [[1.6, 0.18], [2.1, 0.2]]), front: on(t, 1.88),
        hold: on(t, 1.88) ? () => b_tape(-14, -8, 104, 0.3, 5, 3) : null },
      { from: SH_R, a: gest(t, [[1.3, 15], [1.85, -38]]), L: 178, b: -0.22, front: true, hold: () => b_tape(18, -6, 108, -0.35, 4, 3) },
    ] });
  drawChar(boss);
  B_PILE.front.forEach(([x, y, w, a, k]) => b_tape(x, y, w, a, k));
  // phong bì đỏ trượt vào tiền cảnh dưới lúc "red envelope"
  if (on(t, 2.98)) { const u = E.out(seg(t, 2.98, 3.32)); envelope(lerp(1460, 905, u), 640, 160, lerp(-0.3, -0.12, u), 'NETFLIX'); }
} };

// ===================== S09 — cận quầy: hộp băng trả + hoá đơn, con dấu "LATE FEE $3" (AKrjI9 6.5) =====================
const S09 = { t0: 23.70, t1: 26.10, draw(t) {
  CAM.hold(1, 640, 360);
  ctx.fillStyle = '#8a6a50'; ctx.fillRect(-100, -100, 1500, 1000);
  [[40, 0.14], [230, 0.15], [440, 0.13], [650, 0.15]].forEach(([y, a]) => at(0, y, a, 1, () => line([[-200, 0], [1500, 0]], 2, '#785b44')));
  // hộp băng trả lại: tay que từ mép trái đẩy vào (0–0.4 s), rút ra
  const tx = lerp(-260, 200, E.out(seg(t, 0, 0.4)));
  b_tape(tx, 480, 440, 0.3, 4, 5);
  const ar = key(t, [[0.4, 0], [0.8, 1]]);
  if (ar < 1) shp(c => { const ex = tx - 120 - ar * 420; c.moveTo(-60, 760); c.quadraticCurveTo(ex - 40, 640, ex, 560); }, null, 12);
  // hoá đơn xoay chéo
  at(800, 430, -0.13, 1, () => {
    ctx.fillStyle = 'rgba(30,26,22,0.16)'; ctx.fillRect(-250, -330, 520, 760);
    rect(-262, -342, 520, 760, '#f3f1ea', 5);
    label('RENTAL RECEIPT', 0, -270, 46, '#1d1813', 'center', 1.4);
    line([[-210, -228], [210, -228]], 2.4);
    label('DUE:  FRIDAY', -200, -170, 36, '#1d1813', 'left', 1);
    label('RETURNED:  MONDAY', -200, -110, 36, '#1d1813', 'left', 1);
    label('RENTAL ......  $2.99', -200, -50, 34, '#1d1813', 'left', 1);
    line([[-210, 0], [210, 0]], 2.4);
    if (on(t, 1.96)) at(10, 110, -0.14, 1, () => {
      const col = 'rgba(196,58,52,0.9)';
      shp(c => rrect(c, -160, -54, 320, 108, 10), null, 7, col);
      shp(c => rrect(c, -146, -41, 292, 82, 6), null, 3, col);
      label('LATE FEE $3', 0, 2, 58, col, 'center', 2.4);
    });
  });
  // con dấu cầm bằng tay que thò từ mép trên
  const sy = t < 1.85 ? key(t, [[1.0, -260], [1.45, 130]]) : t < 1.96 ? lerp(130, 590, seg(t, 1.85, 1.96)) : key(t, [[2.08, 590], [2.36, -90]]);
  const sx = 830, srot = t < 1.85 ? -0.12 : -0.27;
  if (sy > -250) {
    const kx = sx + 200 * Math.sin(srot), ky = sy - Math.cos(srot) * 200;
    shp(c => { c.moveTo(880, -40); c.quadraticCurveTo(880, ky - 140, kx, ky); }, null, 12);
    at(sx, sy, srot, 1, () => {
      rect(-160, -24, 320, 24, '#8a3733', 4.5);
      shp(c => rrect(c, -142, -74, 284, 52, 8), '#a5653f', 4.5);
      ctx.fillStyle = '#8f5a3c'; ctx.fillRect(-138, -48, 276, 22);
      rect(-20, -150, 40, 78, '#8f5a3c', 4.5);
      ell(0, -172, 46, 32, '#b8734e', 4.5);
    });
  }
} };

// ===================== S10 — thẻ chương nền đen (tsZIyy 21.0) =====================
const S10 = { t0: 26.10, t1: 28.10, noTone: true, draw(t) {
  CAM.hold();
  blackCard([['The Late Fee', 26.25]], 640, 384, 82);
} };

// ===================== S11 — bản đồ Mỹ kiểu kênh mẫu (1GowFT 206.5–208.5): biển xanh ngọc, đất xanh lá phẳng, ghim đỏ, máy bay, không chữ =====================
const b_ll = (lon, lat) => [170 + (lon + 125) * 16.5, 110 + (49 - lat) * 20.5];
const B_WEST = [[-124.7, 48.4], [-124.0, 46.3], [-124.1, 43.0], [-124.2, 40.4], [-123.3, 38.8], [-122.4, 37.8], [-121.8, 36.3], [-120.6, 34.6], [-118.4, 33.9], [-117.1, 32.5]];
const B_MEXB = [[-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 25.9]];
const B_GULF = [[-97.2, 27.8], [-94.8, 29.3], [-93.8, 29.7], [-91, 29.2], [-89.4, 29], [-89.6, 30.2], [-88, 30.4], [-85.5, 30], [-84, 30], [-82.8, 29], [-82.6, 27.5], [-81.8, 26], [-80.6, 25.2], [-80.1, 26.5], [-80.6, 28.4], [-81.4, 30.4]];
const B_EAST = [[-81.1, 32], [-79.2, 33.2], [-77.9, 34], [-75.5, 35.3], [-76.1, 37], [-75.1, 38.8], [-74.0, 40.5], [-72, 41], [-70.6, 41.6], [-70.8, 42.6], [-70.2, 43.7], [-67.0, 44.8]];
const B_CANB = [[-67.8, 47.1], [-69.2, 47.4], [-71.5, 45], [-74.9, 45], [-76.5, 44.2], [-79, 43.3], [-82.5, 42], [-83.5, 46.1], [-89.5, 48], [-95.2, 49], [-123.0, 49]];
const B_US = [...B_WEST, ...B_MEXB, ...B_GULF, ...B_EAST, ...B_CANB].map(p => b_ll(p[0], p[1]));
const B_LAND = [[-131, 62], [-128, 52], [-125.5, 49.5], ...B_WEST, [-116, 30], [-114.2, 27.5], [-112, 24.6], [-110.4, 22.8], [-109.5, 14], [-96, 14], [-96.5, 19.5], [-97.6, 22.5], [-97.7, 24.4], [-97.4, 25.9], ...B_GULF, ...B_EAST, [-65.5, 43.6], [-61.5, 45.3], [-59, 47], [-55, 62]].map(p => b_ll(p[0], p[1]));
const B_LAKES = [
  [[-92, 46.8], [-89, 48.3], [-85, 47.6], [-84.6, 46.5], [-87.5, 46.5]],
  [[-87.9, 42.2], [-87.8, 45.5], [-85, 46], [-86.4, 43.5], [-86.6, 42.2]],
  [[-84, 46], [-81.5, 45.8], [-80.5, 44.8], [-82.5, 43.1], [-83.6, 44]],
  [[-83.2, 41.7], [-81, 42.3], [-79, 42.8], [-79.5, 42.4], [-82, 41.4]],
  [[-79.7, 43.3], [-76.4, 44.1], [-76.3, 43.5], [-79, 43.2]],
].map(l => l.map(p => b_ll(p[0], p[1])));
const B_PINS = (() => {
  const r = rng(1111), out = [];
  let guard = 0;
  while (out.length < 44 && guard++ < 20000) {
    const lon = -123 + r() * 55, lat = 26.5 + r() * 21.5, [x, y] = b_ll(lon, lat);
    const w = lon > -98 ? 1 : (lon < -116 ? 0.7 : 0.3);
    if (r() > w || !b_pip(x, y, B_US) || !b_pip(x, y - 30, B_US)) continue;
    if (B_LAKES.some(L => b_pip(x, y, L))) continue;
    if (out.some(([a, b]) => Math.hypot(a - x, b - y) < 46)) continue;
    out.push([x, y]);
  }
  return out.sort((a, b) => a[1] - b[1]);
})();
const B_ORDER = (() => { const r = rng(77), idx = B_PINS.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; })();
const B_WAVES = [[1.40, 4], [1.66, 9], [1.92, 16], [2.16, 24], [2.40, 34], [2.60, 44]]; // giây cục bộ, tổng số ghim
function b_pin(x, y, s = 1) {
  at(x, y, 0, s, () => {
    ell(0, 2, 11, 4, 'rgba(20,40,30,0.25)', 0);
    shp(c => { c.moveTo(0, 0); c.bezierCurveTo(-8, -14, -19, -24, -19, -36); c.arc(0, -36, 19, Math.PI, 0); c.bezierCurveTo(19, -24, 8, -14, 0, 0); c.closePath(); }, '#c4423b', 2.6);
    ell(0, -36, 8, 8, '#f6f4ef', 2);
  });
}
function b_plane(x, y, s, rot) {
  at(x, y, rot, s, () => {
    poly([[30, -8], [62, -50], [80, -50], [66, -6]], '#f4f4f2', 2.2);                       // đuôi đứng
    shp(c => { c.moveTo(-110, 0); c.quadraticCurveTo(-110, -16, -86, -18); c.lineTo(70, -12); c.quadraticCurveTo(90, -8, 92, 0); c.quadraticCurveTo(80, 10, 60, 12); c.lineTo(-86, 14); c.quadraticCurveTo(-110, 12, -110, 0); c.closePath(); }, '#f4f4f2', 2.4);
    poly([[-30, 2], [30, 4], [-6, 40], [-26, 40]], '#c9cbcd', 2.2);                            // cánh
    shp(c => rrect(c, -38, 10, 34, 14, 7), '#d9dadb', 2);                                     // động cơ
    for (let i = 0; i < 9; i++) ell(-70 + i * 14, -4, 2.6, 3, '#3b3d40', 0);
    shp(c => { c.moveTo(-104, -4); c.quadraticCurveTo(-98, -12, -88, -12); c.lineTo(-90, -3); c.closePath(); }, '#3b3d40', 0);
  });
}
const S11 = { t0: 28.10, t1: 30.80, draw(t) {
  CAM.zoom(t, 1.14, -0.036, 660, 380);
  // biển xanh ngọc với các mảng sâu tối hơn
  ctx.fillStyle = '#1e6466'; ctx.fillRect(-300, -300, 1900, 1400);
  // dải nước nông quanh bờ (tầng #26737b rộng, #2c848c hẹp) — như 1GowFT 207.5
  ctx.save(); ctx.lineJoin = 'round'; ctx.beginPath(); b_path(ctx, B_LAND);
  ctx.strokeStyle = '#26737b'; ctx.lineWidth = 260; ctx.stroke(); ctx.strokeStyle = '#2c848c'; ctx.lineWidth = 46; ctx.stroke(); ctx.restore();
  // đất: nước láng giềng ô liu, nước Mỹ xanh lá dịu phẳng
  shp(c => b_path(c, B_LAND), '#5a6e3a', 3.6);
  shp(c => b_path(c, B_US), '#86a568', 3.6);
  B_LAKES.forEach(L => shp(c => b_path(c, L), '#26737b', 3));
  // ghim đỏ bật lên theo đợt
  let n = 0; B_WAVES.forEach(([ts, k]) => { if (on(t, ts)) n = k; });
  const vis = B_ORDER.slice(0, n).sort((a, b) => B_PINS[a][1] - B_PINS[b][1]);
  vis.forEach(i => b_pin(B_PINS[i][0], B_PINS[i][1], 1));
  // máy bay bay ngang qua
  b_plane(lerp(260, 820, t / 2.7), lerp(430, 300, t / 2.7), 0.9, -0.2);
} };

// ===================== S12 — trong cửa hàng thuê băng, tối thứ Sáu đông nghịt (kệ chéo phối cảnh 1GowFT 170.0 + đám đông AKrjI9 39.0–42.5, tường ô liu-be PJ4QiF 340.0) =====================
const B_VP = [820, 330];
const b_pj = (xn, yn, z) => [B_VP[0] + (xn - B_VP[0]) / z, B_VP[1] + (yn - B_VP[1]) / z];
const B_RACK = { xn: 330, top: 40, bot: 760, z1: 3.2, lv: [190, 340, 490, 640] };
const B_COVERS = (() => { const r = rng(1212), out = []; const cols = ['#9a4440', '#3f6496', '#b8923e', '#5a7356', '#3b3d40', '#64577c', '#2f5a8e', '#a2825a', '#743a3c'];
  B_RACK.lv.forEach((y, lv) => { for (let z = 1.06; z < 3.0; z += 0.17 + r() * 0.03) { if (r() < 0.1) continue; out.push([lv, z, z + 0.12, y - 102 - r() * 8, y - 6, cols[Math.floor(r() * cols.length)]]); } });
  return out; })();
// quầy xoay chéo: mép trước trên từ (1130,615) lên (1820,400)
const B_CQ = { f1: [1130, 615], f2: [1820, 400], d: [60, -52], h: 170 };
const b_cqY = (x, back = false) => { const { f1, f2, d } = B_CQ; const u = (x - f1[0] - (back ? d[0] : 0)) / (f2[0] - f1[0]); return lerp(f1[1], f2[1], u) + (back ? d[1] : 0); };
const B_HAIR = ['short', 'bun', 'part', 'curly', 'long'];
function b_person(x, y, s, k, o = {}) { // người đám đông: xám, có tóc, không mặt
  b_grey(x, y, s, k, o.facing || 1, Object.assign({ hairStyle: B_HAIR[k % 5], hair: ['#4a4a4a', '#5b5b5b', '#3e3e3e', '#666666'][k % 4], hairHi: '#6e6e6e' }, o));
}
const S12 = { t0: 30.80, t1: 34.60, draw(t) {
  CAM.ease(t, [[0, 1.05, 560, 372], [0.35, 1.05, 560, 372], [1.95, 1.05, 1160, 372]]);
  // tường ô liu-be ấm + sàn ô hội tụ về điểm tụ
  ctx.fillStyle = '#968e73'; ctx.fillRect(-300, -300, 2400, 1400);
  ctx.fillStyle = '#2f5a8e'; ctx.fillRect(-300, 30, 2400, 14); line([[-300, 30], [2100, 30]], 2.4); line([[-300, 44], [2100, 44]], 2.4);
  ctx.fillStyle = '#6f6958'; ctx.fillRect(-300, 470, 2400, 600); line([[-300, 470], [2100, 470]], 2.6);
  for (const y of [500, 545, 610, 700, 820]) line([[-300, y], [2100, y]], 1.6, '#5a5547');
  for (let x0 = -1400; x0 < 3200; x0 += 260) { const a = b_pj(x0, 760, 1), u = (470 - 330) / (a[1] - 330); line([[B_VP[0] + (a[0] - B_VP[0]) * u, 470], [B_VP[0] + (a[0] - B_VP[0]) * 1.6, 330 + 430 * 1.6]], 1.6, '#5a5547'); }
  // kệ xa ở tường sau (chính diện, nhỏ, xám rêu)
  rect(600, 250, 420, 220, '#4d564c', 3);
  for (const y of [300, 355, 410]) line([[606, y], [1014, y]], 2.4, '#7e807c');
  for (let i = 0; i < 9; i++) [0, 1, 2].forEach(r => rect(618 + i * 44, 262 + r * 55, 30, 34, ['#6e6250', '#5e6a72', '#7a5a4c'][(i + r) % 3], 1.4));
  // dãy kệ trái chạy sâu về điểm tụ
  const { xn, top, bot, z1, lv } = B_RACK;
  const q = (yn, z) => b_pj(xn, yn, z);
  poly([q(top, 1), q(top, z1), q(bot, z1), q(bot, 1)], '#344036', 3);                    // lưng kệ tối (rêu)
  lv.forEach(y => poly([q(y, 1), q(y, z1), q(y + 16, z1), q(y + 16, 1)], '#7e807c', 2.4)); // ván kệ
  B_COVERS.forEach(([l, za, zb, ya, yb, c]) => {
    poly([q(ya, za), q(ya, zb), q(yb, zb), q(yb, za)], c, 2);
    poly([q(ya + 8, za + 0.012), q(ya + 8, zb - 0.012), q(ya + 24, zb - 0.012), q(ya + 24, za + 0.012)], '#e6e2d6', 0);
  });
  poly([q(top - 40, 1), q(top - 40, z1), q(top, z1), q(top, 1)], '#6b6e68', 3);           // nóc kệ
  rect(250, top - 40, 80, bot - top + 40, '#6b6e68', 3);                                    // đầu kệ gần
  line([[256, 330], [324, 330]], 2, '#5a5d58');
  // biển NEW RELEASES treo trên lối đi
  line([[560, 30], [580, 86]], 2.2); line([[860, 30], [840, 86]], 2.2);
  rect(520, 86, 360, 64, '#e8e5dc', 3); label('NEW RELEASES', 700, 119, 40, '#1d1813', 'center', 1.2);
  storeSign(1250, 100, 340, true, 'BLOCKBUSTER');
  // nhân viên quầy (sau quầy — quầy vẽ đè lên phần dưới)
  const ck = on(t, 2.86);
  const clerk = P(CLERK, { x: 1560, y: 740, s: 0.98, legs: false, facing: -1, look: 0.45, eyes: blink(t, 1.4) || (ck ? 'happy' : 'open'), mouth: ck ? 'smile' : 'line',
    arms: [{ from: SH_R, a: 80, L: 180, b: 0.2 }] });
  drawChar(clerk);
  // quầy chéo: mặt trên + mặt trước + đầu trái
  const { f1, f2, d, h } = B_CQ;
  poly([[f1[0], f1[1]], [f1[0] + d[0], f1[1] + d[1]], [f1[0] + d[0], f1[1] + d[1] + h], [f1[0], f1[1] + h]], '#244878', 3);
  poly([[f1[0], f1[1]], [f2[0], f2[1]], [f2[0], f2[1] + h], [f1[0], f1[1] + h]], '#2d5a92', 3);
  poly([[f1[0], f1[1] + 44], [f2[0], f2[1] + 44], [f2[0], f2[1] + 66], [f1[0], f1[1] + 66]], '#d9b44a', 2);
  poly([[f1[0], f1[1]], [f2[0], f2[1]], [f2[0] + d[0], f2[1] + d[1]], [f1[0] + d[0], f1[1] + d[1]]], '#cfc6b0', 3);
  const rx = 1390, ry = (b_cqY(rx) + b_cqY(rx, true)) / 2 + 4;
  at(rx, ry, -0.26, 1, () => {
    poly([[-72, 0], [72, 0], [60, -54], [-60, -54]], '#8e9195', 3);
    rect(-38, -100, 76, 46, '#3b3d40', 3); label(on(t, 2.5) ? '$3.99' : '$2.99', 0, -77, 20, '#a9d39a', 'center', 0.4);
    [0, 1, 2].forEach(i => [0, 1, 2, 3].forEach(j => rect(-46 + j * 24, -44 + i * 13, 18, 8, '#c9cbcd', 1.4)));
  });
  at(1560, 740, 0, 0.98, () => nvArm({ from: SH_L, to: [gest(t, [[1.9, -175], [2.3, -160], [2.6, -175], [3.0, -160]]), gest(t, [[1.9, -318], [2.3, -300], [2.6, -318], [3.0, -300]])], b: 0.16 }, clerk._alw));
  // đám đông xám tầng giữa — cỡ theo phối cảnh (càng gần điểm tụ càng nhỏ)
  const ks = y => (y - 330) / 460 * 1.02;
  const mid = [[2.50, 650, 600, 1], [2.50, 840, 595, 2], [2.50, 560, 640, 0], [3.40, 760, 655, 3], [3.40, 905, 625, 4], [3.40, 470, 610, 2]];
  mid.filter(c => on(t, c[0])).sort((a, b) => a[2] - b[2]).forEach(([, x, y, k]) => b_person(x, y, ks(y), k, { facing: x > 760 ? -1 : 1 }));
  // khách ôm chồng băng (to, chân bị mép dưới cắt)
  const gt = on(t, 3.4);
  drawChar(P(GUEST, { x: 1000, y: 790, s: 1.02, facing: 1, look: 0.45, eyes: gt ? 'happy' : 'open', mouth: gt ? 'D' : 'smile',
    arms: [{ from: SH_L, to: [36, -236], b: 0.16, front: true }, { from: SH_R, to: [96, -238], b: -0.16, front: true,
      hold: () => { [0, 1, 2, 3].forEach(i => b_tape(-30, 20 - i * 26, 96, (i % 2 ? 0.05 : -0.04), [4, 5, 4, 0][i], 3)); } }] }));
  // đám đông tiền cảnh (packed): to, bị mép dưới cắt
  const fr = [[3.40, 545, 930, 1.3, 1], [3.40, 705, 975, 1.38, 3], [3.40, 395, 990, 1.42, 0]];
  fr.filter(c => on(t, c[0])).sort((a, b) => a[2] - b[2]).forEach(([, x, y, s, k]) => b_person(x, y, s, k, { look: 0.25, legs: false }));
} };

// ===================== S13 — phòng giám đốc (AKrjI9 46.5): tường be, cửa sổ ô, bàn gỗ tối xoay chéo, biểu đồ + tiền bật =====================
const B_PIE = [[0.32, '#b8433c'], [0.36, '#7891a8'], [0.18, '#73896a'], [0.14, '#c9a750']];
// mặt bàn phối cảnh như AKrjI9 46.5: mép sau gần ngang, hai mép bên chạy chéo (s dọc bàn, u từ sau ra trước)
const B_DQ = [[380, 468], [1150, 428], [1080, 612], [-60, 694]];
const b_desk = (s, u) => { const [A, B, C, D] = B_DQ; const p = [lerp(A[0], B[0], s), lerp(A[1], B[1], s)], q = [lerp(D[0], C[0], s), lerp(D[1], C[1], s)]; return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; };
const B_CASH = [[1.86, 0.5, 0.55, 118, -0.05], [1.86, 0.72, 0.4, 112, 0.04], [2.08, 0.36, 0.78, 124, -0.08], [2.08, 0.6, 0.8, 122, 0.03], [2.30, 0.84, 0.62, 118, -0.04]];
const S13 = { t0: 34.60, t1: 37.80, draw(t) {
  CAM.ease(t, [[0, 1, 640, 360], [1.2, 1, 640, 360], [1.42, 1.15, 790, 330]]);
  // tường be ấm + cửa sổ ô kính khung gỗ
  ctx.fillStyle = '#bead97'; ctx.fillRect(-200, -200, 1700, 1100);
  rect(-20, -40, 900, 420, '#4f3329', 3.4);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) rect(4 + i * 290, -16 + j * 194, 266, 172, '#b8d2e7', 2.6);
  poly([[-20, 380], [880, 380], [896, 398], [-20, 398]], '#3e2a22', 2.6);
  // giá vẽ + bảng biểu đồ (phải)
  [[990, 380, 950, 760], [1170, 380, 1210, 760], [1080, 380, 1084, 760]].forEach(([x0, y0, x1, y1]) => { line([[x0, y0], [x1, y1]], 10, OL); line([[x0, y0], [x1, y1]], 6, '#8a5a3c'); });
  at(1080, 230, 0.05, 1, () => {
    rect(-170, -170, 340, 330, '#7a4c33', 3.4); rect(-155, -155, 310, 300, '#f4f2ec', 2.6);
    label('REVENUE', 0, -122, 32, '#1d1813', 'center', 1.2);
    const cx = 0, cy = 22, R = 104;
    let a0 = -Math.PI / 2;
    B_PIE.forEach(([fr, col], i) => {
      const a1 = a0 + fr * Math.PI * 2, mid = (a0 + a1) / 2;
      const off = i === 0 ? 24 * E.out(seg(t, 1.2, 1.36)) : 0, ox = Math.cos(mid) * off, oy = Math.sin(mid) * off;
      shp(c => { c.moveTo(cx + ox, cy + oy); c.arc(cx + ox, cy + oy, R, a0, a1); c.closePath(); }, col, 3);
      if (i === 0 && on(t, 1.2)) label('LATE FEES', cx + ox + Math.cos(mid) * 56, cy + oy + Math.sin(mid) * 56 + 2, 20, '#f6f1e6', 'center', 0.8);
      a0 = a1;
    });
  });
  // ghế + ông trùm to (đầu ~36 % khung), quay về biểu đồ
  at(470, 600, -0.08, 1, () => shp(c => rrect(c, -150, -440, 300, 440, 70), '#3a3330', 3.4));
  const sm = on(t, 1.2), sl = on(t, 1.86);
  const boss = P(BOSS, { x: 560, y: 770, s: 1.1, legs: false, facing: 1, look: 0.35,
    eyes: blink(t, 0.6) || (sl ? 'half' : 'open'), mouth: sm ? 'smirk' : 'line', brows: sm ? 'sly' : null,
    arms: [
      { from: SH_L, to: [-100, -200], b: 0.2, front: true },
      { from: SH_R, to: [gest(t, [[0.15, 100], [0.65, 300], [1.95, 300], [2.5, 100]]), gest(t, [[0.15, -200], [0.65, -420], [1.95, -420], [2.5, -200]])], b: gest(t, [[0.15, -0.2], [0.65, 0.12], [1.95, 0.12], [2.5, -0.2]]), point: t > 0.5 && t < 2.1, front: true },
    ] });
  drawChar(boss);
  // bàn gỗ nâu tối, mép bên chéo ~20°
  const A = b_desk(0, 0), B = b_desk(1, 0), C = b_desk(1, 1), D = b_desk(0, 1);
  poly([D, C, [C[0], C[1] + 130], [D[0], D[1] + 130]], '#342b27', 3);
  poly([B, C, [C[0], C[1] + 130], [B[0], B[1] + 110]], '#2c2421', 3);
  poly([A, B, C, D], '#4a3d36', 3);
  for (let i = 1; i < 4; i++) line([b_desk(0.04, i / 4), b_desk(0.96, i / 4)], 1.6, '#3b302b');
  // lịch để bàn + biển tên
  const [lx, ly] = b_desk(0.16, 0.62);
  at(lx, ly, -0.06, 1, () => { poly([[-62, 0], [62, 0], [44, -96], [-44, -96]], '#e7e0c4', 3); for (let i = 0; i < 6; i++) ell(-34 + i * 14, -96, 4, 6, null, 2); label('1999', 0, -46, 36, '#1d1813', 'center', 1); });
  const [nx, ny] = b_desk(0.6, 0.28);
  at(nx, ny, -0.03, 1, () => { poly([[-90, 0], [90, 0], [80, -40], [-80, -40]], '#d4ae52', 3); label('CEO', 0, -19, 26, '#1d1813', 'center', 1); });
  // xấp tiền bật lên bàn
  B_CASH.filter(c => on(t, c[0])).forEach(([, s, u, w, a]) => { const [x, y] = b_desk(s, u); b_cash(x, y, w, a); });
} };
