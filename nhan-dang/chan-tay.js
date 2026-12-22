// ============================================================================
// CHÂN TAY DÀY 2 ĐỐT MỀM MẠI + BÀN TAY SẮC NÉT (v2.2)
// Gộp bộ giải IK 2 đốt khớp khuỷu–gối + 7 tuThe động (v2.1) với bàn tay 6 dáng
// sắc nét sạch viền đen, tự lật ngón cái và ẩn nét que đen cho soat_tay.js.
// Lớp riêng của kênh. Nạp SAU net-mat.js. Không sửa một dòng nào trong vo/.
// Dùng qua NGUOI(vai, { x, y, s, t, tuThe, arms, walk, run, ... })
//   · 7 tư thế diễn xuất mềm dựng sẵn `tuThe`:
//       'noiChuyen' · 'diBo' · 'chay' · 'dam' · 'cuiNhat' · 'dayXe' · 'ngoi' · 'vayTay'
//   · 6 dáng bàn tay sắc nét `ban`:
//       'buong' · 'xoe' · 'nam' · 'chi' · 'like' · 'hi' · false
// ============================================================================

// Tay buông mặc định TỰ NHIÊN cho tay dày: khuỷu hơi mở ra ngoài, cẳng tay thả gọn
const TAY_TU_NHIEN = [
  { from: SH_L, a: 98, L: 174, b: 0.09 },
  { from: SH_R, a: 82, L: 174, b: -0.09 },
];

// ---------- giải IK 2 đốt (huong = +1 hoặc -1 theo pháp tuyến (-uy, ux) của P0→P1) ----------
function ndGiaiKhop(P0, P1, L1, L2, huong = 1) {
  const dx = P1[0] - P0[0], dy = P1[1] - P0[1];
  const d = Math.max(1e-3, Math.hypot(dx, dy));
  const ux = dx / d, uy = dy / d;
  const nx = -uy * huong, ny = ux * huong;
  const maxL = L1 + L2 - 2;
  if (d >= maxL) {
    const k = L1 / (L1 + L2);
    return [P0[0] + dx * k + nx * 6, P0[1] + dy * k + ny * 6];
  }
  const minL = Math.abs(L1 - L2) + 2;
  const dc = Math.max(minL, d);
  const a = (L1 * L1 - L2 * L2 + dc * dc) / (2 * dc);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  return [P0[0] + ux * a + nx * h, P0[1] + uy * a + ny * h];
}

