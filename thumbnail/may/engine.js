// ===== kênh mẫu-style puppet engine (2D canvas). World units = 720p px; U scales to 1080p =====
const W = 1920, H = 1080, U = 1.5, FPS = 30;
const OL = '#0a0a0a';
let LWK = 1.4; // hệ số nét nền/đồ vật (đời mới: nét toàn cảnh >= ~7 px @1080). Người tự tính nét riêng trong nv2.js
// ===== MỘT CHỖ ĐỔI ĐỘ SÁNG / TỐI GÓC cho cả đoạn =====
// mul: màu nhân lên toàn khung (trắng = giữ nguyên) · vig: độ tối góc (0 = tắt) · vigR: bán kính bắt đầu tối (phần đường chéo)
const TONE = { mul: '#ffffff', vig: 0.10, vigR: 0.45 }; // vòng sửa 2: không phủ xám đều; cảnh đêm tự đặt shot.vig cao hơn
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const bufA = document.createElement('canvas'); bufA.width = W; bufA.height = H;
const bctx = bufA.getContext('2d');

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  lin: t => t,
  inOut: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  inOutS: t => -(Math.cos(Math.PI * t) - 1) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  outExpo: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
};
const D2R = Math.PI / 180;
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// keyframes: [[t, v], ...] -> eased interpolation (v number)
function key(t, ks, ease = E.inOut) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return lerp(v0, v1, ease((t - t0) / (t1 - t0))); }
  return ks[ks.length - 1][1];
}
// step keys (hard swaps): [[t, value], ...]
function step(t, ks) { let v = ks[0][1]; for (const [k, val] of ks) if (t >= k) v = val; return v; }

// ---------- drawing helpers ----------
function shp(path, fill, lw, stroke = OL) {
  ctx.beginPath(); path(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw * LWK; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function line(pts, lw, col = OL) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineWidth = lw * LWK; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
function poly(pts, fill, lw, stroke) { shp(c => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }, fill, lw, stroke); }
function ell(x, y, rx, ry, fill, lw, rot = 0) { shp(c => c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2), fill, lw); }
function rrect(c, x, y, w, h, r) { c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); }
function clipped(path, fn) { ctx.save(); ctx.beginPath(); path(ctx); ctx.clip(); fn(); ctx.restore(); }
function at(x, y, rot, s, fn) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s && s !== 1) ctx.scale(s, s); fn(); ctx.restore(); }
// hand lettering on props (Patrick Hand caps, slanted ~11deg)
function propText(txt, x, y, size, col = '#1d1813', align = 'center', heavy = 0) {
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.2, 1, 0, 0);
  ctx.font = `${size}px Patrick`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (heavy) { ctx.lineWidth = heavy; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(txt, 0, 0); ctx.restore();
}

// ---------- camera ----------
// zoom about world point (cx,cy) placed at frame centre
function camera(zoom, cx, cy) { ctx.setTransform(U * zoom, 0, 0, U * zoom, U * (640 - cx * zoom), U * (360 - cy * zoom)); }
function screen() { ctx.setTransform(U, 0, 0, U, 0, 0); }

// ---------- text overlays (screen space, 720 units) ----------
// Dialogue caption: Kaushan (loose tracking so letters do not merge), white fill + thin black outline,
// next to the speaker's head, plain white tick (no outline) pointing to the mouth
function caption(lines, x, y, align = 'left', tick = null) {
  screen();
  ctx.font = '58px Kaushan'; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = '2.5px'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  lines.forEach((ln, i) => {
    const yy = y + i * 70;
    ctx.lineWidth = 5.6; ctx.strokeStyle = '#000'; ctx.strokeText(ln, x, yy);
    ctx.fillStyle = '#fff'; ctx.fillText(ln, x, yy);
  });
  ctx.letterSpacing = '0px';
  if (tick) line([[tick[0], tick[1]], [tick[2], tick[3]]], 5.5, '#fff'); // [x1,y1,x2,y2]
}
// Title / location font: thin slanted marker hand (Kalam slanted + thinned with a background-coloured stroke)
function titleText(txt, x, y, size, bg, align = 'center', thin = 3.4, sx = 1) {
  ctx.save(); ctx.translate(x, y); ctx.transform(sx, 0, -0.2 * sx, 1, 0, 0);
  ctx.font = `${size}px Kalam`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '1px';
  ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, 0);
  if (bg) { ctx.lineWidth = thin; ctx.strokeStyle = bg; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); }
  ctx.letterSpacing = '0px'; ctx.restore();
}

// ---------- character puppet ----------
// local coords: feet at (0,0), full-body height ~606 at s=1. Head centre (0,-480), rx 103 ry 108.
const HEAD = { x: 0, y: -474, rx: 111, ry: 93 };   // wide squat ellipse, not a circle
const TORSO = { top: -357, bot: -143, wTop: 66, wBot: 90 }; // bell / pill: narrow shoulders, wide round bottom

