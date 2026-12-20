// ===== shots-c.js — nhóm C: S14..S21 (giây 37.80 → 65.73), kiểu kênh mẫu đời mới =====
// Mọi tên riêng có tiền tố c_ / C_. Mốc thời gian dùng GT (giây giọng tuyệt đối).

// ---------- tiện ích nhóm C ----------
const C_loc = (ch, wx, wy) => [(wx - ch.x) / ch.s, (wy - ch.y) / ch.s];          // toạ độ thế giới → toạ độ tay của con rối
const C_scr = (z, cx, cy, x, y) => [640 + (x - cx) * z, 360 + (y - cy) * z];       // thế giới → màn 1280×720
const C_ARMDN = () => [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: 80, L: 190, b: 0.2 }];
function C_fill(col, x0 = -200, y0 = -200, x1 = 1480, y1 = 920) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
// khối lá cây: nhiều vòng tròn hợp nhất, một viền ngoài, mảng tối nhẹ mép cứng
function C_blobs(cs, fill, dark, lw = 3) {
  const path = c => cs.forEach(([x, y, r]) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); });
  shp(path, null, lw * 2);
  ctx.fillStyle = fill; ctx.beginPath(); path(ctx); ctx.fill();
  if (dark) clipped(path, () => { ctx.fillStyle = dark; ctx.beginPath(); cs.forEach(([x, y, r]) => { ctx.moveTo(x + r + 16, y + 18); ctx.arc(x + 16, y + 18, r, 0, 7); }); ctx.fill(); ctx.fillStyle = fill; ctx.beginPath(); cs.forEach(([x, y, r]) => { ctx.moveTo(x + r - 8, y - 10); ctx.arc(x - 8, y - 10, r, 0, 7); }); ctx.fill(); });
}
function C_tree(x, y, s = 1, fill = '#7f9257', dark = '#6c7d49') {
  at(x, y, 0, s, () => {
    poly([[-16, 0], [16, 0], [10, -150], [34, -210], [24, -214], [4, -170], [-8, -230], [-20, -226], [-10, -150]], '#6e5139', 3);
    C_blobs([[-70, -250, 70], [0, -300, 84], [70, -250, 68], [-30, -200, 60], [40, -195, 58]], fill, dark, 3);
    poly([[-8, -200], [6, -150], [-6, -150]], '#6e5139', 0);
    line([[0, -150], [-2, -205]], 3, '#6e5139');
  });
}
function C_bush(x, y, s = 1, fill = '#71874f', dark = '#61763f') { at(x, y, 0, s, () => C_blobs([[-50, -30, 40], [0, -48, 50], [52, -28, 38]], fill, dark, 3)); }

