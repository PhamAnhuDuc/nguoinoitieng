// ============================================================================
// CHÂN TAY DÀY 2 ĐỐT MỀM MẠI (v2.1) — khớp khuỷu tay + khớp đầu gối chuẩn giải phẫu
// Lớp riêng của kênh. Nạp SAU net-mat.js. Không sửa một dòng nào trong vo/.
// Dùng qua NGUOI(vai, { x, y, s, t, tuThe, arms, walk, run, ... })
//   · Khớp khuỷu tay gập tự nhiên xuống dưới / về sau; khớp đầu gối gập về phía trước hướng đi.
//   · Vẽ 2 đốt liền mạch qua khớp (không phình quá biên), cổ tay & giày xoay theo góc đoạn cuối.
//   · Truyền `t` để có nhịp thở + lắc tay mềm + độ trễ cổ tay (follow-through).
//   · 7 tư thế diễn xuất mềm dựng sẵn `tuThe`:
//       'noiChuyen' · 'diBo' · 'chay' · 'dam' · 'cuiNhat' · 'dayXe' · 'ngoi' · 'vayTay'
// ============================================================================

// ---------- giải IK 2 đốt (huong = +1 hoặc -1 theo pháp tuyến (-uy, ux) của P0→P1) ----------
function ndGiaiKhop(P0, P1, L1, L2, huong = 1) {
  const dx = P1[0] - P0[0], dy = P1[1] - P0[1];
  const d = Math.max(1e-3, Math.hypot(dx, dy));
  const ux = dx / d, uy = dy / d;
  const nx = -uy * huong, ny = ux * huong;
  const maxL = L1 + L2 - 2;
  if (d >= maxL) {
    const k = L1 / (L1 + L2);
    return [P0[0] + dx * k + nx * 7, P0[1] + dy * k + ny * 7];
  }
  const minL = Math.abs(L1 - L2) + 2;
  const dc = Math.max(minL, d);
  const a = (L1 * L1 - L2 * L2 + dc * dc) / (2 * dc);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  return [P0[0] + ux * a + nx * h, P0[1] + uy * a + ny * h];
}