// hair = volumetric helmet that bulges OUTSIDE the skull line, sideburn notch, side-swept fringe
// hair silhouettes — every character gets its own (never one template recoloured)
function hairPath(c, rx, ry, style = 'swoop') {
  if (style === 'pomp') { // pompadour: big forward quiff, short back, face more exposed (r5 grey man)
    c.moveTo(-1.02 * rx, 0.24 * ry);
    c.bezierCurveTo(-1.13 * rx, -0.3 * ry, -1.02 * rx, -1.0 * ry, -0.42 * rx, -1.2 * ry);
    c.bezierCurveTo(0.05 * rx, -1.38 * ry, 0.62 * rx, -1.42 * ry, 0.93 * rx, -1.16 * ry);
    c.bezierCurveTo(1.16 * rx, -0.98 * ry, 1.08 * rx, -0.66 * ry, 0.86 * rx, -0.7 * ry);
    c.bezierCurveTo(0.7 * rx, -0.76 * ry, 0.62 * rx, -0.66 * ry, 0.5 * rx, -0.7 * ry);
    c.bezierCurveTo(0.2 * rx, -0.8 * ry, -0.18 * rx, -0.62 * ry, -0.42 * rx, -0.42 * ry);
    c.bezierCurveTo(-0.56 * rx, -0.26 * ry, -0.6 * rx, 0.02 * ry, -0.66 * rx, 0.2 * ry);
    c.quadraticCurveTo(-0.84 * rx, 0.34 * ry, -1.02 * rx, 0.24 * ry); c.closePath(); return;
  }
  if (style === 'crop') { // short flat-top crop with straight fringe
    c.moveTo(-1.04 * rx, 0.05 * ry); c.bezierCurveTo(-1.1 * rx, -0.6 * ry, -0.9 * rx, -1.12 * ry, -0.3 * rx, -1.16 * ry);
    c.lineTo(0.45 * rx, -1.16 * ry); c.bezierCurveTo(0.95 * rx, -1.1 * ry, 1.1 * rx, -0.66 * ry, 1.04 * rx, -0.22 * ry);
    c.lineTo(0.9 * rx, -0.5 * ry); c.lineTo(0.2 * rx, -0.56 * ry); c.lineTo(-0.5 * rx, -0.5 * ry);
    c.quadraticCurveTo(-0.76 * rx, -0.36 * ry, -0.8 * rx, 0.02 * ry); c.closePath(); return;
  }
  if (style === 'bob') { // rounded bob down to the jaw
    c.moveTo(-1.1 * rx, 0.55 * ry); c.bezierCurveTo(-1.26 * rx, -0.5 * ry, -0.8 * rx, -1.3 * ry, 0.1 * rx, -1.24 * ry);
    c.bezierCurveTo(0.9 * rx, -1.2 * ry, 1.24 * rx, -0.5 * ry, 1.1 * rx, 0.55 * ry);
    c.lineTo(0.86 * rx, 0.5 * ry); c.bezierCurveTo(0.92 * rx, -0.2 * ry, 0.6 * rx, -0.6 * ry, 0.1 * rx, -0.62 * ry);
    c.bezierCurveTo(-0.5 * rx, -0.64 * ry, -0.9 * rx, -0.2 * ry, -0.86 * rx, 0.5 * ry); c.closePath(); return;
  }
  // 'swoop': side-swept fringe with a cowlick peak and an irregular top
  c.moveTo(-1.03 * rx, 0.16 * ry);
  c.bezierCurveTo(-1.18 * rx, -0.36 * ry, -1.1 * rx, -1.04 * ry, -0.4 * rx, -1.22 * ry);
  c.bezierCurveTo(-0.15 * rx, -1.3 * ry, 0.05 * rx, -1.3 * ry, 0.14 * rx, -1.28 * ry);
  c.lineTo(0.3 * rx, -1.46 * ry); c.lineTo(0.34 * rx, -1.27 * ry);           // cowlick peak
  c.bezierCurveTo(0.8 * rx, -1.2 * ry, 1.12 * rx, -0.8 * ry, 1.1 * rx, -0.44 * ry);
  c.bezierCurveTo(1.12 * rx, -0.2 * ry, 1.06 * rx, 0.0 * ry, 1.0 * rx, 0.1 * ry); // fringe drops low on the facing side
  c.bezierCurveTo(0.9 * rx, -0.18 * ry, 0.74 * rx, -0.36 * ry, 0.5 * rx, -0.4 * ry);
  c.bezierCurveTo(0.24 * rx, -0.44 * ry, 0.04 * rx, -0.64 * ry, -0.28 * rx, -0.58 * ry);
  c.bezierCurveTo(-0.55 * rx, -0.54 * ry, -0.7 * rx, -0.36 * ry, -0.75 * rx, -0.1 * ry);
  c.lineTo(-0.77 * rx, 0.06 * ry);
  c.quadraticCurveTo(-0.87 * rx, 0.19 * ry, -1.03 * rx, 0.16 * ry); c.closePath();
}

