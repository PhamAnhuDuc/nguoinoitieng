// ============================================================================
// DIEN-ANH.JS v2.4 — THƯ VIỆN KỸ THUẬT ĐIỆN ẢNH PHỔ QUÁT (LỚP RIÊNG CỦA KÊNH)
// KHÔNG sửa vo/ hay may/. Nạp sau vo/kieu.js và nang-cap/chuyen-canh.js.
//
// Tái sử dụng cho 100% MỌI CHỦ ĐỀ (sinh tồn, hành động, kinh dị, đời thường,
// lịch sử, khoa học...):
//   1. Chất liệu bề mặt : tuongGach · tuongVanGo · sanGradient · cuaKinhPhanQuang
//   2. Ánh sáng 3 lớp   : nonSang · denBanCucBo · lopToiVien
//   3. Tiền cảnh 3D     : khungCuaSoPOV · tienCanhMo
//   4. Chữ & UI gọn     : chuPhim (không khung!) · bienKienTruc · iconGachCheo ·
//                         timDapIcon · loaPhatThanh · dienThoaiToiGian
// ============================================================================

// ============================================================================
// 1 · CHẤT LIỆU BỀ MẶT PHỔ QUÁT (thay thế 2 mảng màu phẳng đơn điệu)
// ============================================================================

