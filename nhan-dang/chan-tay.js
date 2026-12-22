// ============================================================================
// CHÂN TAY DÀY — tay có ống áo + bàn tay sắc nét tự nhiên, chân có ống quần + giày
// Lớp riêng của kênh. Nạp SAU net-mat.js. Không sửa một dòng nào trong vo/.
// Thay tay que 1 nét của bộ gốc. Dùng qua NGUOI(...) thay cho P(...).
// ============================================================================

// Tay buông mặc định TỰ NHIÊN cho tay dày: khuỷu hơi vòng RA NGOÀI, cẳng tay thả thẳng gần hông
const TAY_TU_NHIEN = [
  { from: SH_L, a: 98, L: 174, b: 0.09 },
  { from: SH_R, a: 82, L: 174, b: -0.09 },
];

// ---------- ống thon: vẽ theo đúng đường cong tay/chân của bộ gốc ----------
// 2 lượt: lượt 1 nét đen (viền khớp đúng độ dày nét đầu/thân), lượt 2 màu vải. Đầu bo tròn, không gờ nối.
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
  const u = cat;
  const tx = 2 * (1 - u) * (Q[0] - P0[0]) + 2 * u * (P1[0] - Q[0]);
  const ty = 2 * (1 - u) * (Q[1] - P0[1]) + 2 * u * (P1[1] - Q[1]);
  return { cuoi: ps[N], dau: P1, goc: Math.atan2(ty, tx) };
}

