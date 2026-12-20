// ===== thumb.js — lớp THUMBNAIL đè lên nv2 (bản y chang) =====
// Đo từ thumbnail đời mới của kênh mẫu (5 tấm đời mới, số đo ở ../LUAT-THUMB.md):
//  - cùng hình nhân vật của video (đầu tròn, thân trứng, tay que đen, không bàn tay) nhưng TÔ KỸ hơn video:
//    da và áo có bóng mềm (chuyển màu nhẹ), tóc có sợi + vệt sáng, mặt có nếp nhăn (cười, đuôi mắt, trán), răng có kẽ
//  - đầu to: đường kính 300–340 px trên khung 1280×720 (42–47 % chiều cao), tâm đầu ngang giữa khung
//  - tay que DÀY hơn video (~9 px @1280), cong rộng, thường dang ra khung
//  - chữ: Montserrat rất đậm (800–900), trắng, viền đen ~8 px, quầng tối mềm phía sau, 1 dòng giữa dải trên
// Mọi hàm/biến ở đây có tiền tố th / TH.

const TH = { light: -1 }; // hướng sáng: -1 = sáng từ trái, 1 = từ phải

function thLG(x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function thRG(x, y, r0, r1, stops, x1, y1) { const g = ctx.createRadialGradient(x, y, r0, x1 === undefined ? x : x1, y1 === undefined ? y : y1, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function thSoft(fn, blur) { ctx.save(); ctx.filter = `blur(${blur}px)`; fn(); ctx.restore(); }
function thStroke(path, lw, col = OL) { ctx.beginPath(); path(ctx); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function thFill(path, fill) { ctx.beginPath(); path(ctx); ctx.fillStyle = fill; ctx.fill(); }
function thShape(path, fill, lw, col = OL) { ctx.beginPath(); path(ctx); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); } }

// ---------- mặt kiểu thumbnail ----------
// ch.th = { eyes: 'dot'|'squint'|'shock', brows: 'sly'|'angry'|'worried'|'up'|null, mouth: 'grin'|'shock'|'laugh'|'smirk'|'frown',
//           wr: số nếp nhăn 0..3 (0 trẻ · 3 già), bags: true (bọng mắt) }
function thFace(ch, r, lw) {
  const f = ch.facing || 1, lk = ch.look || 0, T = ch.th || {};
  const fk = (ch.th && ch.th.fk) || 1; // phóng to nét mặt (thumbnail: mắt, mày, miệng, ria to rõ như các tấm thắng đời mới)
  const ey = (ch.th && ch.th.ey !== undefined ? ch.th.ey : 0.17) * r, ex = (0.04 + 0.22 * lk) * r * f, sp = (0.29 - 0.07 * lk) * r * (1 + (fk - 1) * 0.35);
  const xs = [ex - sp, ex + sp];
  const thin = lw * 0.5, mid = lw * 0.7;
  const wr = T.wr || 0;
  // nếp nhăn (vẽ trước mắt, nét mảnh màu mực)
  if (wr >= 2) { // trán
    [-0.34, -0.25].forEach((y, i) => thStroke(c => { c.moveTo(ex - 0.26 * r + i * 0.04 * r, y * r); c.bezierCurveTo(ex - 0.1 * r, (y - 0.04) * r, ex + 0.1 * r, (y + 0.03) * r, ex + 0.24 * r - i * 0.04 * r, (y - 0.01) * r); }, thin));
  }
  if (T.bags || wr >= 1) xs.forEach(x => thStroke(c => { c.moveTo(x - 0.06 * r, ey + 0.13 * r); c.quadraticCurveTo(x, ey + 0.17 * r, x + 0.06 * r, ey + 0.12 * r); }, thin));
  if (wr >= 2) xs.forEach((x, i) => { const s = i === 0 ? -1 : 1; [0, 1].forEach(k => thStroke(c => { c.moveTo(x + s * 0.11 * r, ey - 0.02 * r + k * 0.05 * r); c.lineTo(x + s * 0.17 * r, ey - 0.04 * r + k * 0.08 * r); }, thin)); });
  // mắt: chấm đen bầu dục (thumbnail giữ mắt chấm như video, KHÔNG con ngươi trắng)
  const st = T.eyes || 'dot', erx = 0.046 * r * fk, ery = 0.082 * r * fk;
  xs.forEach((x, i) => {
    if (st === 'squint') thStroke(c => { c.moveTo(x - 0.075 * r, ey + 0.03 * r); c.quadraticCurveTo(x, ey - 0.07 * r, x + 0.075 * r, ey + 0.03 * r); }, mid * 1.15);
    else if (st === 'shock') thShape(c => c.ellipse(x, ey + 0.01 * r, erx * 0.95, ery * 0.95, 0, 0, 7), OL);
    else thShape(c => c.ellipse(x, ey, erx, ery, 0, 0, 7), OL);
  });
  // lông mày: nét đen đậm, đầu thon
  const b = T.brows, by = ey - 0.17 * r * (1 + (fk - 1) * 0.6);
  if (b) xs.forEach((x, i) => {
    const inn = i === 0 ? 1 : -1, w = 0.11 * r * fk, bt = fk * 1.35;
    let p0, p1, cy;
    if (b === 'sly') { p0 = [x - w * inn, by - 0.035 * r]; p1 = [x + w * inn, by + 0.05 * r]; cy = -0.03 * r; }
    else if (b === 'angry') { p0 = [x - w * inn, by - 0.05 * r]; p1 = [x + w * inn, by + 0.06 * r]; cy = 0; }
    else if (b === 'worried') { p0 = [x - w * inn, by + 0.06 * r]; p1 = [x + w * inn, by - 0.07 * r]; cy = 0.015 * r; }
    else { p0 = [x - w, by - 0.02 * r]; p1 = [x + w, by - 0.02 * r]; cy = -0.07 * r; }
    thShape(c => { c.moveTo(p0[0], p0[1]); c.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + cy - 0.012 * r * bt, p1[0], p1[1]); c.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + cy + 0.022 * r * bt, p0[0], p0[1]); c.closePath(); }, OL, mid * 0.6);
  });
  // miệng
  const mx = (0.04 + 0.24 * lk) * r * f, my = (T.my || 0.52) * r, m = T.mouth || 'grin';
  const MI = '#4a1c1a', LUOI = '#b8574f';
  if (m === 'grin' || m === 'laugh') {
    const w = (m === 'laugh' ? 0.3 : 0.27) * r * fk, top = my - 0.07 * r, bot = my + (m === 'laugh' ? 0.2 : 0.12) * r * fk;
    const mp = c => { c.moveTo(mx - w, top - 0.02 * r); c.quadraticCurveTo(mx, top + 0.035 * r, mx + w, top - 0.02 * r); c.bezierCurveTo(mx + w * 0.92, bot, mx - w * 0.92, bot, mx - w, top - 0.02 * r); c.closePath(); };
    if (m === 'laugh') {
      thShape(mp, MI);
      clipped(mp, () => { thFill(c => c.ellipse(mx, bot + 0.02 * r, w * 0.55, 0.1 * r, 0, 0, 7), LUOI); thFill(c => { c.moveTo(mx - w, top - 0.04 * r); c.quadraticCurveTo(mx, top + 0.04 * r, mx + w, top - 0.04 * r); c.lineTo(mx + w, top + 0.06 * r); c.quadraticCurveTo(mx, top + 0.1 * r, mx - w, top + 0.06 * r); c.closePath(); }, '#fbfaf5');
        for (let k = -3; k <= 3; k++) thStroke(c => { c.moveTo(mx + k * w * 0.27, top + 0.01 * r); c.lineTo(mx + k * w * 0.27, top + 0.08 * r); }, thin); });
      thShape(mp, null, mid);
    } else {
      thShape(mp, '#fbfaf5');
      clipped(mp, () => {
        thStroke(c => { c.moveTo(mx - w, my + 0.02 * r); c.quadraticCurveTo(mx, my + 0.06 * r, mx + w, my + 0.02 * r); }, thin);
        for (let k = -3; k <= 3; k++) { const xx = mx + k * w * 0.25; thStroke(c => { c.moveTo(xx, top - 0.02 * r); c.lineTo(xx + k * 0.004 * r, bot); }, thin); }
        thFill(c => c.rect(mx - w, bot - 0.035 * r, 2 * w, 0.08 * r), 'rgba(120,110,100,0.18)');
      });
      thShape(mp, null, mid);
    }
    // nếp cười hai bên má
    [-1, 1].forEach(s => thStroke(c => { c.moveTo(mx + s * (w + 0.06 * r), top - 0.1 * r); c.quadraticCurveTo(mx + s * (w + 0.1 * r), top + 0.02 * r, mx + s * (w + 0.03 * r), top + 0.08 * r); }, thin));
    if (wr >= 1) [-1, 1].forEach(s => thStroke(c => { c.moveTo(mx + s * (w + 0.14 * r), top - 0.04 * r); c.quadraticCurveTo(mx + s * (w + 0.17 * r), top + 0.04 * r, mx + s * (w + 0.12 * r), top + 0.1 * r); }, thin));
  } else if (m === 'shock') { // miệng hoảng: mép trễ xuống, môi trên cong lên (∩), răng trên một dải
    const w = 0.2 * r * fk, cy = my + 0.04 * r;
    const mp = c => { c.moveTo(mx - w, cy + 0.07 * r); c.bezierCurveTo(mx - w * 0.7, cy - 0.13 * r, mx + w * 0.7, cy - 0.13 * r, mx + w, cy + 0.07 * r); c.bezierCurveTo(mx + w * 0.8, cy + 0.2 * r, mx - w * 0.8, cy + 0.2 * r, mx - w, cy + 0.07 * r); c.closePath(); };
    thShape(mp, MI);
    clipped(mp, () => { thFill(c => c.ellipse(mx + 0.02 * r, cy + 0.17 * r, w * 0.62, 0.07 * r, 0, 0, 7), LUOI); thFill(c => { c.moveTo(mx - w, cy - 0.2 * r); c.lineTo(mx + w, cy - 0.2 * r); c.lineTo(mx + w, cy - 0.01 * r); c.quadraticCurveTo(mx, cy - 0.06 * r, mx - w, cy - 0.01 * r); c.closePath(); }, '#fbfaf5'); });
    thShape(mp, null, mid);
  } else if (m === 'smirk') {
    thStroke(c => { c.moveTo(mx - 0.16 * r, my + 0.02 * r); c.quadraticCurveTo(mx + 0.04 * r, my + 0.08 * r, mx + 0.2 * r, my - 0.06 * r); }, mid);
    thStroke(c => { c.moveTo(mx + 0.19 * r, my - 0.1 * r); c.quadraticCurveTo(mx + 0.25 * r, my - 0.05 * r, mx + 0.21 * r, my); }, thin);
  } else if (m === 'frown') {
    thStroke(c => { c.moveTo(mx - 0.15 * r, my + 0.06 * r); c.quadraticCurveTo(mx, my - 0.05 * r, mx + 0.15 * r, my + 0.06 * r); }, mid);
  }
  if (ch.stache) { // ria: khối đen dày, 2 cánh vểnh (Pablo)
    const sx = mx, sy = my - (m === 'shock' ? 0.15 : 0.12) * r, sw = ((m === 'laugh' || m === 'grin') ? 0.36 * r : 0.3 * r) * fk, sh = fk;
    thShape(c => { c.moveTo(sx, sy - 0.02 * r); c.bezierCurveTo(sx - 0.08 * r, sy - 0.1 * r, sx - sw * 0.75, sy - 0.08 * r, sx - sw, sy + 0.06 * r); c.quadraticCurveTo(sx - sw * 0.6, sy + 0.04 * r, sx, sy + 0.08 * r); c.quadraticCurveTo(sx + sw * 0.6, sy + 0.04 * r, sx + sw, sy + 0.06 * r); c.bezierCurveTo(sx + sw * 0.75, sy - 0.08 * r, sx + 0.08 * r, sy - 0.1 * r, sx, sy - 0.02 * r); c.closePath(); },
      thLG(0, sy - 0.1 * r, 0, sy + 0.08 * r, [[0, ch.stacheHi || '#a9a7a2'], [1, ch.stacheCol || '#77756f']]), mid);
    ctx.globalAlpha = 0.5; for (let k = -4; k <= 4; k++) if (k) thStroke(c => { const x = sx + k * sw * 0.2; c.moveTo(x, sy - 0.02 * r); c.quadraticCurveTo(x + k * 0.01 * r, sy + 0.02 * r, x + k * 0.025 * r, sy + 0.06 * r); }, thin * 0.8, '#4a4844'); ctx.globalAlpha = 1;
  }
  if (ch.sweat) { const x = ex - 0.62 * r * f, y = -0.18 * r; thShape(c => { c.moveTo(x, y - 0.14 * r); c.quadraticCurveTo(x + 0.085 * r, y + 0.03 * r, x, y + 0.05 * r); c.quadraticCurveTo(x - 0.085 * r, y + 0.03 * r, x, y - 0.14 * r); c.closePath(); }, thLG(0, y - 0.14 * r, 0, y + 0.05 * r, [[0, '#e8f6fb'], [1, '#9fd2e6']]), thin * 1.4); }
}

