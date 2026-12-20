// ===== nv2.js — con rối kiểu kênh mẫu ĐỜI MỚI (đo từ khung 1GowFT 14.0 / 24.5 / 108.5 / 234.0, AKrjI9 46.0, eS1zZK 26.0) =====
// Ghi đè drawChar/drawHead/... của engine.js (máy 2-A). Đơn vị: chân ở (0,0), cao toàn thân ~620 khi s = 1.
// Đặc điểm đời mới (khác đời cũ mà bản 2-A học):
//  - đầu TRÒN (không dẹt), to ≈ 40 % thân, đè lên đỉnh thân, không cổ
//  - mặt thấp: mắt ở dưới tâm đầu, miệng nhỏ ở nửa dưới; tóc phủ nửa trên
//  - nét viền mảnh hơn (~4,5 px @720 ở trung cảnh), tay/chân que một nét đen mảnh, cong mềm, không khuỷu, không bàn tay
//  - thân trứng; màu áo trầm dịu, 1 dải sáng nhạt ngang vai + 1 dải tối nhẹ ở mép xa (bóng nhẹ, mép cứng)
//  - da: lưỡi liềm tối nhẹ phía sau đầu (phía ngược hướng nhìn)
const NV_R = 118, NV_HY = -496;                 // bán kính đầu, tâm đầu
const NV_T = { top: -392, bot: -146, wTop: 74, wMid: 100 };
const NV_SHL = [-66, -350], NV_SHR = [66, -350]; // vai (gốc tay) trong mép thân
const SH_L = NV_SHL, SH_R = NV_SHR;

// tông dịu kiểu đời mới
const SKIN = {
  peach: ['#efcda4', '#d4ae84'], tan: ['#d9b48a', '#bb956c'], white: ['#f4f4f2', '#c9c9c6'],
  brown: ['#a8754f', '#8c5f3e'], grey: ['#9a9a9a', '#808080'],
};
const CLOTH = {
  navy: ['#2e3a57', '#232c44', '#3f4c6b'], charcoal: ['#3b3d40', '#2c2e30', '#4d5054'], black: ['#2a2b2d', '#1d1e20', '#3c3d40'],
  sky: ['#a9c1d8', '#8fa8c0', '#c3d4e4'], white: ['#ecece8', '#c9c9c4', '#f6f6f3'], grey: ['#8e9195', '#76797d', '#a3a6aa'],
  blue: ['#3f6aa6', '#33578a', '#5a82b8'], green: ['#5f7a5a', '#4d6449', '#7a9273'], maroon: ['#7d3b3d', '#653032', '#94504f'],
  tan: ['#b08a5e', '#93724c', '#c4a074'], brown: ['#6b4a35', '#573c2b', '#80604a'], red: ['#a8443f', '#8a3733', '#bd5c55'],
  olive: ['#6f6a45', '#5b5739', '#86805a'], purple: ['#6a5a86', '#56496e', '#82729c'], mustard: ['#c49a3c', '#a68030', '#d4b05a'],
};

