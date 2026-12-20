// T2 ↔ chép khuôn thumbnail kênh mẫu LuEcoqizj0o (THẮNG ×2,92):
// phố xám nhìn chéo về bên phải · đường đỏ dày răng cưa cắt ngang phố từ trái lên đỉnh rồi tụt xuống góc phải dưới ·
// người chính bên phải, đầu to (tâm ~1000,400, đường kính ~320), hai tay que ôm đầu, miệng há có răng, dấu "!!" cạnh đầu ·
// góc trái: 2 người giận cầm biển chữ, đám đông xám không mặt phía sau · giữa: vật đổ đang cháy · chữ: "The" nhỏ + 2 chữ lớn.
// BÌA 2 — chép KHUÔN t2.js, đổi nội dung sang "Bê bối Jensen Huang / Nvidia cuối 2026": Jensen ôm đầu,
// 2 cổ đông giận dữ cầm biển, thùng hàng chip đổ giữa phố, chip + cọc tiền vương vãi, đường đỏ cắt ngang phố.
// KHÔNG chép bìa Nvidia nào của kênh mẫu (bảng ghim / phố đêm dây đỏ): khuôn này là "đường đỏ cắt phố", kênh mẫu dùng ≥ 3 lần cho đề khác.
function t2Quad(q, u, v) { // q = [tl, tr, br, bl] -> điểm trong tứ giác
  const top = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], bot = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)];
  return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v)];
}
function t2Poly(q, u0, v0, u1, v1, fill, lw, col) { const a = t2Quad(q, u0, v0), b = t2Quad(q, u1, v0), c2 = t2Quad(q, u1, v1), d = t2Quad(q, u0, v1); thShape(c => { c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(c2[0], c2[1]); c.lineTo(d[0], d[1]); c.closePath(); }, fill, lw, col); }

