// T3 ↔ chép khuôn thumbnail kênh mẫu 1GowFTjbUnk (THẮNG ×6,78, đời mới):
// thành phố đêm xanh két nhìn từ dưới lên, cao ốc nghiêng vào giữa, mép nhà sáng xanh ngọc ·
// ô biểu tượng vuông bên trái + tên to bên phải ở dải trên · 6 dây đỏ cong từ sau chữ xuống 6 biển neon đỏ hồng trên nóc nhà ·
// người chính chính giữa (tâm đầu ~640,390, đường kính ~330), cười nhe răng, lông mày gian, 2 tay que dang ngang ôm cả thành phố.
// BÌA 3 — chép KHUÔN t3.js, đổi nội dung sang "Bê bối Jensen Huang / Nvidia cuối 2026".
// CỐ Ý ĐỔI TÔNG: kênh mẫu đã có 1 bìa Nvidia "phố đêm xanh két + dây đỏ" nên bìa này chuyển sang
// KHU CÔNG SỞ xanh thép lúc rạng sáng, mái bằng (không đầu hồi bậc thang), đèn viền vàng nhạt thay xanh ngọc.
// 6 biển tự vẽ: con chip, hồ sơ, đồng đô, trụ sở, TRUY TỐ, ĐIỀU TRA (không logo thật).
function t3Tower(pts, o = {}) { // pts: đa giác mặt nhà; o.win: [x0,y0,x1,y1,cols,rows]
  const sh = c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); };
  thShape(sh, o.fill || thLG(0, 100, 0, 720, [[0, '#232b3a'], [1, '#161c26']]), 3.2, '#070a0f');
  if (o.win) { const [x0, y0, x1, y1, c0, r0] = o.win, cols = c0 * 2, rows = r0 * 2; const R = rng(o.seed || 1);
    clipped(sh, () => { for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = lerp(x0, x1, i / cols), y = lerp(y0, y1, j / rows); ctx.fillStyle = R() < 0.06 ? 'rgba(240,210,140,0.20)' : 'rgba(8,11,16,0.62)'; ctx.fillRect(x + 3, y + 3, (x1 - x0) / cols - 6, (y1 - y0) / rows - 7); } }); }
  if (o.rim) { ctx.save(); ctx.shadowColor = '#e8c877'; ctx.shadowBlur = 10; thStroke(c => { c.moveTo(o.rim[0][0], o.rim[0][1]); o.rim.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 4, '#e8c877'); ctx.restore(); }
}
function t3Neon(x, y, kind, s = 1) { // biển neon đỏ hồng phát sáng, gắn trên một ô biển tối viền xanh ngọc (như tấm thắng đã học)
  at(x, y, 0, s, () => {
    const isTxt = kind === 'sold' || kind === 'bulbs', bw = isTxt ? 88 : 62;
    thShape(c => rrect(c, -bw, -56, 2 * bw, 112, 6), 'rgba(16,20,28,0.93)', 3, '#070a0f');
    ctx.save(); ctx.shadowColor = '#e8c877'; ctx.shadowBlur = 8; thStroke(c => { c.moveTo(-bw, -50); c.lineTo(-bw, -56); c.lineTo(bw, -56); c.lineTo(bw, -40); }, 3, '#e8c877'); ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(255,60,90,0.95)'; ctx.shadowBlur = 22; ctx.strokeStyle = '#ff9aa8'; ctx.fillStyle = '#ff9aa8'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      if (kind === 'tulip') { ctx.rect(-30, -26, 60, 52); for (let i = 0; i < 3; i++) { const yy = -14 + i * 14; ctx.moveTo(-44, yy); ctx.lineTo(-30, yy); ctx.moveTo(30, yy); ctx.lineTo(44, yy); } ctx.rect(-14, -10, 28, 20); }   // CON CHIP
      else if (kind === 'bulb') { ctx.rect(-28, -38, 56, 76); for (let i = 0; i < 4; i++) { const yy = -22 + i * 15; ctx.moveTo(-16, yy); ctx.lineTo(16, yy); } }   // TẬP HỒ SƠ
      else if (kind === 'coin') { ctx.arc(0, 0, 40, 0, 7); ctx.moveTo(27, 0); ctx.arc(0, 0, 27, 0, 7); ctx.moveTo(11, -13); ctx.quadraticCurveTo(0, -22, -9, -14); ctx.quadraticCurveTo(-16, -5, -2, -1); ctx.quadraticCurveTo(14, 4, 8, 13); ctx.quadraticCurveTo(0, 21, -11, 13); ctx.moveTo(0, -23); ctx.lineTo(0, 21); }
      else if (kind === 'house') { ctx.moveTo(-38, 40); ctx.lineTo(38, 40); ctx.moveTo(-34, 40); ctx.lineTo(-34, -8); ctx.moveTo(34, 40); ctx.lineTo(34, -8); for (let i = -2; i < 3; i++) { ctx.moveTo(i * 15, 40); ctx.lineTo(i * 15, -8); } ctx.moveTo(-40, -8); ctx.lineTo(40, -8); ctx.lineTo(0, -40); ctx.closePath(); }   // TRỤ SỞ CÓ CỘT
      ctx.stroke();
      if (isTxt) { const tx = kind === 'sold' ? 'TRUY TỐ' : 'ĐIỀU TRA'; ctx.font = `800 ${kind === 'sold' ? 32 : 30}px Mont`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeText(tx, 0, 0); ctx.fillText(tx, 0, 0); }
    }
    ctx.restore();
  });
}

