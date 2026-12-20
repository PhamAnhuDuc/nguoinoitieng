// BÌA 1 — chép KHUÔN của thumbnail/may/canh/t1.js, đổi nội dung sang đề "Bong bóng Biển Nam 1720". Học tay nghề (không chép tấm nào):
// vật to lơ lửng sau lưng người chính, người chính khoe đồ (nhóm thắng đời mới), nền là nơi có chiều sâu 3/4, tối góc;
// khuôn chung của kênh: người nhỏ ở góc trái dưới.
// Chủ đề: người môi giới giơ tờ cổ phần khoe quầy của mình, sau lưng một BONG BÓNG khổng lồ (bên trong là cổ phần + xu) đang căng sắp vỡ. Tay que ngắn, gập, có đồ cầm ở đầu — không nét que dài vắt ngang mặt tiền.
function t1Q(q, u, v) { const a = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], b = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }
function t1QP(q, u0, v0, u1, v1) { const p = [t1Q(q, u0, v0), t1Q(q, u1, v0), t1Q(q, u1, v1), t1Q(q, u0, v1)]; return c => { c.moveTo(p[0][0], p[0][1]); p.slice(1).forEach(x => c.lineTo(x[0], x[1])); c.closePath(); }; }
function t1Line(q, u0, v0, u1, v1, lw, col) { const a = t1Q(q, u0, v0), b = t1Q(q, u1, v1); thStroke(c => { c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }, lw, col); }
// bong bóng khổng lồ: màng trong, viền ngũ sắc, vệt sáng, bên trong chậu tulip sọc lửa; vạch rung bên mép = sắp vỡ
function t1Bubble(cx, cy, R) {
  thSoft(() => thFill(c => c.arc(cx, cy + 30, R * 1.15, 0, 7), 'rgba(255,190,150,0.35)'), 40);
  thSoft(() => thFill(c => c.ellipse(cx, 640, R * 0.8, 26, 0, 0, 7), 'rgba(0,0,0,0.35)'), 10); // bóng đổ trên nền đá
  const B = c => c.arc(cx, cy, R, 0, 7);
  clipped(B, () => {
    ctx.fillStyle = thRG(cx - R * 0.25, cy - R * 0.3, R * 0.1, R * 1.05, [[0, 'rgba(235,245,255,0.10)'], [0.7, 'rgba(190,215,255,0.18)'], [1, 'rgba(160,200,255,0.42)']]); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    bnCoPhan(cx, cy - R * 0.08, 1.95, { rot: -0.09, lw: 7 });
    bnXu(cx - 72, cy + R * 0.46, 30); bnXu(cx + 6, cy + R * 0.54, 26); bnXu(cx + 78, cy + R * 0.47, 30);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    thStroke(c => c.arc(cx, cy, R - 9, -2.6, -0.4), 10, 'rgba(255,140,200,0.55)');
    thStroke(c => c.arc(cx, cy, R - 9, 0.3, 2.2), 10, 'rgba(110,230,255,0.55)');
    thStroke(c => c.arc(cx, cy, R - 20, 2.4, 3.6), 7, 'rgba(255,240,140,0.45)');
    ctx.restore();
  });
  thShape(B, null, 6, 'rgba(10,10,10,0.85)');
  thSoft(() => thFill(c => c.ellipse(cx - R * 0.48, cy - R * 0.5, R * 0.2, R * 0.09, -0.75, 0, 7), 'rgba(255,255,255,0.85)'), 2);
  thFill(c => c.arc(cx - R * 0.22, cy - R * 0.72, R * 0.045, 0, 7), 'rgba(255,255,255,0.9)');
  // vạch rung (căng sắp vỡ) ở mép trái trên
  [[-2.0, 1], [-2.3, 1.1], [-2.6, 1]].forEach(([a, k]) => { const x0 = cx + Math.cos(a) * (R + 14), y0 = cy + Math.sin(a) * (R + 14); thStroke(c => { c.moveTo(x0, y0); c.lineTo(x0 + Math.cos(a) * 30 * k, y0 + Math.sin(a) * 30 * k); }, 6); });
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
  // trời chiều tà
  ctx.fillStyle = thLG(0, 0, 0, 520, [[0, '#2c3a60'], [0.55, '#86698a'], [1, '#e6a171']]); ctx.fillRect(0, 0, 1280, 720);
  thSoft(() => { [[300, 200, 240, 16], [520, 270, 200, 12]].forEach(([x, y, w, h]) => thFill(c => c.ellipse(x, y, w, h, -0.04, 0, 7), 'rgba(255,225,200,0.25)')); }, 5);
  // dãy nhà mái bậc thang xa phía phải (sau quảng trường)
  for (let i = 0, x = 860; x < 1300; i++, x += 62) {
    const h = 70 + (i % 3) * 18, top = 545 - h;
    thShape(c => { c.moveTo(x, 560); c.lineTo(x, top); c.lineTo(x + 8, top); c.lineTo(x + 8, top - 12); c.lineTo(x + 18, top - 12); c.lineTo(x + 18, top - 24); c.lineTo(x + 44, top - 24); c.lineTo(x + 44, top - 12); c.lineTo(x + 54, top - 12); c.lineTo(x + 54, top); c.lineTo(x + 62, top); c.lineTo(x + 62, 560); c.closePath(); }, i % 2 ? '#3b3d4a' : '#34364a', 4);
    [[x + 14, top + 14], [x + 36, top + 14]].forEach(([wx, wy]) => thShape(c => c.rect(wx, wy, 12, 18), (i + wx) % 3 ? '#efc27a' : '#262838', 2.4));
  }
  // quảng trường lát đá
  thShape(c => { c.moveTo(-40, 650); c.lineTo(905, 560); c.lineTo(1300, 560); c.lineTo(1300, 740); c.lineTo(-40, 740); c.closePath(); }, thLG(0, 560, 0, 720, [[0, '#4a4650'], [1, '#26242b']]), 6);
  { const R = rng(41); ctx.globalAlpha = 0.5; for (let y = 572; y < 730; y += 10 + (y - 560) * 0.12) { const rx = 8 + (y - 560) * 0.16; for (let x = 520 + (y - 560) * -2.2 + R() * 20; x < 1300; x += rx * 2.6 + R() * 8) thShape(c => c.ellipse(x, y, rx, rx * 0.38, 0, 0, 7), null, 2.4, '#1c1a20'); } ctx.globalAlpha = 1; }
  // BONG BÓNG tulip khổng lồ sau lưng (bên phải)
  t1Bubble(1080, 318, 188);
  // CỬA HÀNG HOA nhìn chéo 3/4: mặt tiền chạy từ gần (trái, to) vào sâu (phải, nhỏ)
  const Q = [[-40, 215], [905, 360], [905, 560], [-40, 650]];
  thShape(c => { const a = Q[1], b = [Q[1][0] + 40, Q[1][1] + 6], d = [Q[2][0] + 40, Q[2][1] - 4]; c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(Q[2][0], Q[2][1]); c.closePath(); }, '#1d3a2a', 5); // mặt bên
  thShape(t1QP(Q, 0, 0, 1, 1), '#2f5a3e', 6);
  thShape(t1QP(Q, 0, 0, 1, 0.22), '#244a33', 6); // diềm mái
  for (let i = 1; i < 22; i++) t1Line(Q, i / 22, 0, i / 22, 0.22, 2.4, '#163222');
  thShape(t1QP(Q, 0, -0.05, 1, 0), '#e8c25a', 5);
  // biển chữ trên diềm (chữ viết chung, không logo)
  { const p = t1Q(Q, 0.3, 0.115); ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0.155, 0, 1, 0, 0); thShape(c => c.rect(-150, -30, 300, 60), '#f1e6c8', 5); ctx.font = '800 40px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#244a33'; ctx.fillText('BIỂN NAM', 0, 2); ctx.restore(); }
  // ô kính sáng ấm + kệ chậu tulip
  const COLS = [['#e2453c', '#a82a26'], ['#f2c43c', '#c9921f'], ['#ee7fa6', '#c24f78'], ['#f4efe6', '#d8cdb8']];
  [[0.03, 0.3], [0.37, 0.6], [0.74, 0.97]].forEach(([u0, u1], k) => {
    thShape(t1QP(Q, u0, 0.3, u1, 0.85), '#e8c27e', 6);
    for (let r = 0; r < 3; r++) {
      const v = 0.44 + r * 0.14; t1Line(Q, u0 + 0.01, v, u1 - 0.01, v, 5, '#5a3c22');
      const n = 7; for (let i = 0; i < n; i++) { const uu = u0 + 0.03 + (i + 0.5) * (u1 - u0 - 0.06) / n, p = t1Q(Q, uu, v), sc = lerp(435, 200, uu) / 435;
        bnCoPhan(p[0], p[1] - 20 * sc, 0.52 * sc, { rot: ((i % 3) - 1) * 0.06, col: COLS[(i + r + k) % 4][0], lw: 3 }); }
    }
    t1Line(Q, (u0 + u1) / 2, 0.3, (u0 + u1) / 2, 0.85, 6, OL);
  });
  // áp phích trên kính gần
  { const p = t1Q(Q, 0.235, 0.37); ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0.155, 0, 1, 0, 0); ctx.rotate(-0.04); thShape(c => c.rect(-62, -32, 124, 64), '#f4efe6', 4); ctx.font = '800 20px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#c0322b'; ctx.fillText('1 CỔ PHẦN', 0, -10); ctx.fillText('= 1 GIA TÀI', 0, 13); ctx.restore(); }
  thShape(t1QP(Q, 0.3, 0.3, 0.37, 1), '#141a24', 6); // cửa
  thShape(t1QP(Q, 0, 0.88, 1, 1), '#6e3f33', 6); // chân gạch
  for (let i = 0; i < 40; i++) t1Line(Q, i / 40, 0.88, i / 40, 1, 2, '#3d221b');
  thVignette(0.6, 0.36);
  // vua hoa tulip: giơ bông tulip sọc lửa khoe, tay kia mở ngang vai; cười đắc ý, quay lưng với bong bóng
  thChar(P(BOSS, {
    x: 640, y: 1110, s: 1.4, tw: 1.3, facing: -1, look: 0.18, alw: 13,
    th: { eyes: 'dot', brows: 'sly', mouth: 'grin', wr: 2, fk: 1.35, my: 0.56 },
    skinC: ['#e8c39b', '#c99f74'], folds: true, rim: 'rgba(255,180,120,0.5)', rimA0: -1.1, rimA1: 0.4,
    arms: [{ from: SH_L, to: [-170, -440], b: -0.1, hold: () => bnCoPhan(6, -58, 1.45, { rot: -0.13, lw: 7 }) }, { from: SH_R, to: [185, -320], b: 0.14 }],
  }));
  // người nhỏ góc trái dưới: người mua hoa, cười tươi, giơ chậu tulip vàng
  thChar(P(F1, { x: 175, y: 905, s: 0.66, tw: 1.1, facing: 1, look: 0.35, th: { eyes: 'squint', brows: 'up', mouth: 'laugh' }, strands: 0, lw: 5.5, alw: 7,
    arms: [{ from: SH_L, to: [-150, -640], b: 0.2, hold: () => { bnCoPhan(0, -86, 1.25, { rot: 0.11, lw: 6 }); bnXu(-34, -22, 21); bnXu(18, -12, 19); } }, { from: SH_R, a: 70, L: 170, b: 0.25 }] }));
  thTopShade(0.5, 170);
  thTitle('BONG BÓNG BIỂN NAM', 640, 117, 150, 1150);
}