// ---------- đồ của nhóm C ----------
// hòm thư xanh (không logo), gốc = chân giữa
function C_mailbox(x, y, sc = 1) {
  at(x, y, 0, sc, () => {
    rect(-52, -54, 14, 54, '#2b3442', 2.6); rect(38, -54, 14, 54, '#2b3442', 2.6);
    const body = c => { c.moveTo(-76, -50); c.lineTo(-76, -205); c.bezierCurveTo(-76, -262, 76, -262, 76, -205); c.lineTo(76, -50); c.closePath(); };
    clipped(body, () => { ctx.fillStyle = '#4467a3'; ctx.fillRect(-90, -300, 180, 300); ctx.fillStyle = '#39598f'; ctx.fillRect(44, -300, 60, 300); ctx.fillStyle = '#5277b2'; ctx.fillRect(-90, -300, 180, 46); });
    shp(body, null, 3.2);
    line([[-76, -190], [76, -190]], 2.4);
    shp(c => rrect(c, -50, -186, 100, 24, 6), '#27334a', 2.6);          // khe thư
    shp(c => rrect(c, -36, -132, 72, 40, 4), '#eeeae0', 2.4);           // bảng nhỏ
    label('MAIL', 0, -112, 22, '#33415c', 'center', 0.4);
    line([[-76, -70], [76, -70]], 2.2);
  });
}
// màn CRT be trên bàn, sc(cx, cy, w, h) vẽ nội dung trong màn (toạ độ thế giới)
function C_crt(x, y, sc) {
  // y = mép dưới chân đế
  poly([[x - 70, y], [x + 70, y], [x + 54, y - 22], [x - 54, y - 22]], '#cfc7b2', 3);
  rect(x - 34, y - 46, 68, 26, '#bfb7a1', 2.6);
  const bx = x - 160, by = y - 300, bw = 320, bh = 256;
  shp(c => rrect(c, bx, by, bw, bh, 22), '#ddd5c1', 3.2);
  clipped(c => rrect(c, bx, by, bw, bh, 22), () => { ctx.fillStyle = '#c9c1ab'; ctx.fillRect(bx + bw - 40, by, 60, bh); ctx.fillStyle = '#c9c1ab'; ctx.fillRect(bx, by + bh - 34, bw, 40); });
  shp(c => rrect(c, bx, by, bw, bh, 22), null, 3.2);
  const sx = bx + 34, sy = by + 28, sw = bw - 68, sh = bh - 82;
  shp(c => rrect(c, sx - 8, sy - 8, sw + 16, sh + 16, 16), '#b9b19b', 2.4);
  clipped(c => rrect(c, sx, sy, sw, sh, 12), () => { ctx.fillStyle = '#617780'; ctx.fillRect(sx, sy, sw, sh); if (sc) sc(sx + sw / 2, sy + sh / 2, sw, sh); });
  shp(c => rrect(c, sx, sy, sw, sh, 12), null, 3);
  [0, 1, 2, 3].forEach(i => ell(x + 40 + i * 18, by + bh - 17, 3.4, 3.4, '#7a7464', 1.4));
}
// cửa hàng thuê băng (một gian trong dãy), lit = đèn bật
function C_store(cx, top, w, lit, wall) {
  const x0 = cx - w / 2, bot = 560;
  rect(x0, top, w, bot - top, wall, 3);
  ctx.fillStyle = 'rgba(30,30,50,0.10)'; ctx.fillRect(x0 + w - 26, top + 2, 24, bot - top - 4);
  rect(x0 - 8, top - 16, w + 16, 22, '#5d5f6e', 3);                       // mái hiên phẳng
  storeSign(cx, top + 66, w * 0.78, lit);
  const wx0 = x0 + 26, wx1 = cx + 46, wy0 = top + 150, wy1 = bot - 36;
  rect(wx0, wy0, wx1 - wx0, wy1 - wy0, lit ? '#ead28c' : '#3a4560', 3);
  if (lit) { // kệ băng trong cửa kính
    [wy0 + 46, wy0 + 108].forEach(yy => { line([[wx0 + 8, yy], [wx1 - 8, yy]], 2.2, '#9a7f48'); for (let i = 0; i < 9; i++) ctx.fillStyle = i % 3 ? '#4f6fa6' : '#c45a4a', ctx.fillRect(wx0 + 16 + i * ((wx1 - wx0 - 30) / 9), yy - 30, 12, 28); });
  } else { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.moveTo(wx0 + 30, wy1); ctx.lineTo(wx0 + 80, wy1); ctx.lineTo(wx0 + 130, wy0); ctx.lineTo(wx0 + 80, wy0); ctx.fill(); }
  line([[(wx0 + wx1) / 2, wy0], [(wx0 + wx1) / 2, wy1]], 2.6);
  rect(wx0, wy0, wx1 - wx0, wy1 - wy0, null, 3);
  const dx0 = cx + 66, dx1 = x0 + w - 30;
  rect(dx0, wy0 - 6, dx1 - dx0, bot - wy0 + 6, lit ? '#dcc27e' : '#344058', 3);
  line([[dx0 + 12, (wy0 + bot) / 2], [dx0 + 22, (wy0 + bot) / 2]], 3);
}
// tờ báo to (2 trang), gốc = tâm gấp
function C_paper() {
  poly([[330, 322], [560, 300], [560, 590], [338, 612]], '#ece6d2', 3.2);
  poly([[560, 300], [772, 326], [764, 604], [560, 590]], '#e4ddc6', 3.2);
  rect(486, 318, 118, 34, '#f4f0e2', 2.2); label('DAILY NEWS', 545, 336, 20, '#7a2f2a', 'center', 0.5);
  label('BLOCKBUSTER', 552, 392, 50, '#2a2420', 'center', 1.2);
  label('FILES FOR', 552, 444, 44, '#2a2420', 'center', 1.1);
  label('BANKRUPTCY', 552, 494, 48, '#2a2420', 'center', 1.2);
  rect(358, 520, 66, 60, '#c9c2ad', 2);
  for (let i = 0; i < 4; i++) { const yy = 530 + i * 15; shp(c => { c.moveTo(440, yy); for (let k = 0; k < 6; k++) c.quadraticCurveTo(452 + k * 16, yy - 4 + (k % 2) * 8, 460 + k * 16, yy); }, null, 1.6, '#6e665a'); shp(c => { c.moveTo(580, yy + 2); for (let k = 0; k < 9; k++) c.quadraticCurveTo(592 + k * 18, yy - 2 + (k % 2) * 8, 598 + k * 18, yy + 2); }, null, 1.6, '#6e665a'); }
  for (let i = 0; i < 6; i++) line([[742, 360 + i * 30], [756, 362 + i * 30]], 1.6, '#8a8272');
  for (let i = 0; i < 6; i++) line([[346, 362 + i * 26], [362, 360 + i * 26]], 1.6, '#8a8272');
}
// ghế văn phòng xoay (nhìn chính diện, phòng họp trống)
function C_officeChair(x, y, s = 1, col = '#46484c') {
  at(x, y, 0, s, () => {
    line([[0, -40], [0, -150]], 14, '#2a2b2d'); line([[0, -40], [0, -150]], 9, '#8e9196');
    [[-90, 0], [90, 0], [-40, 6], [40, 6]].forEach(([fx, fy]) => { line([[0, -40], [fx, fy - 14]], 9, '#2a2b2d'); line([[0, -40], [fx, fy - 14]], 5, '#8e9196'); ell(fx, fy - 6, 10, 9, '#2a2b2d', 2); });
    shp(c => rrect(c, -110, -200, 220, 56, 26), col, 3);
    shp(c => { c.moveTo(-86, -190); c.bezierCurveTo(-110, -330, -100, -450, 0, -452); c.bezierCurveTo(100, -450, 110, -330, 86, -190); c.closePath(); }, col, 3);
    shp(c => { c.moveTo(-60, -230); c.bezierCurveTo(-80, -320, -70, -410, -20, -420); c.lineTo(-30, -240); c.closePath(); }, 'rgba(255,255,255,0.07)', 0);
  });
}

// cây to nhiều cụm hai tông (tsZIyy 23.0–25.5)
function C_tree2(x, y, s = 1) {
  at(x, y, 0, s, () => {
    poly([[-22, 0], [22, 0], [14, -150], [60, -250], [46, -258], [6, -190], [-4, -290], [-18, -288], [-12, -190], [-58, -236], [-68, -228], [-16, -150]], '#5e4a35', 3);
    const cs = [[-100, -300, 78], [-20, -380, 92], [70, -340, 86], [120, -250, 70], [-120, -220, 72], [0, -270, 84], [-60, -190, 58], [70, -190, 58]];
    C_blobs(cs, '#7a8458', '#5f6842', 3);
    [[-100, -300, 78], [-20, -380, 92], [70, -340, 86], [0, -270, 84]].forEach(([cx, cy, r]) => shp(c => c.arc(cx + 6, cy + 10, r * 0.55, Math.PI * 1.05, Math.PI * 1.75), null, 2.2));
    poly([[-6, -160], [-34, -204], [-26, -210], [2, -180]], '#5e4a35', 2.4);
    poly([[6, -168], [32, -210], [40, -204], [14, -160]], '#5e4a35', 2.4);
  });
}
// trụ cổng đá có quả cầu (tsZIyy 23.0) — side = 1: mặt bên ở phải, -1: ở trái
function C_pillar(x, top, w, side) {
  const bot = 900, d = 40 * side, x1 = x + w;
  const sx = side > 0 ? x1 : x;
  poly([[sx, top], [sx + d, top + 14], [sx + d, bot], [sx, bot]], '#9b8f77', 3);
  rect(x, top, w, bot - top, '#b6a98f', 3);
  [[0.2, 60], [0.55, 120], [0.15, 190], [0.6, 240]].forEach(([k, dy]) => line([[x + w * k, top + dy], [x + w * k + 40, top + dy]], 2, '#8d8169'));
  poly([[x - 12, top - 22], [x1 + 12, top - 22], [x1 + 12, top], [x - 12, top]], '#a99c82', 3);
  rect(x + w / 2 - 22, top - 44, 44, 22, '#a99c82', 2.6);
  ell(x + w / 2, top - 74, 34, 34, '#b9ab8f', 3);
}

