// ============================================================================
// CHUYỂN CẢNH & HIỆU ỨNG TRUYỆN KỂ v2.7 (lớp riêng — CẤM TUYỆT ĐỐI THẺ ĐEN)
// Nạp SAU vo/kieu.js và nhan-dang/*.js trong index.html:
//   <script src="../../../nang-cap/chuyen-canh.js"></script>
// Bộ chuyển cảnh thông minh lồng trực tiếp lên cảnh thật:
//   · chuyenCanhMo(t, dur)            — mờ mượt nhẹ (chuyển cảnh cùng không gian)
//   · chuyenCanhQuet(t, huong, dur)   — quét ngang có vệt sáng mềm (sang phòng/tầng khác)
//   · chuyenCanhMoMat(t, dur)         — mở mí / mở vòng sáng (tỉnh giấc, sáng hôm sau, mở cửa)
//   · chuyenCanhChop(t, dur, rgb)     — chớp sáng va chạm (kính vỡ, đèn pha, cúp điện, cú đấm)
//   · chuyenCanhKeoMay(t, huong, dur) — trượt máy quay nhanh whip-pan (gọi NGAY SAU CAM.*)
//   · chuyenCanhThongMinh(t, durCanh, kieu, o) — tự động cả ĐẦU cảnh lẫn CUỐI cảnh êm mượt
// ============================================================================