// đầu: tròn, da có bóng mềm, tóc có sợi và vệt sáng
function thHead(ch, lw) {
  const r = NV_R * (ch.headK || 1), f = ch.facing || 1, L = TH.light;
  const [sk, sks] = ch.skinC || SKIN.peach;
  at(0, NV_HY + (ch.headDy || 0), ch.headRot || 0, 1, () => {
    const hp = c => c.arc(0, 0, r, 0, 7);
    if ((ch.hairStyle || 'short') === 'bald') thBaldBack(ch, r, lw);
    // bóng đầu đổ lên thân (mềm)
    clipped(hp, () => {
      ctx.fillStyle = sk; ctx.fillRect(-r - 4, -r - 4, 2 * r + 8, 2 * r + 8);
      ctx.fillStyle = thRG(L * 0.32 * r, -0.42 * r, 0.05 * r, 1.25 * r, [[0, 'rgba(255,250,240,0.32)'], [0.45, 'rgba(255,250,240,0)'], [0.78, 'rgba(0,0,0,0)'], [1, ch.skinDeep || 'rgba(90,50,25,0.38)']]);
      ctx.fillRect(-r - 4, -r - 4, 2 * r + 8, 2 * r + 8);
      thSoft(() => thFill(c => c.ellipse(-L * 0.95 * r, 0.25 * r, 0.42 * r, 1.05 * r, 0, 0, 7), 'rgba(110,60,30,0.20)'), 0.12 * r);
      if (ch.blush) { thSoft(() => [-1, 1].forEach(s => thFill(c => c.ellipse((0.04 + 0.24 * (ch.look || 0)) * r * f + s * 0.36 * r, 0.38 * r, 0.12 * r, 0.06 * r, 0, 0, 7), 'rgba(214,110,96,0.40)')), 0.03 * r); }
      if (ch.rim) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = ch.rim; ctx.lineWidth = 0.09 * r; ctx.filter = `blur(${0.03 * r}px)`; ctx.beginPath(); ctx.arc(0, 0, r - 0.03 * r, ch.rimA0 || -0.6, ch.rimA1 || 0.9); ctx.stroke(); ctx.restore(); }
    });
    // tóc
    const hs = ch.hairStyle || 'short';
    if (hs === 'bald') { thBaldTop(ch, r, lw, L); }
    if (hs !== 'none' && hs !== 'bald') {
      ctx.save(); if (f < 0) ctx.scale(-1, 1);
      const hpath = c => nvHairPath(c, r, hs);
      clipped(hpath, () => {
        ctx.fillStyle = thLG(0, -1.2 * r, 0, 0.4 * r, [[0, ch.hairHi || '#555'], [1, ch.hair || '#2f302f']]); ctx.fillRect(-r * 1.6, -r * 1.7, r * 3.2, r * 3);
        thSoft(() => thFill(c => c.ellipse(-L * f * 0.25 * r, -0.92 * r, 0.42 * r, 0.14 * r, -0.2 * L * f, 0, 7), 'rgba(255,255,255,0.22)'), 0.05 * r);
        // sợi tóc
        ctx.globalAlpha = 0.55;
        const sr = rng(7 + Math.round(r));
        for (let k = 0; k < (ch.strands ?? 7); k++) { const x0 = (-0.85 + k * 0.26 + sr() * 0.08) * r, y0 = (-0.98 + sr() * 0.1) * r; thStroke(c => { c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 0.12 * r, y0 + 0.25 * r, x0 + 0.05 * r + sr() * 0.08 * r, y0 + 0.55 * r); }, lw * 0.42, ch.hairLine || '#1a1a1a'); }
        ctx.globalAlpha = 1;
      });
      thShape(hpath, null, lw);
      ctx.restore();
    }
    thShape(hp, null, lw);
    if (hs !== 'none' && hs !== 'bald') { ctx.save(); if (f < 0) ctx.scale(-1, 1); thShape(c => nvHairPath(c, r, hs), null, lw); ctx.restore(); }
    if (hs === 'bald') thBaldTufts(ch, r, lw);
    thFace(ch, r, lw);
    if (ch.crown) at(0.05 * r * f + (ch.crownDx || 0), -0.98 * r + (ch.crownDy || 0), (ch.crownRot || 0.06) * f, 1, () => {
      const cp = c => { c.moveTo(-0.42 * r, 0); c.lineTo(0.42 * r, 0); c.lineTo(0.5 * r, -0.42 * r); c.lineTo(0.24 * r, -0.2 * r); c.lineTo(0, -0.5 * r); c.lineTo(-0.24 * r, -0.2 * r); c.lineTo(-0.5 * r, -0.42 * r); c.closePath(); };
      thShape(cp, thLG(0, -0.5 * r, 0, 0, [[0, '#f6d873'], [1, '#c9932e']]), lw * 0.8);
      [-0.5, 0, 0.5].forEach((k, i) => thShape(c => c.arc(k * r, [-0.42, -0.5, -0.42][i] * r, 0.055 * r, 0, 7), '#f1cc5c', lw * 0.5));
      thShape(c => c.ellipse(0, -0.12 * r, 0.065 * r, 0.065 * r, 0, 0, 7), '#c0392b', lw * 0.45);
    });
  });
}