// người khán giả nhìn từ sau (AKrjI9 39.0–42.5): vai/áo trứng + đầu tròn có mảng tóc đậm, xám không mặt
function C_aud(x, y, s, k) {
  const rr = rng(k * 31 + 7), body = ['#8a8a8a', '#9a9a9a', '#808080', '#939393'][k % 4], head = ['#b3b3b3', '#aaaaaa', '#bbbbbb'][k % 3], hair = ['#666666', '#707070', '#5e5e5e'][k % 3];
  const tilt = (rr() - 0.5) * 0.16, lw = 3.6 / Math.sqrt(s);
  at(x, y, 0, s, () => {
    shp(c => { c.moveTo(-104, 40); c.bezierCurveTo(-118, -150, -60, -232, 0, -232); c.bezierCurveTo(60, -232, 118, -150, 104, 40); c.closePath(); }, body, lw);
    shp(c => { c.moveTo(-22, -228); c.quadraticCurveTo(0, -214, 22, -228); }, null, lw * 0.7);
    at(0, -282, tilt, 1, () => {
      const r = 66;
      clipped(c => c.arc(0, 0, r, 0, 7), () => { ctx.fillStyle = head; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(-r - 4, 0.3 * r); ctx.bezierCurveTo(-0.5 * r, 0.42 * r, 0.5 * r, 0.42 * r, r + 4, 0.3 * r); ctx.lineTo(r + 4, -r - 4); ctx.lineTo(-r - 4, -r - 4); ctx.closePath(); ctx.fill(); });
      shp(c => c.arc(0, 0, r, 0, 7), null, lw);
      shp(c => { c.moveTo(-r * 0.98, 0.3 * r); c.bezierCurveTo(-0.5 * r, 0.42 * r, 0.5 * r, 0.42 * r, r * 0.98, 0.3 * r); }, null, lw * 0.7);
    });
  });
}

// =====================================================================
// S14 — "Netflix mailed DVDs instead. No late fees. Ever." (37.80–42.30)
// Khung mẫu: AKrjI9 54.0 (2 người cắt ngang gối, đầu sát mép trên, mép đường chéo) + 1GowFT 272.0 (phố dịu, nhà xa không viền)
// Máy: phóng chậm 1,2 %/s
const C14_DROPS = [38.72, 39.12, 39.70];
const S14 = { t0: 37.80, t1: 42.30, draw(t, f) {
  const T = GT;
  CAM.zoom(t, 1.0, 0.012, 660, 360);
  C_fill('#9cc4c9');                                          // dải trời nhỏ (AKrjI9 54.0: #61a6ae nhạt)
  C_bush(-20, 70, 1.3, '#5f7147', '#51613c'); C_bush(560, 60, 1.1, '#5f7147', '#51613c'); C_bush(1160, 66, 1.4, '#5f7147', '#51613c');
  poly([[-200, 40], [1480, 30], [1480, 420], [-200, 330]], '#6f8550', 0);          // cỏ ô liu #6f8550
  line([[-200, 40], [1480, 30]], 2.4);
  [[120, 120], [420, 90], [760, 140], [1000, 110], [300, 230], [1220, 200]].forEach(([x, y]) => { line([[x, y], [x - 3, y - 12]], 2.2, '#5c7042'); line([[x + 7, y], [x + 9, y - 13]], 2.2, '#5c7042'); });
  C_tree(40, 300, 0.9, '#6d7d48', '#5b6a3c'); C_tree(1250, 330, 0.95, '#6d7d48', '#5b6a3c');
  poly([[-200, 330], [1480, 420], [1480, 920], [-200, 920]], '#4b4f53', 0);         // nhựa đường #4b4f53
  line([[-200, 330], [1480, 420]], 3.4);
  poly([[-200, 600], [700, 920], [-200, 920]], '#b6bcb4', 0); line([[-200, 600], [700, 920]], 3.4);   // mép vỉa hè sáng góc dưới trái (#bbc2bb)
  [[300, 520], [760, 560], [1180, 600]].forEach(([x, y]) => line([[x, y], [x + 90, y + 5]], 4, '#5d6164'));
  // hòm thư to (cắt chân)
  C_mailbox(1068, 830, 1.6);
  // F2 — giơ bảng "NO LATE FEES" cạnh đầu
  const f2 = P(F2, { x: 190, y: 800, s: 1.2, facing: 1, look: 0.35, mouth: 'line' });
  const up = gest(T, [[40.50, 0], [40.95, 1]]);
  f2.arms = [{ from: SH_L, a: 100, L: 190, b: -0.2 },
    T >= 40.50 ? { from: SH_R, a: lerp(40, -55, up), L: lerp(170, 200, up), b: 0.14, hold: () => {
      line([[0, 0], [0, 40]], 7, '#6e5139');
      shp(c => rrect(c, -95, -108, 190, 120, 6), '#f4f1e8', 3);
      label('NO LATE', 0, -70, 42, '#b8423b', 'center', 1.3); label('FEES', 0, -24, 42, '#b8423b', 'center', 1.3);
    } } : { from: SH_R, a: 80, L: 190, b: 0.2 }];
  if (T >= 40.64) { f2.mouth = 'smile'; f2.look = 0.5; }
  f2.eyes = blink(T, 39.40) || 'open';
  drawChar(f2);
  // F1 — thả phong bì đỏ từng cái vào khe
  const f1 = P(F1, { x: 700, y: 832, s: 1.27, facing: 1, look: 0.12, mouth: 'line' });
  const RDY = C_loc(f1, 966, 400), INS = C_loc(f1, 1004, 470);
  let u = 0; C14_DROPS.forEach(d => { if (T >= d - 0.24 && T < d + 0.32) u = T < d ? E.inOut(clamp((T - (d - 0.24)) / 0.24)) : 1 - E.inOut(clamp((T - d - 0.06) / 0.26)); });
  const done = C14_DROPS.filter(d => T >= d + 0.06).length;
  const inHand = done < 3 ? (done === 0 || T >= C14_DROPS[done - 1] + 0.32) : false;
  const stack = Math.max(0, 3 - done - (done > 0 && T < C14_DROPS[done - 1] + 0.32 ? 1 : 0));
  let tip = [lerp(RDY[0], INS[0], u), lerp(RDY[1], INS[1], u)], bR = -0.16;
  const back = gest(T, [[40.02, 0], [40.5, 1]]);
  if (back > 0) { tip = [lerp(RDY[0], 99, back), lerp(RDY[1], -163, back)]; bR = lerp(-0.16, 0.2, back); }
  const slotL = (830 - 186 * 1.6 - f1.y) / f1.s;
  f1.arms = [
    { from: SH_L, to: [34, -214], b: 0.28, front: true, hold: () => { for (let i = 0; i < Math.min(stack + 1, 3); i++) envelope(-4 + i * 3, -8 - i * 9, 80, -0.08, i === Math.min(stack, 2) ? 'NETFLIX' : ''); } },
    { from: SH_R, to: tip, b: bR, front: back < 0.5, hold: inHand ? () => clipped(c => c.rect(-300, -400, 600, 400 + slotL - tip[1]), () => envelope(4, 48, 96, 1.48, 'NETFLIX')) : null },
  ];
  if (T >= 41.70) { f1.mouth = 'D'; f1.eyes = 'happy'; f1.look = 0.4; }
  else f1.eyes = blink(T, 40.20) || 'open';
  drawChar(f1);
} };