function drawEyes(ch, lw) {
  const { rx, ry } = HEAD; const f = ch.facing || 1;
  const lk = ch.look || 0; const ey = -0.06 * ry, ex = (0.1 + 0.3 * lk) * rx * f, sp = 26 - 6 * lk, erx = 7.5, ery = 10.5;
  const eyes = [ex - sp, ex + sp];
  const st = ch.eyes || 'open';
  eyes.forEach((x, i) => {
    if (st === 'open') ell(x, ey, erx, ery, OL);
    else if (st === 'half') clipped(c => c.rect(x - 10, ey - ery * 0.45, 20, ery * 0.9), () => ell(x, ey, erx, ery, OL));
    else if (st === 'closed') line([[x - 9, ey + 2], [x + 9, ey + 2]], 4);
    else if (st === 'happy') shp(c => { c.moveTo(x - 11, ey); c.quadraticCurveTo(x, ey + 11, x + 11, ey); }, null, 3.5);
    else if (st === 'stress') { const d = i === 0 ? 1 : -1; line([[x - 9 * d, ey - 9], [x + 8 * d, ey], [x - 9 * d, ey + 9]], 4); }
  });
  if (ch.glasses) { // thin round rings + grey offset shadow (accessory rule)
    eyes.forEach(x => { ctx.save(); ctx.translate(5, 5); ell(x, ey, 19, 18, null, 0); shp(c => c.ellipse(x, ey, 19, 18, 0, 0, 7), null, 3, '#a9a9a9'); ctx.restore(); });
    line([[eyes[0] + 19, ey - 2], [eyes[1] - 19, ey - 2]], 2.6);
    eyes.forEach(x => shp(c => c.ellipse(x, ey, 19, 18, 0, 0, 7), null, 3));
  }
  // brows
  const b = ch.brows; if (!b) return;
  const by = ey - ery - 13;
  eyes.forEach((x, i) => {
    const inner = i === 0 ? 1 : -1; // direction toward face centre
    if (b === 'angry') line([[x - 12 * inner, by - 6], [x + 12 * inner, by + 4]], 4);
    else if (b === 'worried') line([[x - 12 * inner, by + 4], [x + 12 * inner, by - 5]], 4);
    else if (b === 'raised') shp(c => { c.moveTo(x - 11, by - 2); c.quadraticCurveTo(x, by - 10, x + 11, by - 2); }, null, 3.5);
    else if (b === 'sly') { if (i === 1) shp(c => { c.moveTo(x - 11, by - 6); c.quadraticCurveTo(x, by - 16, x + 11, by - 6); }, null, 3.5); else line([[x - 11, by + 2], [x + 11, by + 1]], 3.5); }
  });
}
function drawMouth(ch) {
  const { ry } = HEAD; const f = ch.facing || 1;
  const mx = (10 + 34 * (ch.look || 0)) * f, my = 0.4 * ry; const m = ch.mouth || 'line';
  at(mx, my, 0, 1, () => {
    const lw = 3.6;
    if (m === 'line') shp(c => { c.moveTo(-22, 0); c.quadraticCurveTo(0, 3, 22, 0); }, null, lw);
    else if (m === 'smile') shp(c => { c.moveTo(-28, -5); c.quadraticCurveTo(0, 13, 28, -5); }, null, lw);
    else if (m === 'smirk') shp(c => { c.moveTo(-24, 2); c.quadraticCurveTo(4, 9, 26, -9); }, null, lw);
    else if (m === 'D') shp(c => { c.moveTo(-33, -6); c.quadraticCurveTo(0, -2, 33, -6); c.bezierCurveTo(30, 18, -30, 18, -33, -6); c.closePath(); }, '#fff', lw);
    else if (m === 'seed') shp(c => { c.moveTo(-24, 0); c.quadraticCurveTo(0, -9, 24, 0); c.quadraticCurveTo(0, 15, -24, 0); c.closePath(); }, '#fff', lw);
    else if (m === 'o') ell(0, 2, 9, 12, '#fff', lw);
    else if (m === 'frown') shp(c => { c.moveTo(-22, 7); c.quadraticCurveTo(0, -9, 22, 7); }, null, lw);
    else if (m === 'grit') { shp(c => rrect(c, -30, -10, 60, 22, 8), '#fff', lw); line([[-28, 1], [28, 1]], 2.5); [-12, 4, 18].forEach(x => line([[x, -9], [x, 11]], 2.5)); }
  });
}
// scribble anger cloud: two drawings alternating every 8 frames
function scribble(frame, lw) {
  const r = rng(77 + (Math.floor(frame / 8) % 2) * 1000);
  ctx.beginPath(); let px = -60, py = 0; ctx.moveTo(px, py);
  for (let i = 0; i < 9; i++) {
    const cx = -60 + i * 15 + (r() - .5) * 10, cy = (r() - .5) * 20;
    const rr = 14 + r() * 14;
    for (let a = 0; a <= 1.0001; a += 1 / 10) { const an = Math.PI + a * Math.PI * 2 * (0.9 + r() * 0.2); ctx.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr * 0.65); }
  }
  ctx.lineWidth = lw; ctx.strokeStyle = '#1a1a1a'; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
}