// ---------- ống 2 đốt mượt đi ĐÚNG qua khớp PM (bo tròn mềm tại khớp) ----------
function ndOng2Dot(P0, PM, P1, w0, wM, w1, mau, vien, N = 12) {
  const A = [PM[0] + (P0[0] - PM[0]) * 0.24, PM[1] + (P0[1] - PM[1]) * 0.24];
  const B = [PM[0] + (P1[0] - PM[0]) * 0.24, PM[1] + (P1[1] - PM[1]) * 0.24];
  const ps = [];
  const pushSeg = (pA, pB, k0, k1, steps) => {
    for (let i = 0; i < steps; i++) {
      const u = i / steps;
      ps.push([pA[0] + (pB[0] - pA[0]) * u, pA[1] + (pB[1] - pA[1]) * u, k0 + (k1 - k0) * u]);
    }
  };
  pushSeg(P0, A, 0, 0.38, 4);
  for (let i = 0; i <= 4; i++) {
    const u = i / 4;
    const x = (1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * PM[0] + u * u * B[0];
    const y = (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * PM[1] + u * u * B[1];
    ps.push([x, y, 0.38 + 0.24 * u]);
  }
  pushSeg(B, P1, 0.62, 1.0, 4);
  ps.push([P1[0], P1[1], 1.0]);

  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0 ? OL : mau;
    for (let i = 0; i < ps.length - 1; i++) {
      const k = (ps[i][2] + ps[i + 1][2]) * 0.5;
      const w = k < 0.5 ? (w0 + (wM - w0) * (k * 2)) : (wM + (w1 - wM) * ((k - 0.5) * 2));
      ctx.lineWidth = pass === 0 ? w + 2 * vien : w;
      ctx.beginPath(); ctx.moveTo(ps[i][0], ps[i][1]); ctx.lineTo(ps[i + 1][0], ps[i + 1][1]); ctx.stroke();
    }
  }
  ctx.restore();
  const g = Math.atan2(P1[1] - PM[1], P1[0] - PM[0]);
  return { cuoi: P1, khop: PM, goc: g };
}

// Tương thích ngược nếu mã cũ gọi ndOng
function ndOng(P0, Q, P1, w0, w1, mau, vien, N = 12, cat = 1) {
  const pm = [0.25 * P0[0] + 0.5 * Q[0] + 0.25 * P1[0], 0.25 * P0[1] + 0.5 * Q[1] + 0.25 * P1[1]];
  const pEnd = [P0[0] + (P1[0] - P0[0]) * cat, P0[1] + (P1[1] - P0[1]) * cat];
  return ndOng2Dot(P0, pm, pEnd, w0, (w0 + w1) * 0.5, w1, mau, vien, N);
}

// ---------- bàn tay (đồng nhất kích thước, nét mảnh sáng màu da — KHÔNG vón cục đen) ----------
// kieu: 'buong' · 'xoe' · 'nam' · 'chi' · 'like' · 'hi' · false
// lat: 1 (ngón cái phía -y) · -1 (ngón cái phía +y)
function ndBanTay(x, y, goc, kieu, da, daT, co = 1, lat = 1) {
  if (kieu === false) return;
  const sc = co * 1.04;
  const lw = 2.7 / sc;
  const netNgon = 1.35 / sc;
  at(x, y, goc, sc, () => {
    if (lat < 0) ctx.scale(1, -1);

    if (kieu === 'nam') {
      shp(c => {
        c.moveTo(-7, -10);
        c.quadraticCurveTo(4, -14, 16, -11);
        c.quadraticCurveTo(23, -8, 22, 0);
        c.quadraticCurveTo(22, 10, 13, 12);
        c.quadraticCurveTo(2, 14, -7, 10);
        c.closePath();
      }, da, lw);
      line([[10, -4], [20, -3]], netNgon, daT);
      line([[10, 3], [20, 4]], netNgon, daT);
      shp(c => {
        c.moveTo(-2, -10);
        c.quadraticCurveTo(8, -14, 14, -8);
        c.quadraticCurveTo(15, -4, 9, -3);
        c.quadraticCurveTo(2, -4, -2, -6);
        c.closePath();
      }, da, lw * 0.85);
      return;
    }

    if (kieu === 'chi') {
      shp(c => {
        c.moveTo(-7, -9);
        c.quadraticCurveTo(4, -13, 14, -9);
        c.quadraticCurveTo(20, -5, 19, 3);
        c.quadraticCurveTo(18, 11, 9, 13);
        c.quadraticCurveTo(0, 14, -7, 10);
        c.closePath();
      }, da, lw);
      shp(c => {
        c.moveTo(10, -10);
        c.lineTo(35, -9);
        c.quadraticCurveTo(40, -8.5, 40, -4.5);
        c.quadraticCurveTo(40, -0.5, 35, -0.5);
        c.lineTo(12, 0);
        c.closePath();
      }, da, lw);
      shp(c => {
        c.moveTo(-1, -10);
        c.quadraticCurveTo(7, -15, 13, -10);
        c.quadraticCurveTo(12, -5, 5, -6);
        c.closePath();
      }, da, lw * 0.8);
      line([[10, 5], [17, 5.5]], netNgon, daT);
      return;
    }

    if (kieu === 'xoe') {
      shp(c => {
        c.moveTo(-7, -8);
        c.quadraticCurveTo(0, -18, 8, -21);
        c.quadraticCurveTo(13, -22, 13, -17);
        c.quadraticCurveTo(12, -12, 8, -9);
        c.lineTo(24, -15);
        c.quadraticCurveTo(29, -16, 29, -11.5);
        c.lineTo(17, -6);
        c.lineTo(31, -6.5);
        c.quadraticCurveTo(36, -6, 36, -1.5);
        c.lineTo(18, 0.5);
        c.lineTo(29, 2.5);
        c.quadraticCurveTo(34, 3.5, 33, 7.5);
        c.lineTo(16, 6);
        c.lineTo(23, 9.5);
        c.quadraticCurveTo(27, 11.5, 25, 14.5);
        c.quadraticCurveTo(18, 14.5, 9, 12);
        c.quadraticCurveTo(-1, 13, -7, 9);
        c.closePath();
      }, da, lw);
      return;
    }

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

    // 'buong': thả lỏng tự nhiên
    shp(c => {
      c.moveTo(-7, -8);
      c.quadraticCurveTo(1, -15, 9, -15);
      c.quadraticCurveTo(13, -15, 13, -11);
      c.quadraticCurveTo(11, -8, 9, -8);
      c.quadraticCurveTo(19, -9, 27, -4);
      c.quadraticCurveTo(32, 0, 30, 5);
      c.quadraticCurveTo(27, 11, 16, 12);
      c.quadraticCurveTo(3, 13, -7, 9);
      c.closePath();
    }, da, lw);
    line([[16, -2], [27, -1]], netNgon, daT);
    line([[15, 4], [26, 4.5]], netNgon, daT);
  });
}

// ---------- giày (nét đồng nhất với thân, hỗ trợ xoay góc rot theo pha bước) ----------
function ndGiay(x, y, d, mau, rot = 0) {
  at(x, y, rot, 1, () => {
    shp(c => {
      c.moveTo(-d * 11, -14); c.lineTo(d * 7, -14);
      c.quadraticCurveTo(d * 30, -12, d * 31, 1);
      c.quadraticCurveTo(d * 31, 6, d * 24, 6);
      c.lineTo(-d * 11, 6);
      c.quadraticCurveTo(-d * 17, 6, -d * 17, -4);
      c.closePath();
    }, mau, 3.8);
  });
}

// ---------- quy ước dấu khớp khuỷu tay chuẩn giải phẫu ----------
// Tay vươn ngang/chéo (|dx| > 36): khuỷu luôn hạ XUỐNG DƯỚI (dx >= 0 ? 1 : -1).
// Tay buông gần thẳng đứng (|dx| <= 36): khuỷu mở nhẹ RA NGOÀI (trái +1, phải -1) để không lõm ngược.
function ndHuongKhuyuTuNhien(sx, ex, f) {
  const dx = ex - sx;
  if (Math.abs(dx) > 36) return dx >= 0 ? 1 : -1;
  return sx < 0 ? 1 : -1;
}

// ---------- sinh bộ tay mềm theo tên tư thế `tuThe` + thời gian `t` ----------
function ndTuTheTay(tuThe, t, f, ch) {
  const s = f || 1;
  const w1 = Math.sin(t * 4.0), w2 = Math.sin(t * 4.0 + 1.9), w3 = Math.cos(t * 2.5);
  if (tuThe === 'noiChuyen') {
    const tayTruoc = s > 0 ? SH_R : SH_L, taySau = s > 0 ? SH_L : SH_R;
    return [
      { from: tayTruoc, to: [s * (158 + w1 * 22), -275 - Math.abs(w1) * 36], ban: w1 > 0.2 ? 'xoe' : 'chi' },
      { from: taySau,   to: [-s * (104 - w2 * 14), -198 + w3 * 18], ban: 'buong' },
    ];
  }
  if (tuThe === 'vayTay') {
    const tayVay = s > 0 ? SH_R : SH_L, tayKia = s > 0 ? SH_L : SH_R;
    const sw = Math.sin(t * 7.2);
    return [
      { from: tayVay, to: [s * (146 + sw * 28), -445 - Math.abs(sw) * 12], ban: 'xoe' },
      { from: tayKia, to: [-s * 96, -186 + Math.sin(t * 2.2) * 6], ban: 'buong' },
    ];
  }
  if (tuThe === 'diBo') {
    const ph = Math.sin(t * Math.PI * 2 * 1.45);
    return [
      { from: SH_L, to: [-82 + ph * 54, -192 - Math.max(0, ph * s) * 24], ban: 'buong' },
      { from: SH_R, to: [ 82 - ph * 54, -192 - Math.max(0, -ph * s) * 24], ban: 'buong' },
    ];
  }
  if (tuThe === 'chay') {
    const ph = Math.sin(t * Math.PI * 2 * 2.35);
    return [
      { from: SH_L, to: [-38 + ph * 86, -248 - Math.abs(ph) * 40], ban: 'nam' },
      { from: SH_R, to: [ 38 - ph * 86, -248 - Math.abs(ph) * 40], ban: 'nam' },
    ];
  }
  if (tuThe === 'dam') {
    const t0 = ch.tDam == null ? 0.55 : ch.tDam;
    const u = clamp((t - t0) / 0.20, 0, 1);
    const thu = clamp((t - (t0 + 0.65)) / 0.35, 0, 1);
    const ext = Math.sin(u * Math.PI * 0.5) * (1 - thu * 0.55);
    const tayDam = s > 0 ? SH_R : SH_L, tayThu = s > 0 ? SH_L : SH_R;
    return [
      { from: tayDam, to: [s * (118 + ext * 116), -332 - ext * 18], ban: 'nam' },
      { from: tayThu, to: [s * (62 - ext * 24), -312 + ext * 18], ban: 'nam' },
    ];
  }
  if (tuThe === 'cuiNhat' || tuThe === 'dayXe') {
    const nhun = Math.sin(t * 4.8) * 6;
    return [
      { from: SH_L, to: [s * 124, -222 + nhun], ban: 'nam' },
      { from: SH_R, to: [s * 162, -234 - nhun * 0.5], ban: 'nam' },
    ];
  }
  if (tuThe === 'ngoi') {
    const b = Math.sin(t * 2.1) * 5;
    return [
      { from: SH_L, to: [-88, -196 + b], ban: 'buong' },
      { from: SH_R, to: [ 92, -204 - b], ban: 'buong' },
    ];
  }
  return null;
}

// ============================================================================
// NÉT CHÍNH — gắn qua ND(). Chân tay 2 đốt chuẩn giải phẫu + cử động mượt theo t
// ============================================================================
function chanTayDay(o = {}) {
  return ndCo((K) => {
    const ch = K.ch;
    const vien = K.alw * 0.62;                             // viền khớp đúng độ dày nét đầu/thân (không đen dày)
    const ao = ch.cloth || CLOTH.navy;
    const tayMau = o.tay || ao[0];
    const quan = o.quan || ch.quan || ao[1], giayMau = o.giay || ch.giay || '#1f2124';
    const [da, daT] = ch.skinC || SKIN.peach;
    const dayTay = o.dayTay == null ? 26 : o.dayTay;
    const dayKhuyu = o.dayKhuyu == null ? Math.round((dayTay + (o.dayCo == null ? 17 : o.dayCo)) * 0.5) : o.dayKhuyu;
    const dayCo = o.dayCo == null ? 17 : o.dayCo;
    const dayDui = o.dayDui == null ? 26 : o.dayDui;
    const dayGoi = o.dayGoi == null ? Math.round((dayDui + (o.dayCoChan == null ? 18 : o.dayCoChan)) * 0.5) : o.dayGoi;
    const dayCoChan = o.dayCoChan == null ? 18 : o.dayCoChan;
    const t = ch.t != null ? ch.t : (ch.walk != null ? ch.walk : (ch.run != null ? ch.run : 0));
    const f = ch.facing === -1 ? -1 : 1;
    const coDong = ch.t != null || ch.walk != null || ch.run != null || ch.tuThe;
    const tho = coDong ? Math.sin(t * 2.4 + (ch.x || 0) * 0.01) * 3.0 : 0;

    // ---- CHÂN 2 ĐỐT (đầu gối gập về phía trước hướng đi) ----
    if (ch.chan !== false && ch.legs !== 'that') {
      const dangChay = ch.run !== undefined || ch.tuThe === 'chay';
      const dangDi = ch.walk !== undefined || ch.tuThe === 'diBo' || ch.tuThe === 'dayXe';
      const dangNgoi = ch.tuThe === 'ngoi';
      if (ch.shadow !== false) {
        const sR = dangChay ? 132 : 118;
        ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)';
        ctx.beginPath(); ctx.ellipse(0, 2, sR, 17, 0, 0, 7); ctx.fill();
      }
      const Ldui = 85, Lcang = 85;
      [-1, 1].forEach((side) => {
        const P0 = [side * 28, NV_T.bot - 10];
        let P1, PM, giayRot = 0, fd = f;
        if (dangNgoi) {
          PM = [side * 22 + f * 64, NV_T.bot + 14];
          P1 = [side * 22 + f * 62, -10];
          ndOng2Dot(P0, PM, P1, dayDui, dayGoi, dayCoChan, quan, vien);
          ndGiay(P1[0], P1[1] + 6, f, giayMau, 0);
          return;
        } else if (dangChay) {
          const st = ch.run !== undefined ? ch.run : t;
          const ph = st * Math.PI * 2 * 2.35 + (side === 1 ? 0 : Math.PI);
          const sv = Math.sin(ph), lift = Math.max(0, Math.cos(ph));
          P1 = [side * 10 + sv * 66 * f, -12 - lift * 38];
          PM = ndGiaiKhop(P0, P1, Ldui, Lcang, -f);
          giayRot = (lift * 0.28 - Math.max(0, sv) * 0.12) * f;
        } else if (dangDi) {
          const st = ch.walk !== undefined ? ch.walk : t;
          const ph = st * Math.PI * 2 * 1.45 + (side === 1 ? 0 : Math.PI);
          const sv = Math.sin(ph), lift = Math.max(0, Math.cos(ph));
          P1 = [side * 16 + sv * 44 * f, -10 - lift * 18];
          PM = ndGiaiKhop(P0, P1, Ldui, Lcang, -f);
          giayRot = lift * 0.18 * f;
        } else {
          P1 = [side * 32, -10];
          PM = [side * 33 + f * 4, (P0[1] + P1[1]) * 0.5 + tho * 0.2];
          fd = side;
        }
        ndOng2Dot(P0, PM, P1, dayDui, dayGoi, dayCoChan, quan, vien);
        ndGiay(P1[0], P1[1] + 6, fd, giayMau, giayRot);
      });
    }

    // ---- TAY 2 ĐỐT (khuỷu tay tự nhiên + bàn tay sắc nét sạch viền đen) ----
    const autoTay = ch.tuThe ? ndTuTheTay(ch.tuThe, t, f, ch) : null;
    const tay = ch.tay !== undefined ? ch.tay : (autoTay || TAY_TU_NHIEN);
    tay.forEach((a, idx) => {
      const [sx, sy0] = a.from;
      const sy = sy0 + tho * 0.65;
      const L = a.L || 174;
      let ex, ey;
      if (a.to) {
        ex = a.to[0]; ey = a.to[1] + tho * 0.45;
      } else {
        const lac = coDong && !ch.tuThe ? Math.sin(t * 2.6 + idx * 1.7) * 3.0 : 0;
        const rad = ((a.a || 90) + lac) * Math.PI / 180;
        ex = sx + Math.cos(rad) * L;
        ey = sy + Math.sin(rad) * L;
      }

      // Gọi nvArm ở chế độ ẩn (alpha = 0) để soat_tay.js (K14) đo chuẩn mà không lòi que đen ra cổ tay
      ctx.save(); ctx.globalAlpha = 0;
      nvArm({ from: [sx, sy], to: [ex, ey], b: a.b || 0, c1: a.c1, c2: a.c2, dai: a.dai }, K.alw);
      ctx.restore();

      const d = Math.hypot(ex - sx, ey - sy);
      const L1 = Math.max(84, d * 0.52), L2 = Math.max(82, d * 0.52);
      const huongKhuyu = a.khuyu != null ? a.khuyu : ndHuongKhuyuTuNhien(sx, ex, f);
      const PM = a.c2 ? a.c2 : ndGiaiKhop([sx, sy], [ex, ey], L1, L2, huongKhuyu);
      // Cắt ngắn ống tay một chút tại cổ tay (91%) để bàn tay nối gọn, không bị phình cổ tay
      const cEnd = [PM[0] + (ex - PM[0]) * 0.88, PM[1] + (ey - PM[1]) * 0.88];
      const r = ndOng2Dot([sx, sy], PM, cEnd, dayTay, dayKhuyu, dayCo, tayMau, vien);

      if (a.bo !== false && (o.bo || ch.bo)) {
        const bo = o.bo || ch.bo, c = Math.cos(r.goc), sn = Math.sin(r.goc);
        ndOng2Dot([r.cuoi[0] - c * 12, r.cuoi[1] - sn * 12], [r.cuoi[0] - c * 7, r.cuoi[1] - sn * 7], [r.cuoi[0] - c * 2, r.cuoi[1] - sn * 2], dayCo + 1.0, dayCo + 1.0, dayCo + 1.0, bo, vien);
      }

      const kieu = a.ban === undefined ? (a.point ? 'chi' : 'buong') : a.ban;
      const treCoTay = coDong ? Math.sin(t * 3.8 + idx * 1.4 - 0.55) * 0.07 : 0;
      const gocTay = r.goc + treCoTay;
      const lat = a.lat !== undefined ? a.lat : (Math.abs(Math.cos(gocTay)) > 0.45 ? (Math.cos(gocTay) >= 0 ? 1 : -1) : (sx < 0 ? 1 : -1));
      const hx = r.cuoi[0] + Math.cos(r.goc) * 4, hy = r.cuoi[1] + Math.sin(r.goc) * 4;
      const px = hx + Math.cos(r.goc) * 14, py = hy + Math.sin(r.goc) * 14;

      if (a.hold && !a.holdTruoc && kieu === 'nam') at(px, py, 0, 1, a.hold);
      if (a.que) queChi(px, py, Array.isArray(a.que) ? a.que[0] : px + Math.cos(r.goc) * a.que,
                                Array.isArray(a.que) ? a.que[1] : py + Math.sin(r.goc) * a.que, K.alw * 0.75, a.queMau);

      ndBanTay(hx, hy, gocTay, kieu, da, daT, a.banCo || 1, lat);

      if (a.hold && (a.holdTruoc || kieu !== 'nam')) at(px, py, 0, 1, a.hold);
    });
  }, { caSau: true, thanNguoi: true });
}