// ---------- đồ riêng của đề (định nghĩa tại chỗ: không được sửa thumbnail/may/thumb.js) ----------
function bnCoPhan(x, y, s = 1, o = {}) {   // tờ cổ phần: giấy kem, viền kép, mấy dòng chữ, con dấu sáp đỏ
  const w = 92 * s, h = 64 * s, lw = o.lw || 5;
  at(x, y, o.rot || 0, 1, () => {
    thShape(c => c.rect(-w / 2, -h / 2, w, h), o.col || '#f0e6c8', lw);
    thShape(c => c.rect(-w / 2 + 7 * s, -h / 2 + 7 * s, w - 14 * s, h - 14 * s), null, Math.max(1.6, 2.4 * s), 'rgba(22,20,16,0.55)');
    for (let i = 0; i < 3; i++) thStroke(c => { c.moveTo(-w / 2 + 16 * s, -h / 2 + 20 * s + i * 11 * s); c.lineTo(w / 2 - 28 * s, -h / 2 + 20 * s + i * 11 * s); }, Math.max(1.4, 2.4 * s), '#8d8464');
    thFill(c => c.arc(w / 2 - 19 * s, h / 2 - 17 * s, 9 * s, 0, 7), '#b3241f');
  });
}
function bnXu(x, y, r, o = {}) {           // đồng xu vàng
  thShape(c => c.arc(x, y, r, 0, 7), o.col || '#e3b84a', o.lw || 3);
  thShape(c => c.arc(x, y, r * 0.6, 0, 7), null, Math.max(1.4, r * 0.1), 'rgba(96,66,14,0.85)');
}

// vai riêng của đề: 4 dấu nhận ra — tóc bạc vuốt ngược · KÍNH VUÔNG gọng dày · áo khoác da đen cổ mở không ca-vát · nếp nhăn trán.
const NV_JENSEN = { skinC: SKIN.tan, hair: '#8e8e8a', hairHi: '#a8a8a3', hairStyle: 'part', cloth: ['#3a3a44', '#23232a'], outfit: 'suit', tie: false, shirt: '#17181b', glasses: true, facing: 1 };

// KÍNH VUÔNG GỌNG DÀY — dấu nhận ra số 2 của nhân vật. Vẽ qua hook `after` của thChar (chạy trong hệ toạ độ nhân vật),
// lấy đúng công thức đặt mắt của thFace nên kính luôn ôm đúng hai mắt dù đổi `look` / `facing` / `fk`.
// Gọng CHỮ NHẬT (kính của linh vật kênh mẫu là kính TRÒN + nơ đỏ) và mắt vẫn là chấm đen, không con ngươi trắng.
function nvKinhVuong(ch) {
  return function () {
    const r = NV_R * (ch.headK || 1), f = ch.facing || 1, lk = ch.look || 0, T = ch.th || {};
    const fk = T.fk || 1, ey = (T.ey !== undefined ? T.ey : 0.17) * r;
    const ex = (0.04 + 0.22 * lk) * r * f, sp = (0.29 - 0.07 * lk) * r * (1 + (fk - 1) * 0.35);
    const gw = 0.46 * r, gh = 0.30 * r, lw = 0.040 * r;
    at(0, NV_HY + (ch.headDy || 0), ch.headRot || 0, 1, () => {
      [ex - sp, ex + sp].forEach(x => {
        thShape(c => rrect(c, x - gw / 2, ey - gh / 2, gw, gh, gh * 0.26), 'rgba(226,238,246,0.16)', lw, '#15161a');
        thStroke(c => { c.moveTo(x - gw / 2 + lw, ey - gh / 2 + lw * 0.8); c.lineTo(x + gw / 2 - lw * 2.2, ey - gh / 2 + lw * 0.8); }, lw * 0.5, 'rgba(255,255,255,0.5)');
      });
      thStroke(c => { c.moveTo(ex - sp + gw / 2, ey - gh * 0.12); c.lineTo(ex + sp - gw / 2, ey - gh * 0.12); }, lw, '#15161a');
      thStroke(c => { c.moveTo(ex - sp - gw / 2, ey - gh * 0.14); c.lineTo(ex - sp - gw / 2 - 0.12 * r, ey - gh * 0.3); }, lw * 0.9, '#15161a');
      thStroke(c => { c.moveTo(ex + sp + gw / 2, ey - gh * 0.14); c.lineTo(ex + sp + gw / 2 + 0.12 * r, ey - gh * 0.3); }, lw * 0.9, '#15161a');
    });
  };
}