function drawHead(ch, lw) {
  const { rx, ry } = HEAD; const f = ch.facing || 1;
  at(HEAD.x, HEAD.y + (ch.headDy || 0), 0, 1, () => {
    // skin + one hard crescent shadow (lower-left)
    clipped(c => c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2), () => {
      ctx.fillStyle = ch.skinSh; ctx.fillRect(-rx - 5, -ry - 5, 2 * rx + 10, 2 * ry + 10);
      ell(20 * f, -18, rx, ry, ch.skin);
    });
    ell(0, 0, rx, ry, null, lw);
    if (ch.bald) {
      [[-0.55, -0.55], [-0.45, -0.62], [-0.35, -0.68]].forEach(([a, b]) => line([[a * rx, b * ry], [a * rx + 4, b * ry + 18]], 2.5));
    } else {
      ctx.save(); if (f < 0) ctx.scale(-1, 1);
      const hs = ch.hairStyle || 'swoop';
      clipped(c => hairPath(c, rx, ry, hs), () => {
        ctx.fillStyle = ch.hair; ctx.fillRect(-rx * 1.4, -ry * 1.5, rx * 2.8, ry * 2.2);
        ctx.fillStyle = ch.hairSh; ctx.beginPath(); ctx.ellipse(-rx * 1.12, -ry * 0.2, rx * 0.42, ry * 1.25, 0.15, 0, 7); ctx.fill(); // dark side tone
      });
      shp(c => hairPath(c, rx, ry, hs), null, lw);
      if (hs === 'crop' || hs === 'bob') { shp(c => { c.moveTo(-0.3 * rx, -0.98 * ry); c.quadraticCurveTo(0.2 * rx, -1.06 * ry, 0.6 * rx, -0.9 * ry); }, null, 2.4); ctx.restore(); }
      else if (hs === 'pomp') { shp(c => { c.moveTo(-0.1 * rx, -1.12 * ry); c.bezierCurveTo(0.3 * rx, -1.3 * ry, 0.8 * rx, -1.2 * ry, 0.9 * rx, -0.98 * ry); }, null, 2.6); shp(c => { c.moveTo(0.92 * rx, -0.98 * ry); c.quadraticCurveTo(0.96 * rx, -0.8 * ry, 0.82 * rx, -0.8 * ry); }, null, 2.4); ctx.restore(); }
      else {
      shp(c => { c.moveTo(-0.05 * rx, -1.02 * ry); c.bezierCurveTo(0.2 * rx, -1.12 * ry, 0.5 * rx, -1.02 * ry, 0.52 * rx, -0.84 * ry); c.bezierCurveTo(0.5 * rx, -0.72 * ry, 0.36 * rx, -0.74 * ry, 0.38 * rx, -0.84 * ry); }, null, 2.8);
      shp(c => { c.moveTo(0.62 * rx, -0.95 * ry); c.quadraticCurveTo(0.8 * rx, -0.82 * ry, 0.84 * rx, -0.62 * ry); }, null, 2.4);
      ctx.restore(); }
    }
    drawEyes(ch, lw);
    drawMouth(ch);
    if (ch.stache) { const sx = (10 + 34 * (ch.look || 0)) * f; shp(c => { c.moveTo(sx - 34, 0.32 * ry); c.bezierCurveTo(sx - 30, 0.12 * ry, sx - 6, 0.14 * ry, sx, 0.24 * ry); c.bezierCurveTo(sx + 6, 0.14 * ry, sx + 30, 0.12 * ry, sx + 34, 0.32 * ry); c.bezierCurveTo(sx + 18, 0.3 * ry, sx + 6, 0.36 * ry, sx, 0.3 * ry); c.bezierCurveTo(sx - 6, 0.36 * ry, sx - 18, 0.3 * ry, sx - 34, 0.32 * ry); c.closePath(); }, ch.stacheCol || '#3b2a20', 2.6); }
    if (ch.hat === 'bowler') { const hc = ch.hatCol || '#2a2a2a'; shp(c => { c.ellipse(0, -0.78 * ry, 1.22 * rx, 0.2 * ry, 0, 0, 7); }, hc, lw); shp(c => { c.moveTo(-0.8 * rx, -0.8 * ry); c.bezierCurveTo(-0.84 * rx, -1.75 * ry, 0.84 * rx, -1.75 * ry, 0.8 * rx, -0.8 * ry); c.closePath(); }, hc, lw); line([[-0.78 * rx, -0.95 * ry], [0.78 * rx, -0.95 * ry]], 6, ch.hatBand || '#5a1f1f'); }
    if (ch.hat === 'cap') { const hc = ch.hatCol || '#4a5560'; shp(c => { c.moveTo(-1.02 * rx, -0.42 * ry); c.bezierCurveTo(-1.0 * rx, -1.3 * ry, 0.9 * rx, -1.34 * ry, 1.0 * rx, -0.5 * ry); c.lineTo(1.0 * rx * 1.0, -0.5 * ry); c.closePath(); }, hc, lw); shp(c => { c.moveTo(0.2 * rx * f, -0.5 * ry); c.quadraticCurveTo(1.0 * rx * f, -0.62 * ry, 1.42 * rx * f, -0.4 * ry); c.quadraticCurveTo(1.0 * rx * f, -0.32 * ry, 0.2 * rx * f, -0.42 * ry); c.closePath(); }, hc, lw); }
    if (ch.scribble) at(5, -ry - 38, 0, 1.35, () => scribble(ch.frame || 0, 2.6));
  });
}

