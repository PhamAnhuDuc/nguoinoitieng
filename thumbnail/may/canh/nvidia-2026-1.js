// BÌA 1 — chép KHUÔN của thumbnail/may/canh/t1.js, đổi nội dung sang đề "Bê bối Jensen Huang / Nvidia cuối 2026".
// KHÔNG chép bìa nào của kênh mẫu: kênh mẫu đã có 2 bìa Nvidia (bảng ghim + thẻ đỏ dưới, và phố đêm xanh két dây đỏ)
// nên bìa này cố ý đi khuôn khác: vật to lơ lửng sau lưng, người chính khoe đồ, nền trụ sở chiều tà, tối góc.
// Chủ đề: Jensen Huang giơ con chip AI khoe trụ sở, sau lưng một BONG BÓNG khổng lồ (bên trong là chip + cọc tiền) đang căng sắp vỡ.
// Không logo thật, không nhãn hiệu: biển chỉ ghi chữ thường.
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
    nvChip(cx, cy - R * 0.1, 1.85, { rot: -0.08, lw: 7 });
    nvCocTien(cx - 78, cy + R * 0.52, 34); nvCocTien(cx + 4, cy + R * 0.58, 30); nvCocTien(cx + 84, cy + R * 0.53, 34);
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
function nvChip(x, y, s = 1, o = {}) {     // con chip AI: đế xanh rêu, lõi sáng, chân kim loại hai bên
  const w = 96 * s, h = 76 * s, lw = o.lw || 5;
  at(x, y, o.rot || 0, 1, () => {
    for (let i = 0; i < 5; i++) {
      const yy = -h / 2 + 10 * s + i * (h - 20 * s) / 4;
      thShape(c => c.rect(-w / 2 - 13 * s, yy - 3.4 * s, 13 * s, 6.8 * s), '#cfd2cf', Math.max(1.2, 2 * s));
      thShape(c => c.rect(w / 2, yy - 3.4 * s, 13 * s, 6.8 * s), '#cfd2cf', Math.max(1.2, 2 * s));
    }
    thShape(c => c.rect(-w / 2, -h / 2, w, h), o.col || '#20503a', lw);
    thSoft(() => thFill(c => c.rect(-w * 0.3, -h * 0.3, w * 0.6, h * 0.6), 'rgba(150,255,190,0.55)'), 10 * s);
    thShape(c => c.rect(-w * 0.26, -h * 0.26, w * 0.52, h * 0.52), '#9ff0bd', Math.max(1.6, 3 * s), '#0f2a1e');
    for (let i = -1; i < 2; i++) thStroke(c => { c.moveTo(-w * 0.26, i * 11 * s); c.lineTo(w * 0.26, i * 11 * s); }, Math.max(1, 1.8 * s), 'rgba(16,52,36,0.65)');
  });
}
function nvCocTien(x, y, r, o = {}) {      // cọc tiền nhìn ngang: 4 tờ xếp chồng
  for (let i = 0; i < 4; i++) thShape(c => c.rect(x - r, y - i * r * 0.34, r * 2, r * 0.3), o.col || '#cfe0b4', Math.max(1.4, r * 0.1), '#2a3a22');
}