// =====================================================================
// S15 — "Then the internet got faster. The red envelope turned into a play button." (42.30–46.90)
// Khung mẫu: 1GowFT 202.0 (bàn gỗ chéo, CRT be lệch trái, người 3/4 sau ngồi ghế tiền cảnh, điện thoại bàn, vách nâu tối)
// Máy: giữ → CAM.ease đẩy vào màn 44.2–44.9 → giữ
const C15_SC = [432, 205];
const S15 = { t0: 42.30, t1: 46.90, draw(t, f) {
  const T = GT;
  CAM.ease(t, [[0, 1, 640, 360], [1.9, 1, 640, 360], [2.6, 2.05, C15_SC[0], C15_SC[1]]]);
  C_fill('#4b4642');
  poly([[-200, 60], [700, -10], [700, 330], [-200, 420]], '#7b5541', 3);
  poly([[-200, 60], [700, -10], [700, 16], [-200, 88]], '#6a4736', 3);
  poly([[700, -10], [1480, 110], [1480, 560], [700, 330]], '#6c4a39', 3);
  ctx.fillStyle = 'rgba(20,16,14,0.22)'; ctx.beginPath(); ctx.moveTo(-200, 300); ctx.quadraticCurveTo(200, 200, 560, 330); ctx.lineTo(560, 380); ctx.lineTo(-200, 430); ctx.fill();
  // bàn chéo
  poly([[-200, 420], [700, 330], [1480, 560], [1480, 600], [-200, 700]], '#8f5a3c', 3);
  poly([[-200, 700], [1480, 600], [1480, 650], [-200, 760]], '#6f4630', 3);
  [[0.25], [0.5], [0.75]].forEach(([k]) => line([[-200, lerp(420, 700, k)], [lerp(700, 1480, k * 0.4), lerp(330, 600, k * 0.55)]], 1.6, '#7a4c33'));
  // CRT 3/4 (mặt bên trái lộ)
  poly([[300, 140], [250, 160], [250, 340], [300, 352]], '#b9b19b', 3);
  C_crt(435, 388, (cx, cy, w, h) => {
    if (T < 44.0) {
      label('LOADING...', cx, cy - 24, 22, '#e8ecee', 'center', 0.5);
      shp(c => rrect(c, cx - 76, cy, 152, 20, 5), '#4d5f67', 2.2, '#e8ecee');
      const p = clamp((T - 43.2) / 0.8);
      if (p > 0) { ctx.fillStyle = '#9ed39a'; ctx.fillRect(cx - 72, cy + 4, 144 * p, 12); }
    } else if (T < 45.68) envelope(cx, cy + 4, 112, -0.04, 'NETFLIX');
    else {
      ell(cx, cy, 42, 42, '#2b2c30', 3, 0);
      poly([[cx - 13, cy - 20], [cx + 22, cy], [cx - 13, cy + 20]], '#f4f4f2', 2.2);
      if (T >= 46.0) { const m = gest(T, [[46.0, 0], [46.30, 1]]); const px = lerp(cx + 84, cx + 14, m), py = lerp(cy + 60, cy + 12, m);
        poly([[px, py], [px, py + 28], [px + 7, py + 21], [px + 13, py + 33], [px + 19, py + 30], [px + 13, py + 19], [px + 22, py + 19]], '#ffffff', 2); }
    }
  });
  // bàn phím xoay chéo + điện thoại bàn
  at(560, 452, -0.13, 1, () => { poly([[-130, -24], [130, -24], [142, 26], [-142, 26]], '#d6cfba', 3); for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++) rect(-124 + r * -3 + k * 25.5, -17 + r * 13, 20, 8, '#c4bca6', 1.2); });
  at(160, 560, -0.13, 1, () => {
    soft(0, 34, 120, 22, 0.2);
    poly([[-105, -30], [105, -30], [118, 36], [-118, 36]], '#34363a', 3);
    shp(c => rrect(c, -100, -62, 110, 40, 16), '#2b2c30', 3);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) ell(30 + k * 18, -12 + r * 14, 5, 3.5, '#5a5c60', 1.4);
    shp(c => { c.moveTo(-100, 20); c.bezierCurveTo(-140, 40, -110, 70, -150, 80); }, null, 2.2);
  });
  // F1 3/4 sau ngồi ghế, nhìn về màn
  const L = { x: 800, y: 810, s: 1.06 };
  drawChar(P(F1, { x: L.x, y: L.y, s: L.s, facing: -1, back: true, legs: false, shadow: false,
    arms: [{ from: SH_L, to: C_loc(L, 610, 468), b: -0.12 }] }));
  at(800, 610, 0.1, 1, () => { shp(c => rrect(c, -160, -120, 320, 380, 90), '#3d3e42', 3.4); shp(c => rrect(c, -130, -96, 70, 300, 35), '#47484c', 0); });
} };

