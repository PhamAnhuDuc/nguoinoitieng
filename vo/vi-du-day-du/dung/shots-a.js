// ===== shots-a.js — nhóm A: S01–S07 (móc mở đầu 0–20 s). Tiền tố riêng: a_ / A_ =====
// mốc chữ = words.json + 0,3 s (máy nghe sớm hơn giọng ~0,3 s)

// ---------- đồ riêng ----------
function a_tower(x, yb, w, h, col, sh, win, k = 0) { // toà cao tầng dịu: thân + mặt tối hẹp + lưới cửa kính
  poly([[x, yb], [x + w, yb], [x + w, yb - h], [x, yb - h]], col, 2.4);
  poly([[x + w * 0.78, yb], [x + w, yb], [x + w, yb - h], [x + w * 0.78, yb - h]], sh, 0);
  poly([[x, yb], [x + w, yb], [x + w, yb - h], [x, yb - h]], null, 2.4);
  const r = rng(91 + k), cols = Math.max(2, Math.round(w / 26)), rows = Math.floor((h - 30) / 30);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const wx = x + 8 + j * (w - 16) / cols, wy = yb - h + 18 + i * 30;
    poly([[wx, wy], [wx + (w - 16) / cols - 6, wy], [wx + (w - 16) / cols - 6, wy + 16], [wx, wy + 16]], r() < 0.12 ? '#efe2b6' : win, 1.4);
  }
}
function a_plane(x, y, s) { // máy bay chở khách nhỏ, phẳng, viền mảnh
  at(x, y, -0.04, s, () => {
    shp(c => { c.moveTo(-90, 0); c.quadraticCurveTo(-90, -14, -60, -14); c.lineTo(70, -14); c.quadraticCurveTo(96, -12, 100, 0); c.quadraticCurveTo(96, 10, 70, 10); c.lineTo(-60, 10); c.quadraticCurveTo(-90, 10, -90, 0); c.closePath(); }, '#eceae4', 2.4);
    poly([[-70, -12], [-92, -42], [-78, -42], [-50, -12]], '#c4423b', 2.2);
    poly([[-6, 2], [-40, 34], [-22, 34], [24, 2]], '#d8d6cf', 2.2);
    for (let i = 0; i < 6; i++) ell(-34 + i * 16, -4, 3, 3.5, '#5d6a78');
  });
}
function a_suitcase(w = 60) { at(0, 0, 0, 1, () => { line([[0, 0], [0, 10]], 3); shp(c => rrect(c, -w / 2, 10, w, w * 0.72, 6), '#5a4535', 2.6); line([[-w / 2 + 6, 10 + w * 0.28], [w / 2 - 6, 10 + w * 0.28]], 2, '#3e2f24'); }); }
function a_folder(txt, w = 74, rot = 0) { at(0, 0, rot, 1, () => { shp(c => rrect(c, -w / 2, -6, w, w * 0.74, 4), '#c4423b', 2.6); label(txt, 0, w * 0.3, w * 0.2, '#f4efe6'); }); }