// thân: áo có bóng mềm + bóng đầu đổ xuống
function thTorso(ch, lw) {
  nvTorsoWithLw(ch, lw);
  const L = TH.light, top = NV_T.top;
  clipped(nvTorsoPath, () => {
    ctx.fillStyle = thLG(0, top, 0, NV_T.bot, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.28)']]); ctx.fillRect(-160, top - 40, 320, 340);
    thSoft(() => thFill(c => c.ellipse(-L * 95, top + 120, 50, 190, 0, 0, 7), 'rgba(0,0,0,0.20)'), 22);
    thSoft(() => thFill(c => c.ellipse(0, top - 6, 120, 34, 0, 0, 7), 'rgba(0,0,0,0.32)'), 14);
    if (ch.folds) { ctx.globalAlpha = 0.35; [[-40, top + 60, -55, top + 150], [42, top + 70, 58, top + 160]].forEach(([a, b2, c2, d]) => thStroke(c => { c.moveTo(a, b2); c.quadraticCurveTo((a + c2) / 2 + 8, (b2 + d) / 2, c2, d); }, lw * 0.5)); ctx.globalAlpha = 1; }
  });
  thShape(nvTorsoPath, null, lw);
}
function nvTorsoWithLw(ch, lw) { const L0 = LWK; nvTorso(ch, lw / L0); }