// ---------- bàn tay (đồng nhất kích thước, nét mảnh sáng màu da — KHÔNG vón cục đen) ----------
// kieu: 'buong' (thả lỏng) · 'xoe' (xoè 5 ngón rõ) · 'nam' (nắm gọn) · 'chi' (chỉ ngón trỏ)
//       'like' (ngón cái 👍) · 'hi' (chữ V ✌️) · false (không vẽ)
// lat: 1 (ngón cái phía -y) · -1 (ngón cái phía +y)
function ndBanTay(x, y, goc, kieu, da, daT, co = 1, lat = 1) {
  if (kieu === false) return;
  const sc = co * 1.04;                                  // cỡ bàn tay đồng nhất, hài hòa thân người
  const lw = 2.7 / sc;                                   // nét viền thanh thoát (không làm đen bàn tay)
  const netNgon = 1.35 / sc;                             // khe ngón siêu mảnh màu da tối nhẹ
  at(x, y, goc, sc, () => {
    if (lat < 0) ctx.scale(1, -1);

    // 1. NẮM TAY ('nam') — ngón cái vắt gọn bên trên, 3 nếp ngón mảnh sạch
    if (kieu === 'nam') {
      shp(c => {
        c.moveTo(-7, -10);
        c.quadraticCurveTo(4, -14, 16, -11);
        c.quadraticCurveTo(23, -8, 22, 0);
        c.quadraticCurveTo(22, 10, 13, 12);
        c.quadraticCurveTo(2, 14, -7, 10);
        c.closePath();
      }, da, lw);
      // 2 khe ngón mảnh nhẹ (không dày đen)
      line([[10, -4], [20, -3]], netNgon, daT);
      line([[10, 3], [20, 4]], netNgon, daT);
      // ngón cái ôm nhẹ phía trên
      shp(c => {
        c.moveTo(-2, -10);
        c.quadraticCurveTo(8, -14, 14, -8);
        c.quadraticCurveTo(15, -4, 9, -3);
        c.quadraticCurveTo(2, -4, -2, -6);
        c.closePath();
      }, da, lw * 0.85);
      return;
    }

    // 2. CHỈ TAY ('chi') — ngón trỏ duỗi rõ + ngón cái gọn + khối ngón gập sạch
    if (kieu === 'chi') {
      // bàn tay nắm gọn
      shp(c => {
        c.moveTo(-7, -9);
        c.quadraticCurveTo(4, -13, 14, -9);
        c.quadraticCurveTo(20, -5, 19, 3);
        c.quadraticCurveTo(18, 11, 9, 13);
        c.quadraticCurveTo(0, 14, -7, 10);
        c.closePath();
      }, da, lw);
      // ngón trỏ duỗi thẳng bo tròn
      shp(c => {
        c.moveTo(10, -10);
        c.lineTo(35, -9);
        c.quadraticCurveTo(40, -8.5, 40, -4.5);
        c.quadraticCurveTo(40, -0.5, 35, -0.5);
        c.lineTo(12, 0);
        c.closePath();
      }, da, lw);
      // ngón cái ôm nhẹ
      shp(c => {
        c.moveTo(-1, -10);
        c.quadraticCurveTo(7, -15, 13, -10);
        c.quadraticCurveTo(12, -5, 5, -6);
        c.closePath();
      }, da, lw * 0.8);
      line([[10, 5], [17, 5.5]], netNgon, daT);
      return;
    }

    // 3. XOÈ 5 NGÓN ('xoe') — từng ngón bo tròn tách rõ, rất sáng và tự nhiên
    if (kieu === 'xoe') {
      shp(c => {
        c.moveTo(-7, -8);
        // ngón cái chếch ra
        c.quadraticCurveTo(0, -18, 8, -21);
        c.quadraticCurveTo(13, -22, 13, -17);
        c.quadraticCurveTo(12, -12, 8, -9);
        // ngón trỏ
        c.lineTo(24, -15);
        c.quadraticCurveTo(29, -16, 29, -11.5);
        c.lineTo(17, -6);
        // ngón giữa (dài nhất)
        c.lineTo(31, -6.5);
        c.quadraticCurveTo(36, -6, 36, -1.5);
        c.lineTo(18, 0.5);
        // ngón áp út
        c.lineTo(29, 2.5);
        c.quadraticCurveTo(34, 3.5, 33, 7.5);
        c.lineTo(16, 6);
        // ngón út
        c.lineTo(23, 9.5);
        c.quadraticCurveTo(27, 11.5, 25, 14.5);
        c.quadraticCurveTo(18, 14.5, 9, 12);
        c.quadraticCurveTo(-1, 13, -7, 9);
        c.closePath();
      }, da, lw);
      return;
    }

    // 4. NGÓN CÁI GIƠ LÊN ('like' 👍) — trẻ trung, tích cực
    if (kieu === 'like') {
      shp(c => {
        c.moveTo(-7, -8);
        c.quadraticCurveTo(0, -12, 4, -23);
        c.quadraticCurveTo(6, -28, 11, -26);
        c.quadraticCurveTo(14, -24, 12, -12);
        c.lineTo(18, -10);
        c.quadraticCurveTo(23, -7, 22, 2);
        c.quadraticCurveTo(21, 11, 12, 13);
        c.quadraticCurveTo(1, 14, -7, 10);
        c.closePath();
      }, da, lw);
      line([[11, -4], [20, -3]], netNgon, daT);
      line([[11, 3], [20, 4]], netNgon, daT);
      return;
    }

    // 5. CHỮ V ('hi' ✌️) — năng động, chuẩn Gen Z Việt
    if (kieu === 'hi') {
      shp(c => {
        c.moveTo(-7, -9);
        c.quadraticCurveTo(4, -12, 13, -9);
        c.lineTo(31, -16);
        c.quadraticCurveTo(36, -17, 36, -12);
        c.lineTo(18, -4);
        c.lineTo(34, -3);
        c.quadraticCurveTo(39, -2, 38, 2.5);
        c.lineTo(18, 3);
        c.quadraticCurveTo(20, 11, 11, 13);
        c.quadraticCurveTo(0, 14, -7, 10);
        c.closePath();
      }, da, lw);
      line([[9, 7], [17, 7]], netNgon, daT);
      return;
    }

    // 6. THẢ LỎNG TỰ NHIÊN ('buong') — bàn tay thon sạch, ngón cái tách gọn, 1 nét chia ngón tinh tế
    shp(c => {
      c.moveTo(-7, -8);
      // ngón cái ôm nhẹ về phía thân
      c.quadraticCurveTo(1, -15, 9, -15);
      c.quadraticCurveTo(13, -15, 13, -11);
      c.quadraticCurveTo(11, -8, 9, -8);
      // thân bàn tay & đầu ngón khép thon gọn
      c.quadraticCurveTo(19, -9, 27, -4);
      c.quadraticCurveTo(32, 0, 30, 5);
      c.quadraticCurveTo(27, 11, 16, 12);
      c.quadraticCurveTo(3, 13, -7, 9);
      c.closePath();
    }, da, lw);
    // 2 đường chia ngón cực mảnh màu da tối để tay luôn sáng sạch
    line([[16, -2], [27, -1]], netNgon, daT);
    line([[15, 4], [26, 4.5]], netNgon, daT);
  });
}