// ---------- S01 (0.00–1.55): trụ sở hãng thuê băng ở Dallas lúc chiều — chép bố cục eS1zZK 37.5–39.0 ----------
function a_car(x, y, s, col, dir = 1) { // xe con nhìn ngang, phẳng
  at(x, y, 0, s, () => { ctx.save(); ctx.scale(dir, 1);
    shp(c => { c.moveTo(-90, 0); c.lineTo(-90, -26); c.quadraticCurveTo(-86, -34, -66, -36); c.lineTo(-42, -60); c.lineTo(34, -60); c.lineTo(58, -36); c.lineTo(84, -32); c.quadraticCurveTo(94, -28, 92, 0); c.closePath(); }, col, 2.6);
    poly([[-36, -54], [-2, -54], [-2, -36], [-54, -36]], '#a9bcc8', 2); poly([[4, -54], [30, -54], [48, -36], [4, -36]], '#a9bcc8', 2);
    [-56, 56].forEach(wx => { ell(wx, 0, 17, 17, '#2a2a2c', 2.4); ell(wx, 0, 7, 7, '#9a9a9a', 1.6); });
    ell(86, -22, 5, 4, '#f3e3a0', 1.4); ctx.restore(); });
}
function a_tree(x, y, s, c1 = '#5f7f4e', c2 = '#4c6a3e') { // tán nhiều cụm hai tông
  at(x, y, 0, s, () => { line([[0, 0], [0, -70]], 10, '#4a3a2c');
    const cl = [[-46, -96, 44], [0, -130, 56], [44, -96, 46], [-20, -70, 40], [26, -66, 38]];
    const U_ = c => cl.forEach(([cx, cy, r]) => { c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, 7); });
    shp(U_, null, 5.2);                                         // viền ngoài (nét trong bị phủ)
    shp(U_, c1, 0);
    clipped(U_, () => { ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(36, -40, 90, 70, 0, 0, 7); ctx.fill(); });
    shp(c => { c.moveTo(-30, -110); c.quadraticCurveTo(-10, -126, 14, -112); }, null, 2); });
}
const S01 = { t0: 0.0, t1: 1.55, draw(t) {
  CAM.hold(1.0);                                              // máy YÊN như khung mẫu
  const g = ctx.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, '#6f6a96'); g.addColorStop(0.6, '#c98f86'); g.addColorStop(1, '#e8b08a');
  ctx.fillStyle = g; ctx.fillRect(-40, -40, 1360, 420);          // trời chiều như khung mẫu (chỉ trời chuyển màu)
  [[200, 90, 1.0], [560, 120, 0.7], [1000, 60, 0.9]].forEach(([x, y, s]) => at(x, y, 0, s, () => shp(c => { c.moveTo(-90, 10); c.quadraticCurveTo(-70, -16, -36, -12); c.quadraticCurveTo(-10, -36, 26, -22); c.quadraticCurveTo(60, -30, 80, -4); c.quadraticCurveTo(96, 8, 80, 12); c.lineTo(-86, 12); c.closePath(); }, '#d69a90', 2.4)));
  for (let i = 0; i < 14; i++) { const r = rng(5 + i); ell(r() * 1280, r() * 160, 1.6, 1.6, '#f4efe6'); }
  ctx.fillStyle = '#5d5a78'; ctx.beginPath(); ctx.moveTo(-40, 380); ctx.quadraticCurveTo(300, 330, 640, 360); ctx.quadraticCurveTo(980, 330, 1320, 370); ctx.lineTo(1320, 420); ctx.lineTo(-40, 420); ctx.fill();
  ctx.fillStyle = '#5f6f4a'; ctx.fillRect(-60, 416, 1400, 96);   // v1.1: lấp dải hở (trước đây lộ nền trắng hai bên, soat_mep.py bắt được)
  // toà trụ sở phối cảnh nhẹ: mái răng cưa + 2 tầng kính sáng đèn
  poly([[170, 300], [1110, 270], [1160, 330], [130, 360]], '#cfcdc6', 2.6);
  for (let i = 0; i < 16; i++) { const x0 = lerp(190, 1090, i / 16), x1 = lerp(190, 1090, (i + 1) / 16), y0 = lerp(300, 272, i / 16), y1 = lerp(300, 272, (i + 1) / 16); poly([[x0 + 6, y0 + 8], [x1 - 6, y1 + 8], [(x0 + x1) / 2, (y0 + y1) / 2 + 44]], '#5f6f86', 1.8); }
  poly([[140, 360], [1150, 330], [1150, 470], [140, 486]], '#3e4f6e', 2.6);
  const r = rng(44); for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const x = 160 + i * 37.5, y = lerp(370, 342, i / 26) + row * 40; poly([[x, y], [x + 28, y - 1], [x + 28, y + 26], [x, y + 27]], r() < 0.62 ? '#e8cf86' : '#55688a', 1.4); }
  poly([[560, 380], [740, 375], [740, 480], [560, 482]], '#2c3a54', 2.6); poly([[586, 404], [714, 401], [714, 480], [586, 482]], '#f0d898', 2.2); line([[650, 402], [650, 481]], 2.2);
  poly([[548, 380], [752, 374], [760, 362], [540, 368]], '#d9d6cc', 2.4);
  ctx.fillStyle = 'rgba(255,236,170,0.16)'; ctx.beginPath(); ctx.moveTo(586, 482); ctx.lineTo(714, 480); ctx.lineTo(790, 560); ctx.lineTo(520, 562); ctx.fill();
  [[612, 470], [672, 468]].forEach(([x, y]) => drawChar(P(GUEST, { x, y, s: 0.09, legs: true, shadow: false, arms: [] })));
  // biển đá trước toà + cây + cột đèn
  poly([[30, 400], [330, 396], [330, 480], [30, 484]], '#e9e6dc', 2.8); poly([[22, 484], [338, 480], [338, 494], [22, 498]], '#9a978e', 2.4);
  storeSign(180, 440, 250, true);
  a_tree(70, 410, 1.0); a_tree(1210, 400, 1.1); a_tree(1050, 420, 0.8, '#58764a', '#45603a'); a_tree(-10, 470, 1.2);
  [470, 860].forEach(x => { line([[x, 500], [x, 390]], 4); line([[x, 390], [x + 26, 386]], 4); ell(x + 28, 390, 9, 5, '#f3e3a0', 2); });
  // bãi xe + xe
  ctx.fillStyle = '#4a4c52'; ctx.fillRect(-40, 496, 1360, 260); line([[-40, 496], [1320, 496]], 2.6);
  ctx.fillStyle = '#6a8a58'; ctx.fillRect(-40, 486, 1360, 12);
  for (let i = 0; i < 10; i++) line([[60 + i * 130, 520], [20 + i * 130, 600]], 2, '#8a8c90');
  a_car(120, 560, 0.95, '#8a94a4'); a_car(860, 556, 0.95, '#a8443f', -1); a_car(1060, 560, 0.9, '#d8d4c8');
  a_car(lerp(230, 330, t / 1.55), 640, 1.05, '#4f6b52');      // xe chạy ngang (vật chuyển động)
  ctx.fillStyle = 'rgba(255,240,190,0.12)'; ctx.beginPath(); ctx.moveTo(lerp(230, 330, t / 1.55) + 100, 620); ctx.lineTo(lerp(230, 330, t / 1.55) + 300, 600); ctx.lineTo(lerp(230, 330, t / 1.55) + 300, 650); ctx.fill();
  a_tree(1240, 760, 1.3, '#4f6c42', '#3e5634'); a_tree(-30, 780, 1.2, '#4f6c42', '#3e5634');
  typeOn('Dallas, 2000', 34, 70, 0.2, 56, 18);
} };