function torsoPath(c) {
  const y0 = TORSO.top, y1 = TORSO.bot, a = TORSO.wTop, b = TORSO.wBot;
  c.moveTo(-a, y0 + 26); c.quadraticCurveTo(-a + 2, y0, -a + 28, y0 - 2);
  c.lineTo(a - 28, y0 - 2); c.quadraticCurveTo(a - 2, y0, a, y0 + 26);
  c.bezierCurveTo(a + 12, y0 + 92, b, y1 - 84, b, y1 - 42);
  c.bezierCurveTo(b, y1 + 2, b * 0.45, y1 + 9, 0, y1 + 9);
  c.bezierCurveTo(-b * 0.45, y1 + 9, -b, y1 + 2, -b, y1 - 42);
  c.bezierCurveTo(-b, y1 - 84, -a - 12, y0 + 92, -a, y0 + 26); c.closePath();
}
function eggPath(c) { // grey-cardigan "bean" torso variant, head overlaps the top
  const y0 = TORSO.top - 8, y1 = TORSO.bot;
  c.moveTo(-44, y0); c.bezierCurveTo(-104, y0 + 40, -112, y1 + 6, 0, y1 + 10); c.bezierCurveTo(112, y1 + 6, 104, y0 + 40, 44, y0); c.closePath();
}
function drawTorso(ch, lw) {
  const y0 = TORSO.top, f = ch.facing || 1;
  const P = ch.egg ? eggPath : torsoPath;
  clipped(P, () => {
    ctx.fillStyle = ch.suitSh; ctx.fillRect(-130, y0 - 20, 260, 260);
    at(26 * f, -4, 0, 1, () => shp(P, ch.suit));            // one hard shadow band following the far contour
    if (!ch.egg) at(0, 0, 0, 1, () => { clipped(c => c.rect(-130, y0 - 20, 260, 34), () => at(26 * f, -4, 0, 1, () => shp(P, ch.suitHi))); });
    if (ch.egg) {
      poly([[-16, y0 - 2], [16, y0 - 2], [0, y0 + 30]], '#fbfbfb', 2.4);
      [-1, 1].forEach(s => line([[s * 16, y0 - 2], [s * 4, y0 + 26]], 2.4));
      line([[3 * f, y0 + 34], [8 * f, y1Safe(y0)]], 2.2, '#4a4a4a');
      return;
    }
    poly([[-21, y0 - 2], [21, y0 - 2], [0, y0 + 100]], '#fbfbfb', 2.4);
    if (ch.tie === 'bow') {
      at(5, 5, 0, 1, () => { poly([[0, y0 + 16], [-19, y0 + 6], [-19, y0 + 27]], '#8e8e8e'); poly([[0, y0 + 16], [19, y0 + 6], [19, y0 + 27]], '#8e8e8e'); });
      poly([[0, y0 + 16], [-19, y0 + 6], [-19, y0 + 27]], '#7a1f1f', 2.4); poly([[0, y0 + 16], [19, y0 + 6], [19, y0 + 27]], '#7a1f1f', 2.4);
      ell(0, y0 + 16, 5, 6, '#7a1f1f', 2.4);
    } else {
      poly([[-7, y0 + 6], [7, y0 + 6], [6, y0 + 72], [0, y0 + 90], [-6, y0 + 72]], ch.tie || '#686868', 2.4);
    }
    [-1, 1].forEach(s => poly([[s * 21, y0 - 3], [s * 40, y0 + 1], [s * 30, y0 + 40], [s * 39, y0 + 48], [s * 2, y0 + 104]], ch.suit, 2.4));
  });
  shp(P, null, lw);
}
function y1Safe(y0) { return TORSO.bot - 10; }
// arm: from shoulder (local), angle a (deg, screen), length L, bend b (fraction, + bows "up/outward" for right arm)
function armTip(sx, sy, a, L) { return [sx + Math.cos(a * D2R) * L, sy + Math.sin(a * D2R) * L]; }
function drawArm(arm, lw) {
  const [sx, sy] = arm.from; const [ex, ey] = armTip(sx, sy, arm.a, arm.L);
  const mx = (sx + ex) / 2, my = (sy + ey) / 2; const nx = -(ey - sy), ny = ex - sx; // normal
  const b = arm.b || 0;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx + nx * b, my + ny * b, ex, ey);
  ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
  if (arm.point) at(ex, ey, Math.atan2(ey - (my + ny * b), ex - (mx + nx * b)), 1, () => {
    shp(c => { c.ellipse(4, 0, 11, 9, 0, 0, Math.PI * 2); }, OL);
    shp(c => rrect(c, 6, -9, 20, 7, 3.5), OL);
  });
  if (arm.hold) at(ex, ey, 0, 1, arm.hold);
}
function drawLegs(ch, lw) {
  [-1, 1].forEach(s => {
    ctx.beginPath(); ctx.moveTo(s * 21, TORSO.bot - 8); ctx.quadraticCurveTo(s * 25, -70, s * 21, -4);
    ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
    line([[s * 21, -4], [s * 39, -5]], lw);
  });
}
// full puppet. ch: {x,y,s, skin,skinSh, hair,hairSh, suit,suitSh,suitHi, tie, face..., arms:[{from,a,L,b,front,hold,point}], legs}
function drawChar(ch) {
  at(ch.x, ch.y, ch.rot || 0, ch.s, () => {
    const lw = 6.2 * Math.pow(ch.s, -0.5) * (ch.lwMul || 1); // line does not scale linearly with size
    const alw = 7 * Math.pow(ch.s, -0.5);
    ch._alw = alw;
    if (ch.legs !== false) drawLegs(ch, alw);
    (ch.arms || []).filter(a => !a.front).forEach(a => drawArm(a, alw));
    drawTorso(ch, lw);
    (ch.arms || []).filter(a => a.front).forEach(a => drawArm(a, alw));
    drawHead(ch, lw);
  });
}
// faceless grey extra
function drawExtra(x, y, s, col = '#c3c3c3', sign = null, sd = 1) {
  at(x, y, 0, s, () => {
    const lw = 3.2 / Math.sqrt(s);
    line([[-18, -120], [-18, -4]], 6); line([[18, -120], [18, -4]], 6); line([[-18, -4], [-32, -4]], 6); line([[18, -4], [32, -4]], 6);
    shp(c => { c.moveTo(-62, -150); c.bezierCurveTo(-70, -330, 70, -330, 62, -150); c.quadraticCurveTo(60, -112, 0, -110); c.quadraticCurveTo(-60, -112, -62, -150); c.closePath(); }, col, lw);
    ell(0, -350, 72, 74, col, lw);
    if (sign) {
      line([[50 * sd, -250], [92 * sd, -200]], 6);
      at(122 * sd, -238, -0.05, 1, () => { shp(c => rrect(c, -76, -30, 152, 60, 4), '#e3c296', 3); propText(sign, 0, 1, 29, '#1d1813', 'center', 0.8); });
    }
  });
}