// ---------- tóc ----------
function nvHairPath(c, r, st) {
  if (st === 'curly') { // tóc xoăn: mép răng cưa tròn
    c.moveTo(-1.02 * r, 0.12 * r);
    const pts = 11; for (let i = 0; i <= pts; i++) { const a = Math.PI * (1.04 + i / pts * 0.92); const rr = 1.14 * r; c.quadraticCurveTo(Math.cos(a - 0.08) * (rr + 0.12 * r), Math.sin(a - 0.08) * (rr + 0.12 * r) - 0.04 * r, Math.cos(a) * rr, Math.sin(a) * rr - 0.04 * r); }
    c.lineTo(1.03 * r, 0.0 * r); c.quadraticCurveTo(0.96 * r, -0.34 * r, 0.7 * r, -0.4 * r);
    for (let i = 0; i < 5; i++) { const x0 = 0.7 - i * 0.32, x1 = x0 - 0.32; c.quadraticCurveTo((x0 + x1) / 2 * r, -0.2 * r, x1 * r, -0.4 * r + (i % 2) * 0.04 * r); }
    c.quadraticCurveTo(-0.92 * r, -0.2 * r, -1.02 * r, 0.12 * r); c.closePath(); return;
  }
  if (st === 'part') { // rẽ ngôi, mái hất về phía nhìn
    c.moveTo(-1.03 * r, 0.1 * r); c.bezierCurveTo(-1.1 * r, -0.7 * r, -0.6 * r, -1.14 * r, 0.05 * r, -1.12 * r);
    c.bezierCurveTo(0.7 * r, -1.1 * r, 1.08 * r, -0.66 * r, 1.04 * r, -0.12 * r);
    c.bezierCurveTo(0.9 * r, -0.42 * r, 0.5 * r, -0.56 * r, 0.1 * r, -0.5 * r);
    c.bezierCurveTo(-0.3 * r, -0.46 * r, -0.62 * r, -0.36 * r, -0.78 * r, -0.12 * r);
    c.quadraticCurveTo(-0.84 * r, 0.06 * r, -1.03 * r, 0.1 * r); c.closePath(); return;
  }
  if (st === 'bald') { // hói: tóc chỉ hai bên + sau gáy
    c.moveTo(-1.04 * r, 0.12 * r); c.bezierCurveTo(-1.08 * r, -0.24 * r, -0.96 * r, -0.5 * r, -0.8 * r, -0.62 * r);
    c.quadraticCurveTo(-0.7 * r, -0.36 * r, -0.74 * r, -0.08 * r); c.quadraticCurveTo(-0.8 * r, 0.08 * r, -1.04 * r, 0.12 * r); c.closePath();
    c.moveTo(1.04 * r, 0.05 * r); c.bezierCurveTo(1.08 * r, -0.28 * r, 0.96 * r, -0.5 * r, 0.84 * r, -0.58 * r);
    c.quadraticCurveTo(0.78 * r, -0.34 * r, 0.82 * r, -0.08 * r); c.closePath(); return;
  }
  if (st === 'bun') { // tóc búi (nữ)
    c.moveTo(-1.06 * r, 0.42 * r); c.bezierCurveTo(-1.16 * r, -0.6 * r, -0.6 * r, -1.16 * r, 0.05 * r, -1.13 * r);
    c.bezierCurveTo(0.74 * r, -1.1 * r, 1.14 * r, -0.6 * r, 1.06 * r, 0.3 * r);
    c.lineTo(0.9 * r, 0.1 * r); c.bezierCurveTo(0.86 * r, -0.36 * r, 0.5 * r, -0.6 * r, 0.0, -0.58 * r);
    c.bezierCurveTo(-0.5 * r, -0.6 * r, -0.86 * r, -0.3 * r, -0.88 * r, 0.24 * r); c.closePath();
    c.moveTo(-0.3 * r, -1.08 * r); c.ellipse(-0.05 * r, -1.22 * r, 0.32 * r, 0.24 * r, 0, Math.PI * 0.95, Math.PI * 2.05); c.closePath(); return;
  }
  if (st === 'long') { // tóc dài ngang vai (nữ)
    c.moveTo(-1.08 * r, 0.9 * r); c.bezierCurveTo(-1.24 * r, -0.4 * r, -0.8 * r, -1.18 * r, 0.05 * r, -1.14 * r);
    c.bezierCurveTo(0.86 * r, -1.12 * r, 1.24 * r, -0.4 * r, 1.08 * r, 0.9 * r);
    c.lineTo(0.84 * r, 0.86 * r); c.bezierCurveTo(0.94 * r, 0.0, 0.66 * r, -0.5 * r, 0.12 * r, -0.56 * r);
    c.bezierCurveTo(-0.3 * r, -0.4 * r, -0.86 * r, -0.2 * r, -0.86 * r, 0.86 * r); c.closePath(); return;
  }
  // 'short': mái ngắn có 3 chỏm nhọn (như Jensen trẻ 1GowFT 14.0)
  c.moveTo(-1.03 * r, 0.06 * r); c.bezierCurveTo(-1.1 * r, -0.72 * r, -0.62 * r, -1.14 * r, 0.02 * r, -1.13 * r);
  c.bezierCurveTo(0.68 * r, -1.12 * r, 1.08 * r, -0.7 * r, 1.04 * r, -0.08 * r);
  c.quadraticCurveTo(0.98 * r, -0.3 * r, 0.86 * r, -0.4 * r);
  c.lineTo(0.62 * r, -0.36 * r); c.lineTo(0.5 * r, -0.5 * r); c.lineTo(0.38 * r, -0.34 * r); c.lineTo(0.26 * r, -0.5 * r); c.lineTo(0.12 * r, -0.36 * r);
  c.bezierCurveTo(-0.2 * r, -0.5 * r, -0.6 * r, -0.44 * r, -0.76 * r, -0.16 * r);
  c.quadraticCurveTo(-0.84 * r, 0.04 * r, -1.03 * r, 0.06 * r); c.closePath();
}