// =====================================================================
// S16 — "And the stores emptied, one by one." (46.90–49.35)
// Khung mẫu: PJ4QiF 350.0–352.0 (đèn đường + nón sáng trong suốt mép cứng xuống vỉa hè, phần còn lại tối hơn, mặt tiền phẳng)
// Máy: YÊN
const S16 = { t0: 46.90, t1: 49.35, draw(t, f) {
  const T = GT;
  CAM.hold(1, 640, 360);
  C_fill('#55648a');
  ell(170, 96, 46, 46, '#ddd8c4', 3);
  [[380, 60], [620, 40], [880, 90], [1040, 50], [760, 150]].forEach(([x, y]) => { ctx.fillStyle = '#d9d4bc'; ctx.fillRect(x, y, 3, 3); });
  shp(c => { c.moveTo(960, 120); c.bezierCurveTo(960, 90, 1010, 84, 1030, 100); c.bezierCurveTo(1050, 76, 1110, 80, 1116, 106); c.bezierCurveTo(1150, 104, 1160, 124, 1140, 130); c.lineTo(960, 130); c.closePath(); }, '#4a5878', 2.4);
  rect(1200, 170, 300, 400, '#4b5672', 3);
  rect(1250, 260, 80, 90, '#3a4560', 2.6);
  const offs = [48.0, 48.5, 49.0], walls = ['#8d8279', '#7f8794', '#8f8270'], tops = [212, 196, 216];
  [190, 600, 1010].forEach((cx, i) => C_store(cx, tops[i], 400, T < offs[i], walls[i]));
  C_fill('#7f8496', -200, 560, 1480, 640); line([[-200, 560], [1480, 560]], 3);
  C_fill('#646a7b', -200, 640, 1480, 920); line([[-200, 640], [1480, 640]], 3);
  [100, 400, 700, 1000].forEach(x => line([[x, 562], [x - 30, 638]], 2, '#6c7183'));
  // đèn đường
  rect(452, 70, 14, 556, '#3c4152', 2.6);
  shp(c => { c.moveTo(459, 80); c.quadraticCurveTo(470, 40, 540, 44); c.lineTo(600, 46); }, null, 7);
  soft(459, 628, 40, 7, 0.25);
  // phần ngoài nón tối hơn
  ctx.fillStyle = 'rgba(14,20,44,0.30)'; ctx.beginPath(); ctx.rect(-200, -200, 1680, 1120);
  ctx.moveTo(560, 64); ctx.lineTo(650, 64); ctx.lineTo(990, 720); ctx.lineTo(240, 720); ctx.closePath(); ctx.fill('evenodd');
  cone(605, 64, 90, 750, 656, 0.12);
  poly([[562, 40], [648, 40], [640, 62], [570, 62]], '#3c4152', 3);
  ell(605, 64, 34, 7, '#f3dc8e', 2.4);
} };

// =====================================================================
// S17 — "In twenty ten, Blockbuster filed for bankruptcy." (49.35–52.65)
// Khung mẫu: PJ4QiF 373.0–375.0 (phòng tối, vũng sáng bàn giữa phòng, đèn bàn, bàn xoay chéo) + H5GYXh 1047.0 (đọc tờ báo to)
// Máy: phóng chậm 1,6 %/s vào tờ báo
const S17 = { t0: 49.35, t1: 52.65, draw(t, f) {
  const T = GT;
  CAM.zoom(t, 1.0, 0.016, 610, 390);
  C_fill('#55544c');
  C_fill('#46453f', -200, 560, 1480, 920); line([[-200, 560], [1480, 560]], 2.6, '#3a3934');
  ell(640, 330, 520, 330, '#77766b', 0);                 // vũng sáng mép cứng trên tường
  frame(1110, 190, 190, 150, (w, h) => { ctx.fillStyle = '#8e9a8a'; ctx.fillRect(-w / 2, -h / 2, w, h); poly([[-w / 2, h / 2], [-20, -10], [20, 20], [w / 2, -30], [w / 2, h / 2]], '#6f7d66', 2); }, 0.02);
  frame(150, 170, 150, 190, (w, h) => { ctx.fillStyle = '#e6ddc4'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 4; i++) line([[-w / 2 + 16, -40 + i * 26], [w / 2 - 16, -40 + i * 26]], 1.6, '#8a8272'); }, -0.02);
  // ghế + EXEC
  shp(c => rrect(c, 500, 150, 300, 420, 80), '#5e3232', 3);
  shp(c => rrect(c, 524, 176, 64, 360, 32), '#6c3c3b', 0);
  const ex = P(EXEC, { x: 650, y: 735, s: 1.05, facing: -1, look: 0.22, legs: false, shadow: false, arms: [], eyes: 'open', mouth: 'line' });
  if (T >= 51.10) { ex.brows = 'worried'; ex.mouth = 'frown'; }
  if (T >= 52.06) { ex.eyes = 'wide'; ex.sweat = true; }
  if (T < 51.10) ex.eyes = blink(T, 50.6) || 'open';
  drawChar(ex);
  // bàn xoay chéo
  poly([[150, 500], [1000, 430], [1220, 520], [360, 640]], '#7d5a3e', 3);
  poly([[360, 640], [1220, 520], [1220, 740], [360, 900]], '#5f4430', 3);
  poly([[150, 500], [360, 640], [360, 900], [150, 740]], '#6c4d36', 3);
  line([[380, 660], [1200, 545]], 2, '#4f3828');
  // đèn bàn + nón sáng (1 cái)
  cone(905, 300, 56, 300, 230, 0.13);
  poly([[970, 508], [1070, 508], [1058, 488], [982, 488]], '#6f7378', 3);
  line([[1020, 490], [990, 330], [940, 270]], 7, OL); line([[1020, 490], [990, 330], [940, 270]], 3.5, '#80858b');
  ell(990, 330, 9, 9, '#6f7378', 2.4);
  poly([[960, 236], [866, 272], [880, 304], [974, 268]], '#6f7378', 3);
  ell(905, 292, 26, 11, '#f1d27a', 2.4, -0.38);
  mug(250, 560, '#e9e6dd', 1.1);
  // tờ báo to xoay nhẹ + tay que bám mép
  at(610, 430, -0.06, 1.05, () => at(-552, -455, 0, 1, C_paper));
  const alw = 4.4 * Math.pow(1.05, -0.6) * 1.05;
  shp(c => { c.moveTo(838, 368); c.quadraticCurveTo(878, 424, 834, 478); }, null, alw);
  shp(c => { c.moveTo(380, 418); c.quadraticCurveTo(340, 474, 384, 526); }, null, alw);
  typeOn('2010', 40, 670, 50.06);
} };