// ---------- props ----------
function groundShadow(x, y, rx, ry, col = '#b3b3b3') { ell(x, y, rx, ry, col); }
function barrel(x, y, w, h, label = '', rot = 0) {
  at(x, y, rot, 1, () => {
    const hw = w / 2, top = -h, bulge = w * 0.09, ery = w * 0.16;
    const body = c => { c.moveTo(-hw, top + ery * 0.2); c.quadraticCurveTo(-hw - bulge, top / 2, -hw, -ery * 0.2); c.ellipse(0, -ery * 0.2, hw, ery, 0, Math.PI, 0, true); c.quadraticCurveTo(hw + bulge, top / 2, hw, top + ery * 0.2); c.closePath(); };
    clipped(body, () => {
      ctx.fillStyle = '#9a6538'; ctx.fillRect(-w, top - w, 2 * w, h + 2 * w);
      ctx.fillStyle = '#6e4424'; ctx.fillRect(hw - w * 0.24, top - w, w, h + 2 * w);
      [-0.33, 0.05, 0.4].forEach(k => line([[k * w, top + 10], [k * w * 1.05, -6]], 2, '#3a2412'));
      [0.18, 0.8].forEach(k => { ctx.fillStyle = '#3b2a1f'; ctx.beginPath(); ctx.ellipse(0, top + h * k, hw + bulge, ery * 0.95, 0, 0, Math.PI); ctx.ellipse(0, top + h * k + 9, hw + bulge, ery * 0.95, 0, Math.PI, 0, true); ctx.fill(); });
    });
    shp(body, null, 3.6);
    ell(0, top + ery * 0.2, hw, ery, '#b88250', 3.6);
    ell(0, top + ery * 0.2, hw * 0.72, ery * 0.65, null, 2);
    if (label) { shp(c => rrect(c, -w * 0.36, top + h * 0.3, w * 0.7, h * 0.36, 4), '#ead9ad', 2.6); }
    if (label) { const ls = label.split('|'); ls.forEach((l, i) => propText(l, 0, top + h * 0.48 + (i - (ls.length - 1) / 2) * w * 0.16, w * (ls.length > 1 ? 0.155 : 0.2), '#1a120c')); }
  });
}
function billStack(x, y, n, rot = 0) {
  at(x, y, rot, 1, () => {
    for (let i = 0; i < n; i++) {
      const yy = -i * 13;
      poly([[-40, yy], [40, yy], [40, yy - 13], [-40, yy - 13]], '#449c44', 2.6);
      [-20, 0, 20].forEach(k => line([[k, yy - 3], [k, yy - 10]], 1.5, '#2e6b2e'));
    }
    const ty = -n * 13;
    poly([[-40, ty], [40, ty], [52, ty - 18], [-28, ty - 18]], '#7cbc7c', 2.6);
    ell(6, ty - 9, 15, 7, null, 2, 0);
    propText('$', 6, ty - 9, 15, '#2e6b2e');
  });
}
function coinStack(x, y, n) {
  at(x, y, 0, 1, () => {
    for (let i = 0; i < n; i++) { const yy = -i * 9; shp(c => { c.moveTo(-20, yy); c.lineTo(-20, yy - 9); c.lineTo(20, yy - 9); c.lineTo(20, yy); c.ellipse(0, yy, 20, 6, 0, 0, Math.PI); }, '#d9a93a', 2.4); line([[10, yy - 2], [10, yy - 7]], 1.4, '#7a5a12'); }
    ell(0, -n * 9, 20, 6, '#f0c85a', 2.4);
  });
}
function moneyBag(x, y, s = 1) {
  at(x, y, 0, s, () => {
    shp(c => { c.moveTo(-14, -78); c.bezierCurveTo(-60, -60, -62, 0, -30, 0); c.lineTo(30, 0); c.bezierCurveTo(62, 0, 60, -60, 14, -78); c.closePath(); }, '#ebb767', 3.4);
    shp(c => { c.moveTo(-16, -78); c.lineTo(-24, -96); c.lineTo(-6, -88); c.lineTo(0, -100); c.lineTo(8, -88); c.lineTo(24, -96); c.lineTo(16, -78); c.closePath(); }, '#ebb767', 3);
    line([[-16, -78], [16, -78]], 5, '#8a5a22');
    propText('$', 0, -36, 46, '#3d9a3d', 'center', 2);
  });
}
function certificate(rot) { // held paper "STOCK CERT." (generic share certificate, no company name)
  at(0, 0, rot, 1, () => {
    const p = c => { c.moveTo(-150, -70); c.lineTo(20, -78); c.lineTo(28, 40); c.lineTo(-142, 52); c.closePath(); };
    clipped(p, () => { ctx.fillStyle = '#f3e7b5'; ctx.fillRect(-170, -90, 220, 160); ctx.fillStyle = '#cdbd84'; ctx.beginPath(); ctx.moveTo(-160, 30); ctx.lineTo(40, 20); ctx.lineTo(40, 70); ctx.lineTo(-160, 70); ctx.fill(); });
    shp(p, null, 3.2);
    propText('STOCK', -62, -42, 26, '#1d1813'); propText('CERT.', -60, -14, 26, '#1d1813');
    ell(-12, 18, 13, 13, '#c0392b', 2.4);
  });
}
function cloud(x, y, s) { at(x, y, 0, s, () => { ctx.fillStyle = '#ffffff'; ctx.beginPath(); [[-50, 0, 28], [-18, -18, 36], [22, -10, 30], [52, 2, 22]].forEach(([a, b, r]) => { ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, Math.PI * 2); }); ctx.rect(-78, 0, 152, 22); ctx.fill(); }); }
function derrick(x, y, h, lw = 2) {
  const w = h * 0.34;
  poly([[x - w / 2, y], [x + w / 2, y], [x + 4, y - h], [x - 4, y - h]], '#6e4a2e', lw);
  for (let i = 0; i < 4; i++) { const y1 = y - h * i / 4, y2 = y - h * (i + 1) / 4; const w1 = lerp(w / 2, 4, i / 4), w2 = lerp(w / 2, 4, (i + 1) / 4); line([[x - w1, y1], [x + w2, y2]], lw * 0.8); line([[x + w1, y1], [x - w2, y2]], lw * 0.8); line([[x - w2, y2], [x + w2, y2]], lw * 0.8); }
}