// ---------- đồ riêng của đề (định nghĩa tại chỗ: không được sửa thumbnail/may/thumb.js) ----------
function nvChip(x, y, s = 1, o = {}) {     // con chip AI nhìn thẳng: đế xanh rêu, lõi sáng, chân kim loại
  const w = 92 * s, h = 72 * s, lw = o.lw || 4;
  at(x, y, o.rot || 0, 1, () => {
    for (let i = 0; i < 4; i++) { const yy = -h / 2 + 11 * s + i * (h - 22 * s) / 3;
      thShape(c => c.rect(-w / 2 - 11 * s, yy - 3 * s, 11 * s, 6 * s), '#bfc2bf', Math.max(1, 1.6 * s));
      thShape(c => c.rect(w / 2, yy - 3 * s, 11 * s, 6 * s), '#bfc2bf', Math.max(1, 1.6 * s)); }
    thShape(c => c.rect(-w / 2, -h / 2, w, h), o.col || '#20503a', lw);
    thShape(c => c.rect(-w * 0.26, -h * 0.26, w * 0.52, h * 0.52), o.loi || '#8fd8ab', Math.max(1.2, 2.4 * s), '#0f2a1e');
  });
}
function nvCocTien(x, y, r, o = {}) {      // cọc tiền nhìn ngang
  for (let i = 0; i < 3; i++) thShape(c => c.rect(x - r, y - i * r * 0.36, r * 2, r * 0.32), o.col || '#cfe0b4', o.lw || 2.6, '#2a3a22');
}
function bnCoPhanCU(x, y, s = 1, o = {}) {   // (giữ khuôn cũ, không dùng)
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
const NV_JENSEN = { skinC: SKIN.tan, hair: '#8e8e8a', hairHi: '#a8a8a3', hairStyle: 'part', cloth: ['#26262e', '#141419'], outfit: 'suit', tie: false, shirt: '#17181b', glasses: true, facing: 1 };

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
  TH.light = -1;
  const LN = '#2a2a2a';
  // trời xám, khói
  ctx.fillStyle = thLG(0, 0, 0, 500, [[0, '#3a3a3a'], [1, '#5c5c5c']]); ctx.fillRect(0, 0, 1280, 720);
  thSoft(() => { [[1100, 230, 120], [1200, 170, 100], [980, 280, 90], [1250, 280, 120]].forEach(([x, y, r]) => thFill(c => c.arc(x, y, r, 0, 7), '#4a4a4a')); }, 6);
  // nhà xa bên phải
  [[880, 175, 150, 290], [1030, 215, 120, 250], [1150, 255, 140, 210]].forEach(([x, y, w, h]) => {
    thShape(c => c.rect(x, y, w, h), '#5a5a5a', 2.6, LN);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) thShape(c => c.rect(x + 14 + k * (w - 28) / 3, y + 16 + r * 40, (w - 28) / 3 - 12, 24), '#3c3c3c', 2, LN);
  });
  // đường + vỉa hè (phối cảnh)
  thShape(c => { c.moveTo(0, 470); c.lineTo(860, 420); c.lineTo(1280, 430); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); }, thLG(0, 420, 0, 720, [[0, '#5e5e5e'], [1, '#474747']]), 3, LN);
  thStroke(c => { c.moveTo(0, 520); c.lineTo(860, 435); }, 3, LN);
  thStroke(c => { c.moveTo(1280, 560); c.lineTo(900, 440); }, 3, LN);
  // dãy nhà gần bên trái (mặt nhà chạy chéo vào sâu)
  const Q = [[-40, -120], [860, 175], [860, 425], [-40, 470]];
  t2Poly(Q, 0, 0, 1, 1, thLG(0, 0, 900, 0, [[0, '#6e6e6e'], [1, '#5f5f5f']]), 3, LN);
  for (let k = 0; k < 7; k++) for (let r = 0; r < 3; r++) { const u0 = 0.03 + k * 0.14, v0 = 0.08 + r * 0.17; t2Poly(Q, u0, v0, u0 + 0.09, v0 + 0.12, '#3e3e3e', 2.6, LN); t2Poly(Q, u0 + 0.01, v0 + 0.015, u0 + 0.05, v0 + 0.05, 'rgba(255,255,255,0.08)', 0); }
  for (let r = 0; r < 4; r++) { const v = 0.05 + r * 0.17; const a1 = t2Quad(Q, 0, v), b1 = t2Quad(Q, 1, v); thStroke(c => { c.moveTo(a1[0], a1[1]); c.lineTo(b1[0], b1[1]); }, 3, LN); } // dải tầng
  for (let k = 0; k <= 7; k++) { const u = 0.015 + k * 0.14; const a1 = t2Quad(Q, u, 0), b1 = t2Quad(Q, u, 0.6); thStroke(c => { c.moveTo(a1[0], a1[1]); c.lineTo(b1[0], b1[1]); }, 2.4, LN); } // cột ốp
  { const R = rng(23); ctx.globalAlpha = 0.5; for (let i = 0; i < 40; i++) { const u = R(), v = R() * 0.58, p1 = t2Quad(Q, u, v), p2 = t2Quad(Q, u + 0.03, v + 0.01); thStroke(c => { c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); }, 2, LN); } ctx.globalAlpha = 1; } // nét phác
  t2Poly(Q, 0, 0.6, 1, 0.66, '#4e4e4e', 3, LN); // mái hiên
  // tầng trệt: dãy cửa hàng hoa đã đóng (biển xám, ô kính tối)
  for (let k = 0; k < 4; k++) { const u0 = 0.02 + k * 0.25; t2Poly(Q, u0, 0.68, u0 + 0.21, 0.97, '#2e2e2e', 2.6, LN); t2Poly(Q, u0 + 0.02, 0.7, u0 + 0.19, 0.75, '#7a7a7a', 2, LN); }
  { const p = t2Quad(Q, 0.12, 0.725); ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, -0.25, 0, 1, 0, 0); ctx.font = '800 22px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2e2e2e'; ctx.fillText('CỬA ĐÓNG', 0, 0); ctx.restore(); }
  // đám đông xám không mặt dọc vỉa hè
  [[20, 520, 0.42], [75, 512, 0.4], [130, 505, 0.38], [560, 470, 0.3], [600, 466, 0.29], [640, 462, 0.28], [690, 458, 0.27], [735, 455, 0.26], [780, 452, 0.25]].forEach(([x, y, s]) => crowdMan(x, y, s, '#b9b9b9'));
  // giữa phố: xe hoa "BULBS" đổ ngửa + củ tulip, chậu vỡ, hoa héo tràn thành đống (chi tiết riêng của chuyện hoa tulip)
  thSoft(() => thFill(c => c.ellipse(540, 575, 200, 34, 0, 0, 7), 'rgba(0,0,0,0.35)'), 8);
  at(560, 520, 0.28, 1, () => {
    thShape(c => c.rect(-150, -60, 300, 120), thLG(0, -60, 0, 60, [[0, '#6a5a48'], [1, '#4a3e32']]), 3.6, LN);
    [-20, 20].forEach(y => thStroke(c => { c.moveTo(-142, y); c.lineTo(142, y); }, 4, LN));
    thShape(c => c.rect(-110, -100, 220, 40), '#d9d4c7', 3.4, LN);
    ctx.font = '800 24px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#9a2a26'; ctx.fillText('CHIP AI', 0, -79);
  });
  { const R = rng(17); for (let i = 0; i < 30; i++) { const x = 420 + R() * 300, y = 555 + R() * 70 - (i < 10 ? 20 : 0), k = R();
      if (k < 0.62) nvChip(x, y - 10, 0.5, { rot: (R() - 0.5) * 1.2, col: R() < 0.5 ? '#1e4a36' : '#17382a', loi: '#7cc296', lw: 3 });
      else nvCocTien(x, y, 13 + R() * 6, { col: R() < 0.5 ? '#c3d6a6' : '#aabf8e', lw: 2.4 }); } }
  ctx.fillStyle = 'rgba(20,18,16,0.30)'; ctx.fillRect(0, 0, 1280, 720); // hạ sáng nền về mức bản gốc (L ~30)
  thVignette(0.35, 0.45);
  // ĐƯỜNG ĐỎ răng cưa (đỉnh ở trái trên, tụt xuống góc phải dưới), đi sau người chính
  const pts = [[-20, 395], [140, 205], [215, 262], [322, 152], [450, 370], [520, 300], [655, 580], [790, 495], [880, 640], [1000, 560], [1150, 600], [1300, 780]];
  thStroke(c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 15, '#d2161b');
  // 2 người buôn hoa giận dữ, góc trái dưới, một người giơ biển
  thChar(P(CLERK, { x: 160, y: 915, s: 0.76, facing: 1, look: 0.2, skinC: SKIN.white, cloth: CLOTH.green, th: { eyes: 'dot', brows: 'angry', mouth: 'frown' }, lw: 5, alw: 6,
    arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: 80, L: 190, b: 0.2 }] }));
  thChar(P(GUEST, { x: 345, y: 925, s: 0.77, facing: -1, look: 0.15, skinC: SKIN.white, cloth: CLOTH.charcoal, outfit: 'suit', tie: '#7a2c2a', hairStyle: 'short', hair: '#3a3a3a', hairHi: '#555',
    th: { eyes: 'dot', brows: 'angry', mouth: 'shock' }, lw: 5, alw: 6,
    arms: [{ from: SH_R, to: [30, -740], b: 0.05 }, { from: SH_L, a: 110, L: 190, b: -0.2 }] }));
  at(330, 340, -0.03, 1, () => { thShape(c => c.rect(-118, -68, 236, 136), '#efefeb', 3.6, LN); ctx.font = '800 28px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1a1a1a'; ctx.fillStyle = '#b3241f'; ctx.fillText('AI CHỊU', 0, -18); ctx.fillText('TRÁCH NHIỆM', 0, 20); });
  // người chính: "vua hoa tulip", hai tay ôm đầu, vương miện lệch
  const JNS = P(NV_JENSEN, {
    x: 1010, y: 1150, s: 1.48, tw: 1.2, facing: -1, look: 0.15,
    th: { eyes: 'shock', brows: 'worried', mouth: 'shock', wr: 3, fk: 1.3, my: 0.56 },
    skinC: ['#e2bd93', '#c39b70'], folds: true, sweat: true, cloth: ['#44444f', '#2a2a32'], tie: false, shirt: '#17181b', glasses: true,
    arms: [{ from: SH_L, to: [-108, -545], b: -0.62 }, { from: SH_R, to: [108, -545], b: 0.62 }],
  });
  JNS.after = nvKinhVuong(JNS);
  thChar(JNS);
  // dấu chấm than đơn ở phía phải đầu (khác chỗ bản gốc)
  at(1196, 318, 0.18, 1, () => { thShape(c => { c.moveTo(-6, -46); c.lineTo(6, -46); c.lineTo(3, 6); c.lineTo(-3, 6); c.closePath(); }, '#fff', 3.4); thShape(c => c.arc(0, 22, 6.5, 0, 7), '#fff', 3.4); });
  // chữ: "The" nhỏ + chữ lớn (Montserrat đậm vừa, như bản gốc)
  thTitle('CÚ RƠI NVIDIA', 620, 120, 138, 1080, { ol: 8, glowBlur: 26 });
}