function nvEyes(ch, r) {
  const f = ch.facing || 1, lk = ch.look || 0;
  const ey = 0.17 * r, ex = (0.04 + 0.22 * lk) * r * f, sp = (0.29 - 0.07 * lk) * r, erx = 0.05 * r, ery = 0.088 * r; // mắt cách ~29 % bề ngang đầu (AKrjI9 46.5)
  const xs = [ex - sp, ex + sp]; const st = ch.eyes || 'open';
  xs.forEach((x, i) => {
    if (st === 'open') ell(x, ey, erx, ery, OL);
    else if (st === 'wide') { ell(x, ey, erx * 1.15, ery * 1.15, OL); }
    else if (st === 'half') clipped(c => c.rect(x - 12, ey - ery * 0.2, 24, ery * 1.4), () => ell(x, ey, erx, ery, OL));
    else if (st === 'closed') line([[x - 0.06 * r, ey + 2], [x + 0.06 * r, ey + 2]], 3.2);
    else if (st === 'happy') shp(c => { c.moveTo(x - 0.07 * r, ey + 3); c.quadraticCurveTo(x, ey - 0.08 * r, x + 0.07 * r, ey + 3); }, null, 3.2);
    else if (st === 'squeeze') { const d = i === 0 ? 1 : -1; line([[x - 0.06 * r * d, ey - 0.06 * r], [x + 0.05 * r * d, ey], [x - 0.06 * r * d, ey + 0.06 * r]], 3.2); }
    else if (st === 'side') ell(x + 0.03 * r * f, ey, erx, ery, OL);
  });
  if (ch.glasses) { // gọng chữ nhật mảnh (đời mới)
    const gw = 0.42 * r, gh = 0.2 * r; // kính ~50 % bề ngang đầu (1GowFT 226.5)
    xs.forEach(x => shp(c => rrect(c, x - gw / 2 - 2, ey - gh / 2 - 1, gw + 4, gh + 2, 4), null, 2.8));
    line([[xs[0] + gw / 2 + 2, ey - 2], [xs[1] - gw / 2 - 2, ey - 2]], 2.4);
  }
  const b = ch.brows; if (!b) return;
  const by = ey - 0.2 * r;
  xs.forEach((x, i) => {
    const inn = i === 0 ? 1 : -1, w = 0.1 * r;
    if (b === 'angry') line([[x - w * inn, by - 5], [x + w * inn, by + 4]], 3.2);
    else if (b === 'worried') line([[x - w * inn, by + 4], [x + w * inn, by - 5]], 3.2);
    else if (b === 'raised') shp(c => { c.moveTo(x - w, by - 1); c.quadraticCurveTo(x, by - 9, x + w, by - 1); }, null, 3);
    else if (b === 'sly') { if (i === (f > 0 ? 1 : 0)) shp(c => { c.moveTo(x - w, by - 4); c.quadraticCurveTo(x, by - 13, x + w, by - 4); }, null, 3); else line([[x - w, by + 3], [x + w, by + 2]], 3); }
  });
}
function nvMouth(ch, r) {
  const f = ch.facing || 1, lk = ch.look || 0;
  const mx = (0.04 + 0.24 * lk) * r * f, my = 0.52 * r, m = ch.mouth || 'line', w = 0.15 * r;
  at(mx, my, 0, 1, () => {
    const lw = 3.1;
    if (m === 'line') shp(c => { c.moveTo(-w, 0); c.quadraticCurveTo(0, 2, w, 0); }, null, lw);
    else if (m === 'smile') shp(c => { c.moveTo(-w * 1.15, -4); c.quadraticCurveTo(0, 10, w * 1.15, -4); }, null, lw);
    else if (m === 'smirk') shp(c => { c.moveTo(-w, 2); c.quadraticCurveTo(w * 0.2, 7, w * 1.1, -7); }, null, lw);
    else if (m === 'frown') shp(c => { c.moveTo(-w, 5); c.quadraticCurveTo(0, -6, w, 5); }, null, lw);
    else if (m === 'o') ell(0, 1, 0.06 * r, 0.08 * r, '#fff', lw);
    else if (m === 'seed') shp(c => { c.moveTo(-w, 0); c.quadraticCurveTo(0, -6, w, 0); c.quadraticCurveTo(0, 11, -w, 0); c.closePath(); }, '#fff', lw);
    else if (m === 'D') shp(c => { c.moveTo(-w * 1.4, -4); c.quadraticCurveTo(0, -1, w * 1.4, -4); c.bezierCurveTo(w * 1.2, 0.2 * r, -w * 1.2, 0.2 * r, -w * 1.4, -4); c.closePath(); }, '#fff', lw);
    else if (m === 'grit') { shp(c => rrect(c, -w * 1.2, -8, w * 2.4, 17, 6), '#fff', lw); line([[-w * 1.1, 0.5], [w * 1.1, 0.5]], 2); }
    else if (m === 'press') { shp(c => { c.moveTo(-w * 0.7, 0); c.quadraticCurveTo(0, -3, w * 0.7, 0); }, null, lw); [-1, 1].forEach(s => shp(c => { c.moveTo(s * w * 0.95, -6); c.quadraticCurveTo(s * w * 1.35, 0, s * w * 0.95, 6); }, null, 2.4)); }
  });
}