// ---------- S02 (1.55–5.25): 2 nhà sáng lập đi tới — cắt ngang gối, đầu sát mép trên (chép AKrjI9 54.0) ----------
const S02 = { t0: 1.55, t1: 5.25, draw(t) {
  CAM.zoom(t, 1.0, 0.01, 640, 360);                           // phóng chậm 1 %/s
  // nền: mặt tiền gạch ấm của trụ sở + cửa vòm gỗ có đèn, dải cỏ ô liu, vỉa hè chạy chéo (gạch: mẫu 1GowFT 108.5 #a54e47; cỏ/đường: AKrjI9 54.0 #737d50 / #4b4f53)
  ctx.fillStyle = '#8f4a3e'; ctx.fillRect(-60, -60, 1400, 840);
  for (let r = 0; r < 14; r++) { const y = -40 + r * 32; line([[-60, y], [1340, y - 6]], 1.6, '#74392f'); for (let c = 0; c < 18; c++) { const x = -60 + c * 84 + (r % 2) * 42; line([[x, y - (x + 60) * 0.0043], [x, y + 32 - (x + 60) * 0.0043]], 1.4, '#74392f'); } }
  [[-40, 60], [240, 40], [560, 30]].forEach(([x, y]) => { shp(c => rrect(c, x, y, 150, 200, 6), '#e9e1cf', 3); shp(c => rrect(c, x + 12, y + 12, 126, 176, 4), '#9fb7c2', 2.4); line([[x + 75, y + 12], [x + 75, y + 188]], 6, '#e9e1cf'); line([[x + 12, y + 100], [x + 138, y + 100]], 6, '#e9e1cf'); });
  // cửa vòm
  shp(c => { c.moveTo(900, 420); c.lineTo(900, 170); c.arc(1050, 170, 150, Math.PI, 0); c.lineTo(1200, 420); c.closePath(); }, '#d9cdb4', 3.2);
  shp(c => { c.moveTo(930, 420); c.lineTo(930, 180); c.arc(1050, 180, 120, Math.PI, 0); c.lineTo(1170, 420); c.closePath(); }, '#5a3a2a', 3);
  line([[1050, 64], [1050, 420]], 3); [1020, 1080].forEach(x => ell(x, 300, 6, 6, '#d9b052', 2));
  shp(c => rrect(c, 960, 18, 180, 40, 6), '#2f5f9f', 2.6); label('LOBBY', 1050, 39, 26, '#f2c94c');
  [870, 1230].forEach(x => { line([[x, 230], [x, 200]], 3); shp(c => rrect(c, x - 14, 200, 28, 40, 6), '#f0d898', 2.6); });
  // dải cỏ + vỉa hè chéo
  poly([[-60, 420], [1340, 400], [1340, 440], [-60, 470]], '#737d50', 2.6);
  for (let k = 0; k < 9; k++) shp(c => { const x = -20 + k * 160; c.arc(x, 432 - k * 3, 30, Math.PI, 0); }, '#5f6a40', 2.2);
  ctx.fillStyle = '#7a756b'; ctx.beginPath(); ctx.moveTo(-60, 470); ctx.lineTo(1340, 440); ctx.lineTo(1340, 800); ctx.lineTo(-60, 800); ctx.fill(); line([[-60, 470], [1340, 440]], 3);
  for (let k = 0; k < 9; k++) line([[k * 170 - 120, 800], [k * 170 + 40, 466 - k * 3]], 1.8, '#6a655c');
  plant(1260, 470, 0.9);
  const tt = q(t), wk = tt < 1.6, dx = wk ? lerp(-560, 0, tt / 1.6) : 0;
  const lift = on(t, 3.2);  // "one offer" → giơ hồ sơ
  const f2 = P(F2, { x: 330 + dx, y: 860, s: 1.32, facing: 1, look: tt >= 2.0 ? 0.7 : 0.3, walk: wk ? tt : undefined,
    mouth: tt >= 2.3 ? 'smile' : 'line', eyes: blink(t, 2.9) || 'open', brows: tt >= 2.3 ? 'raised' : null,
    arms: [{ from: SH_L, a: 104, L: 200, b: -0.2 }, { from: SH_R, a: 82, L: 200, b: 0.16, hold: () => a_suitcase(80) }] });
  const f1 = P(F1, { x: 780 + dx, y: 870, s: 1.36, facing: tt >= 2.0 ? -1 : 1, look: tt >= 2.0 ? 0.7 : 0.3, walk: wk ? tt + 0.3 : undefined,
    mouth: tt >= 2.0 ? (lift ? 'D' : 'seed') : 'line', eyes: lift ? 'happy' : 'open',
    arms: [{ from: SH_L, a: lift ? 200 : 100, L: 190, b: lift ? 0.22 : -0.2, front: lift, hold: lift ? () => a_folder('OFFER', 96, -0.15) : null }, { from: SH_R, a: 80, L: 196, b: 0.2 }] });
  drawChar(f2); drawChar(f1);
} };