// =====================================================================
// S18 — "Today, just one store is left, in Bend, Oregon." (52.65–55.95)
// Khung mẫu: tsZIyy 23.0–25.5 (cây to nhiều cụm hai tông, trụ cổng + tường đá, đồi nhiều lớp, lối đất cong, chữ địa danh góc dưới trái)
// Máy: phóng chậm 1 %/s · đổi đúng lời: biển sáng lên ở "one" (53.80), chữ gõ ra ở "Bend" (55.22)
const S18 = { t0: 52.65, t1: 55.95, draw(t, f) {
  const T = GT;
  CAM.zoom(t, 1.0, 0.01, 640, 370);
  C_fill('#cfe2ea');
  cloud(300, 110, 1.4); cloud(1000, 80, 1.2); cloud(760, 150, 0.8);
  poly([[-200, 330], [80, 240], [260, 300], [470, 220], [700, 310], [900, 230], [1120, 290], [1480, 230], [1480, 420], [-200, 420]], '#8f9ca6', 0);
  [[80, 240, 40], [470, 220, 46], [900, 230, 42]].forEach(([x, y, w]) => poly([[x - w, y + w * 0.62], [x, y], [x + w, y + w * 0.66], [x + w * 0.4, y + w * 0.5], [x, y + w * 0.7], [x - w * 0.4, y + w * 0.48]], '#eef1f0', 0));
  poly([[-200, 380], [200, 350], [560, 372], [960, 345], [1480, 368], [1480, 440], [-200, 440]], '#7d876c', 0);
  poly([[-200, 410], [400, 396], [900, 408], [1480, 392], [1480, 460], [-200, 460]], '#6c7650', 0);
  C_fill('#777f56', -200, 440, 1480, 920); line([[-200, 440], [1480, 440]], 2.4);
  C_bush(300, 450, 0.9, '#5d6a43', '#51573a'); C_bush(1000, 452, 1.0, '#5d6a43', '#51573a');
  // cửa hàng to, nhìn 3/4 (mặt bên phải)
  soft(660, 486, 330, 20);
  poly([[920, 236], [1010, 256], [1010, 470], [920, 484]], '#c7b998', 3);
  [[940, 300], [940, 380]].forEach(([x, y]) => poly([[x, y], [x + 46, y + 8], [x + 46, y + 62], [x, y + 58]], '#d4c486', 2.4));
  rect(380, 236, 540, 248, '#dccfb4', 3);
  poly([[366, 214], [934, 214], [934, 238], [366, 238]], '#5d626c', 3);
  poly([[934, 214], [1022, 236], [1022, 258], [934, 238]], '#4f545d', 3);
  storeSign(650, 290, 360, T >= 53.80);
  [[408, 350], [508, 350], [722, 350], [822, 350]].forEach(([x, y]) => { rect(x, y, 76, 86, '#e2cc86', 3); line([[x + 38, y], [x + 38, y + 86]], 2.2); });
  rect(612, 364, 76, 120, '#7b5a40', 3); ell(676, 428, 3.4, 3.4, OL);
  poly([[596, 484], [704, 484], [716, 500], [584, 500]], '#c9c2b2', 2.6);
  // lối đất cong
  shp(c => { c.moveTo(600, 500); c.bezierCurveTo(540, 560, 720, 600, 560, 650); c.quadraticCurveTo(470, 690, 400, 760); c.lineTo(860, 760); c.quadraticCurveTo(780, 680, 840, 620); c.bezierCurveTo(900, 570, 720, 540, 700, 500); c.closePath(); }, '#a89b7d', 3);
  [[600, 600, 640, 594], [700, 670, 744, 662], [520, 710, 560, 704]].forEach(([a, b, c, d]) => line([[a, b], [c, d]], 2, '#a48d66'));
  // cây to hai bên (sau tường)
  C_tree2(110, 560, 1.25); C_tree2(1190, 520, 1.1);
  // tường + trụ cổng đá
  rect(-200, 540, 380, 400, '#a89c84', 3); [[-150, 580], [20, 620], [-80, 660]].forEach(([x, y]) => line([[x, y], [x + 60, y]], 2, '#8d8169'));
  rect(1120, 540, 400, 400, '#a89c84', 3); [[1160, 590], [1300, 630], [1220, 670]].forEach(([x, y]) => line([[x, y], [x + 60, y]], 2, '#8d8169'));
  C_pillar(180, 510, 150, 1); C_pillar(970, 510, 150, -1);
  C_bush(60, 740, 1.4); C_bush(1180, 750, 1.5);
  [[450, 520], [880, 530], [420, 640], [1000, 700]].forEach(([x, y]) => { line([[x, y], [x - 4, y - 10]], 2, '#56693d'); line([[x + 6, y], [x + 8, y - 12]], 2, '#56693d'); });
  typeOn('Bend, Oregon', 40, 670, 55.22);
} };