// ============================================================================
// NGUOI(vai, o) — thay cho P(vai, o) với nhân vật dùng chân tay 2 đốt mềm mại.
// ============================================================================
function NGUOI(base, o = {}) {
  const ch = P(base, o);
  if (ch.tay === undefined) {
    ch.tay = ch.arms !== undefined ? ch.arms : (ch.tuThe ? undefined : TAY_TU_NHIEN);
  }
  const tt = ch.t != null ? ch.t : (ch.walk != null ? ch.walk : ch.run);
  if (tt != null) {
    if (ch.run !== undefined || ch.tuThe === 'chay') {
      ch.y = (ch.y || 0) - Math.abs(Math.sin(tt * Math.PI * 2 * 2.35)) * 10 * (ch.s || 1);
      if (ch.rot === undefined) ch.rot = (ch.facing === -1 ? -0.09 : 0.09);
    } else if (ch.walk !== undefined || ch.tuThe === 'diBo' || ch.tuThe === 'dayXe') {
      ch.y = (ch.y || 0) - Math.abs(Math.sin(tt * Math.PI * 2 * 1.45)) * 5 * (ch.s || 1);
    }
  }
  ch.arms = []; ch.legs = false;
  const sau = ch.after, truoc = ND(chanTayDay(ch.chiDay || {}));
  ch.after = function (alw) { truoc.call(this, alw); if (sau) sau.call(this, alw); };
  return ch;
}