// ---------- ống 2 đốt mượt đi ĐÚNG qua khớp PM (không phình quá mức, bo tròn mềm tại khớp) ----------
function ndOng2Dot(P0, PM, P1, w0, wM, w1, mau, vien, N = 12) {
  // Tạo chuỗi điểm: nửa đầu P0→PM, nửa sau PM→P1, bo tròn góc tại PM bằng đường cong nhỏ 22% quanh khớp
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

// ---------- bàn tay ----------
function ndBanTay(x, y, goc, kieu, da, daT, vien, co = 1) {
  if (kieu === false) return;
  at(x, y, goc, co * 1.45, () => {
    const khe = (pts) => pts.forEach(k => line(k, vien * 0.5, daT));
    if (kieu === 'nam') {
      shp(c => { c.moveTo(-6, -16); c.quadraticCurveTo(14, -20, 24, -14); c.quadraticCurveTo(32, -8, 31, 1);
                 c.quadraticCurveTo(30, 12, 18, 16); c.quadraticCurveTo(4, 18, -6, 14); c.closePath(); }, da, vien);
      khe([[[8, -9], [25, -8]], [[8, -1], [27, 0]], [[8, 7], [25, 8]]]);
      shp(c => { c.moveTo(2, 10); c.quadraticCurveTo(14, 16, 22, 11); }, null, vien * 0.58);
      return;
    }
    if (kieu === 'chi') {
      shp(c => { c.moveTo(-6, -11); c.quadraticCurveTo(10, -18, 21, -12); c.quadraticCurveTo(28, -7, 27, 2);
                 c.quadraticCurveTo(26, 13, 13, 16); c.quadraticCurveTo(1, 17, -6, 12); c.closePath(); }, da, vien);
      shp(c => { c.moveTo(20, -13); c.lineTo(45, -11); c.quadraticCurveTo(51, -10, 51, -5.5);
                 c.quadraticCurveTo(51, -1, 45, -0.5); c.lineTo(20, 1); c.closePath(); }, da, vien);
      khe([[[10, 6], [24, 7]], [[9, 12], [21, 12]]]);
      return;
    }
    if (kieu === 'xoe') {
      shp(c => { c.moveTo(-6, -17); c.quadraticCurveTo(17, -23, 31, -14); c.quadraticCurveTo(42, -7, 40, 3);
                 c.quadraticCurveTo(38, 14, 21, 18); c.quadraticCurveTo(5, 21, -6, 15); c.closePath(); }, da, vien);
      khe([[[17, -11], [35, -9]], [[18, -3], [38, -2]], [[17, 6], [35, 6]]]);
      shp(c => { c.moveTo(0, 11); c.quadraticCurveTo(12, 19, 22, 15); }, null, vien * 0.58);
      return;
    }
    shp(c => { c.moveTo(-2, -15); c.quadraticCurveTo(10, -23, 18, -15); c.quadraticCurveTo(21, -10, 15, -7); c.closePath(); }, da, vien);
    shp(c => { c.moveTo(-6, -13); c.quadraticCurveTo(14, -17, 25, -11); c.quadraticCurveTo(35, -6, 34, 2);
               c.quadraticCurveTo(33, 12, 19, 16); c.quadraticCurveTo(5, 18, -6, 13); c.closePath(); }, da, vien);
    khe([[[17, -6], [31, -5]], [[16, 3], [32, 3]], [[15, 10], [28, 10]]]);
  });
}

// ---------- giày ----------
function ndGiay(x, y, d, mau, vien, rot = 0) {
  at(x, y, rot, 1, () => {
    shp(c => {
      c.moveTo(-d * 11, -15); c.lineTo(d * 7, -15);
      c.quadraticCurveTo(d * 32, -13, d * 34, 1);
      c.quadraticCurveTo(d * 34, 6, d * 25, 6);
      c.lineTo(-d * 12, 6);
      c.quadraticCurveTo(-d * 18, 6, -d * 18, -4);
      c.closePath();
    }, mau, vien);
  });
}

// ---------- quy ước dấu khớp khuỷu tay chuẩn giải phẫu ----------
// Khi tay vươn sang phải (dx > 0): pháp tuyến (-uy, ux) có ny = +ux > 0 (xuống dưới) → huong = +1 làm khuỷu GẬP XUỐNG!
// Khi tay vươn sang trái (dx < 0): pháp tuyến có ny = +ux < 0 (lên trên) → huong = -1 làm khuỷu GẬP XUỐNG!
// Tổng quát: muốn khuỷu tay luôn rủ XUỐNG DƯỚI (tự nhiên như người thật), chọn huong = (dx >= 0 ? 1 : -1).
function ndHuongKhuyuTuNhien(sx, ex, f) {
  const dx = ex - sx;
  if (Math.abs(dx) > 18) return dx >= 0 ? 1 : -1;
  return -(f || 1);  // khi tay thả gần thẳng đứng: khuỷu hướng nhẹ ra phía sau lưng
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
    // thủ MMA gọn trước ngực → tung cú đấm thẳng 2 đốt tại tDam → thu về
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
    const ch = K.ch, vien = K.alw * 1.02;
    const ao = ch.cloth || CLOTH.navy;
    const tayMau = o.tay || ao[0];
    const quan = o.quan || ch.quan || ao[1], giayMau = o.giay || ch.giay || '#1f2124';
    const [da, daT] = ch.skinC || SKIN.peach;
    const dayTay = o.dayTay == null ? 28 : o.dayTay;
    const dayKhuyu = o.dayKhuyu == null ? 23 : o.dayKhuyu;
    const dayCo = o.dayCo == null ? 19 : o.dayCo;
    const dayDui = o.dayDui == null ? 29 : o.dayDui;
    const dayGoi = o.dayGoi == null ? 23 : o.dayGoi;
    const dayCoChan = o.dayCoChan == null ? 19 : o.dayCoChan;
    const t = ch.t != null ? ch.t : (ch.walk != null ? ch.walk : (ch.run != null ? ch.run : 0));
    const f = ch.facing === -1 ? -1 : 1;
    const coDong = ch.t != null || ch.walk != null || ch.run != null || ch.tuThe;
    const tho = coDong ? Math.sin(t * 2.4 + (ch.x || 0) * 0.01) * 3.5 : 0;

    // ---- CHÂN 2 ĐỐT (đầu gối luôn gập VỀ PHÍA TRƯỚC hướng bước: huong = -f vì dy > 0 → nx = -uy * (-f) = +f!) ----
    if (ch.chan !== false && ch.legs !== 'that') {
      const dangChay = ch.run !== undefined || ch.tuThe === 'chay';
      const dangDi = ch.walk !== undefined || ch.tuThe === 'diBo' || ch.tuThe === 'dayXe';
      const dangNgoi = ch.tuThe === 'ngoi';
      if (ch.shadow !== false) {
        const sR = dangChay ? 105 : 124;
        ctx.fillStyle = ch.shadowCol || 'rgba(40,36,30,0.16)';
        ctx.beginPath(); ctx.ellipse(0, 2, sR, 18, 0, 0, 7); ctx.fill();
      }
      const Ldui = 85, Lcang = 85;
      [-1, 1].forEach((side) => {
        const P0 = [side * 28, NV_T.bot - 10];
        let P1, PM, giayRot = 0, fd = f;
        if (dangNgoi) {
          PM = [side * 22 + f * 64, NV_T.bot + 14];
          P1 = [side * 22 + f * 62, -10];
          ndOng2Dot(P0, PM, P1, dayDui, dayGoi, dayCoChan, quan, vien);
          ndGiay(P1[0], P1[1] + 6, f, giayMau, vien, 0);
          return;
        } else if (dangChay) {
          const st = ch.run !== undefined ? ch.run : t;
          const ph = st * Math.PI * 2 * 2.35 + (side === 1 ? 0 : Math.PI);
          const sv = Math.sin(ph), lift = Math.max(0, Math.cos(ph));
          P1 = [side * 10 + sv * 66 * f, -12 - lift * 38];
          PM = ndGiaiKhop(P0, P1, Ldui, Lcang, -f);       // nx = +f → đầu gối hướng về trước!
          giayRot = (lift * 0.28 - Math.max(0, sv) * 0.12) * f;
        } else if (dangDi) {
          const st = ch.walk !== undefined ? ch.walk : t;
          const ph = st * Math.PI * 2 * 1.45 + (side === 1 ? 0 : Math.PI);
          const sv = Math.sin(ph), lift = Math.max(0, Math.cos(ph));
          P1 = [side * 16 + sv * 44 * f, -10 - lift * 18];
          PM = ndGiaiKhop(P0, P1, Ldui, Lcang, -f);       // đầu gối hướng về trước!
          giayRot = lift * 0.18 * f;
        } else {
          P1 = [side * 32, -10];
          PM = [side * 33 + f * 5, (P0[1] + P1[1]) * 0.5 + tho * 0.2];
          fd = side;
        }
        ndOng2Dot(P0, PM, P1, dayDui, dayGoi, dayCoChan, quan, vien);
        ndGiay(P1[0], P1[1] + 6, fd, giayMau, vien, giayRot);
      });
    }

    // ---- TAY 2 ĐỐT (khuỷu tay gập xuống dưới tự nhiên, không vểnh ngược lên trời!) ----
    const autoTay = ch.tuThe ? ndTuTheTay(ch.tuThe, t, f, ch) : null;
    const tay = ch.tay !== undefined ? ch.tay : (autoTay || TAY_BUONG);
    tay.forEach((a, idx) => {
      const [sx, sy0] = a.from;
      const sy = sy0 + tho * 0.65;
      const L = a.L || 182;
      let ex, ey;
      if (a.to) {
        ex = a.to[0]; ey = a.to[1] + tho * 0.45;
      } else {
        const lac = coDong && !ch.tuThe ? Math.sin(t * 2.6 + idx * 1.7) * 3.5 : 0;
        const rad = ((a.a || 90) + lac) * Math.PI / 180;
        ex = sx + Math.cos(rad) * L;
        ey = sy + Math.sin(rad) * L;
      }
      // Gọi nvArm() bên dưới để soat_tay.js (K14) vẫn đo chuẩn
      nvArm({ from: [sx, sy], to: [ex, ey], b: a.b || 0, c1: a.c1, c2: a.c2, dai: a.dai }, K.alw);

      const d = Math.hypot(ex - sx, ey - sy);
      const L1 = Math.max(88, d * 0.52), L2 = Math.max(86, d * 0.52);
      const huongKhuyu = a.khuyu != null ? a.khuyu : ndHuongKhuyuTuNhien(sx, ex, f);
      const PM = a.c2 ? a.c2 : ndGiaiKhop([sx, sy], [ex, ey], L1, L2, huongKhuyu);
      const r = ndOng2Dot([sx, sy], PM, [ex, ey], dayTay, dayKhuyu, dayCo, tayMau, vien);

      if (a.bo !== false && (o.bo || ch.bo)) {
        const bo = o.bo || ch.bo, c = Math.cos(r.goc), sn = Math.sin(r.goc);
        ndOng2Dot([ex - c * 28, ey - sn * 28], [ex - c * 22, ey - sn * 22], [ex - c * 16, ey - sn * 16], dayCo + 1.5, dayCo + 1.5, dayCo + 1.5, bo, vien);
      }
      const treCoTay = coDong ? Math.sin(t * 3.8 + idx * 1.4 - 0.55) * 0.08 : 0;
      ndBanTay(ex, ey, r.goc + treCoTay, a.ban === undefined ? (a.point ? 'chi' : 'buong') : a.ban, da, daT, vien, a.banCo || 1);
      if (a.hold) at(ex, ey, 0, 1, a.hold);
      if (a.que) queChi(ex, ey, Array.isArray(a.que) ? a.que[0] : ex + Math.cos(r.goc) * a.que,
                               Array.isArray(a.que) ? a.que[1] : ey + Math.sin(r.goc) * a.que, K.alw, a.queMau);
    });
  }, { caSau: true, thanNguoi: true });
}

// ============================================================================
// NGUOI(vai, o) — thay cho P(vai, o) với nhân vật dùng chân tay 2 đốt mềm mại.
// ============================================================================
function NGUOI(base, o = {}) {
  const ch = P(base, o);
  if (ch.tay === undefined) {
    ch.tay = ch.arms !== undefined ? ch.arms : (ch.tuThe ? undefined : TAY_BUONG);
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