function VE() {
  TH.light = 1;
  // trời đêm xanh két, sáng nhẹ sau đầu
  ctx.fillStyle = thLG(0, 0, 0, 720, [[0, '#141a24'], [0.5, '#27303f'], [1, '#1d2531']]); ctx.fillRect(0, 0, 1280, 720);
  thSoft(() => thFill(c => c.ellipse(640, 420, 380, 300, 0, 0, 7), 'rgba(120,140,185,0.42)'), 60);
  // nhà xa mờ
  thSoft(() => { const R = rng(3); for (let i = 0; i < 10; i++) { const x = 300 + i * 70, h = 160 + R() * 160; ctx.fillStyle = '#232b38'; ctx.fillRect(x, 520 - h, 60, h + 200); } }, 3);
  // cao ốc gần: khối 3D nghiêng vào giữa (nhìn từ dưới lên), mặt trước + mặt bên, lưới cửa sổ có nét, cạnh sáng xanh ngọc
  [
    [[[-60, 90], [140, 150], [225, 720], [-60, 720]], [[140, 150], [185, 185], [262, 720], [225, 720]], 6, 14, 2],
    [[[175, 420], [300, 395], [318, 720], [190, 720]], [[300, 395], [338, 415], [352, 720], [318, 720]], 4, 8, 3],
    [[[300, 330], [430, 300], [452, 720], [312, 720]], [[430, 300], [470, 322], [488, 720], [452, 720]], 4, 10, 4],
    [[[830, 300], [965, 330], [952, 720], [818, 720]], [[792, 322], [830, 300], [818, 720], [782, 720]], 4, 10, 5],
    [[[955, 440], [1095, 410], [1105, 720], [948, 720]], [[915, 460], [955, 440], [948, 720], [908, 720]], 4, 7, 6],
    [[[1140, 150], [1340, 80], [1340, 720], [1060, 720]], [[1095, 185], [1140, 150], [1060, 720], [1020, 720]], 6, 14, 7],
  ].forEach(([F, S, cols, rows, sd]) => t3Box(F, S, cols, rows, sd));
  // 6 dây đỏ cong từ sau chữ xuống 6 biển neon
  const signs = [[100, 330, 'tulip', 1.45], [255, 500, 'bulb', 1.2], [380, 470, 'coin', 1.05], [905, 450, 'house', 1.0], [1030, 560, 'sold', 1.0], [1176, 300, 'bulbs', 1.0]];   // tulip→chip · bulb→hồ sơ · coin→đô · house→trụ sở · sold→TRUY TỐ · bulbs→ĐIỀU TRA
  const tops = [[170, 70], [330, 80], [470, 70], [800, 70], [950, 80], [1110, 70]];
  ctx.save(); ctx.shadowColor = 'rgba(255,40,70,0.7)'; ctx.shadowBlur = 10;
  signs.forEach(([x, y], i) => { const [tx, ty] = tops[i]; thStroke(c => { c.moveTo(tx, ty); c.bezierCurveTo(tx + (x - tx) * 0.1, ty - 60, x + (tx - x) * 0.05, y - 260, x, y - 40); }, 6, '#e3263b'); });
  ctx.restore();
  signs.forEach(([x, y, k, s]) => t3Neon(x, y, k, s));
  // người chính: "vua hoa tulip", cười nhe răng, tay dang ngang
  const JNS = P(NV_JENSEN, {
    x: 640, y: 1150, s: 1.5, tw: 1.3, facing: 1, look: 0.04,
    th: { eyes: 'dot', brows: 'sly', mouth: 'grin', wr: 3, bags: true, fk: 1.35, my: 0.56 },
    skinC: ['#e0c2a0', '#c2a27e'], skinDeep: 'rgba(26,34,52,0.45)', folds: true, cloth: ['#3a3a44', '#23232a', '#4a4a56'], tie: false, shirt: '#17181b', glasses: true,
    rim: 'rgba(235,205,140,0.5)', rimA0: -1.2, rimA1: 0.3,
    arms: [{ from: SH_L, to: [-345, -335], b: -0.16 }, { from: SH_R, to: [345, -335], b: 0.16 }],
  });
  JNS.after = nvKinhVuong(JNS);
  thChar(JNS);
  thVignette(0.45, 0.4);
  thTopShade(0.5, 180);
  thTitle('ĐẾ CHẾ CHIP AI', 640, 127, 160, 1180, { glowBlur: 26 });
}