// Tường gạch xếp so le có mạch vữa mềm (phòng tập, ngõ phố, trường học, nhà cũ...)
function tuongGach(x, y, w, h, mauNen = '#5a493e', mauMach = 'rgba(12,10,8,0.28)', gachW = 68, gachH = 30) {
  ctx.save();
  nenRect(mauNen, x, y, w, h);
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = mauMach;
  ctx.lineWidth = 2.0;
  let row = 0;
  for (let py = y; py <= y + h + gachH; py += gachH) {
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
    const off = (row % 2) * (gachW * 0.5);
    for (let px = x - gachW + off; px <= x + w + gachW; px += gachW) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + gachH);
      ctx.stroke();
    }
    row++;
  }
  // Chuyển sáng tối nhẹ từ trên xuống để tường có chiều sâu
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(0,0,0,0.22)');
  g.addColorStop(0.55, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// Tường / cửa / mảng gỗ có vân ngang-dọc nhẹ (nhà gỗ, thư viện, quán ăn, cabin...)
function tuongVanGo(x, y, w, h, mauNen = '#463529', mauVan = 'rgba(18,12,8,0.24)', buoc = 44) {
  ctx.save();
  nenRect(mauNen, x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = mauVan;
  ctx.lineWidth = 2.0;
  for (let px = x; px <= x + w; px += buoc) {
    ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke();
  }
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(0,0,0,0.18)');
  g.addColorStop(1, 'rgba(0,0,0,0.32)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// Sàn chuyển sắc (gradient) rộng quá mép (-260..1540) chống hở mép & tạo chiều sâu phòng
function sanGradient(y = 560, mauTren = '#2a343d', mauDuoi = '#131a20', mauChanTuong = '#0a0e12') {
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, 880);
  g.addColorStop(0, mauTren);
  g.addColorStop(0.65, mauDuoi);
  g.addColorStop(1, '#080c10');
  ctx.fillStyle = g;
  ctx.fillRect(-260, y, 1800, 360);
  // Bóng chân tường mềm (ambient occlusion) giúp nhân vật & đồ vật đứng vững trên sàn
  const ao = ctx.createLinearGradient(0, y, 0, y + 36);
  ao.addColorStop(0, 'rgba(0,0,0,0.42)');
  ao.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = ao;
  ctx.fillRect(-260, y, 1800, 36);
  line([[-260, y], [1540, y]], 3.2, mauChanTuong);
  ctx.restore();
}

// Cửa kính / ô kính có 2 vệt phản quang chéo đặc trưng phim hoạt hình
function cuaKinhPhanQuang(x, y, w, h, mauKinh = '#162533', mauKhung = '#0b1015', songDoc = true) {
  ctx.save();
  shp(c => rrect(c, x, y, w, h, 6), mauKinh, 3.4, mauKhung);
  ctx.beginPath();
  rrect(ctx, x + 2, y + 2, w - 4, h - 4, 4);
  ctx.clip();
  // 2 vệt phản quang chéo mềm
  ctx.fillStyle = 'rgba(210,235,250,0.09)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y + h); ctx.lineTo(x + w * 0.42, y);
  ctx.lineTo(x + w * 0.54, y); ctx.lineTo(x + w * 0.24, y + h);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(210,235,250,0.06)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.56, y + h); ctx.lineTo(x + w * 0.82, y);
  ctx.lineTo(x + w * 0.88, y); ctx.lineTo(x + w * 0.62, y + h);
  ctx.closePath(); ctx.fill();
  if (songDoc) line([[x + w * 0.5, y], [x + w * 0.5, y + h]], 3.0, mauKhung);
  ctx.restore();
}

// ============================================================================
// 2 · ÁNH SÁNG ĐỊNH HƯỚNG & TỐI VIỀN (tạo không khí phim thật)
// ============================================================================

// Nón sáng hình thang mềm (đèn đường, đèn trần, ánh trăng qua cửa, đèn rọi sân khấu...)
function nonSang(x, y, rongTren = 26, rongDuoi = 280, cao = 360, rgb = '246,216,130', alpha = 0.26) {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x, y + cao);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.55, `rgba(${rgb},${(alpha * 0.42).toFixed(3)})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - rongTren * 0.5, y);
  ctx.lineTo(x + rongTren * 0.5, y);
  ctx.lineTo(x + rongDuoi * 0.5, y + cao);
  ctx.lineTo(x - rongDuoi * 0.5, y + cao);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Đèn bàn nhỏ tỏa ánh sáng cục bộ (phòng đọc, phòng ngủ, bàn làm việc...)
function denBanCucBo(x, y, bat = true, mauChup = '#2e6b58', rgb = '246,216,130') {
  at(x, y, 0, 1, () => {
    if (bat) {
      nonSang(0, -34, 34, 175, 115, rgb, 0.28);
      quangSang(0, -24, 95, rgb, 0.22);
    }
    shp(c => rrect(c, -18, -4, 36, 8, 3), '#242b30', 2.2);
    line([[0, -4], [0, -34]], 4.0, '#3a444d');
    poly([[-22, -32], [-14, -56], [14, -56], [22, -32]], mauChup, 2.6, '#0d1412');
  });
}

// Lớp tối viền (vignette) mềm ở tọa độ màn 1280×720 làm nổi chủ thể giữa khung
function lopToiVien(doDam = 0.44) {
  ctx.save();
  screen();
  const g = ctx.createRadialGradient(640, 360, 240, 640, 360, 780);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${doDam})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

// ============================================================================
// 3 · LỚP TIỀN CẢNH 3 LỚP (Foreground Framing / POV)
// ============================================================================

// Song cửa kính tiền cảnh nhìn xuyên ra bối cảnh ngoài (trường học, chung cư, bệnh viện, tàu xe...)
function khungCuaSoPOV(o = {}) {
  const mauKhung = o.mau || '#1a2229';
  const vien = o.vien || '#070a0d';
  const ngang = o.ngang !== false;
  ctx.save();
  screen();
  // Vệt phản quang kính nhẹ phủ qua cảnh ngoài
  ctx.fillStyle = 'rgba(200,228,245,0.05)';
  ctx.beginPath();
  ctx.moveTo(140, 720); ctx.lineTo(440, 0); ctx.lineTo(540, 0); ctx.lineTo(240, 720);
  ctx.closePath(); ctx.fill();
  // Khung bao 4 mép + song dọc giữa
  ctx.fillStyle = mauKhung;
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillRect(0, 686, 1280, 34);
  ctx.fillRect(0, 0, 26, 720);
  ctx.fillRect(1254, 0, 26, 720);
  ctx.fillRect(628, 0, 24, 720);
  if (ngang) ctx.fillRect(0, 360, 1280, 18);
  ctx.strokeStyle = vien; ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, 602, 660);
  ctx.strokeRect(652, 26, 602, 660);
  ctx.restore();
}

// Vẽ nhóm vật tiền cảnh mờ nhẹ tạo chiều sâu 3 lớp
function tienCanhMo(fn, alpha = 0.82) {
  ctx.save();
  ctx.globalAlpha = alpha;
  fn();
  ctx.restore();
}

// ============================================================================
// 4 · CHỮ & UI ĐIỆN ẢNH GỌN KHÔNG ĐÓNG HỘP (thay thế hộp slide cồng kềnh)
// ============================================================================

// Lấy tên phông chữ tiếng Việt chuẩn từ phongVat() (hỗ trợ cả object {family} lẫn string)
function _daPhong() {
  if (typeof phongVat === 'function') {
    const pv = phongVat();
    if (pv && typeof pv === 'object' && pv.family) return pv.family;
    if (typeof pv === 'string') return pv;
  }
  return 'MeriendaVat, sans-serif';
}

// Chữ phim đậm viền đen KHÔNG KHUNG đặt ngay sát vật thể/hành động (XOẸT..., TẮT, BỐP!, 12 NGỤM/CHAI)
function chuPhim(txt, x, y, o = {}) {
  const size = o.size || 34;
  const mau = o.mau || '#ffffff';
  const vien = o.vien || '#0b0e12';
  const can = o.align || 'center';
  const goc = o.rot || 0;
  const man = o.screen === true;
  ctx.save();
  if (man) screen();
  ctx.translate(x, y);
  if (goc) ctx.rotate(goc);
  ctx.font = `${size}px ${_daPhong()}`;
  ctx.textAlign = can;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.lineWidth = Math.max(5.5, size * 0.22);
  ctx.strokeStyle = vien;
  const s = typeof chuNFC === 'function' ? chuNFC(txt) : txt;
  ctx.strokeText(s, 0, 0);
  ctx.fillStyle = mau;
  ctx.fillText(s, 0, 0);
  ctx.restore();
}

// Biển tên kiến trúc gắn trực tiếp lên cửa / tường / quầy hàng (PHÒNG 604, CHỢ PHƯỜNG, THƯ VIỆN...)
function bienKienTruc(txt, x, y, o = {}) {
  const size = o.size || 18;
  const mauNen = o.nen || '#1c3b36';
  const mauChu = o.mau || '#f2ede2';
  const padX = o.padX || 18, padY = o.padY || 9;
  ctx.save();
  ctx.font = `${size}px ${_daPhong()}`;
  const s = typeof chuNFC === 'function' ? chuNFC(txt) : txt;
  const tw = ctx.measureText(s).width;
  const bw = Math.max(o.minW || 80, tw + padX * 2);
  const bh = size + padY * 2;
  shp(c => rrect(c, x - bw / 2, y - bh / 2, bw, bh, 5), mauNen, 2.6, '#090e0c');
  ctx.fillStyle = mauChu;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y + 1);
  ctx.restore();
}

// Biểu tượng trực quan gạch chéo đỏ (hết nước, mất điện, mất sóng, cấm vào...)
function iconGachCheo(veIconFn, x, y, txt = '', r = 56) {
  at(x, y, 0, 1, () => {
    ell(0, 0, r + 14, r + 14, 'rgba(13,19,24,0.78)', 0);
    if (veIconFn) veIconFn();
    // Dấu X đỏ đậm sắc nét
    line([[-r * 0.68, -r * 0.56], [r * 0.68, r * 0.56]], 10, '#140808');
    line([[r * 0.68, -r * 0.56], [-r * 0.68, r * 0.56]], 10, '#140808');
    line([[-r * 0.68, -r * 0.56], [r * 0.68, r * 0.56]], 6, '#e63946');
    line([[r * 0.68, -r * 0.56], [-r * 0.68, r * 0.56]], 6, '#e63946');
    if (txt) chuPhim(txt, 0, r + 26, { size: 22, mau: '#ffffff' });
  });
}

// Trái tim đỏ đập phập phồng (biểu tượng tim đập thình thịch khi sợ hãi / nhịp tim gấu ngủ đông)
function timDapIcon(x, y, t = 0, s = 1) {
  const nhip = 1 + Math.pow(Math.max(0, Math.sin(t * 7.2)), 6) * 0.22;
  at(x, y, 0, s * nhip, () => {
    shp(c => {
      c.moveTo(0, 16);
      c.bezierCurveTo(-24, 2, -26, -18, -12, -20);
      c.bezierCurveTo(-4, -21, 0, -14, 0, -10);
      c.bezierCurveTo(0, -14, 4, -21, 12, -20);
      c.bezierCurveTo(26, -18, 24, 2, 0, 16);
      c.closePath();
    }, '#e03546', 2.8, '#1a0a0c');
  });
}

// Loa phóng thanh điện ảnh kèm vòng sóng âm & chữ gọn KHÔNG khung hộp to
function loaPhatThanh(x, y, t = 0, tieuDe = '', dongChu = '', o = {}) {
  at(x, y, 0, o.s || 1, () => {
    // Trụ & thân loa phóng thanh
    shp(c => rrect(c, -66, -18, 26, 36, 4), '#69747d', 2.8, '#0c1014');
    poly([[-40, -18], [26, -54], [26, 54], [-40, 18]], '#cfd6db', 3.0, '#0c1014');
    line([[-48, 18], [-48, 118]], 6.0, '#49525a');
    // 3 vòng sóng âm lan ra theo nhịp thời gian
    const mauSong = o.mauSong || '#e63946';
    for (let i = 0; i < 3; i++) {
      const pha = (t * 2.2 + i * 0.33) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - pha) * 0.85;
      ctx.strokeStyle = mauSong;
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.arc(32, 0, 26 + pha * 64, -0.65, 0.65);
      ctx.stroke();
      ctx.restore();
    }
    if (tieuDe) chuPhim(tieuDe, 165, -24, { size: 28, mau: o.mauTieu || '#ff6b7a', align: 'left' });
    if (dongChu) chuPhim(dongChu, 165, 22, { size: 24, mau: '#f4efe2', align: 'left' });
  });
}

// Màn hình điện thoại tối giản kiểu điện ảnh (cuộc gọi nhỡ, mất sóng, tin nhắn...)
function dienThoaiToiGian(x, y, gio = '23:47', ten = 'MẸ', trangThai = 'Đang gọi lại…', o = {}) {
  at(x, y, 0, o.s || 1, () => {
    shp(c => rrect(c, -110, -195, 220, 390, 26), '#11161c', 4.0, '#323c45');
    shp(c => rrect(c, -96, -172, 192, 344, 16), '#172029', 2.0, '#090d11');
    chuPhim(gio, 0, -132, { size: 22, mau: '#cfd8de' });
    ell(0, -60, 30, 30, o.mauAnh || '#b84a4a', 2.6);
    chuPhim(ten, 0, -4, { size: 26, mau: '#ffffff' });
    chuPhim(trangThai, 0, 34, { size: 17, mau: o.mauTT || '#ff7b89' });
    ell(0, 110, 28, 28, o.nutXanh ? '#38b068' : '#d62839', 2.6);
  });
}