// =====================================================================
// S19 — "As Bill Gates once said, success is a lousy teacher." (55.95–59.95)
// Khung mẫu: 1GowFT 603.5 (sân khấu, đầu khán giả xám to tiền cảnh, băng rôn bị mép cắt) + H5GYXh 18.0 (người sau bục có micro)
// Máy: khung chặt (1,3) yên đến 57.6 → phóng chậm 1,5 %/s
const S19 = { t0: 55.95, t1: 59.95, draw(t, f) {
  const T = GT;
  const z = 1.3 * (1 + 0.015 * Math.max(0, T - 57.6)), cx = 720, cy = 380;
  camera(z, cx, cy);
  C_fill('#4a3d39');                                          // vòng vá: tường sân khấu nâu tím trầm (bớt xám phẳng)
  rect(-200, -200, 1680, 300, '#3b302d', 3);
  // màn xanh đậm bên phải + vòng logo chung chung (như bảng trường ở 1GowFT 603.5)
  rect(940, 110, 560, 330, '#2f4a74', 3); ell(1060, 350, 56, 56, '#e3b84a', 3); ell(1060, 350, 36, 36, '#2f4a74', 2.4); for (let k = 0; k < 3; k++) rect(1140, 320 + k * 30, 200 - k * 50, 14, '#e9e4d6', 0);
  cone(700, -40, 120, 420, 520, 0.16);                        // đèn sân khấu ấm rọi người nói
  [[150, 272], [1060, 1320]].forEach(([x0, x1]) => { rect(x0, 96, x1 - x0, 460, '#6b3a33', 3); for (let x = x0 + 26; x < x1 - 10; x += 34) shp(c => { c.moveTo(x, 100); c.quadraticCurveTo(x + 8, 330, x - 2, 552); }, null, 2, '#552d28'); });
  [320, 510].forEach(x => line([[x, -200], [x, 128]], 2.4));
  shp(c => { c.moveTo(272, 126); c.lineTo(560, 126); c.lineTo(560, 236); c.quadraticCurveTo(416, 226, 272, 236); c.closePath(); }, '#f1efe8', 3);
  rect(272, 126, 288, 16, '#b8423a', 2.4); rect(272, 218, 288, 10, '#2f5f9f', 0);
  label('BUSINESS', 416, 162, 40, '#2a2420', 'center', 1.0); label('SUMMIT', 416, 206, 40, '#2a2420', 'center', 1.0);
  C_fill('#8a7358', -200, 540, 1480, 600); line([[-200, 540], [1480, 540]], 3);
  C_fill('#5c4a3b', -200, 600, 1480, 920); line([[-200, 600], [1480, 600]], 3);
  [-60, 260, 580, 900, 1220].forEach(x => line([[x, 548], [x + 40, 592]], 1.6, '#76614a'));
  const sp = P(SPEAK, { x: 680, y: 590, s: 0.6, facing: 1, look: 0.45, legs: false, shadow: false, mouth: lip('16', 'line') });
  const g = gest(T, [[58.0, 0], [58.5, 1], [59.3, 1], [59.7, 0]]);
  sp.arms = [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: lerp(40, -18, g), L: lerp(190, 200, g), b: lerp(0.12, 0.2, g), front: true, point: g > 0.5 }];
  sp.eyes = blink(T, 57.2) || 'open';
  drawChar(sp);
  shp(c => { c.moveTo(706, 432); c.quadraticCurveTo(700, 380, 716, 340); }, null, 3);
  ell(718, 336, 8, 10, '#2b2c30', 2.4, 0.3);
  // bục 3/4: thân + mặt bên cùng hướng lùi (38, -12), mặt trên là hình bình hành nối đúng cạnh trên
  const PV = [38, -12];
  poly([[820, 446], [820 + PV[0], 446 + PV[1]], [806 + PV[0], 600 + PV[1]], [806, 600]], '#6a4b33', 3);
  poly([[664, 446], [820, 446], [806, 600], [678, 600]], '#7f5a3e', 3);
  poly([[650, 436], [834, 436], [834 + PV[0], 436 + PV[1]], [650 + PV[0], 436 + PV[1]]], '#9a6e4c', 3);
  poly([[650, 436], [834, 436], [834, 448], [650, 448]], '#86603f', 2.6);
  poly([[834, 436], [834 + PV[0], 436 + PV[1]], [834 + PV[0], 448 + PV[1]], [834, 448]], '#6f4e35', 2.6);
  // khán giả chồng lớp (nhìn từ sau): vai/áo + đầu có mảng tóc, người tiền cảnh to bị mép dưới cắt
  [[360, 720, 0.72, 0], [560, 716, 0.7, 1], [900, 722, 0.72, 2], [1100, 718, 0.7, 3]].forEach(a => C_aud(...a));
  [[250, 800, 0.95, 4], [500, 806, 0.92, 5], [960, 804, 0.95, 6], [1190, 800, 0.92, 7]].forEach(a => C_aud(...a));
  // 2 khán giả tiền cảnh CÓ MẶT, bị mép khung cắt, quay 3/4 nhìn lên sân khấu (1GowFT 603.5)
  drawChar({ x: 210, y: 1160, s: 1.5, facing: 1, look: 0.75, legs: false, shadow: false, skinC: SKIN.white, hair: '#262626', hairHi: '#363636', hairStyle: 'short', cloth: CLOTH.white, outfit: 'shirt', mouth: 'line', eyes: 'open', arms: [] });
  drawChar({ x: 1240, y: 1170, s: 1.55, facing: -1, look: 0.75, legs: false, shadow: false, skinC: SKIN.peach, hair: '#6b4a32', hairHi: '#7d5a40', hairStyle: 'part', cloth: CLOTH.black, outfit: 'suit', tie: '#3f5f9a', mouth: 'smile', eyes: 'open', arms: [] });
  const [hx, hy] = C_scr(z, cx, cy, 610, 290);
  nameTag('Bill Gates', 90, 300, 56.68, 330, 288, hx - 14, hy + 4);
  if (said('16')) {
    const [mx, my] = C_scr(z, cx, cy, 708, 322);
    sayText(['Success is a', 'lousy teacher.'], 730, 130, 'left', [740, 220, mx + 6, my - 4]);
  }
} };