// vai riêng của đề: 4 dấu nhận ra — (1) tóc bạc vuốt ngược, (2) KÍNH VUÔNG gọng dày (nv2 vẽ gọng chữ nhật,
// khác hẳn kính TRÒN + nơ đỏ của linh vật kênh mẫu), (3) áo khoác da đen cổ mở không ca-vát, (4) nếp nhăn trán + rãnh mũi má (th.wr).
const NV_JENSEN = { skinC: SKIN.tan, hair: '#8e8e8a', hairHi: '#a8a8a3', hairStyle: 'part', cloth: ['#26262e', '#141419'], outfit: 'suit', tie: false, shirt: '#17181b', glasses: true, facing: 1 };
const NV_NDT = { skinC: SKIN.peach, hair: '#3a3028', hairHi: '#4b3f34', hairStyle: 'short', cloth: CLOTH.sky, outfit: 'shirt', facing: 1 };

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
  thShape(c => { const a = Q[1], b = [Q[1][0] + 40, Q[1][1] + 6], d = [Q[2][0] + 40, Q[2][1] - 4]; c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(Q[2][0], Q[2][1]); c.closePath(); }, '#1b2730', 5); // mặt bên
  thShape(t1QP(Q, 0, 0, 1, 1), '#2b3d4a', 6);
  thShape(t1QP(Q, 0, 0, 1, 0.22), '#22313c', 6); // diềm mái
  for (let i = 1; i < 22; i++) t1Line(Q, i / 22, 0, i / 22, 0.22, 2.4, '#16222a');
  thShape(t1QP(Q, 0, -0.05, 1, 0), '#d8dde0', 5);
  // biển chữ trên diềm (chữ viết chung, không logo)
  { const p = t1Q(Q, 0.3, 0.115); ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0.155, 0, 1, 0, 0); thShape(c => c.rect(-150, -30, 300, 60), '#f1e6c8', 5); ctx.font = '800 40px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#22313c'; ctx.fillText('TRỤ SỞ', 0, 2); ctx.restore(); }
  // ô kính sáng ấm + kệ chậu tulip
  const COLS = [['#20503a'], ['#1f4a52'], ['#2a4a2e'], ['#1d3f48']];
  [[0.03, 0.3], [0.37, 0.6], [0.74, 0.97]].forEach(([u0, u1], k) => {
    thShape(t1QP(Q, u0, 0.3, u1, 0.85), '#e8c27e', 6);
    for (let r = 0; r < 3; r++) {
      const v = 0.44 + r * 0.14; t1Line(Q, u0 + 0.01, v, u1 - 0.01, v, 5, '#5a3c22');
      const n = 7; for (let i = 0; i < n; i++) { const uu = u0 + 0.03 + (i + 0.5) * (u1 - u0 - 0.06) / n, p = t1Q(Q, uu, v), sc = lerp(435, 200, uu) / 435;
        nvChip(p[0], p[1] - 20 * sc, 0.42 * sc, { rot: ((i % 3) - 1) * 0.05, col: COLS[(i + r + k) % 4][0], lw: 3 }); }
    }
    t1Line(Q, (u0 + u1) / 2, 0.3, (u0 + u1) / 2, 0.85, 6, OL);
  });
  // áp phích trên kính gần
  { const p = t1Q(Q, 0.235, 0.37); ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0.155, 0, 1, 0, 0); ctx.rotate(-0.04); thShape(c => c.rect(-62, -32, 124, 64), '#f4efe6', 4); ctx.font = '800 20px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#c0322b'; ctx.fillText('CHIP AI', 0, -10); ctx.fillText('CHÁY HÀNG', 0, 13); ctx.restore(); }
  thShape(t1QP(Q, 0.3, 0.3, 0.37, 1), '#141a24', 6); // cửa
  thShape(t1QP(Q, 0, 0.88, 1, 1), '#6e3f33', 6); // chân gạch
  for (let i = 0; i < 40; i++) t1Line(Q, i / 40, 0.88, i / 40, 1, 2, '#3d221b');
  thVignette(0.6, 0.36);
  // vua hoa tulip: giơ bông tulip sọc lửa khoe, tay kia mở ngang vai; cười đắc ý, quay lưng với bong bóng
  const JNS = P(NV_JENSEN, {
    x: 640, y: 1110, s: 1.4, tw: 1.3, facing: -1, look: 0.18, alw: 13,
    th: { eyes: 'dot', brows: 'sly', mouth: 'grin', wr: 3, fk: 1.35, my: 0.56 },
    skinC: ['#e8c39b', '#c99f74'], folds: true, rim: 'rgba(255,180,120,0.5)', rimA0: -1.1, rimA1: 0.4,
    arms: [{ from: SH_L, to: [-196, -268], b: -0.26, hold: () => nvChip(-8, -46, 1.6, { rot: -0.16, lw: 8 }) }, { from: SH_R, to: [168, -232], b: 0.2 }],
  });
  JNS.after = nvKinhVuong(JNS);
  thChar(JNS);
  // người nhỏ góc trái dưới: người mua hoa, cười tươi, giơ chậu tulip vàng
  thChar(P(NV_NDT, { x: 175, y: 905, s: 0.66, tw: 1.1, facing: 1, look: 0.35, th: { eyes: 'squint', brows: 'up', mouth: 'laugh' }, strands: 0, lw: 5.5, alw: 7,
    arms: [{ from: SH_L, to: [-168, -356], b: 0.28, hold: () => { nvChip(0, -58, 1.15, { rot: 0.12, lw: 6 }); nvCocTien(-40, 6, 24); } }, { from: SH_R, a: 70, L: 170, b: 0.25 }] }));
  thTopShade(0.5, 170);
  thTitle('JENSEN HUANG', 640, 117, 150, 1120);
}