// ---------- giày (nét đồng nhất với thân, không nhân đôi LWK) ----------
function ndGiay(x, y, d, mau) {
  shp(c => {
    c.moveTo(x - d * 11, y - 14); c.lineTo(x + d * 7, y - 14);
    c.quadraticCurveTo(x + d * 30, y - 12, x + d * 31, y + 1);
    c.quadraticCurveTo(x + d * 31, y + 6, x + d * 24, y + 6);
    c.lineTo(x - d * 11, y + 6);
    c.quadraticCurveTo(x - d * 17, y + 6, x - d * 17, y - 4);
    c.closePath();
  }, mau, 3.8);
}

// ============================================================================
// NÉT CHÍNH — gắn qua ND(). Đọc ch.tay (đúng cú pháp `arms` của bộ) và ch.chan
// ============================================================================
function chanTayDay(o = {}) {
  return ndCo((K) => {
    const ch = K.ch;
    const vien = K.alw * 0.62;                             // viền ống tay/chân khớp đúng độ dày nét đầu & thân (không đen dày)
    const ao = ch.cloth || CLOTH.navy;
    const tayMau = o.tay || ao[0];
    const quan = o.quan || ch.quan || ao[1], giayMau = o.giay || ch.giay || '#1f2124';
    const [da, daT] = ch.skinC || SKIN.peach;
    const dayTay = o.dayTay == null ? 26 : o.dayTay;       // bề dày ống tay ở vai
    const dayCo = o.dayCo == null ? 17 : o.dayCo;          // bề dày ở cổ tay
    const dayDui = o.dayDui == null ? 26 : o.dayDui;       // bề dày ống quần ở hông
    const dayCoChan = o.dayCoChan == null ? 18 : o.dayCoChan;

    // ---- chân ----
    if (ch.chan !== false && ch.legs !== 'that') {
      if (ch.shadow !== false) { ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)'; ctx.beginPath(); ctx.ellipse(0, 2, 118, 17, 0, 0, 7); ctx.fill(); }
      const st = ch.walk;
      [-1, 1].forEach(s => {
        let fx = s * 32, fy = 0;
        if (st !== undefined) { const ph = Math.sin(st * Math.PI * 2 * 1.6) * s; fx = s * 24 + ph * 40; fy = -Math.max(0, ph) * 14; }
        const P0 = [s * 34, NV_T.bot - 6], P1 = [fx, fy - 10];
        const Q = [s * 36 + (fx - s * 30) * 0.3, -70];
        ndOng(P0, Q, P1, dayDui, dayCoChan, quan, vien, 16, 0.90);
        const fd = st !== undefined ? (ch.facing || 1) : s;
        ndGiay(fx, fy - 2, fd, giayMau);
      });
    }

    // ---- tay ----
    const tay = ch.tay !== undefined ? ch.tay : TAY_TU_NHIEN;
    tay.forEach((a) => {
      const [sx, sy] = a.from; const L = a.L || 174;
      const [ex, ey] = a.to || [sx + Math.cos(a.a * Math.PI / 180) * L, sy + Math.sin(a.a * Math.PI / 180) * L];
      const mx = (sx + ex) / 2, my = (sy + ey) / 2, nx = -(ey - sy), ny = ex - sx, b = a.b || 0;
      const Q = a.c2 ? a.c2 : [mx + nx * b, my + ny * b];

      // Gọi nvArm ở chế độ ẩn (alpha = 0) để soat_tay.js vẫn đo đúng độ dài tay (luật K14)
      // mà TUYỆT ĐỐI không để nét que đen lòi ra cổ tay / bàn tay
      ctx.save(); ctx.globalAlpha = 0;
      nvArm({ from: a.from, to: [ex, ey], b: a.b, c1: a.c1, c2: a.c2, dai: a.dai }, K.alw);
      ctx.restore();

      const r = ndOng([sx, sy], Q, [ex, ey], dayTay, dayCo, tayMau, vien, 16, 0.90);
      if (a.bo !== false && (o.bo || ch.bo)) {                                   // cổ tay áo (măng sét) sáng
        const bo = o.bo || ch.bo, c = Math.cos(r.goc), sn = Math.sin(r.goc);
        ndOng([r.cuoi[0] - c * 12, r.cuoi[1] - sn * 12], [r.cuoi[0] - c * 7, r.cuoi[1] - sn * 7], [r.cuoi[0] - c * 2, r.cuoi[1] - sn * 2], dayCo + 1.0, dayCo + 1.0, bo, vien, 3);
      }

      const kieu = a.ban === undefined ? (a.point ? 'chi' : 'buong') : a.ban;
      const lat = a.lat !== undefined ? a.lat : (Math.abs(Math.cos(r.goc)) > 0.45 ? (Math.cos(r.goc) >= 0 ? 1 : -1) : (sx < 0 ? 1 : -1));
      const hx = r.cuoi[0] + Math.cos(r.goc) * 4, hy = r.cuoi[1] + Math.sin(r.goc) * 4;
      const px = hx + Math.cos(r.goc) * 14, py = hy + Math.sin(r.goc) * 14;

      // Khi nắm cầm đồ ('nam'): vẽ đồ TRƯỚC rồi vẽ bàn tay nắm ĐÈ LÊN cán đồ cho thật & không che mất bàn tay!
      // (trừ khi cố ý đặt a.holdTruoc = true như cầm quyển sổ mở ra trước)
      if (a.hold && !a.holdTruoc && kieu === 'nam') at(px, py, 0, 1, a.hold);
      if (a.que) queChi(px, py, Array.isArray(a.que) ? a.que[0] : px + Math.cos(r.goc) * a.que,
                                Array.isArray(a.que) ? a.que[1] : py + Math.sin(r.goc) * a.que, K.alw * 0.75, a.queMau);

      ndBanTay(hx, hy, r.goc, kieu, da, daT, a.banCo || 1, lat);

      if (a.hold && (a.holdTruoc || kieu !== 'nam')) at(px, py, 0, 1, a.hold);
    });
  }, { caSau: true, thanNguoi: true });
}

// ============================================================================
// NGUOI(vai, o) — thay cho P(vai, o) với vai dùng chân tay dày.
// Giữ nguyên cú pháp `arms` cũ; tự tắt tay que + chân que + bóng của bộ gốc.
// ============================================================================
function NGUOI(base, o = {}) {
  const ch = P(base, o);
  if (ch.tay === undefined) ch.tay = ch.arms !== undefined ? ch.arms : TAY_TU_NHIEN;
  ch.arms = []; ch.legs = false;
  const sau = ch.after, truoc = ND(chanTayDay(ch.chiDay || {}));
  ch.after = function (alw) { truoc.call(this, alw); if (sau) sau.call(this, alw); };
  return ch;
}
