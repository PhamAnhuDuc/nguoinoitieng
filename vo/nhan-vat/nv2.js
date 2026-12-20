// ===== nv2.js — con rối kiểu kênh mẫu ĐỜI MỚI (đo từ khung 1GowFT 14.0 / 24.5 / 108.5 / 234.0, AKrjI9 46.0, eS1zZK 26.0) =====
// LỚP VỎ KÊNH MẪU (nạp qua vo/kieu.js). Cần lớp máy may/may.js (shp, ell, line, at, clipped, LWK...). Đơn vị: chân ở (0,0), cao toàn thân ~620 khi s = 1.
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
const TAY_BUONG = [{ from: NV_SHL, a: 100, L: 190, b: -0.2 }, { from: NV_SHR, a: 80, L: 190, b: 0.2 }];   // tay buông mặc định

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
      if (ch.cap) { const hc = ch.cap; shp(c => { c.moveTo(-1.02 * r, -0.3 * r); c.bezierCurveTo(-1.0 * r, -1.28 * r, 1.0 * r, -1.28 * r, 1.02 * r, -0.3 * r); c.closePath(); }, hc, lw); shp(c => { c.moveTo(0.1 * r * f, -0.36 * r); c.quadraticCurveTo(0.9 * r * f, -0.5 * r, 1.36 * r * f, -0.3 * r); c.quadraticCurveTo(0.9 * r * f, -0.2 * r, 0.1 * r * f, -0.3 * r); c.closePath(); }, hc, lw); }   // v1.2: mũ / vương miện hiện cả khi quay lưng
      if (ch.crown) at(0.05 * r * f, -0.98 * r, 0.06 * f, 1, () => { poly([[-0.42 * r, 0], [0.42 * r, 0], [0.5 * r, -0.42 * r], [0.24 * r, -0.2 * r], [0, -0.5 * r], [-0.24 * r, -0.2 * r], [-0.5 * r, -0.42 * r]], '#e3b84a', lw * 0.8); [-0.5, 0, 0.5].forEach((k, i) => ell(k * r, [-0.42, -0.5, -0.42][i] * r, 0.05 * r, 0.05 * r, '#e3b84a', 2.2)); ell(0, -0.1 * r, 0.06 * r, 0.06 * r, '#b84a3f', 2); });
      if (ch.mu) nvMu(ch, r, lw);   // v1.4: khăn xếp / nón lá / mũ cát cả khi quay lưng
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
      const veToc = () => {
      ctx.save(); if (f < 0) ctx.scale(-1, 1);
      clipped(c => nvHairPath(c, r, st), () => {
        ctx.fillStyle = ch.hair || '#2f302f'; ctx.fillRect(-r * 1.5, -r * 1.6, r * 3, r * 2.8);
        ctx.fillStyle = ch.hairHi || '#3e3f3e'; ctx.beginPath(); ctx.ellipse(0.1 * r, -1.0 * r, 0.7 * r, 0.3 * r, 0.12, 0, 7); ctx.fill(); // vệt sáng nhạt đỉnh tóc
      });
      shp(c => nvHairPath(c, r, st), null, lw);
      if (st === 'short' || st === 'part') shp(c => { c.moveTo(-0.3 * r, -0.86 * r); c.quadraticCurveTo(0.1 * r, -0.98 * r, 0.42 * r, -0.86 * r); }, null, 2.2);
      ctx.restore();
      };
      if (NV_MU[ch.mu]) clipped(c => c.rect(-2 * r, -0.5 * r, 4 * r, 3 * r), veToc);   // v1.4: có khăn / nón / mũ thì tóc chỉ lộ dưới vành (không lòi búi, chỏm lên trên)
      else veToc();
    }
    nvEyes(ch, r); nvMouth(ch, r);
    if (ch.stache) { const sx = (0.04 + 0.26 * (ch.look || 0)) * r * f; shp(c => { c.moveTo(sx - 0.2 * r, 0.42 * r); c.bezierCurveTo(sx - 0.16 * r, 0.3 * r, sx - 0.04 * r, 0.3 * r, sx, 0.36 * r); c.bezierCurveTo(sx + 0.04 * r, 0.3 * r, sx + 0.16 * r, 0.3 * r, sx + 0.2 * r, 0.42 * r); c.quadraticCurveTo(sx, 0.44 * r, sx - 0.2 * r, 0.42 * r); c.closePath(); }, ch.stacheCol || '#3a3330', 2.4); }
    if (ch.cap) { const hc = ch.cap; shp(c => { c.moveTo(-1.02 * r, -0.3 * r); c.bezierCurveTo(-1.0 * r, -1.28 * r, 1.0 * r, -1.28 * r, 1.02 * r, -0.3 * r); c.closePath(); }, hc, lw); shp(c => { c.moveTo(0.1 * r * f, -0.36 * r); c.quadraticCurveTo(0.9 * r * f, -0.5 * r, 1.36 * r * f, -0.3 * r); c.quadraticCurveTo(0.9 * r * f, -0.2 * r, 0.1 * r * f, -0.3 * r); c.closePath(); }, hc, lw); }
    if (ch.crown) at(0.05 * r * f, -0.98 * r, 0.06 * f, 1, () => { poly([[-0.42 * r, 0], [0.42 * r, 0], [0.5 * r, -0.42 * r], [0.24 * r, -0.2 * r], [0, -0.5 * r], [-0.24 * r, -0.2 * r], [-0.5 * r, -0.42 * r]], '#e3b84a', lw * 0.8); [-0.5, 0, 0.5].forEach((k, i) => ell(k * r, [-0.42, -0.5, -0.42][i] * r, 0.05 * r, 0.05 * r, '#e3b84a', 2.2)); ell(0, -0.1 * r, 0.06 * r, 0.06 * r, '#b84a3f', 2); });
    if (ch.mu) nvMu(ch, r, lw);   // v1.4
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
  if (ch.outfit === 'aoThe') return nvAoThe(ch, lw);   // v1.4: áo the dài quá gối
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
// ---------- v1.6 · luật tay ≈ 1 thân (sách 5.1.8, K14) — CHỈ THÊM: không kẹp tay, không đổi hình tay hiện có ----------
// Tay que vươn tối đa ≈ 1 lần chiều cao thân (NV_T.bot − NV_T.top = 246 đv người; ngưỡng 1,05 × = 258). Vật xa: người bước lại gần,
// hoặc cầm que chỉ (arm.que). Máy chặn: may/cong-cu/soat_tay.js (soát mọi khung). Ở đây chỉ in 1 dòng console.warn, hình giữ nguyên.
const NV_THAN = NV_T.bot - NV_T.top;                                            // 246 đơn vị người
const NV_TAY_TOI_DA = 1.05;                                                     // × thân (cùng ngưỡng mặc định của soat_tay.js)
const QUE_MAU = '#5e3f26';                                                      // gỗ sẫm, hợp tông dịu đời mới
const _nvTayBao = new Set();
// tay que: 1 nét đen mảnh cong mềm, không khuỷu. arm = {from, a(độ), L, b(độ cong), point, hold, front,
//   v1.6: dai: true   → cố ý cho tay dài (bàn tay vô hình thò từ mép khung, tay khuất sau bàn…): máy soát tay bỏ qua, không cảnh báo
//         que: số     → cầm que chỉ dài <số> đv người, nối tiếp hướng đầu tay (đổi hướng: queGoc, độ)
//         que: [x, y] → que chỉ từ đầu tay tới đúng điểm [x, y] (toạ độ người, như `to`) · queMau: màu que}
function nvArm(arm, lw) {
  const [sx, sy] = arm.from; const L = arm.L || 175;
  let ex, ey; if (arm.to) [ex, ey] = arm.to; else [ex, ey] = [sx + Math.cos(arm.a * D2R) * L, sy + Math.sin(arm.a * D2R) * L];
  if (!arm.dai) {                                                               // v1.6: chỉ cảnh báo, không đổi hình
    const d = Math.hypot(ex - sx, ey - sy);
    if (d > NV_TAY_TOI_DA * NV_THAN) {
      const k = `${sx},${sy}|${Math.round(ex)},${Math.round(ey)}|${Math.floor(GT)}`;
      if (!_nvTayBao.has(k) && _nvTayBao.size < 200) {
        _nvTayBao.add(k);
        console.warn(`[tay dài] ${(d / NV_THAN).toFixed(2)} × thân ở giây ${GT.toFixed(1)} — cho người bước lại gần hoặc cầm que chỉ (arm.que); cố ý thì arm.dai = true. Soát: may/cong-cu/soat_tay.js`);
      }
    }
  }
  const mx = (sx + ex) / 2, my = (sy + ey) / 2, nx = -(ey - sy), ny = ex - sx, b = arm.b || 0;
  let qx = mx + nx * b, qy = my + ny * b;
  ctx.beginPath(); ctx.moveTo(sx, sy);
  if (arm.c1) { ctx.bezierCurveTo(arm.c1[0], arm.c1[1], arm.c2[0], arm.c2[1], ex, ey); [qx, qy] = arm.c2; }   // v1.3: tay cong 2 điểm uốn (ôm đầu) — vẫn 1 nét mềm, không khuỷu
  else ctx.quadraticCurveTo(qx, qy, ex, ey);
  ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
  if (arm.que) {                                                                // v1.6: que chỉ cầm ở đầu tay (tay không có `que` vẽ y như cũ)
    let tx, ty;
    if (Array.isArray(arm.que)) [tx, ty] = arm.que;
    else { const g = arm.queGoc !== undefined ? arm.queGoc * D2R : Math.atan2(ey - qy, ex - qx); tx = ex + Math.cos(g) * arm.que; ty = ey + Math.sin(g) * arm.que; }
    queChi(ex, ey, tx, ty, lw, arm.queMau);
  }
  if (arm.point) at(ex, ey, Math.atan2(ey - qy, ex - qx), 1, () => { // nắm đen + ngón trỏ
    ell(3, 0, 10, 8.5, OL); shp(c => rrect(c, 4, -8.5, 22, 6.5, 3.2), OL);
  });
  if (arm.hold) at(ex, ey, 0, 1, arm.hold);
  return [ex, ey];
}
// v1.6 · que chỉ: thanh gỗ sẫm mảnh viền đen (cùng cây bút với tay que), 10 % cuối đen (đầu que), nắm đen nhỏ ở chỗ cầm.
// (x0, y0) = chỗ cầm, (x1, y1) = đầu que, toạ độ đang vẽ. lw = nét tay. Trong nhân vật dùng arm.que cho gọn;
// ngoài nhân vật (que dựng cạnh bảng, que trên bàn…): queChi(x0, y0, x1, y1, 4.4 * LWK).
function queChi(x0, y0, x1, y1, lw, mau) {
  const g = Math.atan2(y1 - y0, x1 - x0), dd = Math.hypot(x1 - x0, y1 - y0);
  const bx = x0 - Math.cos(g) * lw * 3, by = y0 - Math.sin(g) * lw * 3;       // chuôi lòi ra sau nắm một chút
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = lw * 1.7; ctx.stroke();                 // viền đen
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(x1 - Math.cos(g) * dd * 0.1, y1 - Math.sin(g) * dd * 0.1);
  ctx.strokeStyle = mau || QUE_MAU; ctx.lineWidth = lw * 0.75; ctx.stroke();                                                            // lõi gỗ sẫm; 10 % cuối để đen
  ctx.restore();
  ell(x0, y0, lw * 2.2, lw * 1.9, OL);                                          // nắm đen ôm que (như nắm của point)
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
// toạ độ THẾ GIỚI của miệng và đỉnh đầu (kể cả mũ / vương miện) — dùng cho phụ đề sayNguoi (vo/chu.js)
function diemDau(ch) {
  const r = NV_R * (ch.headK || 1), f = ch.facing || 1, lk = ch.look || 0, s = ch.s || 1, hy = NV_HY + (ch.headDy || 0);
  const tren = ch.crown ? 1.55 : ch.cap ? 1.32 : NV_MU[ch.mu] ? NV_MU[ch.mu].tren : 1.15;   // v1.4: khăn xếp / nón lá / mũ cát
  return { mieng: [ch.x + (0.04 + 0.24 * lk) * r * f * s, ch.y + (hy + 0.52 * r) * s], dinh: [ch.x, ch.y + (hy - tren * r) * s], r: r * s };
}
function drawChar(ch) {
  if (ch.dang === 'ngoiGuc') return nvNgoiGuc(ch);   // v1.3
  at(ch.x, ch.y, ch.rot || 0, ch.s, () => {
    // nét người: ~4,7 px @720 (= 7 px @1080) ở trung/toàn cảnh, cận thì dày lên theo cỡ đầu (1GowFT 227.0: 11–13 px @1080)
    const LW0 = LWK, sc = ch.s, tgt = sc >= 1 ? Math.pow(sc, 0.85) : (sc < 0.55 ? Math.max(0.3, sc / 0.55) : 1); LWK = tgt / sc * (ch.lwMul || 1);
    const lw = 4.7, alw = 4.4 * LWK;
    ch._alw = alw;
    if (ch.shadow !== false && ch.legs !== false) { ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(0, 2, 118, 17, 0, 0, 7); ctx.fill(); }
    if (ch.legs !== false) nvLegs(ch, alw);
    const tay = ch.arms !== undefined ? ch.arms : ch.dang === 'omDau' ? tayOmDau(ch.dangK === undefined ? 1 : ch.dangK, ch) : ch.outfit === 'aoThe' ? TAY_AO_THE : TAY_BUONG;   // v1.2: không truyền arms → tay buông mặc định (arms: [] = cố ý không vẽ tay) · v1.3: dang 'omDau'
    tay.filter(a => !a.front && !a.sauDau).forEach(a => nvArm(a, alw));
    nvTorso(ch, lw);
    tay.filter(a => a.front && !a.sauDau).forEach(a => nvArm(a, alw));
    nvHead(ch, lw);
    tay.filter(a => a.sauDau).forEach(a => nvArm(a, alw));   // v1.3: tay vẽ SAU đầu (đè lên đầu ở đoạn chạm) — ôm đầu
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

// ======================= v1.3 · DÁNG MỚI + ĐÁM ĐÔNG =======================
// nét người theo cỡ (giống drawChar): trả hệ số LWK để nét ra ~7 px @1080 ở trung / toàn cảnh
function nvNetK(sc, mul = 1) { const tgt = sc >= 1 ? Math.pow(sc, 0.85) : (sc < 0.55 ? Math.max(0.3, sc / 0.55) : 1); return tgt / sc * mul; }
const nvKep = (v) => v < 0 ? 0 : v > 1 ? 1 : v;

// ---------- ÔM ĐẦU (1GowFT 199.0 f00399 · GSkySD 233.0 f00467 · sMH8Wc 167 f00335) ----------
// 2 tay que vòng từ hông vai ra ngoài rồi cong lên, đầu que chạm 2 bên đầu ngang tai. 1 nét cong mềm (bezier 2 điểm uốn), không khuỷu, không bàn tay.
// Tay vẽ SAU đầu (sauDau) nên đoạn chạm đầu nằm TRÊN đầu, không bị đầu che.
// k = 0..1: 0 = tay buông, 1 = ôm đầu hẳn → đổi dáng qua vài khung: tayOmDau(nvKep((t - 1.2) / 0.25), ch)
function tayOmDau(k = 1, ch = {}) {
  const r = NV_R * (ch.headK || 1), hy = NV_HY + (ch.headDy || 0);
  const u = nvKep(k), e = u * u * (3 - 2 * u), L = (a, b) => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
  return [-1, 1].map(sd => {
    // tay buông (TAY_BUONG) viết lại dạng bezier 2 điểm uốn tương đương
    const s0 = [sd * 66, -350], e0 = [sd * 99, -163], q0 = [sd * 45.1, -249.8];
    const c10 = [s0[0] + (q0[0] - s0[0]) * 2 / 3, s0[1] + (q0[1] - s0[1]) * 2 / 3], c20 = [e0[0] + (q0[0] - e0[0]) * 2 / 3, e0[1] + (q0[1] - e0[1]) * 2 / 3];
    // ôm đầu: gốc mép thân dưới vai → vòng ra ngoài thấp → lên cao ngoài đầu → đầu que lọt vào trong vành đầu ~12 % bán kính
    const s1 = [sd * 72, -336], c11 = [sd * 1.74 * r, -318], c21 = [sd * 1.56 * r, hy - 0.72 * r], e1 = [sd * 0.83 * r, hy - 0.14 * r];
    return { from: L(s0, s1), to: L(e0, e1), c1: L(c10, c11), c2: L(c20, c21), sauDau: e >= 0.35 };
  });
}

// ---------- NGỒI GỤC (sMH8Wc 900 f01801 · H5GYXh 1043 f02087 · GSkySD 740.5 f01482) ----------
// drawChar(P(F1, { x, y, s, dang: 'ngoiGuc', tay: 'buong' | 'omGoi', cui, guc, facing, look, eyes: 'closed', mouth: 'frown' }))
// y = mặt sàn chỗ mông chạm. Thân trứng ngồi bệt, nghiêng tới `cui` (rad, mặc định 0,14), đầu gục xuống + chúi tới (`guc` 0..1, mặc định 1),
// 2 chân que gối nhọn dựng trước thân, bàn chân móc ngắn chạm sàn. Tay: 'buong' (mặc định, vắt qua gối thõng xuống) · 'omGoi' (vòng ôm trước ống chân).
function nvNgoiGuc(ch) {
  const f = ch.facing || 1, cui = (ch.cui === undefined ? 0.14 : ch.cui) * f, guc = ch.guc === undefined ? 1 : ch.guc;
  const OY = -NV_T.bot - 10;   // đáy thân chạm sàn
  const R = (x, y) => { const c = Math.cos(cui), s = Math.sin(cui), yy = y + OY; return [x * c - yy * s, x * s + yy * c]; };
  at(ch.x, ch.y, ch.rot || 0, ch.s, () => {
    const LW0 = LWK; LWK = nvNetK(ch.s, ch.lwMul || 1);
    const lw = 4.7, alw = 4.4 * LWK; ch._alw = alw;
    if (ch.shadow !== false) { ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(f * 50, 2, 160, 18, 0, 0, 7); ctx.fill(); }
    const chan = [[[f * -8, -34], [f * 96, -112], [f * 126, 0]], [[f * 34, -40], [f * 156, -120], [f * 190, 0]]];   // [hông, gối, bàn chân] chân xa, chân gần
    const veChan = ([h, g, b]) => { ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo((h[0] + g[0]) / 2, (h[1] + g[1]) / 2 - 8, g[0], g[1]); ctx.quadraticCurveTo(g[0] + f * 14, (g[1] + b[1]) / 2, b[0], b[1] - 2);
      ctx.lineWidth = alw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.lineJoin = 'miter'; ctx.stroke(); line([[b[0], b[1] - 2], [b[0] + f * 16, b[1] - 3]], alw / LWK); };
    const vai = (sd) => R(sd * 60, -346);
    const tay = ch.arms !== undefined ? ch.arms : (ch.tay === 'omGoi'
      ? [{ from: vai(-f), to: [f * 132, -62], b: -0.28 * f, sau: true }, { from: vai(f), to: [f * 186, -70], b: -0.22 * f }]
      : [{ from: vai(-f), to: [f * 104, -88], b: -0.12 * f }, { from: vai(f), to: [f * 166, -96], b: -0.14 * f }]);
    at(0, 0, cui, 1, () => at(0, OY, 0, 1, () => nvTorso(ch, lw)));
    tay.filter(a => a.sau).forEach(a => nvArm(a, alw));
    chan.forEach(veChan);
    tay.filter(a => !a.sau).forEach(a => nvArm(a, alw));
    const ch2 = Object.assign({}, ch, { headDy: (ch.headDy || 0) + 40 * guc, headRot: (ch.headRot || 0) + f * 0.22 * guc });
    at(0, 0, cui, 1, () => at(f * 52 * guc, OY, 0, 1, () => { nvHead(ch2, lw); if (ch.after) ch.after(alw); }));
    LWK = LW0;
  });
}

// ---------- ĐÁM ĐÔNG MẶT HƯỚNG VỀ MÁY (AKrjI9 41.0 f00083 · 39.0 f00079 · 42.5 f00086 · 1GowFT 336.0 f00673) ----------
// Người xám chồng lớp, thân trứng chồng lên nhau, hàng sau GIẤU CHÂN (thân kéo xuống sau lưng hàng trước), hàng đầu to có mặt + tóc + thân, bị mép khung cắt.
// damDong(t, o) → { nguoi: [{ x, y, s, hang }], loi }   (y = chân của người, toạ độ thế giới 1280×720)
// o: x0, x1 (bề ngang phủ, mặc định −300…1580 = khung + biên khi máy lùi 0,8) · y (chân hàng đầu, 870) · s (cỡ hàng đầu, 0,9)
//    hang (số hàng có mặt + xám sau, 3) · giam (cỡ hàng sau / hàng trước, 0,95) · dy (đầu hàng sau cao hơn hàng trước, px, 46; hàng ngay sau hàng đầu chỉ cao nửa dy để lọt vào giữa)
//    buoc (khoảng cách hàng sau / bề ngang đầu, 0,74: < 1 là chồng) · buocTruoc (hàng đầu, 1,5: thưa để người xám lọt giữa) · rong (thân nở ngang, 1,12)
//    loi: [x, rộng] hoặc [[x, rộng], ...] chừa lối sàn trống (người cạnh lối hàng sau được hiện chân) · vay (số người giơ tay que vẫy, 3, hoặc mảng chỉ số) · giay: 'cuon' | 'to' | false (vật ở đầu que, mặc định 'cuon')
//    nhun (px nhún theo t, 3) · chan (true: hàng đầu có chân + bóng, thân không kéo xuống) · day (đáy thân khi giấu chân, 900)
//    mat (hàng đầu có mặt, true) · toc (tỉ lệ người hàng sau có tóc, 0,3) · xam: [[sáng, tối], ...] · ao: [CLOTH...] · da: [SKIN...] · mieng, mat2 (danh sách miệng / mắt hàng đầu) · seed
const DD_XAM = [['#b3b5b2', '#9a9c99'], ['#9a9c99', '#838582'], ['#838582', '#6c6e6b'], ['#6f716e', '#5a5c59']];
const DD_AO = [CLOTH.charcoal, ['#56585a', '#454749', '#6a6c6e'], CLOTH.grey, ['#6f716e', '#5c5e5b', '#858784'], CLOTH.black];
const DD_DA = [SKIN.white, ['#e6e7e4', '#c0c1be'], ['#d4d5d2', '#b0b1ae']];
const DD_TOC = ['#2f302f', '#3d3e3c', '#4a4b49', '#585957'];
function ddSang(hex, d) { const n = parseInt(hex.slice(1), 16), c = (v) => Math.max(0, Math.min(255, v + d)); return '#' + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); }
// thân trứng đám đông: nv2 nở ngang `k` lần (kênh mẫu: thân đám đông rộng ≈ đầu); giấu chân thì kéo tới yB (toạ độ người), đáy thu nhẹ như nửa dưới quả trứng
function ddThanPath(c, yB, k = 1) {
  const { top, bot } = NV_T, wTop = NV_T.wTop * k, wMid = NV_T.wMid * k, yE = Math.max(bot + 10, yB), yW = bot - 40;
  c.moveTo(-wTop, top + 30); c.quadraticCurveTo(-wTop + 4, top, -wTop + 34, top - 2);
  c.lineTo(wTop - 34, top - 2); c.quadraticCurveTo(wTop - 4, top, wTop, top + 30);
  c.bezierCurveTo(wTop + 22 * k, top + 110, wMid + 2, yW - 50, wMid, yW);
  if (yE > bot + 10) { c.bezierCurveTo(wMid - 1, yW + (yE - yW) * 0.45, wMid * 0.9, yE - 50, wMid * 0.84, yE - 30); c.bezierCurveTo(wMid * 0.78, yE + 4, wMid * 0.4, yE + 10, 0, yE + 10);
    c.bezierCurveTo(-wMid * 0.4, yE + 10, -wMid * 0.78, yE + 4, -wMid * 0.84, yE - 30); c.bezierCurveTo(-wMid * 0.9, yE - 50, -wMid + 1, yW + (yE - yW) * 0.45, -wMid, yW); }
  else { c.bezierCurveTo(wMid, bot + 4, wMid * 0.5, bot + 10, 0, bot + 10); c.bezierCurveTo(-wMid * 0.5, bot + 10, -wMid, bot + 4, -wMid, yW); }
  c.bezierCurveTo(-wMid - 2, yW - 50, -wTop - 22 * k, top + 110, -wTop, top + 30); c.closePath();
}
function ddThan(yB, [cb, cs, chi], f, lw, ao, k) {
  const top = NV_T.top, P = (c) => ddThanPath(c, yB, k);
  clipped(P, () => {
    ctx.fillStyle = cs; ctx.fillRect(-200, top - 40, 400, Math.max(yB, NV_T.bot) - top + 80);
    at(-22 * f, -2, 0, 1, () => shp(P, cb));
    ctx.fillStyle = chi; ctx.beginPath(); ctx.ellipse(-6 * f, top - 6, 118 * k, 46, 0, 0, 7); ctx.fill();
    if (ao === 'shirt') { [-1, 1].forEach(s => poly([[6 * f, top + 10], [6 * f + s * 30, top - 6], [6 * f + s * 26, top + 22]], chi, 2.4)); line([[6 * f, top + 12], [8 * f, top + 120]], 2.2); }
    else if (ao === 'suit') { poly([[6 * f - 24, top - 4], [6 * f + 24, top - 4], [6 * f, top + 90]], '#efefec', 2.4); poly([[6 * f - 6, top + 8], [6 * f + 6, top + 8], [6 * f + 5, top + 62], [6 * f, top + 74], [6 * f - 5, top + 62]], '#8a8c89', 2.2); }
    else if (ao === 'sweater') shp(c => { c.moveTo(6 * f - 34, top - 2); c.quadraticCurveTo(6 * f, top + 30, 6 * f + 34, top - 2); }, null, 2.6);
  });
  shp(P, null, lw);
}
// đầu xám không mặt: 2 tông (lưỡi liềm tối phía sau), tóc tuỳ chọn
function ddDauXam(r, [sk, sks], f, lw, toc) {
  at(0, NV_HY, 0, 1, () => {
    clipped(c => c.arc(0, 0, r, 0, 7), () => { ctx.fillStyle = sks; ctx.fillRect(-r - 4, -r - 4, 2 * r + 8, 2 * r + 8); ctx.fillStyle = sk; ctx.beginPath(); ctx.arc(0.14 * r * f, -0.1 * r, r, 0, 7); ctx.fill(); });
    shp(c => c.arc(0, 0, r, 0, 7), null, lw);
    if (toc) { ctx.save(); if (f < 0) ctx.scale(-1, 1);
      clipped(c => nvHairPath(c, r, toc[0]), () => { ctx.fillStyle = toc[1]; ctx.fillRect(-r * 1.5, -r * 1.6, r * 3, r * 2.8); });
      shp(c => nvHairPath(c, r, toc[0]), null, lw); ctx.restore(); }
  });
}
// vật ở đầu que tay vẫy: cuộn giấy (bằng tốt nghiệp / hợp đồng cuộn) hoặc tờ giấy
function ddGiay(kieu, rot) {
  at(0, 0, rot, 1, () => {
    if (kieu === 'to') { poly([[-34, -46], [34, -40], [30, 44], [-38, 38]], '#f2f0ea', 3); [-20, -4, 12].forEach(y => line([[-22, y], [18, y + 2]], 2)); }
    else { shp(c => rrect(c, -62, -17, 124, 34, 16), '#efece6', 3.4); poly([[-10, -17], [10, -17], [10, 17], [-10, 17]], '#b8463c', 2.4); ell(-62, 0, 7, 16, '#d9d5cc', 2.6); }
  });
}
function damDong(t = 0, o = {}) {
  const r0 = rng(o.seed || 41), x0 = o.x0 === undefined ? -300 : o.x0, x1 = o.x1 === undefined ? 1580 : o.x1;
  const s0 = o.s || 0.9, y0 = o.y === undefined ? 870 : o.y, nh = o.hang || 3, giam = o.giam || 0.95, dy = o.dy === undefined ? 46 : o.dy;
  const buoc = o.buoc || 0.74, buocTruoc = o.buocTruoc || 1.5, rong = o.rong || 1.12;
  const xam = o.xam || DD_XAM, ao = o.ao || DD_AO, da = o.da || DD_DA, nhun = o.nhun === undefined ? 3 : o.nhun, coMat = o.mat !== false;
  const mieng = o.mieng || ['smile', 'line', 'D', 'smile', 'o', 'line'], mat2 = o.mat2 || ['open', 'happy', 'open', 'open'];
  const lois = !o.loi ? [] : Array.isArray(o.loi[0]) ? o.loi : [o.loi];
  const yDay = o.chan ? y0 + (NV_T.bot + 34) * s0 : (o.day === undefined ? 900 : o.day);   // đáy thân khi giấu chân (thế giới)
  const pick = (a) => a[Math.floor(r0() * a.length)];
  // dựng chỗ đứng: hàng sau trước (xa → gần). Hàng đầu thưa hơn (buocTruoc) để người xám hàng sau lọt vào giữa, như kênh mẫu
  const hangs = [];
  for (let k = nh - 1; k >= 0; k--) {
    const sk = s0 * Math.pow(giam, k), rk = NV_R * sk, hc = y0 + NV_HY * s0 - (k ? k - 0.5 : 0) * dy, yk = hc - NV_HY * sk, st = (k ? buoc : buocTruoc) * 2 * rk;
    const row = [];
    for (let x = x0 + (k % 2 ? st * 0.5 : 0) + (r0() - 0.5) * st * 0.4; x < x1 + st; x += st * (0.82 + r0() * 0.36)) {
      if (lois.some(([lx, lr]) => Math.abs(x - lx) < lr / 2 * (1 - 0.12 * k) + 0.9 * rk)) continue;   // lối = khoảng sàn trống thật (tính cả bề ngang thân)
      const canhLoi = lois.some(([lx, lr]) => Math.abs(x - lx) < lr / 2 + rk * 2.2);
      row.push({ x, y: yk + (r0() - 0.5) * (k ? 36 : 28) * sk, s: sk * (0.95 + r0() * 0.1), hang: k, f: r0() < 0.5 ? -1 : 1, ph: r0() * 6.28, canhLoi,
        xm: pick(xam), toc: r0() < (o.toc === undefined ? 0.3 : o.toc) ? [pick(['short', 'curly', 'part', 'bald']), pick(DD_TOC)] : null,
        ao: pick(ao), aoK: pick(['shirt', 'sweater', 'suit', 'shirt']), da: pick(da), hs: pick(['short', 'curly', 'part', 'bun', 'long', 'short']), hair: pick(DD_TOC), m: pick(mieng), e: pick(mat2), lk: r0() * 0.25, nghieng: (r0() - 0.5) * 0.14 });
    }
    // thứ tự vẽ trong hàng xáo nhẹ để chỗ chồng không cùng một chiều
    for (let i = row.length - 1; i > 0; i--) { const j = Math.max(0, i - Math.floor(r0() * 3)); [row[i], row[j]] = [row[j], row[i]]; }
    hangs.push(row);
  }
  const all = hangs.flat();
  const vay = Array.isArray(o.vay) ? o.vay : (() => { const n = o.vay === undefined ? 3 : o.vay, idx = []; const cand = all.map((p, i) => i).filter(i => all[i].hang > 0 && all[i].x > 40 && all[i].x < 1240); for (let i = 0; i < n && cand.length; i++) idx.push(cand.splice(Math.floor(r0() * cand.length), 1)[0]); return idx; })();
  const giay = o.giay === undefined ? 'cuon' : o.giay;
  const nhunY = (p) => nhun * Math.sin(2 * Math.PI * 1.3 * t + p.ph);
  const veNguoi = (p, i) => {
    const b = nhunY(p), truoc = p.hang === 0;
    const coChan = (truoc && o.chan) || (!truoc && p.canhLoi && o.chan !== false);
    const yB = coChan ? NV_T.bot + 10 : Math.max(NV_T.bot + 10, (yDay - p.y) / p.s);
    at(p.x, p.y + b, 0, p.s, () => {
      const LW0 = LWK; LWK = nvNetK(p.s); const lw = 4.7, alw = 4.4 * LWK;
      if (coChan) {
        if (o.shadow !== false) { ctx.fillStyle = 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(0, 2 - b / p.s, 118 * rong, 17, 0, 0, 7); ctx.fill(); }
        nvLegs({}, alw);
      }
      if (truoc && coMat) {
        const ch = { facing: p.f, look: p.lk, eyes: p.e, mouth: p.m, skinC: p.da, cloth: p.ao, outfit: p.aoK, hairStyle: p.hs, hair: p.hair, hairHi: ddSang(p.hair, 14), headRot: p.nghieng };
        if (!vay.includes(i)) TAY_BUONG.forEach(a => nvArm({ from: [a.from[0] * rong, a.from[1]], to: [a.from[0] * rong + Math.cos(a.a * D2R) * a.L, a.from[1] + Math.sin(a.a * D2R) * a.L], b: a.b }, alw));
        ddThan(yB, p.ao, p.f, lw, p.aoK, rong);
        nvHead(ch, lw);
      } else {
        ddThan(yB, [p.xm[0], p.xm[1], ddSang(p.xm[0], 12)], p.f, lw, null, rong);
        ddDauXam(NV_R, p.xm, p.f, lw, p.toc);
      }
      LWK = LW0;
    });
  };
  // tay que vẫy: vẽ ngay sau HÀNG của người vẫy (trên thân hàng mình, dưới mặt hàng trước) → que + giấy ló lên giữa các đầu (AKrjI9 41.0)
  const veTay = (i) => { const p = all[i];
    const sd = p.x < 640 ? 1 : -1, w = 0.16 * Math.sin(2 * Math.PI * 1.7 * t + p.ph), a = (-90 + sd * 30) * D2R + w, L = 300;
    at(p.x, p.y + nhunY(p), 0, p.s, () => { const LW0 = LWK; LWK = nvNetK(p.s);
      nvArm({ from: [sd * 64 * rong, -356], to: [sd * 64 * rong + Math.cos(a) * L, -356 + Math.sin(a) * L], b: -0.12 * sd, hold: giay ? () => ddGiay(giay, -0.5 * sd + w * 1.5) : null }, 4.4 * LWK);
      LWK = LW0; });
  };
  let n0 = 0;
  hangs.forEach(row => { row.forEach((p, j) => veNguoi(p, n0 + j)); row.forEach((p, j) => { if (vay.includes(n0 + j)) veTay(n0 + j); }); n0 += row.length; });
  return { nguoi: all.map(p => ({ x: p.x, y: p.y, s: p.s, hang: p.hang })), loi: lois };
}

// ======================= v1.4 · TRANG PHỤC VIỆT XƯA (đề Việt đầu thế kỷ 20, sách 5.9.3) =======================
// drawChar({..., mu: 'khanXep' | 'nonLa' | 'muCat', muCol: [3 màu], outfit: 'aoThe', cloth: [nền, tối, sáng], gauAo })
// Vẽ ngay trong nv2 (không qua hook after) nên chạy cả khi back: true, mọi look / facing / headK / headDy / headRot; nét theo cỡ đầu như nét người.
// Có mũ thì tóc chỉ lộ dưới vành (không lòi chỏm / búi lên trên). Toạ độ trong hàm: tâm đầu (0, 0), bán kính r.
const NV_MU = {
  khanXep: { tren: 1.22, mau: ['#2d2825', '#544a42', '#181513'] },   // khăn the đen nâu: nền, lưng vòng quấn (sáng), khe giữa 2 vòng (tối)
  nonLa: { tren: 1.94, mau: ['#ecdba9', '#d1b87d', '#94784a'] },     // lá nón phơi: mặt sáng, mặt bóng, vòng nan
  muCat: { tren: 1.7, mau: ['#efe7cf', '#d2c5a3', '#7a6a4b'] },      // mũ thực dân trắng ngà: nền, bóng, dải băng
};
const AO_THE = ['#363944', '#282a31', '#545968'];   // the đen ánh chàm: nền, tối, sáng (không đen đặc, để thấy nếp + 2 tông)
const TAY_AO_THE = [{ from: [-70, -348], a: 108, L: 212, b: -0.06 }, { from: [70, -348], a: 72, L: 212, b: 0.06 }];   // tay buông khi mặc áo the: chếch ra ngoài một chút để đầu que lọt khỏi vạt áo dài
function nvMu(ch, r, lw) {
  const m = ch.mu; if (!NV_MU[m]) return;
  const M = ch.muCol || NV_MU[m].mau;
  if (m === 'khanXep') nvKhanXep(ch, r, lw, M); else if (m === 'nonLa') nvNonLa(ch, r, lw, M); else nvMuCat(ch, r, lw, M);
}
// khăn xếp: vành khăn ôm sát đầu (hơi nở lên trên), 4 vòng quấn chồng nếp (mép từng vòng phồng nhẹ ở viền), mỗi vòng 2 tông (lưng sáng, khe tối);
// trước trán 2 lớp vòng chéo nhau thành chữ nhân (mép vòng dốc lên về giữa trán, lớp phải lệch nửa vòng đè lên lớp trái) → không đọc ra mũ len kẻ sọc.
// Quay lưng: vòng ngang + đuôi khăn giắt chéo sau gáy.
function nvKhanXep(ch, r, lw, M) {
  const f = ch.facing || 1, bk = !!ch.back, lk = bk ? 0 : (ch.look || 0);
  const n = 4, yB = -0.21 * r, yT = -0.97 * r, h = (yT - yB) / n, xB = 1.0 * r, xT = 1.05 * r, bu = 0.11 * r, X = 1.16 * r;
  const sx = k => xB + (xT - xB) * k / n;
  const cx = bk ? 0.2 * r * f : (0.04 + 0.26 * lk) * r * f, dv = -0.2 * r;
  const P = c => {
    c.moveTo(-sx(0), yB);
    for (let k = 0; k < n; k++) c.quadraticCurveTo(-sx(k + 0.5) - bu, yB + h * (k + 0.5), -sx(k + 1), yB + h * (k + 1));
    c.bezierCurveTo(-0.7 * xT, yT - 0.11 * r, 0.7 * xT, yT - 0.11 * r, xT, yT);
    for (let k = n; k > 0; k--) c.quadraticCurveTo(sx(k - 0.5) + bu, yB + h * (k - 0.5), sx(k - 1), yB + h * (k - 1));
    c.quadraticCurveTo(cx, yB + 0.1 * r, -sx(0), yB); c.closePath();
  };
  // một lớp vòng trong dải x0..x1. doc: 1 = mép vòng dốc lên về x1, -1 = dốc lên về x0, 0 = ngang. off: lệch (phần vòng)
  const vong = (x0, x1, off, doc, toi) => {
    const yE = (j, x) => yB + h * (j + off) + (doc ? dv * (doc > 0 ? (x - x0) / (x1 - x0) : (x1 - x) / (x1 - x0)) : 0);
    clipped(c => c.rect(x0, yT - 0.5 * r, x1 - x0, 1.4 * r), () => {
      ctx.fillStyle = toi ? ddSang(M[0], -7) : M[0]; ctx.fillRect(x0, yT - 0.5 * r, x1 - x0, 1.4 * r);
      for (let j = -1; j <= n + 2; j++) {
        const hi = -0.36 * h, sh = -0.14 * h;
        poly([[x0, yE(j + 1, x0)], [x1, yE(j + 1, x1)], [x1, yE(j + 1, x1) + hi], [x0, yE(j + 1, x0) + hi]], toi ? ddSang(M[1], -12) : M[1]);   // lưng vòng sáng
        poly([[x0, yE(j, x0) - sh], [x1, yE(j, x1) - sh], [x1, yE(j, x1)], [x0, yE(j, x0)]], M[2]);   // khe tối dưới vòng trên
        line([[x0, yE(j, x0)], [x1, yE(j, x1)]], 1.9);
      }
    });
  };
  clipped(P, () => {
    if (bk) {
      vong(-X, X, 0, 0, false);
      const y1 = yB + h * 0.9, y2 = yB + h * 2.9;   // đuôi khăn giắt chéo sau gáy
      poly([[cx - 0.34 * r, y1], [cx - 0.12 * r, y1], [cx + 0.22 * r, y2], [cx + 0.0 * r, y2]], M[1], 2.2);
      line([[cx - 0.2 * r, y1 + 0.02 * r], [cx + 0.1 * r, y2 + 0.02 * r]], 1.6, M[2]);
    } else {
      vong(-X, cx, 0, 1, f > 0);                                                       // lớp trái: mép vòng dốc lên về giữa trán
      ctx.fillStyle = M[2]; ctx.fillRect(cx - 0.06 * r, yT - 0.5 * r, 0.06 * r, 1.4 * r);   // bóng lớp phải đổ lên lớp trái
      vong(cx, X, 0.5, -1, f < 0);                                                     // lớp phải lệch nửa vòng, đè lên → nếp chéo chữ nhân ở trán
      line([[cx, yB + 0.1 * r], [cx, yT - 0.2 * r]], 2);
    }
  });
  shp(P, null, lw);
}
// nón lá: nón chóp, vành rộng ~1,8 bán kính đầu, mép vành võng (thấy mặt trên), 2 tông (bóng phía sau gáy), 3 vòng nan + vành, quai ôm má xuống cằm
function nvNonLa(ch, r, lw, M) {
  const f = ch.facing || 1, bk = !!ch.back, lk = bk ? 0 : (ch.look || 0);
  const yV = -0.4 * r, R = 1.8 * r, ry = 0.17 * r, yA = -1.92 * r, ax = 0.05 * r * f * lk;
  if (!bk) {   // quai: dải mảnh sáng viền đen, từ trong vành ôm hai má xuống dưới cằm
    const mx = (0.04 + 0.24 * lk) * r * f;
    const Q = c => { c.moveTo(mx * 0.5 - 0.84 * r, yV + 0.12 * r); c.bezierCurveTo(mx * 0.5 - 0.9 * r, 0.45 * r, mx - 0.5 * r, 0.9 * r, mx, 0.92 * r); c.bezierCurveTo(mx + 0.5 * r, 0.9 * r, mx * 0.5 + 0.9 * r, 0.45 * r, mx * 0.5 + 0.84 * r, yV + 0.12 * r); };
    shp(Q, null, 4.6); shp(Q, null, 2.2, '#efe3c4');
    clipped(c => c.arc(0, 0, r - 1, 0, 7), () => {   // bóng vành nón trên trán (mép cứng, nhẹ)
      ctx.fillStyle = 'rgba(70,46,24,0.2)'; ctx.beginPath(); ctx.ellipse(0, yV, R, ry + 0.16 * r, 0, 0, Math.PI); ctx.lineTo(-R, yV - 0.4 * r); ctx.lineTo(R, yV - 0.4 * r); ctx.closePath(); ctx.fill();
    });
  }
  const P = c => { c.moveTo(-R, yV); c.quadraticCurveTo(-0.5 * R, yV - 0.62 * r, ax, yA); c.quadraticCurveTo(0.5 * R, yV - 0.62 * r, R, yV); c.ellipse(0, yV, R, ry, 0, 0, Math.PI, false); c.closePath(); };
  clipped(P, () => {
    ctx.fillStyle = M[1]; ctx.fillRect(-R - 10, yA - 10, 2 * R + 20, yV - yA + ry + 20);
    const S = [-f * 0.38 * r, yV + ry];   // đường chia sáng / bóng: từ chóp xuống mép vành phía sau gáy
    poly([[ax, yA - 20], S, [S[0], yV + ry + 30], [f * (R + 20), yV + ry + 30], [f * (R + 20), yA - 20]], M[0]);
    [0.36, 0.6, 0.82].forEach(k => shp(c => c.ellipse(ax * (1 - k), yA + (yV - yA) * k, R * k, ry * k, 0, 0, Math.PI, false), null, 2.2, M[2]));   // vòng nan
    shp(c => c.ellipse(0, yV - 0.03 * r, R * 0.97, ry * 0.97, 0, 0.04, Math.PI - 0.04, false), null, 1.8, M[2]);   // vòng vành
    [0.55, 1.15].forEach(k => line([[ax, yA + 6], [f * k * r * 0.9, yV + ry * 0.9]], 1.6, ddSang(M[0], 18)));   // gân lá sáng phía được đèn
  });
  shp(P, null, lw);
}
// mũ cát (mũ thực dân trắng ngà): vòm tròn cao, vành hẹp có bề dày, dải băng sẫm quanh chân vòm, 2 đường may múi, núm thông hơi trên đỉnh
function nvMuCat(ch, r, lw, M) {
  const f = ch.facing || 1, bk = !!ch.back, lk = bk ? 0 : (ch.look || 0);
  const yV = -0.47 * r, Rv = 1.3 * r, ryv = 0.19 * r, sh = 0.12 * r * lk * f;
  const dy = 0.05 * r;   // vành có bề dày: mặt trên + dải mép dưới, chung một viền ngoài
  shp(c => c.ellipse(sh, yV + dy, Rv, ryv, 0, 0, 7), ddSang(M[1], -22));
  shp(c => c.ellipse(sh, yV, Rv, ryv, 0, 0, 7), M[0]);
  shp(c => c.ellipse(sh, yV, Rv, ryv, 0, 0.05, Math.PI - 0.05), null, 1.8);
  shp(c => { c.ellipse(sh, yV, Rv, ryv, 0, Math.PI, Math.PI * 2); c.lineTo(sh + Rv, yV + dy); c.ellipse(sh, yV + dy, Rv, ryv, 0, 0, Math.PI); c.closePath(); }, null, lw);
  const yD = yV - 0.03 * r, wD = 0.9 * r, yTop = -1.64 * r;
  const D = c => { c.moveTo(-wD, yD); c.bezierCurveTo(-1.02 * r, -1.22 * r, -0.62 * r, yTop, 0, yTop); c.bezierCurveTo(0.62 * r, yTop, 1.02 * r, -1.22 * r, wD, yD); c.quadraticCurveTo(0, yD + 0.15 * r, -wD, yD); c.closePath(); };
  clipped(D, () => {
    ctx.fillStyle = M[1]; ctx.fillRect(-1.3 * r, yTop - 0.2 * r, 2.6 * r, 1.6 * r);
    at(0.15 * r * f, -0.05 * r, 0, 1, () => shp(D, M[0]));   // mảng sáng, bóng dồn phía sau gáy
    [-1, 1].forEach(k => shp(c => { c.moveTo(k * 0.08 * r, yTop + 0.01 * r); c.bezierCurveTo(k * 0.5 * r, yTop + 0.1 * r, k * 0.74 * r, -1.0 * r, k * 0.8 * r + sh * 0.3, yD - 0.12 * r); }, null, 1.8, ddSang(M[1], -30)));   // đường may múi
    shp(c => { c.moveTo(-1.3 * r, yD - 0.2 * r); c.quadraticCurveTo(0, yD - 0.04 * r, 1.3 * r, yD - 0.2 * r); c.lineTo(1.3 * r, yD + 0.3 * r); c.lineTo(-1.3 * r, yD + 0.3 * r); c.closePath(); }, M[2], 2.2);   // dải băng
    line([[-1.3 * r, yD - 0.1 * r + 0.04 * r], [1.3 * r, yD - 0.1 * r + 0.04 * r]], 1.4, ddSang(M[2], 26));
  });
  shp(D, null, lw);
  shp(c => c.ellipse(0, yTop - 0.03 * r, 0.13 * r, 0.06 * r, 0, 0, 7), M[0], 2.4);   // núm thông hơi
}
// thân áo the: như thân trứng tới eo rồi buông thẳng, loe nhẹ tới quá gối (gauAo, mặc định −64; gối ≈ −76). Ngồi gục thì giữ đáy thân thường.
function aoThePath(c, hem) {
  const { top, bot, wTop, wMid } = NV_T;
  c.moveTo(-wTop, top + 30); c.quadraticCurveTo(-wTop + 4, top, -wTop + 34, top - 2);
  c.lineTo(wTop - 34, top - 2); c.quadraticCurveTo(wTop - 4, top, wTop, top + 30);
  c.bezierCurveTo(wTop + 22, top + 110, wMid + 2, bot - 90, wMid, bot - 40);
  if (hem === null) { c.bezierCurveTo(wMid, bot + 4, wMid * 0.5, bot + 10, 0, bot + 10); c.bezierCurveTo(-wMid * 0.5, bot + 10, -wMid, bot + 4, -wMid, bot - 40); }
  else {
    c.bezierCurveTo(wMid - 1, bot + 6, wMid + 1, hem - 36, wMid + 3, hem - 3);
    c.quadraticCurveTo(0, hem + 8, -wMid - 3, hem - 3);
    c.bezierCurveTo(-wMid - 1, hem - 36, -wMid + 1, bot + 6, -wMid, bot - 40);
  }
  c.bezierCurveTo(-wMid - 2, bot - 90, -wTop - 22, top + 110, -wTop, top + 30); c.closePath();
}
// áo the: dài quá gối, cổ đứng (vành vải ôm gáy + mép áo lót trắng), vạt chéo từ cổ sang nách phía sau rồi dọc sườn xuống gấu,
// nẹp viền sáng dọc vạt, khuy tết, vạt trong tối hơn một bậc, nếp dọc ở vạt dưới, viền gấu. Quay lưng: đường sống lưng + nếp.
function nvAoThe(ch, lw) {
  const f = ch.facing || 1, top = NV_T.top, bk = !!ch.back, ngoi = ch.dang === 'ngoiGuc';
  const [cb, cs, chi] = ch.cloth || AO_THE;
  const hem = ngoi ? null : (ch.gauAo === undefined ? -64 : ch.gauAo), yHem = ngoi ? NV_T.bot + 10 : hem;
  const P = c => aoThePath(c, hem);
  const sx = bk ? 0 : (6 + 18 * (ch.look || 0)) * f;
  const R0 = NV_R * (ch.headK || 1), hy = NV_HY + (ch.headDy || 0);
  const bz = (p, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]); };
  clipped(P, () => {
    ctx.fillStyle = cs; ctx.fillRect(-170, top - 40, 340, yHem - top + 80);
    at(-22 * f, -2, 0, 1, () => shp(P, cb));                                                       // dải tối ở mép
    ctx.fillStyle = chi; ctx.beginPath(); ctx.ellipse(-6 * f, top - 6, 118, 46, 0, 0, 7); ctx.fill();   // dải sáng ngang vai
    if (!ngoi) {
      [[-40, 1], [34, 0.8]].forEach(([x0, k]) => { const x = x0 + sx * 0.3, y0 = -190, ym = (y0 + yHem) / 2;   // nếp vải rủ ở vạt dưới
        shp(c => { c.moveTo(x, y0); c.quadraticCurveTo(x - 3 * k, ym, x - 7 * k, yHem + 6); c.lineTo(x + 1 * k, yHem + 6); c.quadraticCurveTo(x + 2, ym, x, y0); c.closePath(); }, chi);
        shp(c => { c.moveTo(x + 3, y0 + 14); c.quadraticCurveTo(x + 5, ym, x + 4 * k, yHem + 4); }, null, 1.8);
      });
      shp(c => { c.moveTo(-NV_T.wMid - 6, yHem - 14); c.quadraticCurveTo(0, yHem - 4, NV_T.wMid + 6, yHem - 14); }, null, 3, chi);   // viền gấu
    }
    if (bk) {   // sống lưng (áo năm thân có đường may giữa lưng)
      shp(c => { c.moveTo(-f * 4, top + 20); c.quadraticCurveTo(-f * 8, (top + yHem) / 2, -f * 6, yHem + 6); }, null, 4.2, chi);
      shp(c => { c.moveTo(-f * 4, top + 20); c.quadraticCurveTo(-f * 8, (top + yHem) / 2, -f * 6, yHem + 6); }, null, 2);
    } else {
      const V1 = [[sx + 4 * f, top + 14], [sx - 22 * f, top + 40], [-f * 40, top + 50], [-f * 64, top + 74]];
      const V2 = [V1[3], [-f * 80, top + 120], [-f * 84, top + 170], [-f * 86, top + 212]];
      const V = c => { c.moveTo(...V1[0]); c.bezierCurveTo(...V1[1], ...V1[2], ...V1[3]); c.bezierCurveTo(...V2[1], ...V2[2], ...V2[3]); c.lineTo(-f * 93, yHem + 8); };
      shp(c => { V(c); c.lineTo(-f * 170, yHem + 8); c.lineTo(-f * 170, top - 40); c.lineTo(sx + 4 * f, top - 40); c.closePath(); }, 'rgba(10,10,14,0.2)');   // vạt trong
      shp(V, null, 10); shp(V, null, 5, chi);                                                                       // nẹp viền vạt
      [bz(V1, 0.3), bz(V1, 0.72), bz(V2, 0.4), bz(V2, 0.95)].forEach(([px, py]) => {                                   // khuy tết
        line([[px, py], [px + 14 * f, py + 3]], 4.4); line([[px, py], [px + 14 * f, py + 3]], 2.2, '#ddd2b6');
        ell(px, py, 5.6, 5.6, '#ddd2b6', 1.8);
      });
    }
    const a0 = Math.PI / 2 - 0.8, a1 = Math.PI / 2 + 0.8, cxl = sx * 0.4;   // cổ đứng: vành vải + mép áo lót trắng ôm dưới đầu
    shp(c => { c.moveTo(cxl, hy); c.arc(cxl, hy, R0 + 22, a0, a1); c.closePath(); }, cb, 2.6);
    shp(c => { c.moveTo(cxl, hy); c.arc(cxl, hy, R0 + 8, a0, a1); c.closePath(); }, '#ecebe4', 2.2);
  });
  shp(P, null, lw);
}