// đầu: tròn, lưỡi liềm tối nhẹ phía sau, tóc phủ nửa trên
function nvHead(ch, lw) {
  const r = NV_R * (ch.headK || 1), f = ch.facing || 1;
  const [sk, sks] = ch.skinC || SKIN.peach;
  at(0, NV_HY + (ch.headDy || 0), ch.headRot || 0, 1, () => {
    if (ch.back) { // 3/4 sau (1GowFT 203.5–214.0): tóc phủ đỉnh + nửa sau, da chia 2 tông bằng đường cong, mép kính/mắt + khoé miệng lộ ở rìa trước
      const bald = ch.hairStyle === 'bald';
      clipped(c => c.arc(0, 0, r, 0, 7), () => {
        ctx.fillStyle = sk; ctx.fillRect(-r - 4, -r - 4, 2 * r + 8, 2 * r + 8);
        ctx.fillStyle = sks; ctx.beginPath(); ctx.moveTo(0.22 * r * f, -1.2 * r); ctx.bezierCurveTo(0.42 * r * f, -0.3 * r, 0.36 * r * f, 0.5 * r, 0.12 * r * f, 1.2 * r); ctx.lineTo(-1.3 * r * f, 1.2 * r); ctx.lineTo(-1.3 * r * f, -1.2 * r); ctx.closePath(); ctx.fill();
        if (bald) { ctx.fillStyle = ch.hair || '#9a9a96'; ctx.beginPath(); ctx.ellipse(-0.92 * r * f, 0.3 * r, 0.42 * r, 0.62 * r, 0.2 * f, 0, 7); ctx.fill(); }
        else if (!ch.bald) {
          ctx.fillStyle = ch.hair || '#2f302f'; ctx.beginPath();
          ctx.moveTo(-1.2 * r * f, 0.36 * r); ctx.bezierCurveTo(-0.7 * r * f, 0.3 * r, -0.3 * r * f, 0.1 * r, -0.05 * r * f, -0.12 * r);
          ctx.bezierCurveTo(0.2 * r * f, -0.3 * r, 0.5 * r * f, -0.34 * r, 0.8 * r * f, -0.42 * r); ctx.lineTo(1.2 * r * f, -0.5 * r); ctx.lineTo(1.2 * r * f, -1.3 * r); ctx.lineTo(-1.2 * r * f, -1.3 * r); ctx.closePath(); ctx.fill();
          ctx.fillStyle = ch.hairHi || '#3e3f3e'; ctx.beginPath(); ctx.ellipse(0.05 * r * f, -0.78 * r, 0.62 * r, 0.24 * r, 0.25 * f, 0, 7); ctx.fill();
        }
      });
      shp(c => c.arc(0, 0, r, 0, 7), null, lw);
      if (!ch.bald && !bald) {
        shp(c => { c.moveTo(-1.0 * r * f, 0.34 * r); c.bezierCurveTo(-0.7 * r * f, 0.3 * r, -0.3 * r * f, 0.1 * r, -0.05 * r * f, -0.12 * r); c.bezierCurveTo(0.2 * r * f, -0.3 * r, 0.5 * r * f, -0.34 * r, 0.97 * r * f, -0.3 * r); }, null, lw * 0.8);
        shp(c => { c.moveTo(0.3 * r * f, -0.7 * r); c.quadraticCurveTo(0.55 * r * f, -0.62 * r, 0.7 * r * f, -0.5 * r); }, null, 2.2);
      } else if (bald) shp(c => { c.ellipse(-0.92 * r * f, 0.3 * r, 0.42 * r, 0.62 * r, 0.2 * f, -Math.PI * 0.6, Math.PI * 0.75); }, null, 2.4);
      // rìa trước: mắt (+ mép kính) + khoé miệng
      const ex = 0.9 * r * f, ey = 0.12 * r;
      if (ch.glasses) shp(c => rrect(c, ex - (f > 0 ? 0.16 * r : -0.02 * r), ey - 0.07 * r, 0.14 * r, 0.14 * r, 3), null, 2.6);
      ell(ex - 0.05 * r * f, ey, 0.032 * r, 0.06 * r, OL);
      shp(c => { c.moveTo(0.98 * r * f, 0.46 * r); c.quadraticCurveTo(0.9 * r * f, 0.5 * r, 0.86 * r * f, 0.44 * r); }, null, 2.6);
      if (ch.stache) shp(c => { c.moveTo(0.99 * r * f, 0.36 * r); c.quadraticCurveTo(0.9 * r * f, 0.34 * r, 0.84 * r * f, 0.4 * r); }, null, 4, ch.stacheCol || '#3a3330');
      return;
    }
    clipped(c => c.arc(0, 0, r, 0, 7), () => {
      ctx.fillStyle = sks; ctx.fillRect(-r - 4, -r - 4, 2 * r + 8, 2 * r + 8);
      ctx.fillStyle = sk; ctx.beginPath(); ctx.arc(0.13 * r * f, -0.1 * r, r, 0, 7); ctx.fill();
      if (ch.blush) { ctx.fillStyle = 'rgba(214,110,96,0.45)'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse((0.06 + 0.24 * (ch.look || 0)) * r * f + s * 0.3 * r, 0.38 * r, 0.09 * r, 0.05 * r, 0, 0, 7); ctx.fill(); }); }
    });
    shp(c => c.arc(0, 0, r, 0, 7), null, lw);
    if (ch.hairStyle !== 'none') {
      const st = ch.hairStyle || 'short';
      ctx.save(); if (f < 0) ctx.scale(-1, 1);
      clipped(c => nvHairPath(c, r, st), () => {
        ctx.fillStyle = ch.hair || '#2f302f'; ctx.fillRect(-r * 1.5, -r * 1.6, r * 3, r * 2.8);
        ctx.fillStyle = ch.hairHi || '#3e3f3e'; ctx.beginPath(); ctx.ellipse(0.1 * r, -1.0 * r, 0.7 * r, 0.3 * r, 0.12, 0, 7); ctx.fill(); // vệt sáng nhạt đỉnh tóc
      });
      shp(c => nvHairPath(c, r, st), null, lw);
      if (st === 'short' || st === 'part') shp(c => { c.moveTo(-0.3 * r, -0.86 * r); c.quadraticCurveTo(0.1 * r, -0.98 * r, 0.42 * r, -0.86 * r); }, null, 2.2);
      ctx.restore();
    }
    nvEyes(ch, r); nvMouth(ch, r);
    if (ch.stache) { const sx = (0.04 + 0.26 * (ch.look || 0)) * r * f; shp(c => { c.moveTo(sx - 0.2 * r, 0.42 * r); c.bezierCurveTo(sx - 0.16 * r, 0.3 * r, sx - 0.04 * r, 0.3 * r, sx, 0.36 * r); c.bezierCurveTo(sx + 0.04 * r, 0.3 * r, sx + 0.16 * r, 0.3 * r, sx + 0.2 * r, 0.42 * r); c.quadraticCurveTo(sx, 0.44 * r, sx - 0.2 * r, 0.42 * r); c.closePath(); }, ch.stacheCol || '#3a3330', 2.4); }
    if (ch.cap) { const hc = ch.cap; shp(c => { c.moveTo(-1.02 * r, -0.3 * r); c.bezierCurveTo(-1.0 * r, -1.28 * r, 1.0 * r, -1.28 * r, 1.02 * r, -0.3 * r); c.closePath(); }, hc, lw); shp(c => { c.moveTo(0.1 * r * f, -0.36 * r); c.quadraticCurveTo(0.9 * r * f, -0.5 * r, 1.36 * r * f, -0.3 * r); c.quadraticCurveTo(0.9 * r * f, -0.2 * r, 0.1 * r * f, -0.3 * r); c.closePath(); }, hc, lw); }
    if (ch.crown) at(0.05 * r * f, -0.98 * r, 0.06 * f, 1, () => { poly([[-0.42 * r, 0], [0.42 * r, 0], [0.5 * r, -0.42 * r], [0.24 * r, -0.2 * r], [0, -0.5 * r], [-0.24 * r, -0.2 * r], [-0.5 * r, -0.42 * r]], '#e3b84a', lw * 0.8); [-0.5, 0, 0.5].forEach((k, i) => ell(k * r, [-0.42, -0.5, -0.42][i] * r, 0.05 * r, 0.05 * r, '#e3b84a', 2.2)); ell(0, -0.1 * r, 0.06 * r, 0.06 * r, '#b84a3f', 2); });
    if (ch.sweat) shp(c => { const x = -0.62 * r * f, y = -0.1 * r; c.moveTo(x, y - 0.12 * r); c.quadraticCurveTo(x + 0.07 * r, y + 0.02 * r, x, y + 0.04 * r); c.quadraticCurveTo(x - 0.07 * r, y + 0.02 * r, x, y - 0.12 * r); c.closePath(); }, '#cfeaf2', 2.2);
  });
}