// =====================================================================
// S20 — "It seduces smart people into thinking they can't lose." (59.95–63.80)
// Khung mẫu: 1GowFT 227.0 (ngang ngực, người to, mép bàn ở đáy khung, biển tên vàng trên bàn) + AKrjI9 202.0 (ngả ghế cười gian) + eS1zZK 39.5
// Máy: phóng chậm 1,5 %/s · đổi đúng lời: ngả ghế + tay ra sau gáy ở "seduces", nhắm mắt cười ở "can't lose"
const S20 = { t0: 59.95, t1: 63.80, draw(t, f) {
  const T = GT;
  CAM.zoom(t, 1.0, 0.015, 600, 350);
  C_fill('#f0ece1');                                          // tường kem (1GowFT 227.0)
  C_fill('#ddd7c8', 760, -200, 800, 920);
  frame(170, 170, 170, 130, (w, h) => { ctx.fillStyle = '#efe9d8'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 3; i++) line([[-w / 2 + 20, -24 + i * 22], [w / 2 - 20, -24 + i * 22]], 1.6, '#8a8272'); ell(w / 2 - 26, h / 2 - 24, 8, 8, '#b8423b', 0); });
  rect(800, -20, 700, 600, '#c9d8e3', 3.4);
  clipped(c => c.rect(800, -20, 700, 600), () => {
    ctx.fillStyle = '#a6bbcd'; [[820, 140, 120], [960, 60, 130], [1110, 170, 100], [1230, 40, 150]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 600 - y));
    ctx.fillStyle = '#93a9bb'; [[880, 260, 100], [1180, 250, 100]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 600 - y));
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; [[960, 60, 130], [1230, 40, 150]].forEach(([x, y, w]) => { for (let r = y + 20; r < 580; r += 34) for (let k = x + 14; k < x + w - 14; k += 26) ctx.fillRect(k, r, 12, 16); });
  });
  rect(1140, -20, 16, 600, '#b9b3a6', 2.6);
  const lean = gest(T, [[60.55, 0], [61.10, 1]]), rot = -0.12 * lean;
  at(560, 780, rot, 1, () => { shp(c => rrect(c, -230, -700, 460, 760, 110), '#4b3530', 3.4); shp(c => rrect(c, -196, -660, 90, 600, 45), '#5a423b', 0); });
  const b = P(BOSS, { x: 560, y: 900, s: 1.35, rot, facing: 1, look: 0.25, legs: false, shadow: false, eyes: 'open', brows: 'sly', mouth: 'smirk' });
  // tay đi êm qua trước ngực rồi lên sau gáy (1GowFT 237–238), không qua thế chĩa ngang
  const up = gest(T, [[60.66, 0], [61.30, 1]]);
  const C20P = [[0, 170, -190, 0.2], [0.35, 64, -250, 0.16], [0.65, 40, -420, 0.3], [1, 118, -548, 0.32]];
  const ax = key(up, C20P.map(p => [p[0], p[1]]), E.lin), ay = key(up, C20P.map(p => [p[0], p[2]]), E.lin), ab = key(up, C20P.map(p => [p[0], p[3]]), E.lin);
  b.arms = [{ from: SH_L, to: [-ax, ay], b: -ab, front: true }, { from: SH_R, to: [ax, ay], b: ab, front: true }];
  if (T >= 60.66) b.eyes = 'half';
  if (T >= 62.28) b.look = 0.05;
  if (T >= 63.02) { b.eyes = 'happy'; b.brows = null; b.headRot = -0.06; }
  if (T < 60.66) b.eyes = blink(T, 60.25) || 'open';
  drawChar(b);
  // mép bàn ở đáy khung (chéo nhẹ) + biển tên vàng
  poly([[-200, 668], [1480, 572], [1480, 920], [-200, 920]], '#895c45', 3.4);
  line([[-200, 700], [1480, 604]], 1.6, '#744d39');
  at(930, 640, -0.06, 1, () => { poly([[-110, 0], [110, 0], [96, -54], [-96, -54]], '#d9b04f', 3); poly([[-110, 0], [-96, -54], [-114, -50], [-126, 2]], '#b8913c', 2.6); label('CEO', 0, -26, 34, '#4a3a1a', 'center', 0.8); });
  mug(190, 700, '#e9e6dd', 1.3);
} };

// =====================================================================
// S21 — im (đuôi nhạc) (63.80–65.73)
// Khung mẫu: 1GowFT 553.0 (phòng họp trống, ghế lưng cao, vệt nắng chéo) + 1GowFT 233.5–238.0 (bàn chạy chéo, ghế tiền cảnh, máy lệch trục)
// Máy: YÊN · đổi nhỏ: 65.0 đèn phòng tắt, chỉ còn vệt nắng (cơ hội đã qua)
const S21 = { t0: 63.80, t1: 65.73, draw(t, f) {
  const T = GT;
  CAM.hold(1, 640, 360);
  C_fill('#9e9282');                                          // tường xám ấm sáng (1GowFT 553.0: #9ca5a8 / #53514c)
  C_fill('#53514c', -200, 400, 1480, 920); line([[-200, 400], [1480, 400]], 2.6);
  // cửa sổ có rèm lá + 2 đồ trên tường
  rect(40, 40, 360, 250, '#d6dfe2', 3.4);
  for (let y = 62; y < 290; y += 22) line([[46, y], [394, y]], 2, '#b7c0c4');
  line([[220, 40], [220, 290]], 3);
  frame(760, 150, 220, 150, (w, h) => { ctx.fillStyle = '#ece6d6'; ctx.fillRect(-w / 2, -h / 2, w, h); [[-70, 40], [-30, 24], [10, 0], [50, -26]].forEach(([x, hh]) => rect(x, 40 - (50 - hh), 26, 50 - hh + 20, '#7d8f6a', 2)); line([[-90, -40], [80, 30]], 4, '#b8423b'); }, 0);
  clock(1110, 130, 46, 64);
  // ghế lưng cao sau bàn: ghế nằm đúng sau mép bàn, phần ngồi khuất dưới mép
  const edgeY = x => 470 - (x + 200) / 1680 * 180;
  [[150, 0.62], [450, 0.56], [730, 0.5], [990, 0.45], [1230, 0.4]].forEach(([x, sc]) => C_officeChair(x, edgeY(x) + 196 * sc, sc, '#3c3f3d'));
  // bàn dài gỗ chạy chéo
  poly([[-200, 470], [1480, 290], [1480, 450], [-200, 780]], '#936850', 3);
  [0.3, 0.55, 0.8].forEach(k => line([[-200, lerp(470, 780, k)], [1480, lerp(290, 450, k)]], 1.6, '#7f5843'));
  poly([[-200, 780], [1480, 450], [1480, 492], [-200, 830]], '#6d4c3b', 3);
  // tập hồ sơ chưa mở (theo hướng bàn)
  at(780, 470, -0.12, 1, () => {
    ctx.fillStyle = 'rgba(40,30,20,0.18)'; ctx.fillRect(-150, -66, 312, 150);
    shp(c => { c.moveTo(-160, -70); c.lineTo(-60, -70); c.lineTo(-48, -86); c.lineTo(20, -86); c.lineTo(32, -70); c.lineTo(160, -70); c.lineTo(160, 76); c.lineTo(-160, 76); c.closePath(); }, '#d8b46a', 3);
    line([[-160, -58], [160, -58]], 2, '#b8954e');
    shp(c => rrect(c, -110, -34, 220, 88, 5), '#f4f0e4', 2.4);
    label('OFFER', 0, -10, 34, '#2a2420', 'center', 0.9);
    label('$50,000,000', 0, 30, 34, '#2a2420', 'center', 0.9);
  });
  C_officeChair(150, 1040, 1.3, '#3c3f3d');
  if (T >= 65.0) { ctx.fillStyle = 'rgba(30,24,18,0.24)'; ctx.fillRect(-200, -200, 1680, 1120); }
  // vệt nắng chéo từ cửa sổ (mép cứng, nhẹ)
  ctx.fillStyle = 'rgba(255,248,230,0.14)';
  [[300, 420], [470, 540]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, 290); ctx.lineTo(b, 290); ctx.lineTo(b + 560, 730); ctx.lineTo(a + 560, 730); ctx.closePath(); ctx.fill(); });
} };