// người kiểu thumbnail: cùng khung nv2, tay que dày hơn
function thChar(ch) {
  at(ch.x, ch.y, ch.rot || 0, ch.s, () => {
    const L0 = LWK; LWK = 1;
    const lw = (ch.lw || 7.4) / ch.s, alw = (ch.alw || 10) / ch.s;
    const tw = ch.tw || 1; // thân rộng hơn video (thumbnail: vai to, Pablo #0)
    const arms = (ch.arms || []).map(a => Object.assign({}, a, { from: [a.from[0] * tw, a.from[1]] }));
    arms.filter(a => !a.front).forEach(a => nvArm(a, alw));
    ctx.save(); ctx.scale(tw, 1); thTorso(ch, lw); ctx.restore();
    arms.filter(a => a.front).forEach(a => nvArm(a, alw));
    thHead(ch, lw);
    if (ch.after) ch.after(alw);
    LWK = L0;
  });
}

// ---------- chữ thumbnail ----------
// Montserrat 900, trắng, viền đen, quầng tối mềm phía sau. Tự co cho vừa maxW.
function thTitle(txt, cx, yBase, size, maxW = 1120, o = {}) {
  ctx.save(); screen();
  ctx.font = `${o.weight || 900} ${size}px Mont`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = (o.track || 0) + 'px';
  const w = ctx.measureText(txt).width; const k = Math.min(1, maxW / w);
  ctx.translate(cx, yBase); ctx.scale(k, k);
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  // quầng tối mềm
  ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,0,0,0.8)'; ctx.shadowBlur = o.glowBlur || 34; ctx.lineWidth = size * 0.13; ctx.strokeStyle = o.glowCore || 'rgba(0,0,0,0.55)'; ctx.strokeText(txt, 0, 0); ctx.restore();
  ctx.lineWidth = (o.ol || 8.5) / k * 1; ctx.strokeStyle = '#000'; ctx.strokeText(txt, 0, 0);
  ctx.fillStyle = o.fill || '#ffffff'; ctx.fillText(txt, 0, 0);
  ctx.restore();
  return w * k;
}