// 1. Dải thẻ thời gian / địa điểm lồng thẳng vào cảnh mới (trượt êm vào, không dùng màn đen!)
function theDiaDiem(t, tieuDe, phuDe = '', o = {}) {
  const t0 = o.t0 == null ? 0.08 : o.t0;
  const vao = E.out(seg(t, t0, t0 + 0.36));
  const ra = o.anLuc ? (1 - E.inOut(seg(t, o.anLuc, o.anLuc + 0.34))) : 1;
  const a = vao * ra;
  if (a <= 0.01) return;
  const goc = o.goc || 'tren-trai';
  const mauThanh = o.mau || '#c45242';
  const w = o.w || Math.max(360, Math.min(720, tieuDe.length * 19 + 76));
  const h = phuDe ? 88 : 56;
  const xBase = goc.includes('phai') ? (1236 - w) : 44;
  const yBase = goc.includes('duoi') ? (676 - h) : 36;
  const dx = (1 - vao) * (goc.includes('phai') ? 54 : -54);
  ctx.save();
  screen();
  ctx.globalAlpha = a;
  shp(c => rrect(c, xBase + dx, yBase, w, h, 10), o.nen || 'rgba(24,23,22,0.84)', 2.4, 'rgba(240,234,216,0.35)');
  shp(c => rrect(c, xBase + dx, yBase, 10, h, 4), mauThanh, 0);
  ctx.font = `700 ${o.co || 25}px Merienda, Sriracha, sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f5f0e2';
  ctx.fillText(chuNFC(tieuDe), xBase + dx + 26, yBase + (phuDe ? 30 : h / 2 + 1));
  if (phuDe) {
    ctx.font = '500 18px Merienda, sans-serif';
    ctx.fillStyle = '#d4cab4';
    ctx.fillText(chuNFC(phuDe), xBase + dx + 26, yBase + 62);
  }
  ctx.restore();
}

// 2. Chuyển cảnh mờ mượt nhẹ (mặc định 0,24 s ở đầu cảnh mới, không ngắt đen kéo dài)
function chuyenCanhMo(t, dur = 0.24) {
  if (t >= dur) return;
  const a = 1 - E.out(clamp(t / dur, 0, 1));
  ctx.save();
  screen();
  ctx.fillStyle = `rgba(14,16,20,${(a * 0.62).toFixed(3)})`;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

// 3. Quét chuyển cảnh điện ảnh (feathered directional wipe + vệt ánh sáng mỏng trượt qua khung)
function chuyenCanhQuet(t, huong = 'phai', dur = 0.36, o = {}) {
  if (t >= dur) return;
  const u = E.inOut(clamp(t / dur, 0, 1));
  const phai = huong !== 'trai';
  const mau = o.mau || '#0e131a';
  const vien = o.vien || 'rgba(218,236,252,0.32)';
  ctx.save();
  screen();
  const edge = phai ? lerp(0, 1460, u) : lerp(1280, -180, u);
  if (phai) {
    const g = ctx.createLinearGradient(edge - 180, 0, edge, 0);
    g.addColorStop(0, 'rgba(14,19,26,0)');
    g.addColorStop(0.55, mau);
    g.addColorStop(1, mau);
    ctx.fillStyle = g;
    ctx.fillRect(edge - 180, 0, 1480 - (edge - 180), 720);
  } else {
    const g = ctx.createLinearGradient(edge, 0, edge + 180, 0);
    g.addColorStop(0, mau);
    g.addColorStop(0.45, mau);
    g.addColorStop(1, 'rgba(14,19,26,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, edge + 180, 720);
  }
  // Vệt sáng mảnh dẫn hướng chuyển cảnh
  ctx.fillStyle = vien;
  ctx.fillRect(edge - (phai ? 92 : -84), 0, 14, 720);
  ctx.restore();
}

// 4. Mở vòng sáng / mở mí mắt (tỉnh giấc sáng hôm sau, bật đèn, bước sang chương mới)
function chuyenCanhMoMat(t, dur = 0.44) {
  if (t >= dur) return;
  const u = E.out(clamp(t / dur, 0, 1));
  const hMo = 360 * u;
  ctx.save();
  screen();
  ctx.fillStyle = `rgba(10,13,18,${((1 - u * 0.65) * 0.92).toFixed(3)})`;
  ctx.fillRect(0, 0, 1280, Math.max(0, 360 - hMo));
  ctx.fillRect(0, Math.min(720, 360 + hMo), 1280, Math.max(0, 360 - hMo));
  ctx.restore();
}

// 5. Chớp sáng va chạm (kính vỡ, đèn pha xe, sập điện, cú đánh mạnh)
function chuyenCanhChop(t, dur = 0.28, rgb = '255,244,214', doDam = 0.72) {
  if (t >= dur) return;
  const u = clamp(t / dur, 0, 1);
  const a = Math.pow(1 - u, 1.8) * doDam;
  ctx.save();
  screen();
  ctx.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

// 6. Kéo trượt máy quay nhanh whip-pan (gọi NGAY SAU CAM.zoom / CAM.ease ở đầu cảnh!)
function chuyenCanhKeoMay(t, huong = 'trai', dur = 0.30, quang = 150) {
  if (t >= dur) return;
  const u = 1 - E.outExpo(clamp(t / dur, 0, 1));
  const dau = huong === 'phai' ? -1 : 1;
  ctx.translate(dau * quang * u, 0);
}

// 7. Điều phối chuyển cảnh thông minh v3.0 (mặc định 'cat-cung' sắc nét cho cắt nhanh cùng phân cảnh!)
//    kieu: 'cat-cung' (mặc định v3.0) · 'whip-trai' · 'whip-phai' · 'quet-phai' · 'quet-trai' · 'mo-mat' · 'chop' · 'chop-do' · 'mo'
function chuyenCanhThongMinh(t, durCanh, kieu = 'cat-cung', o = {}) {
  if (kieu === 'cat-cung') return; // Cắt gắt điện ảnh không làm nhòe nhịp!
  if (kieu === 'whip-trai' || kieu === 'whip-phai') {
    const dur = o.dur || 0.18;
    if (t < dur) {
      const a = (1 - t / dur) * 0.34;
      ctx.save();
      screen();
      ctx.fillStyle = `rgba(225,235,248,${a.toFixed(3)})`;
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(0, 60 + i * 112, 1280, 18);
      }
      ctx.restore();
    }
    return;
  }
  if (kieu === 'quet-phai') chuyenCanhQuet(t, 'phai', o.dur || 0.36, o);
  else if (kieu === 'quet-trai') chuyenCanhQuet(t, 'trai', o.dur || 0.36, o);
  else if (kieu === 'mo-mat') chuyenCanhMoMat(t, o.dur || 0.44);
  else if (kieu === 'chop') chuyenCanhChop(t, o.dur || 0.28, o.rgb || '255,244,214', o.doDam || 0.70);
  else if (kieu === 'chop-do') chuyenCanhChop(t, o.dur || 0.28, '255,95,95', o.doDam || 0.45);
  else chuyenCanhMo(t, o.dur || 0.22);
  // Mờ nối nhẹ 0,14 s cuối cảnh chỉ khi đổi không gian/mốc thời gian (o.cuoi === true)
  if (durCanh && t > durCanh - 0.14 && o.cuoi === true) {
    const a = E.inOut(clamp((t - (durCanh - 0.14)) / 0.14, 0, 1));
    ctx.save();
    screen();
    ctx.fillStyle = `rgba(12,15,20,${(a * 0.32).toFixed(3)})`;
    ctx.fillRect(0, 0, 1280, 720);
    ctx.restore();
  }
}

// 8. Chữ hiệu ứng truyện tranh bật nảy ngay tại chỗ trong cảnh ('BỐP!', 'XOẸT...', 'TẮT!', 'RENG!')
function chuHieuUng(txt, x, y, t, t0 = 0, o = {}) {
  if (t < t0) return;
  const u = clamp((t - t0) / 0.18, 0, 1);
  const sc = u < 0.65 ? lerp(0.35, 1.18, u / 0.65) : lerp(1.18, 1.0, (u - 0.65) / 0.35);
  const mauNen = o.nen || '#ebd278', mauChu = o.mau || '#8f2f28';
  at(x, y, o.rot || -0.07, sc, () => {
    if (t - t0 < 0.55) {
      for (let i = 0; i < 6; i++) {
        const ang = i * Math.PI / 3 + 0.3;
        line([[Math.cos(ang) * 76, Math.sin(ang) * 40], [Math.cos(ang) * 102, Math.sin(ang) * 54]], 3.6, mauNen);
      }
    }
    const bw = Math.max(136, txt.length * 24 + 34);
    shp(c => rrect(c, -bw / 2, -32, bw, 64, 12), mauNen, 3.2, OL);
    label(txt, 0, 10, o.co || 34, mauChu, 'center');
  });
}

// 9. Quầng sáng đèn mềm (đèn đường, đèn bàn, ánh nắng sớm)
function quangSang(x, y, r, mau = '240,210,130', a = 0.28) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${mau},${a})`);
  g.addColorStop(0.55, `rgba(${mau},${(a * 0.35).toFixed(3)})`);
  g.addColorStop(1, `rgba(${mau},0)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
}
