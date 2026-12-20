// ===== LỚP MÁY · may.js — khung chạy chung cho mọi kiểu (không quyết định cái nhìn) =====
// Canvas 1920x1080, đơn vị thế giới = px khung 1280x720 (U = 1,5), 30 hình/giây. Có: toán, hình cơ bản, máy quay camera(),
// bộ chạy cảnh (SHOTS, GT/GF, renderFrame, mờ chuyển động), hậu kỳ chung theo KIEU.tone. Mọi thứ thuộc cái nhìn (nhân vật, màu,
// đồ, chữ, kiểu máy quay) nằm ở lớp vỏ, nạp qua MỘT tệp <vỏ>/kieu.js — tệp đó gán KIEU.lwk / KIEU.tone / KIEU.phong.
const W = 1920, H = 1080, U = 1.5, FPS = 30;
const OL = '#0a0a0a';
let LWK = 1;   // hệ số nét của shp()/line() — vỏ đặt qua KIEU.lwk (người tự đổi tạm trong drawChar của vỏ)
// cấu hình vỏ — <vỏ>/kieu.js ghi đè: lwk = nét nền · tone = { mul: màu nhân cả khung (trắng = giữ), vig: tối góc 0..1, vigR, vigMax: trần tối góc kể cả shot.vig (v1.3) } · phong = phông phải tải xong
const KIEU = { ten: 'trong', lwk: 1, tone: { mul: '#ffffff', vig: 0, vigR: 0.45 }, phong: [] };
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
// ---------- camera ----------
// zoom about world point (cx,cy) placed at frame centre
function camera(zoom, cx, cy) { ctx.setTransform(U * zoom, 0, 0, U * zoom, U * (640 - cx * zoom), U * (360 - cy * zoom)); }
function screen() { ctx.setTransform(U, 0, 0, U, 0, 0); }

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
  const T = KIEU.tone; const m = shot.mul || T.mul; if (m && m !== '#ffffff') { ctx.fillStyle = m; ctx.fillRect(0, 0, W, H); }
  let v = shot.vig !== undefined ? shot.vig : T.vig;
  if (T.vigMax !== undefined && v > T.vigMax) { if (!toneFx._bao) { console.warn('tối góc ' + v + ' > trần KIEU.tone.vigMax ' + T.vigMax + ' → dùng trần (viền/giữa sẽ tụt dưới dải). Muốn tối hơn thì thêm khối tối ở mép / tiền cảnh.'); toneFx._bao = 1; } v = T.vigMax; }   // v1.3: trần tối góc
  if (v > 0) { const R = Math.hypot(W, H) / 2, g = ctx.createRadialGradient(W / 2, H / 2, R * (T.vigR || 0.45), W / 2, H / 2, R);
    const k = Math.round(255 * (1 - v)); g.addColorStop(0, '#ffffff'); g.addColorStop(1, `rgb(${k},${k},${k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
const NEN_CANVAS = (typeof location !== 'undefined' && location.search.indexOf('soat_mep') >= 0) ? '#ff00ff' : '#fff';   // hồng tím khi dò hở mép
function drawAt(shot, t, f) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = NEN_CANVAS; ctx.fillRect(0, 0, W, H); LWK = shot.lwk || KIEU.lwk; shot.draw(t, f); toneFx(shot); }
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

// ---------- nhịp khung (chung) ----------
const q = t => Math.round(t * FPS) / FPS;            // lượng tử về khung nguyên: đồ hiện / đổi dáng không để lại bóng mờ
const on = (t, ts) => q(t) >= ts;
const gest = (t, ks) => key(t, ks, E.inOut);         // di chuyển êm giữa các điểm giữ
// chờ phông của vỏ tải xong (index.html: window.READY = mayReady())
async function mayReady() { await Promise.all((KIEU.phong || []).map(f => document.fonts.load(f))); return (KIEU.phong || []).every(f => document.fonts.check(f)); }