// ---------- S03 (5.25–8.85): phòng họp — qua vai "gã khổng lồ", nhà sáng lập chào bán (theo 1GowFT 502.0 / 234.0) ----------
const S03 = { t0: 5.25, t1: 8.85, draw(t) {
  CAM.zoom(t, 1.06, 0.008, 700, 360);                         // phóng rất chậm
  // tường + cửa kính phố cao tầng
  ctx.fillStyle = '#5b524b'; ctx.fillRect(-60, -60, 1400, 840);
  poly([[640, -60], [1340, -60], [1340, 420], [640, 420]], '#2f3a4c', 2.6);
  [[680, 140, 120, 280], [820, 200, 90, 220], [930, 100, 130, 320], [1080, 180, 110, 240], [1200, 120, 140, 300]].forEach(([x, y, w, h], i) => a_tower(x, 420, w, h - 20, '#47536a', '#3c465a', '#38435a', 20 + i));
  [800, 990, 1180].forEach(x => poly([[x, -60], [x + 14, -60], [x + 14, 420], [x, 420]], '#2a2c30', 2.2));
  poly([[620, 420], [1340, 420], [1340, 436], [620, 436]], '#2a2c30', 2.4);
  frame(330, 150, 150, 110, (w, h) => { ctx.fillStyle = '#c9d8c4'; ctx.fillRect(-w / 2, -h / 2, w, h); poly([[-w / 2, h / 2], [-10, -10], [20, 10], [w / 2, -20], [w / 2, h / 2]], '#8aa07e', 1.8); });
  // 2 nhà sáng lập ngồi sau bàn (phía xa)
  chairBack(790, 470, 170, 250); chairBack(1040, 470, 170, 250);
  const said1 = GT >= 5.6 && GT < 6.95, said2 = GT >= 7.36 && GT < 8.58;
  const f2 = P(F2, { x: 1040, y: 700, s: 0.86, facing: -1, look: 0.5, legs: false, mouth: 'line', eyes: blink(t, 1.6) || 'open',
    arms: [{ from: SH_L, a: 100, L: 150, b: -0.2 }, { from: SH_R, a: 80, L: 150, b: 0.2 }] });
  const slide = E.inOut(seg(q(t), 2.15, 2.75));
  const f1 = P(F1, { x: 790, y: 700, s: 0.88, facing: -1, look: 0.6, legs: false, mouth: lip('01', 'smile'),
    brows: said2 ? 'raised' : null,
    arms: [{ from: SH_L, a: 100, L: 150, b: -0.2 }, { from: SH_L, to: [lerp(-120, -260, slide), lerp(-150, -120, slide)], b: -0.12, front: true, dai: true }] });   // v1.6: tay đẩy hồ sơ 1,22 thân, phần lớn khuất sau bàn → dai: true (cố ý, sách 5.1.8)
  drawChar(f2); drawChar(f1);
  // bàn họp chéo (gỗ trầm) che nửa dưới
  poly([[260, 470], [1340, 430], [1340, 760], [560, 760]], '#8f5a3c', 3);
  for (let i = 1; i < 5; i++) line([[260 + i * 70, 470 + i * 52], [1340, 430 + i * 66]], 1.6, '#7a4c33');
  poly([[560, 760], [1340, 760], [1340, 800], [560, 800]], '#6e4329', 3);
  // tập hồ sơ đỏ trượt về phía gã khổng lồ
  at(lerp(690, 560, slide), lerp(470, 500, slide), -0.22, 1, () => { shp(c => rrect(c, -46, -30, 92, 60, 4), '#c4423b', 2.6); label('$50M', 0, 2, 22, '#f4efe6'); });
  mug(1150, 520, '#e9e6dd', 0.9); paperStack(960, 520, 3, 0.8);
  // gáy gã khổng lồ tiền cảnh trái (nhìn từ sau)
  chairBack(250, 800, 300, 420, '#34363a');
  drawChar(P(BOSS, { x: 250, y: 990, s: 1.25, facing: 1, back: true, legs: false, shadow: false, arms: [] }));
  if (said1) sayText(['Buy our little', 'company.'], 330, 96, 'left', [660, 150, 700, 196]);
  if (said2) sayText(['Fifty million', 'dollars.'], 330, 96, 'left', [660, 150, 700, 196]);
} };