function nvTorsoPath(c) {
  const { top, bot, wTop, wMid } = NV_T;
  c.moveTo(-wTop, top + 30); c.quadraticCurveTo(-wTop + 4, top, -wTop + 34, top - 2);
  c.lineTo(wTop - 34, top - 2); c.quadraticCurveTo(wTop - 4, top, wTop, top + 30);
  c.bezierCurveTo(wTop + 22, top + 110, wMid + 2, bot - 90, wMid, bot - 40);
  c.bezierCurveTo(wMid, bot + 4, wMid * 0.5, bot + 10, 0, bot + 10);
  c.bezierCurveTo(-wMid * 0.5, bot + 10, -wMid, bot + 4, -wMid, bot - 40);
  c.bezierCurveTo(-wMid - 2, bot - 90, -wTop - 22, top + 110, -wTop, top + 30); c.closePath();
}
function nvTorso(ch, lw) {
  const f = ch.facing || 1, top = NV_T.top;
  const [cb, cs, ch_] = ch.cloth || CLOTH.navy;
  clipped(nvTorsoPath, () => {
    ctx.fillStyle = cs; ctx.fillRect(-140, top - 30, 280, 320);
    at(-22 * f, -2, 0, 1, () => shp(nvTorsoPath, cb));          // dải tối nhẹ ở mép xa (phía sau lưng)
    ctx.fillStyle = ch_; ctx.beginPath(); ctx.ellipse(-6 * f, top - 6, 118, 46, 0, 0, 7); ctx.fill(); // dải sáng nhạt ngang vai
    const o = ch.outfit || 'suit';
    if (ch.back) return;
    const sx = (6 + 18 * (ch.look || 0)) * f; // cổ áo dời theo hướng nhìn
    if (o === 'suit') {
      const sh = ch.shirt || '#efefec';
      poly([[sx - 24, top - 4], [sx + 24, top - 4], [sx, top + 96]], sh, 2.4);
      if (ch.tie !== false) poly([[sx - 6, top + 8], [sx + 6, top + 8], [sx + 5, top + 70], [sx, top + 84], [sx - 5, top + 70]], ch.tie || '#9a3a3a', 2.2);
      [-1, 1].forEach(s => poly([[sx + s * 24, top - 6], [sx + s * 40, top + 2], [sx + s * 26, top + 40], [sx + s * 34, top + 48], [sx + s * 3, top + 100]], null, 2.4));
      poly([[sx - 9, top - 3], [sx, top + 12], [sx + 9, top - 3]], sh, 2);
    } else if (o === 'shirt') { // sơ mi: cổ 2 chóp + nẹp + cúc (1GowFT 108.5)
      [-1, 1].forEach(s => poly([[sx, top + 10], [sx + s * 30, top - 6], [sx + s * 26, top + 22]], ch_, 2.4));
      line([[sx, top + 12], [sx + 2, NV_T.bot - 6]], 2.2);
      [top + 46, top + 104, top + 162].forEach(y => ell(sx + 9, y, 3.2, 3.2, OL));
    } else if (o === 'polo') {
      [-1, 1].forEach(s => poly([[sx, top + 12], [sx + s * 32, top - 6], [sx + s * 24, top + 20]], ch_, 2.4));
      line([[sx, top + 12], [sx, top + 58]], 2.2); [top + 28, top + 48].forEach(y => ell(sx + 7, y, 3, 3, OL));
      if (ch.badge) { poly([[sx + 26, top + 70], [sx + 70, top + 66], [sx + 72, top + 92], [sx + 28, top + 96]], ch.badge, 2.2); }
    } else if (o === 'sweater') {
      shp(c => { c.moveTo(sx - 34, top - 2); c.quadraticCurveTo(sx, top + 30, sx + 34, top - 2); }, null, 2.6);
      if (ch.shirtCol) shp(c => { c.moveTo(sx - 30, top - 2); c.quadraticCurveTo(sx, top + 22, sx + 30, top - 2); c.closePath(); }, ch.shirtCol, 2.2);
    } else if (o === 'hoodie') {
      shp(c => { c.moveTo(sx - 46, top - 4); c.quadraticCurveTo(sx, top + 40, sx + 46, top - 4); }, null, 2.6);
      line([[sx - 10, top + 30], [sx - 12, top + 82]], 2.2); line([[sx + 10, top + 30], [sx + 12, top + 82]], 2.2);
      shp(c => { c.moveTo(-58, NV_T.bot - 70); c.lineTo(58, NV_T.bot - 70); c.lineTo(46, NV_T.bot - 20); c.lineTo(-46, NV_T.bot - 20); c.closePath(); }, null, 2.2);
    } else if (o === 'dress') {
      line([[-30, top + 120], [30, top + 120]], 2.2);
    }
  });
  shp(nvTorsoPath, null, lw);
}
// tay que: 1 nét đen mảnh cong mềm, không khuỷu. arm = {from, a(độ), L, b(độ cong), point, hold, front}
function nvArm(arm, lw) {
  const [sx, sy] = arm.from; const L = arm.L || 175;
  let ex, ey; if (arm.to) [ex, ey] = arm.to; else [ex, ey] = [sx + Math.cos(arm.a * D2R) * L, sy + Math.sin(arm.a * D2R) * L];
  const mx = (sx + ex) / 2, my = (sy + ey) / 2, nx = -(ey - sy), ny = ex - sx, b = arm.b || 0;
  const qx = mx + nx * b, qy = my + ny * b;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(qx, qy, ex, ey);
  ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
  if (arm.point) at(ex, ey, Math.atan2(ey - qy, ex - qx), 1, () => { // nắm đen + ngón trỏ
    ell(3, 0, 10, 8.5, OL); shp(c => rrect(c, 4, -8.5, 22, 6.5, 3.2), OL);
  });
  if (arm.hold) at(ex, ey, 0, 1, arm.hold);
  return [ex, ey];
}
function nvLegs(ch, lw) {
  const st = ch.walk; // pha bước (giây) hoặc undefined
  [-1, 1].forEach(s => {
    let fx = s * 30, fy = 0;
    if (st !== undefined) { const ph = Math.sin(st * Math.PI * 2 * 1.6) * s; fx = s * 22 + ph * 40; fy = -Math.max(0, ph) * 14; }
    ctx.beginPath(); ctx.moveTo(s * 34, NV_T.bot - 6); ctx.quadraticCurveTo(s * 36 + (fx - s * 30) * 0.3, -70, fx, fy - 2);
    ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
    const fd = st !== undefined ? (ch.facing || 1) : s; line([[fx, fy - 2], [fx + fd * 16, fy - 3]], lw);
  });
}
function drawChar(ch) {
  at(ch.x, ch.y, ch.rot || 0, ch.s, () => {
    // nét người: ~4,7 px @720 (= 7 px @1080) ở trung/toàn cảnh, cận thì dày lên theo cỡ đầu (1GowFT 227.0: 11–13 px @1080)
    const LW0 = LWK, sc = ch.s, tgt = sc >= 1 ? Math.pow(sc, 0.85) : (sc < 0.55 ? Math.max(0.3, sc / 0.55) : 1); LWK = tgt / sc * (ch.lwMul || 1);
    const lw = 4.7, alw = 4.4 * LWK;
    ch._alw = alw;
    if (ch.shadow !== false && ch.legs !== false) { ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(0, 2, 118, 17, 0, 0, 7); ctx.fill(); }
    if (ch.legs !== false) nvLegs(ch, alw);
    (ch.arms || []).filter(a => !a.front).forEach(a => nvArm(a, alw));
    nvTorso(ch, lw);
    (ch.arms || []).filter(a => a.front).forEach(a => nvArm(a, alw));
    nvHead(ch, lw);
    if (ch.after) ch.after(alw);
    LWK = LW0;
  });
}
// người lạ / đám đông: xám không mặt (đời mới: thân trứng + đầu tròn xám, viền mảnh)
function crowdMan(x, y, s, col, sign, bob = 0) {
  const rr = rng(Math.round(x * 7 + y * 13)), bw = 70 + rr() * 18, bh = 200 + rr() * 40, hr = 88 + rr() * 14;
  at(x, y, 0, s, () => {
    const lw = 3.6 / Math.sqrt(s);
    shp(c => { c.moveTo(-bw, 10); c.bezierCurveTo(-bw - 12, -bh, bw + 12, -bh, bw, 10); c.closePath(); }, col, lw);
    ell(0, -bh - hr * 0.5 + bob, hr, hr, col, lw);
  });
}
// tay que đặt tay "nắm" vật cầm: không vẽ bàn tay — vật nằm ngay đầu que
const pend2 = (t, per = 1.6, ph = 0) => Math.sin(2 * Math.PI * (t / per) + ph);