// ---------- đồ thumbnail ----------
// hộp băng thuê (gáy nhìn nghiêng) — xanh, nhãn vàng, có bóng
function thTape(x, y, w, rot = 0, o = {}) {
  at(x, y, rot, 1, () => {
    const h = w * (o.hk || 0.3), lw = o.lw || Math.max(1.6, w / 40);
    thShape(c => rrect(c, -w / 2, -h / 2, w, h, h * 0.12), thLG(0, -h / 2, 0, h / 2, [[0, o.hi || '#3f77c4'], [1, o.col || '#24508f']]), lw);
    thShape(c => rrect(c, -w * 0.3, -h * 0.3, w * 0.6, h * 0.6, 2), o.lab || '#f2c64a', lw * 0.7);
    if (o.txt !== false && w > 60) { ctx.save(); ctx.font = `800 ${h * 0.34}px Mont`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#23324f'; ctx.fillText(o.txt || 'VIDEO', 0, h * 0.02); ctx.restore(); }
    thFill(c => c.rect(-w / 2 + lw, -h / 2 + lw, w - 2 * lw, h * 0.14), 'rgba(255,255,255,0.18)');
  });
}
// đống băng: nhiều hộp chồng lệch nhau
function thTapePile(cx, base, wide, high, seed, wTape = 80, o = {}) {
  const R = rng(seed); const rows = Math.round(high / (wTape * 0.3));
  for (let i = 0; i < rows; i++) {
    const y = base - i * wTape * 0.29, k = 1 - (i / rows) * (o.taper === false ? 0 : 0.75), n = Math.max(1, Math.round(wide * k / wTape));
    for (let j = 0; j < n; j++) { const x = cx - (n - 1) * wTape * 0.52 + j * wTape * 1.04 + (R() - 0.5) * wTape * 0.3; thTape(x, y, wTape * (0.9 + R() * 0.2), (R() - 0.5) * 0.18, { col: R() < 0.15 ? '#1e3f72' : '#24508f', txt: false, lw: o.lw }); }
  }
}
// ---------- đồ của đề mẫu "cơn sốt hoa tulip 1637" (tự vẽ, không thương hiệu) ----------
// hoa tulip: bông 3 cánh nhọn, thân + 2 lá. (x, y) = tâm bông. o.col = [màu, màu tối]; o.flame = cánh trắng sọc lửa đỏ (loại đắt nhất)
function thTulip(x, y, s = 1, o = {}) {
  at(x, y, o.rot || 0, s, () => {
    const lw = o.lw || 5, st = o.stem === undefined ? 120 : o.stem;
    if (st) {
      [-1, 1].forEach(k => thShape(c => { c.moveTo(0, st); c.quadraticCurveTo(k * 46, st * 0.62, k * 30, st * 0.25); c.quadraticCurveTo(k * 12, st * 0.65, 0, st); c.closePath(); }, k < 0 ? '#4f8f43' : '#3c7535', lw));
      thStroke(c => { c.moveTo(0, st); c.quadraticCurveTo(4, st * 0.5, 0, 22); }, lw + 6, OL); thStroke(c => { c.moveTo(0, st); c.quadraticCurveTo(4, st * 0.5, 0, 22); }, 6, '#4a8a3f');
    }
    const cup = c => { c.moveTo(-36, -42); c.bezierCurveTo(-48, 6, -26, 32, 0, 32); c.bezierCurveTo(26, 32, 48, 6, 36, -42); c.lineTo(17, -16); c.lineTo(0, -52); c.lineTo(-17, -16); c.closePath(); };
    const [m, d] = o.flame ? ['#fbf5ea', '#e2d6c4'] : (o.col || ['#e2453c', '#a82a26']);
    thShape(cup, thLG(-40, -50, 40, 32, [[0, m], [1, d]]));
    clipped(cup, () => {
      if (o.flame) { [[-30, 1], [-14, -1], [2, 1], [18, -1], [32, 1]].forEach(([fx, k]) => thStroke(c => { c.moveTo(fx, 34); c.quadraticCurveTo(fx + k * 9, 0, fx - k * 4, -30); c.quadraticCurveTo(fx + k * 5, -40, fx, -56); }, 7, '#c8262c')); }
      thSoft(() => thFill(c => c.ellipse(-16, -10, 9, 22, 0.2, 0, 7), 'rgba(255,255,255,0.45)'), 3);
      thFill(c => c.ellipse(20, 14, 26, 24, 0, 0, 7), 'rgba(0,0,0,0.12)');
    });
    ctx.globalAlpha = 0.55; [-1, 1].forEach(k => thStroke(c => { c.moveTo(k * 17, -16); c.quadraticCurveTo(k * 12, 10, k * 4, 30); }, lw * 0.6)); ctx.globalAlpha = 1;
    thShape(cup, null, lw);
  });
}
// củ tulip (hình củ hành nâu, rễ ngắn)
function thBulb(x, y, s = 1, rot = 0, o = {}) {
  at(x, y, rot, s, () => {
    const lw = o.lw || 4.5, b = c => { c.moveTo(0, -42); c.bezierCurveTo(10, -22, 38, -8, 34, 14); c.bezierCurveTo(30, 32, -30, 32, -34, 14); c.bezierCurveTo(-38, -8, -10, -22, 0, -42); c.closePath(); };
    thShape(b, thLG(-30, -40, 30, 30, [[0, o.hi || '#d39a64'], [1, o.col || '#7d5233']]));
    clipped(b, () => { ctx.globalAlpha = 0.45; [-14, 0, 14].forEach(k => thStroke(c => { c.moveTo(k * 0.3, -38); c.quadraticCurveTo(k * 1.6, 0, k, 28); }, lw * 0.55, '#4a2f1c')); ctx.globalAlpha = 1; });
    thShape(b, null, lw);
    [-12, -4, 4, 12].forEach(k => thStroke(c => { c.moveTo(k, 27); c.lineTo(k * 1.3, 38); }, lw * 0.6));
  });
}
// chậu đất nung. (x, y) = giữa miệng chậu
function thPot(x, y, w, o = {}) {
  const lw = o.lw || Math.max(3, w / 22), h = w * 0.82, rh = w * 0.2;
  thShape(c => { c.moveTo(x - w * 0.44, y + rh); c.lineTo(x + w * 0.44, y + rh); c.lineTo(x + w * 0.33, y + h); c.lineTo(x - w * 0.33, y + h); c.closePath(); }, thLG(x - w / 2, 0, x + w / 2, 0, [[0, o.hi || '#d8794e'], [1, o.col || '#9c4a2c']]), lw);
  thShape(c => rrect(c, x - w / 2, y, w, rh, rh * 0.25), thLG(x - w / 2, 0, x + w / 2, 0, [[0, '#e48a5e'], [1, '#b05634']]), lw);
}
// phong bì đỏ (chữ viết, không logo; mặc định không chữ)
function thEnvelope(x, y, w, rot = 0, txt = '', o = {}) {
  at(x, y, rot, 1, () => {
    const h = w * 0.62, lw = o.lw || Math.max(2.4, w / 36);
    if (o.glow) { ctx.save(); ctx.shadowColor = o.glow; ctx.shadowBlur = w * 0.5; thFill(c => rrect(c, -w / 2, -h / 2, w, h, 4), '#d6463d'); ctx.restore(); }
    thShape(c => rrect(c, -w / 2, -h / 2, w, h, 4), thLG(0, -h / 2, 0, h / 2, [[0, '#e0544a'], [1, '#a92f2a']]), lw);
    thStroke(c => { c.moveTo(-w / 2 + lw, -h / 2 + lw); c.lineTo(0, h * 0.08); c.lineTo(w / 2 - lw, -h / 2 + lw); }, lw * 0.8, '#6e1f1b');
    if (txt) { ctx.save(); ctx.font = `800 ${w * 0.17}px Mont`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fbf3ea'; ctx.fillText(txt, 0, h * 0.27); ctx.restore(); }
  });
}
// tối góc kiểu thumbnail đời mới (viền/giữa ~0,65)
function thVignette(k = 0.55, r0 = 0.35) {
  ctx.save(); screen();
  const g = ctx.createRadialGradient(640, 380, 720 * r0, 640, 380, 820);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720); ctx.restore();
}
// dải tối sau chữ (giúp chữ trắng nổi)
function thTopShade(a = 0.55, h = 240) { ctx.save(); screen(); ctx.fillStyle = thLG(0, 0, 0, h, [[0, `rgba(0,0,0,${a})`], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(0, 0, 1280, h); ctx.restore(); }

// cột băng chồng (khối có mặt trên + mặt bên, như cột tiền của Pablo)
function thTapeCol(x, base, w, n, seed, o = {}) {
  const R = rng(seed), h = w * 0.2, d = w * (o.d || 0.22), lw = o.lw || Math.max(2, w / 45);
  for (let i = 0; i < n; i++) {
    const y = base - (i + 1) * h, dx = (R() - 0.5) * w * 0.05;
    const dark = R() < 0.2;
    const fc = dark ? ['#2f5a99', '#1d3d6e'] : ['#3d74c0', '#27518f'];
    // mặt bên phải
    thShape(c => { c.moveTo(x + w / 2 + dx, y); c.lineTo(x + w / 2 + d * 0.6 + dx, y - d * 0.45); c.lineTo(x + w / 2 + d * 0.6 + dx, y - d * 0.45 + h); c.lineTo(x + w / 2 + dx, y + h); c.closePath(); }, dark ? '#16315a' : '#1f427a', lw);
    // mặt trước (gáy băng)
    thShape(c => c.rect(x - w / 2 + dx, y, w, h), thLG(0, y, 0, y + h, [[0, fc[0]], [1, fc[1]]]), lw);
    thShape(c => c.rect(x - w * 0.33 + dx, y + h * 0.25, w * 0.5, h * 0.5), R() < 0.5 ? '#f2c64a' : '#efe7cf', lw * 0.6);
    thFill(c => c.rect(x + w * 0.24 + dx, y + h * 0.3, w * 0.14, h * 0.4), 'rgba(0,0,0,0.25)');
    if (i === n - 1) thShape(c => { c.moveTo(x - w / 2 + dx, y); c.lineTo(x - w / 2 + d * 0.6 + dx, y - d * 0.45); c.lineTo(x + w / 2 + d * 0.6 + dx, y - d * 0.45); c.lineTo(x + w / 2 + dx, y); c.closePath(); }, '#5c8fd6', lw);
  }
}

// ---------- đầu hói kiểu thumbnail (Steve Jobs rkJ9v · Jensen 1GowFT): đỉnh bóng có vệt sáng, tóc hai bên thành chùm có sợi ôm ra sau gáy ----------
const TH_TUFT = [[0.52, -0.74], [0.8, -0.7], [1.0, -0.58], [1.14, -0.52], [1.06, -0.4], [1.2, -0.28], [1.1, -0.15], [1.22, -0.02], [1.11, 0.09], [1.18, 0.23], [1.05, 0.3], [1.08, 0.42], [0.95, 0.42], [0.9, 0.3], [0.93, 0.13], [0.87, -0.04], [0.89, -0.22], [0.8, -0.38], [0.7, -0.52], [0.6, -0.64]];
function thTuftPath(c, r, s) {
  const P = TH_TUFT.map(([x, y]) => [x * r * s, y * r]);
  c.moveTo((P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2);
  for (let i = 1; i <= P.length; i++) { const a = P[i % P.length], b = P[(i + 1) % P.length]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  c.closePath();
}
function thBaldBack(ch, r, lw) { // vành tóc sau gáy, lộ ra hai bên dưới tai
  const col = ch.hair || '#9a9a96';
  thShape(c => { c.moveTo(-1.06 * r, -0.2 * r); c.quadraticCurveTo(-1.16 * r, 0.3 * r, -0.86 * r, 0.6 * r); c.lineTo(0.86 * r, 0.6 * r); c.quadraticCurveTo(1.16 * r, 0.3 * r, 1.06 * r, -0.2 * r); c.closePath(); }, thLG(0, -0.2 * r, 0, 0.6 * r, [[0, '#7a7975'], [1, '#5a5955']]), lw * 0.8);
}
function thBaldTop(ch, r, lw, L) { // vệt sáng + bóng trên đỉnh hói, vài nếp da
  clipped(c => c.arc(0, 0, r, 0, 7), () => {
    thSoft(() => thFill(c => c.ellipse(L * 0.18 * r, -0.66 * r, 0.42 * r, 0.2 * r, L * 0.25, 0, 7), 'rgba(255,252,245,0.55)'), 0.07 * r);
    thFill(c => c.ellipse(L * 0.3 * r, -0.72 * r, 0.12 * r, 0.05 * r, L * 0.35, 0, 7), 'rgba(255,255,255,0.75)');
    thSoft(() => thFill(c => c.ellipse(-L * 0.55 * r, -0.62 * r, 0.5 * r, 0.32 * r, -L * 0.5, 0, 7), 'rgba(110,65,35,0.22)'), 0.1 * r);
    if (ch.stubble !== false) { // râu lún phún quanh cằm (kết cấu như Steve Jobs)
      const R = rng(31); ctx.fillStyle = 'rgba(70,60,55,0.2)';
      for (let i = 0; i < 300; i++) { const a = R() * Math.PI, rr = (0.55 + R() * 0.43) * r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.95 + 0.06 * r; if (y > 0.25 * r) { ctx.beginPath(); ctx.arc(x, y, 0.006 * r + R() * 0.005 * r, 0, 7); ctx.fill(); } }
    }
  });
}
function thBaldTufts(ch, r, lw) { // chùm tóc hai bên (vẽ đè lên mép đầu)
  const col = ch.hair || '#9a9a96', hi = ch.hairHi || '#c4c3bf';
  [-1, 1].forEach(s => {
    thShape(c => thTuftPath(c, r, s), thLG(0, -0.6 * r, 0, 0.45 * r, [[0, hi], [1, col]]));
    clipped(c => thTuftPath(c, r, s), () => {
      ctx.globalAlpha = 0.6;
      for (let k = 0; k < 5; k++) { const x0 = (0.62 + k * 0.1) * r; thStroke(c => { c.moveTo(s * x0, -0.68 * r + k * 0.04 * r); c.quadraticCurveTo(s * (x0 + 0.22 * r / r * r * 0 + 0.2 * r), -0.2 * r, s * (x0 + 0.24 * r), 0.25 * r + k * 0.03 * r); }, lw * 0.38, '#5d5c57'); }
      ctx.globalAlpha = 1;
      thSoft(() => thFill(c => c.ellipse(s * 0.98 * r, -0.4 * r, 0.06 * r, 0.12 * r, 0, 0, 7), 'rgba(255,255,255,0.35)'), 0.02 * r);
    });
    thShape(c => thTuftPath(c, r, s), null, lw * 0.85);
  });
}