// ---------- S04 (8.85–12.60): gã khổng lồ sau bàn chéo, sếp phụ đứng cạnh, nhà sáng lập tiền cảnh bị mép phải cắt (chép AKrjI9 46.0–46.5) ----------
const S04 = { t0: 8.85, t1: 12.6, draw(t) {
  CAM.ease(t, [[0, 1.0, 640, 360], [2.6, 1.0, 640, 360], [2.9, 1.1, 560, 330], [4, 1.1, 560, 330]]); // giữ → đẩy nhanh vào sếp lúc bật cười → giữ
  ctx.fillStyle = '#bead97'; ctx.fillRect(-60, -60, 1400, 840);
  // cửa sổ ô lớn khung gỗ (như khung mẫu), lệch trái
  poly([[-40, -40], [780, -40], [780, 420], [-40, 440]], '#5a4232', 3);
  [[-20, -20], [260, -20], [520, -20]].forEach(([x, y], i) => { poly([[x, y], [x + 240, y], [x + 240, 410 - i * 6], [x, 414 - i * 6]], '#b8d2e7', 2.6); line([[x, 190], [x + 240, 188]], 10, '#5a4232'); });
  frame(1000, 150, 150, 120, (w, h) => { ctx.fillStyle = '#d9cfa8'; ctx.fillRect(-w / 2, -h / 2, w, h); vhs(0, 0, 70, -0.1); });
  plant(1180, 470, 1.1);
  const hold = GT >= 11.2, burst = GT >= 12.12;
  // sếp phụ đứng sau, cạnh cửa sổ
  drawChar(P(EXEC, { x: 860, y: 760, s: 1.0, facing: -1, look: GT >= 10.4 ? 0.8 : 0.3, legs: false, blush: hold,
    mouth: burst ? 'D' : 'press', eyes: burst ? 'happy' : (blink(t, 0.9) || 'open'),
    arms: [{ from: SH_L, a: 112, L: 170, b: -0.2 }, { from: SH_R, a: 78, L: 170, b: 0.2 }] }));
  // gã khổng lồ ngồi sau bàn
  chairBack(420, 470, 260, 330, '#3a3b3e');
  const offer = on(t, 1.45); // "across the table" → tờ chào bán đặt lên bàn
  drawChar(P(BOSS, { x: 420, y: 800, s: 1.2, facing: 1, look: 0.45, legs: false, blush: hold, stache: true,
    mouth: burst ? 'D' : 'press', eyes: burst ? 'squeeze' : (hold ? 'half' : 'open'), brows: hold && !burst ? 'worried' : null,
    arms: [{ from: SH_L, a: 112, L: 190, b: -0.18 }, { from: SH_R, to: [120, -250], b: -0.2, front: true }] }));
  // bàn gỗ xoay chéo ~18° (mặt + hông), choán 1/3 dưới
  poly([[-60, 600], [860, 500], [980, 580], [-60, 720]], '#5a3f33', 3.2);
  poly([[-60, 720], [980, 580], [980, 650], [-60, 800]], '#403029', 3.2);
  line([[60, 640], [760, 560]], 1.8, '#583a28'); line([[120, 680], [880, 590]], 1.8, '#583a28');
  // lịch để bàn + biển tên chéo (vật kể chuyện như khung mẫu)
  at(150, 640, -0.12, 1, () => { poly([[-82, 0], [82, 0], [64, -120], [-64, -120]], '#ece6c8', 3); for (let i = 0; i < 7; i++) ell(-48 + i * 16, -122, 5, 7, null, 2); label('2000', 0, -56, 56); });
  at(640, 566, -0.1, 1, () => { poly([[-120, 0], [120, 0], [100, -48], [-100, -48]], '#d9b052', 3); label('CHAIRMAN', 0, -23, 30); });
  if (offer) at(lerp(560, 420, E.out(seg(q(t), 1.45, 1.75))), 610, -0.14, 1, () => { poly([[-66, -40], [66, -46], [72, 36], [-60, 42]], '#f2f0e8', 2.6); label('OFFER', 3, -18, 22); label('$50,000,000', 4, 12, 20, '#a8443f'); });
  // nhà sáng lập tiền cảnh, mép phải cắt, quay 3/4 sau nhìn sếp
  drawChar(P(F1, { x: 1170, y: 1010, s: 1.55, facing: -1, back: true, legs: false, shadow: false, sweat: burst, arms: [] }));
} };