function t3Q(q, u, v) { const a = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], b = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }
function t3QP(q, u0, v0, u1, v1) { const p = [t3Q(q, u0, v0), t3Q(q, u1, v0), t3Q(q, u1, v1), t3Q(q, u0, v1)]; return c => { c.moveTo(p[0][0], p[0][1]); p.slice(1).forEach(x => c.lineTo(x[0], x[1])); c.closePath(); }; }
function t3Box(F, S, cols, rows, seed) {
  const R = rng(seed), poly4 = q => c => { c.moveTo(q[0][0], q[0][1]); q.slice(1).forEach(x => c.lineTo(x[0], x[1])); c.closePath(); };
  thShape(poly4(S), thLG(0, 100, 0, 720, [[0, '#1b2230'], [1, '#11161f']]), 4, '#070a0f');
  // đầu hồi bậc thang kiểu nhà phố cổ ven kênh, mọc trên mép trên mặt trước
  const GB = [[0, 0], [0, 0.07], [0.06, 0.09], [0.94, 0.09], [1, 0.07], [1, 0]];   // mái bằng + gờ mái (công sở), không đầu hồi bậc thang
  const gw = Math.hypot(F[1][0] - F[0][0], F[1][1] - F[0][1]) * 0.8, gp = GB.map(([u, h]) => [lerp(F[0][0], F[1][0], u), lerp(F[0][1], F[1][1], u) - h * gw]);
  thShape(c => { c.moveTo(gp[0][0], gp[0][1]); gp.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); }, '#2c3647', 4, '#070a0f');
  { const m = [lerp(F[0][0], F[1][0], 0.5), lerp(F[0][1], F[1][1], 0.5) - 0.3 * gw]; thShape(c => c.arc(m[0], m[1], gw * 0.07, 0, 7), R() < 0.5 ? '#e3c173' : '#151b25', 2.2, '#070a0f'); }
  thShape(poly4(F), thLG(0, 100, 0, 720, [[0, '#2c3647'], [1, '#1a212c']]), 4, '#070a0f');
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u0 = 0.06 + i * 0.9 / cols, v0 = 0.05 + j * 0.92 / rows, lit = R() < 0.07;
    thShape(t3QP(F, u0, v0, u0 + 0.9 / cols * 0.72, v0 + 0.92 / rows * 0.66), lit ? '#e3c173' : '#151b25', 2.2, '#070a0f');
  }
  for (let j = 0; j < rows; j++) { const v0 = 0.05 + j * 0.92 / rows; thShape(t3QP(S, 0.2, v0, 0.8, v0 + 0.92 / rows * 0.6), '#10151d', 1.8, '#070a0f'); }
  // cạnh sáng: cạnh góc chung giữa 2 mặt + mép trên mặt trước
  const corner = F.find(p => S.some(q => q[0] === p[0] && q[1] === p[1]));
  ctx.save(); ctx.shadowColor = '#e8c877'; ctx.shadowBlur = 12;
  thStroke(c => { c.moveTo(gp[0][0], gp[0][1]); gp.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 4, '#f0d489');
  const cb = corner === F[1] ? F[2] : F[3];
  thStroke(c => { c.moveTo(corner[0], corner[1]); c.lineTo(cb[0], cb[1]); }, 4, '#f0d489');
  ctx.restore();
}
