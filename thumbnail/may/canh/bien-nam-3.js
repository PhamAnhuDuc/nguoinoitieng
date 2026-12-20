// T3 ↔ chép khuôn thumbnail kênh mẫu 1GowFTjbUnk (THẮNG ×6,78, đời mới):
// thành phố đêm xanh két nhìn từ dưới lên, cao ốc nghiêng vào giữa, mép nhà sáng xanh ngọc ·
// ô biểu tượng vuông bên trái + tên to bên phải ở dải trên · 6 dây đỏ cong từ sau chữ xuống 6 biển neon đỏ hồng trên nóc nhà ·
// người chính chính giữa (tâm đầu ~640,390, đường kính ~330), cười nhe răng, lông mày gian, 2 tay que dang ngang ôm cả thành phố.
// BÌA 3 — chép KHUÔN t3.js, đổi nội dung sang "Bong bóng Biển Nam 1720": người môi giới ôm cả thành phố;
// 6 biển neon tự vẽ: tờ cổ phần, con tàu, đồng xu, ngôi nhà, ĐÃ BÁN, CỔ PHẦN (không logo thật).
function t3Tower(pts, o = {}) { // pts: đa giác mặt nhà; o.win: [x0,y0,x1,y1,cols,rows]
  const sh = c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); };
  thShape(sh, o.fill || thLG(0, 100, 0, 720, [[0, '#1f3b40'], [1, '#132629']]), 3.2, '#071012');
  if (o.win) { const [x0, y0, x1, y1, c0, r0] = o.win, cols = c0 * 2, rows = r0 * 2; const R = rng(o.seed || 1);
    clipped(sh, () => { for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = lerp(x0, x1, i / cols), y = lerp(y0, y1, j / rows); ctx.fillStyle = R() < 0.06 ? 'rgba(90,220,205,0.22)' : 'rgba(5,15,18,0.6)'; ctx.fillRect(x + 3, y + 3, (x1 - x0) / cols - 6, (y1 - y0) / rows - 7); } }); }
  if (o.rim) { ctx.save(); ctx.shadowColor = '#3fe0cc'; ctx.shadowBlur = 10; thStroke(c => { c.moveTo(o.rim[0][0], o.rim[0][1]); o.rim.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 4, '#49d6c4'); ctx.restore(); }
}
function t3Neon(x, y, kind, s = 1) { // biển neon đỏ hồng phát sáng, gắn trên một ô biển tối viền xanh ngọc (như tấm thắng đã học)
  at(x, y, 0, s, () => {
    const isTxt = kind === 'sold' || kind === 'bulbs', bw = isTxt ? 88 : 62;
    thShape(c => rrect(c, -bw, -56, 2 * bw, 112, 6), 'rgba(12,30,33,0.92)', 3, '#071012');
    ctx.save(); ctx.shadowColor = '#3fe0cc'; ctx.shadowBlur = 8; thStroke(c => { c.moveTo(-bw, -50); c.lineTo(-bw, -56); c.lineTo(bw, -56); c.lineTo(bw, -40); }, 3, '#49d6c4'); ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(255,60,90,0.95)'; ctx.shadowBlur = 22; ctx.strokeStyle = '#ff9aa8'; ctx.fillStyle = '#ff9aa8'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      if (kind === 'tulip') { ctx.rect(-32, -34, 64, 54); ctx.moveTo(-22, -20); ctx.lineTo(14, -20); ctx.moveTo(-22, -8); ctx.lineTo(14, -8); ctx.moveTo(-22, 4); ctx.lineTo(4, 4); ctx.moveTo(30, 28); ctx.arc(20, 28, 10, 0, 7); }
      else if (kind === 'bulb') { ctx.moveTo(-34, 16); ctx.lineTo(34, 16); ctx.lineTo(24, 38); ctx.lineTo(-24, 38); ctx.closePath(); ctx.moveTo(0, 16); ctx.lineTo(0, -42); ctx.moveTo(-2, -38); ctx.lineTo(-24, 10); ctx.lineTo(-2, 10); ctx.moveTo(2, -30); ctx.lineTo(22, 10); ctx.lineTo(2, 10); }
      else if (kind === 'coin') { ctx.arc(0, 0, 40, 0, 7); ctx.moveTo(27, 0); ctx.arc(0, 0, 27, 0, 7); ctx.moveTo(10, -16); ctx.quadraticCurveTo(2, -22, -2, -10); ctx.lineTo(-7, 14); ctx.quadraticCurveTo(-10, 21, -16, 17); ctx.moveTo(-12, -2); ctx.lineTo(8, -2); }
      else if (kind === 'house') { ctx.moveTo(-34, 42); ctx.lineTo(-34, -4); ctx.lineTo(-22, -4); ctx.lineTo(-22, -18); ctx.lineTo(-10, -18); ctx.lineTo(-10, -32); ctx.lineTo(10, -32); ctx.lineTo(10, -18); ctx.lineTo(22, -18); ctx.lineTo(22, -4); ctx.lineTo(34, -4); ctx.lineTo(34, 42); ctx.closePath(); ctx.rect(-8, 18, 16, 24); ctx.rect(-6, -16, 12, 12); }
      ctx.stroke();
      if (isTxt) { const tx = kind === 'sold' ? 'ĐÃ BÁN' : 'CỔ PHẦN'; ctx.font = `800 ${kind === 'sold' ? 34 : 30}px Mont`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeText(tx, 0, 0); ctx.fillText(tx, 0, 0); }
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

function VE() {
  TH.light = 1;
  // trời đêm xanh két, sáng nhẹ sau đầu
  ctx.fillStyle = thLG(0, 0, 0, 720, [[0, '#0f1a1d'], [0.5, '#1d3337'], [1, '#162a2d']]); ctx.fillRect(0, 0, 1280, 720);
  thSoft(() => thFill(c => c.ellipse(640, 420, 380, 300, 0, 0, 7), 'rgba(80,140,135,0.45)'), 60);
  // nhà xa mờ
  thSoft(() => { const R = rng(3); for (let i = 0; i < 10; i++) { const x = 300 + i * 70, h = 160 + R() * 160; ctx.fillStyle = '#1b3236'; ctx.fillRect(x, 520 - h, 60, h + 200); } }, 3);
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
  const signs = [[100, 330, 'tulip', 1.45], [255, 500, 'bulb', 1.2], [380, 470, 'coin', 1.05], [905, 450, 'house', 1.0], [1030, 560, 'sold', 1.0], [1180, 255, 'bulbs', 1.05]];
  const tops = [[170, 70], [330, 80], [470, 70], [800, 70], [950, 80], [1110, 70]];
  ctx.save(); ctx.shadowColor = 'rgba(255,40,70,0.7)'; ctx.shadowBlur = 10;
  signs.forEach(([x, y], i) => { const [tx, ty] = tops[i]; thStroke(c => { c.moveTo(tx, ty); c.bezierCurveTo(tx + (x - tx) * 0.1, ty - 60, x + (tx - x) * 0.05, y - 260, x, y - 40); }, 6, '#e3263b'); });
  ctx.restore();
  signs.forEach(([x, y, k, s]) => t3Neon(x, y, k, s));
  // người chính: "vua hoa tulip", cười nhe răng, tay dang ngang
  thChar(P(BOSS, {
    x: 640, y: 1150, s: 1.5, tw: 1.3, facing: 1, look: 0.04,
    th: { eyes: 'dot', brows: 'sly', mouth: 'grin', wr: 3, bags: true, fk: 1.35, my: 0.56 },
    skinC: ['#e0c2a0', '#c2a27e'], skinDeep: 'rgba(30,60,60,0.45)', folds: true, cloth: ['#2b2f36', '#1c1f24', '#3b4048'], tie: '#d4a83a',
    rim: 'rgba(90,230,210,0.55)', rimA0: -1.2, rimA1: 0.3,
    arms: [{ from: SH_L, to: [-345, -335], b: -0.16 }, { from: SH_R, to: [345, -335], b: 0.16 }],
  }));
  thVignette(0.45, 0.4);
  thTopShade(0.5, 180);
  thTitle('BONG BÓNG BIỂN NAM', 640, 127, 160, 1200, { glowBlur: 26 });
}

function t3Q(q, u, v) { const a = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], b = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }
function t3QP(q, u0, v0, u1, v1) { const p = [t3Q(q, u0, v0), t3Q(q, u1, v0), t3Q(q, u1, v1), t3Q(q, u0, v1)]; return c => { c.moveTo(p[0][0], p[0][1]); p.slice(1).forEach(x => c.lineTo(x[0], x[1])); c.closePath(); }; }
function t3Box(F, S, cols, rows, seed) {
  const R = rng(seed), poly4 = q => c => { c.moveTo(q[0][0], q[0][1]); q.slice(1).forEach(x => c.lineTo(x[0], x[1])); c.closePath(); };
  thShape(poly4(S), thLG(0, 100, 0, 720, [[0, '#132a2e'], [1, '#0b191c']]), 4, '#050c0e');
  // đầu hồi bậc thang kiểu nhà phố cổ ven kênh, mọc trên mép trên mặt trước
  const GB = [[0, 0], [0, 0.12], [0.12, 0.12], [0.12, 0.26], [0.24, 0.26], [0.24, 0.4], [0.36, 0.4], [0.36, 0.52], [0.64, 0.52], [0.64, 0.4], [0.76, 0.4], [0.76, 0.26], [0.88, 0.26], [0.88, 0.12], [1, 0.12], [1, 0]];
  const gw = Math.hypot(F[1][0] - F[0][0], F[1][1] - F[0][1]) * 0.8, gp = GB.map(([u, h]) => [lerp(F[0][0], F[1][0], u), lerp(F[0][1], F[1][1], u) - h * gw]);
  thShape(c => { c.moveTo(gp[0][0], gp[0][1]); gp.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); }, '#24474c', 4, '#050c0e');
  { const m = [lerp(F[0][0], F[1][0], 0.5), lerp(F[0][1], F[1][1], 0.5) - 0.3 * gw]; thShape(c => c.arc(m[0], m[1], gw * 0.07, 0, 7), R() < 0.5 ? '#4fb8aa' : '#0e1f22', 2.2, '#050c0e'); }
  thShape(poly4(F), thLG(0, 100, 0, 720, [[0, '#24474c'], [1, '#14292c']]), 4, '#050c0e');
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u0 = 0.06 + i * 0.9 / cols, v0 = 0.05 + j * 0.92 / rows, lit = R() < 0.07;
    thShape(t3QP(F, u0, v0, u0 + 0.9 / cols * 0.72, v0 + 0.92 / rows * 0.66), lit ? '#4fb8aa' : '#0e1f22', 2.2, '#050c0e');
  }
  for (let j = 0; j < rows; j++) { const v0 = 0.05 + j * 0.92 / rows; thShape(t3QP(S, 0.2, v0, 0.8, v0 + 0.92 / rows * 0.6), '#081416', 1.8, '#050c0e'); }
  // cạnh sáng: cạnh góc chung giữa 2 mặt + mép trên mặt trước
  const corner = F.find(p => S.some(q => q[0] === p[0] && q[1] === p[1]));
  ctx.save(); ctx.shadowColor = '#3fe0cc'; ctx.shadowBlur = 12;
  thStroke(c => { c.moveTo(gp[0][0], gp[0][1]); gp.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 4, '#5be3d1');
  const cb = corner === F[1] ? F[2] : F[3];
  thStroke(c => { c.moveTo(corner[0], corner[1]); c.lineTo(cb[0], cb[1]); }, 4, '#5be3d1');
  ctx.restore();
}