// ---------- S05 (12.60–15.15): thẻ đen chữ hiện theo lời (theo eS1zZK 22.5) ----------
const S05 = { t0: 12.6, t1: 15.15, noTone: true, draw(t) {
  blackCard([['Ten', 13.08], ['years', 13.42], ['later,', 13.72], ['the', 14.10], ['giant', 14.18], ['was', 14.44], ['bankrupt.', 14.62]], 640, 372, 50);
} };

// ---------- S06 (15.15–17.70): 2 nhà sáng lập cận ngang ngực, quay 3/4 vào nhau, tờ NETFLIX dán tường + nhãn tên (chép 1GowFT 108.5 / 226.5 + PJ4QiF 1.0) ----------
const S06 = { t0: 15.15, t1: 17.7, draw(t) {
  CAM.zoom(t, 1.0, 0.006, 640, 360);                          // phóng rất chậm
  ctx.fillStyle = '#a54e47'; ctx.fillRect(-60, -60, 1400, 840);   // tường đỏ gạch (mẫu máy từ 1GowFT 108.5)
  poly([[1000, -60], [1340, -60], [1340, 800], [1000, 800]], '#e8d5ba', 2.6); // cột tường kem
  [[60, 300], [380, 360]].forEach(([x, y]) => shp(c => rrect(c, x, y, 170, 70, 3), null, 2.4, '#8f413b'));
  poly([[-60, 500], [1000, 462], [1000, 800], [-60, 800]], '#88343e', 2.6);  // ván ốp chân tường đỏ sẫm, chạy chéo
  poly([[-60, 492], [1000, 454], [1000, 470], [-60, 508]], '#c4555f', 2.4);
  for (let k = 0; k < 12; k++) line([[k * 90 - 40, 506 - k * 3.2], [k * 90 - 52, 800]], 2, '#6f2a31');
  // cửa sổ góc phải bị mép cắt
  poly([[1080, -40], [1340, -40], [1340, 330], [1080, 340]], '#f2efe6', 3); poly([[1100, -20], [1340, -20], [1340, 314], [1100, 322]], '#bcd6e2', 2.6); line([[1100, 150], [1340, 146]], 9, '#f2efe6');
  // tờ giấy viết tay NETFLIX dán băng keo
  at(560, 82, -0.04, 1, () => { poly([[-120, -46], [120, -50], [124, 46], [-116, 50]], '#fbfaf5', 2.8); envelope(-40, 2, 92, -0.08, ''); label('→', 34, 2, 40, '#2a2420'); ell(84, 0, 26, 26, '#2a2420', 2.4); poly([[76, -12], [76, 12], [96, 0]], '#f4efe6', 0); [[-112, -44], [112, -48]].forEach(([x, y]) => poly([[x - 16, y - 9], [x + 16, y - 9], [x + 16, y + 9], [x - 16, y + 9]], 'rgba(232,222,170,0.9)', 0)); });
  // thùng các-tông chồng sau lưng (vật kể chuyện: đĩa chờ gửi)
  [[1180, 520, 220, 150], [1210, 380, 170, 130]].forEach(([x, y, w, h]) => { poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], '#c79a6a', 2.8); line([[x - w / 2, y - h + 26], [x + w / 2, y - h + 26]], 2.2, '#9a7346'); line([[x, y - h], [x, y - h + 26]], 2.2, '#9a7346'); });
  label('DVDs', 1180, 470, 34);
  const tt = q(t), up = on(t, 0.35), yay = GT >= 16.92;
  // F2 trái, quay 3/4 sang phải, mép dưới cắt ngang ngực
  drawChar(P(F2, { x: 330, y: 1160, s: 1.7, facing: 1, look: 0.8, legs: false, shadow: false,
    mouth: yay ? 'D' : (tt >= 0.9 ? 'o' : 'line'), eyes: yay ? 'happy' : (blink(t, 0.6) || 'open'), brows: tt >= 0.9 && !yay ? 'raised' : null,
    arms: [{ from: SH_R, a: 70, L: 200, b: 0.2 }] }));
  // F1 phải, quay 3/4 sang trái, giơ phong bì đỏ lên giữa 2 người
  drawChar(P(F1, { x: 920, y: 1130, s: 1.8, facing: -1, look: 0.8, legs: false, shadow: false,
    mouth: yay ? 'D' : 'smile', eyes: yay ? 'happy' : 'open',
    arms: [{ from: SH_L, to: up ? [-150, -390] : [-110, -200], b: up ? -0.25 : 0.1, front: true, hold: () => envelope(-6, -4, 74, -0.18) }] }));
  // nhãn tên chỉ vào NGƯỜI (tsZIyy 26.0): 2 mũi tên tới 2 nhà sáng lập
  nameTag('Netflix', 548, 196, 16.92, 590, 206, 500, 250);
  nameTag('', 548, 196, 16.92, 690, 182, 735, 140);
} };