// ---------- frame driver with optional motion-blur sub-frames ----------
let SHOTS = []; // [{t0, t1, draw(t, frame), blur(t)->N}] absolute voice times (s); t = local time in shot
let GT = 0, GF = 0; // global (voice) time + global frame, set per frame — use for lip-sync / captions
function shotDur(s) { return s.t1 - s.t0; }
function totalFrames() { return Math.round((SHOTS[SHOTS.length - 1].t1 - SHOTS[0].t0) * FPS); }
function findShot(f) {
  const T = SHOTS[0].t0 + f / FPS;
  let s = SHOTS[0]; for (const q of SHOTS) if (T >= q.t0 - 1e-6) s = q;
  return [s, Math.min(T - s.t0, shotDur(s) - 1 / FPS)];
}
function toneFx(shot) { // hậu kỳ chung: nhân màu (hạ sáng, ngả xám) + tối góc. Thẻ đen bỏ qua (shot.noTone)
  if (shot.noTone) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'multiply';
  const m = shot.mul || TONE.mul; if (m && m !== '#ffffff') { ctx.fillStyle = m; ctx.fillRect(0, 0, W, H); }
  const v = shot.vig !== undefined ? shot.vig : TONE.vig;
  if (v > 0) { const R = Math.hypot(W, H) / 2, g = ctx.createRadialGradient(W / 2, H / 2, R * TONE.vigR, W / 2, H / 2, R);
    const k = Math.round(255 * (1 - v)); g.addColorStop(0, '#ffffff'); g.addColorStop(1, `rgb(${k},${k},${k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function drawAt(shot, t, f) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); LWK = shot.lwk || 1.4; shot.draw(t, f); toneFx(shot); }
function renderFrame(f) {
  const [shot, t] = findShot(f);
  GF = Math.round((shot.t0 + t) * FPS); GT = GF / FPS;
  const N = shot.blur ? shot.blur(t) : 1;
  if (N <= 1) { drawAt(shot, t, f); return; }
  // accumulate N sub-frames across a 0.5-frame shutter -> smeared single stroke look
  for (let k = 0; k < N; k++) {
    const tt = t + ((k + 0.5) / N - 0.5) * (0.6 / FPS);
    drawAt(shot, Math.max(0, Math.min(shotDur(shot) - 1e-4, tt)), f);
    bctx.globalAlpha = 1 / (k + 1); bctx.drawImage(cv, 0, 0);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(bufA, 0, 0);
}
window.renderFrame = renderFrame;

// ---------- named townsfolk (distinct puppets for one-off story roles) ----------
const FOLK = {
  bucketMan: { skin: '#c4b094', skinSh: '#93846f', hair: '#68451b', hairSh: '#493012', hairStyle: 'crop', suit: '#5d7a9c', suitSh: '#435a75', suitHi: '#5d7a9c', tie: '#8a3a2a', stache: true, stacheCol: '#493012' },
  seller:    { skin: '#f3d0a9', skinSh: '#d6a67b', hair: '#2d2d2d', hairSh: '#1c1c1c', hairStyle: 'crop', hat: 'bowler', suit: '#6e5a3e', suitSh: '#4e3f2b', suitHi: '#6e5a3e', tie: '#2f4f2f' },
  shipper:   { skin: '#8a5a3c', skinSh: '#6a4028', hair: '#1a1a1a', hairSh: '#0e0e0e', hairStyle: 'crop', hat: 'cap', hatCol: '#5a4a3a', suit: '#3c6a4a', suitSh: '#2a4c35', suitHi: '#3c6a4a', tie: '#c9a04a', stache: true, stacheCol: '#1a1a1a' },
  judge:     { skin: '#f1d1ab', skinSh: '#d0a681', hair: '#ececec', hairSh: '#bdbdbd', hairStyle: 'pomp', suit: '#1b1b1f', suitSh: '#0c0c0e', suitHi: '#1b1b1f', egg: true, stache: true, stacheCol: '#dcdcdc' },
  lady:      { skin: '#fefefe', skinSh: '#b1b1b1', hair: '#b5652e', hairSh: '#8a4a1e', hairStyle: 'bob', suit: '#7a4a8c', suitSh: '#573366', suitHi: '#7a4a8c', egg: true },
  worker:    { skin: '#d6a67b', skinSh: '#a87d55', hair: '#3b3b3b', hairSh: '#262626', hairStyle: 'swoop', hat: 'cap', hatCol: '#8c6730', suit: '#8c6730', suitSh: '#614923', suitHi: '#8c6730', egg: true },
};
// quick full-body folk: drawFolk('seller', x, y, s, {facing, look, eyes, mouth, brows, arms})
function drawFolk(kind, x, y, s, o = {}) {
  groundShadow(x, y + 3 * s, 95 * s, 16 * s, o.shadow || '#00000033');
  drawChar(Object.assign({ facing: 1, arms: [{ from: [-56, -335], a: 118, L: 128, b: -0.12 }, { from: [56, -335], a: 62, L: 128, b: 0.12 }] }, FOLK[kind], { x, y, s }, o));
}
