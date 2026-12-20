// ============================================================================
// CHÂN TAY DÀY — tay có ống áo + bàn tay, chân có ống quần + giày
// Lớp riêng của kênh. Nạp SAU net-mat.js. Không sửa một dòng nào trong vo/.
// Thay tay que 1 nét của bộ gốc. Dùng qua NGUOI(...) thay cho P(...).
// ============================================================================

// ---------- ống thon: vẽ theo đúng đường cong tay/chân của bộ gốc ----------
// 2 lượt: lượt 1 nét đen rộng hơn (viền), lượt 2 màu vải. Đầu bo tròn, không gờ nối.
function ndOng(P0, Q, P1, w0, w1, mau, vien, N = 16, cat = 1) {
  const pt = (t) => [(1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * Q[0] + t * t * P1[0],
                     (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * Q[1] + t * t * P1[1]];
  const ps = []; for (let i = 0; i <= N; i++) ps.push(pt(i / N * cat));
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0 ? OL : mau;
    for (let i = 0; i < N; i++) {
      const k = (i + 0.5) / N * cat, w = w0 + (w1 - w0) * k;
      ctx.lineWidth = pass === 0 ? w + 2 * vien : w;
      ctx.beginPath(); ctx.moveTo(ps[i][0], ps[i][1]); ctx.lineTo(ps[i + 1][0], ps[i + 1][1]); ctx.stroke();
    }
  }
  ctx.restore();
  const g = Math.atan2(P1[1] - Q[1], P1[0] - Q[0]);
  return { cuoi: P1, goc: g };
}

// ---------- bàn tay ----------
// kieu: 'buong' (ngón khép, hơi cong) · 'nam' (nắm đấm) · 'xoe' (xoè ngón) · 'chi' (trỏ) · false (không vẽ)
function ndBanTay(x, y, goc, kieu, da, daT, vien, co = 1) {
  if (kieu === false) return;
  at(x, y, goc, co * 1.5, () => {
    const khe = (pts) => pts.forEach(k => line(k, vien * 0.52, daT));     // khe ngón
    if (kieu === 'nam') {                                                  // nắm đấm
      shp(c => { c.moveTo(-6, -17); c.quadraticCurveTo(14, -21, 25, -14); c.quadraticCurveTo(33, -8, 32, 1);
                 c.quadraticCurveTo(31, 12, 18, 16); c.quadraticCurveTo(4, 19, -6, 15); c.closePath(); }, da, vien);
      khe([[[8, -9], [26, -8]], [[8, -1], [28, 0]], [[8, 7], [26, 8]]]);
      shp(c => { c.moveTo(2, 10); c.quadraticCurveTo(14, 17, 22, 12); }, null, vien * 0.6);   // ngón cái vắt ngang
      return;
    }
    if (kieu === 'chi') {                                                  // trỏ: ngón trỏ duỗi, còn lại nắm
      shp(c => { c.moveTo(-6, -11); c.quadraticCurveTo(10, -19, 21, -12); c.quadraticCurveTo(28, -7, 27, 2);
                 c.quadraticCurveTo(26, 13, 13, 16); c.quadraticCurveTo(1, 18, -6, 13); c.closePath(); }, da, vien);
      shp(c => { c.moveTo(20, -13); c.lineTo(46, -11); c.quadraticCurveTo(52, -10, 52, -5.5);
                 c.quadraticCurveTo(52, -1, 46, -0.5); c.lineTo(20, 1); c.closePath(); }, da, vien);
      khe([[[10, 6], [24, 7]], [[9, 12], [21, 12]]]);
      return;
    }
    if (kieu === 'xoe') {                                                  // xoè: bàn mở, 3 khe ngón
      shp(c => { c.moveTo(-6, -18); c.quadraticCurveTo(18, -24, 32, -15); c.quadraticCurveTo(43, -7, 41, 3);
                 c.quadraticCurveTo(39, 14, 22, 18); c.quadraticCurveTo(5, 22, -6, 16); c.closePath(); }, da, vien);
      khe([[[18, -12], [36, -9]], [[19, -3], [39, -2]], [[18, 6], [36, 6]]]);
      shp(c => { c.moveTo(0, 12); c.quadraticCurveTo(12, 20, 22, 16); }, null, vien * 0.6);   // mép ngón cái
      return;
    }
    // 'buong': ngón khép, ngón cái nhô về phía thân
    shp(c => { c.moveTo(-2, -16); c.quadraticCurveTo(10, -24, 18, -16); c.quadraticCurveTo(22, -11, 16, -8); c.closePath(); }, da, vien);  // ngón cái (vẽ trước, bàn đè lên)
    shp(c => { c.moveTo(-6, -14); c.quadraticCurveTo(14, -18, 26, -12); c.quadraticCurveTo(36, -6, 35, 2);
               c.quadraticCurveTo(34, 12, 20, 16); c.quadraticCurveTo(5, 19, -6, 14); c.closePath(); }, da, vien);
    khe([[[18, -6], [32, -5]], [[17, 3], [33, 3]], [[16, 10], [29, 10]]]);
  });
}

// ---------- giày ----------
function ndGiay(x, y, d, mau, vien) {
  shp(c => {
    c.moveTo(x - d * 11, y - 15); c.lineTo(x + d * 7, y - 15);
    c.quadraticCurveTo(x + d * 32, y - 13, x + d * 33, y + 1);
    c.quadraticCurveTo(x + d * 33, y + 6, x + d * 25, y + 6);
    c.lineTo(x - d * 12, y + 6);
    c.quadraticCurveTo(x - d * 18, y + 6, x - d * 18, y - 4);
    c.closePath();
  }, mau, vien);
}

// ============================================================================
// NÉT CHÍNH — gắn qua ND(). Đọc ch.tay (đúng cú pháp `arms` của bộ) và ch.chan
// ============================================================================
function chanTayDay(o = {}) {
  return ndCo((K) => {
    const ch = K.ch, vien = K.alw * 1.02;
    const ao = ch.cloth || CLOTH.navy;
    const tayMau = o.tay || ao[0], tayToi = o.tayToi || ao[1];
    const quan = o.quan || ch.quan || ao[1], giayMau = o.giay || ch.giay || '#1f2124';
    const [da, daT] = ch.skinC || SKIN.peach;
    const dayTay = o.dayTay == null ? 30 : o.dayTay;       // bề dày ống tay ở vai
    const dayCo = o.dayCo == null ? 21 : o.dayCo;          // bề dày ở cổ tay
    const dayDui = o.dayDui == null ? 30 : o.dayDui;       // bề dày ống quần ở hông
    const dayCoChan = o.dayCoChan == null ? 21 : o.dayCoChan;

    // ---- chân ----
    if (ch.chan !== false && ch.legs !== 'that') {
      if (ch.shadow !== false) { ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(0, 2, 124, 18, 0, 0, 7); ctx.fill(); }
      const st = ch.walk;
      [-1, 1].forEach(s => {
        let fx = s * 32, fy = 0;
        if (st !== undefined) { const ph = Math.sin(st * Math.PI * 2 * 1.6) * s; fx = s * 24 + ph * 40; fy = -Math.max(0, ph) * 14; }
        const P0 = [s * 34, NV_T.bot - 6], P1 = [fx, fy - 10];
        const Q = [s * 36 + (fx - s * 30) * 0.3, -70];
        ndOng(P0, Q, P1, dayDui, dayCoChan, quan, vien, 16, 0.90);
        const fd = st !== undefined ? (ch.facing || 1) : s;      // đứng yên: mũi giày quay ra ngoài (như bộ gốc)
        ndGiay(fx, fy - 2, fd, giayMau, vien);
      });
    }

    // ---- tay ----
    const tay = ch.tay !== undefined ? ch.tay : TAY_BUONG;
    tay.forEach((a) => {
      const [sx, sy] = a.from; const L = a.L || 190;
      const [ex, ey] = a.to || [sx + Math.cos(a.a * Math.PI / 180) * L, sy + Math.sin(a.a * Math.PI / 180) * L];
      const mx = (sx + ex) / 2, my = (sy + ey) / 2, nx = -(ey - sy), ny = ex - sx, b = a.b || 0;
      const Q = a.c2 ? a.c2 : [mx + nx * b, my + ny * b];
      // vẽ tay que của BỘ GỐC trước (ống áo phủ kín ngay sau đó) — để `soat_tay.js` vẫn đo được
      // độ dài tay: máy soát bọc hàm nvArm, không đi qua nó là luật K14 mất hiệu lực mà không ai biết.
      nvArm({ from: a.from, to: [ex, ey], b: a.b, c1: a.c1, c2: a.c2, dai: a.dai }, K.alw);
      const r = ndOng([sx, sy], Q, [ex, ey], dayTay, dayCo, tayMau, vien, 16, 0.88);
      if (a.bo !== false && (o.bo || ch.bo)) {                                   // cổ tay áo (măng sét) sáng
        const bo = o.bo || ch.bo, c = Math.cos(r.goc), sn = Math.sin(r.goc);
        ndOng([ex - c * 30, ey - sn * 30], [ex - c * 25, ey - sn * 25], [ex - c * 20, ey - sn * 20], dayCo + 1.5, dayCo + 1.5, bo, vien, 3);
      }
      ndBanTay(ex, ey, r.goc, a.ban === undefined ? (a.point ? 'chi' : 'buong') : a.ban, da, daT, vien, a.banCo || 1);
      if (a.hold) at(ex, ey, 0, 1, a.hold);
      if (a.que) queChi(ex, ey, Array.isArray(a.que) ? a.que[0] : ex + Math.cos(r.goc) * a.que,
                               Array.isArray(a.que) ? a.que[1] : ey + Math.sin(r.goc) * a.que, K.alw, a.queMau);
    });
  }, { caSau: true, thanNguoi: true });
}

// ============================================================================
// NGUOI(vai, o) — thay cho P(vai, o) với vai dùng chân tay dày.
// Giữ nguyên cú pháp `arms` cũ; tự tắt tay que + chân que + bóng của bộ gốc.
// ============================================================================
function NGUOI(base, o = {}) {
  const ch = P(base, o);
  if (ch.tay === undefined) ch.tay = ch.arms !== undefined ? ch.arms : TAY_BUONG;
  ch.arms = []; ch.legs = false;            // legs:false đã tắt luôn bóng của bộ; bóng do chanTayDay vẽ
  const sau = ch.after, truoc = ND(chanTayDay(ch.chiDay || {}));
  ch.after = function (alw) { truoc.call(this, alw); if (sau) sau.call(this, alw); };
  return ch;
}