// ---------- S07 (17.70–20.00): đứng giữa vòng sáng, đường giá trị xanh vọt lên (theo 1GowFT 24.5 / 25.5) ----------
const S07 = { t0: 17.7, t1: 20.0, draw(t) {
  CAM.zoom(t, 1.0, 0.015, 640, 360);                          // phóng chậm 1,5 %/s
  ctx.fillStyle = '#3e4553'; ctx.fillRect(-80, -80, 1440, 880);
  ell(640, 360, 560, 250, '#4a5262'); ell(640, 380, 360, 160, '#565f70');   // vòng sáng phẳng mép cứng
  const f1 = P(F1, { x: 640, y: 640, s: 0.86, facing: 1, look: 0, mouth: GT >= 18.9 ? 'smile' : 'line', eyes: blink(t, 0.5) || 'open', shadowCol: 'rgba(20,22,28,0.35)',
    arms: [{ from: SH_L, to: [-50, -215], b: 1.05 }, { from: SH_R, to: [50, -215], b: -1.05 }] }); // tay vòng ra sau lưng (như khung mẫu)
  drawChar(f1);
  // đường giá trị: zigzag vẽ dần từ 18.1 đến 19.8
  const pts = [[150, 690], [260, 600], [330, 640], [430, 520], [500, 560], [610, 430], [700, 470], [820, 330], [900, 360], [1010, 220], [1090, 240], [1200, 90]];
  const u = clamp((GT - 18.1) / 1.7); if (u > 0) {
    const n = u * (pts.length - 1), k = Math.floor(n), fr = n - k, pp = pts.slice(0, k + 1);
    if (k < pts.length - 1) pp.push([lerp(pts[k][0], pts[k + 1][0], fr), lerp(pts[k][1], pts[k + 1][1], fr)]);
    line(pp, 9, '#1d2a18'); line(pp, 6, '#6aaa3c');
  }
} };
