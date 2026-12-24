// ============================================================================
// DIEN-ANH.JS v3.0 — THƯ VIỆN ĐIỆN ẢNH, CẬN MẶT, QUA VAI OTS, TỐC ĐỘ & TẢ CẢNH
// KHÔNG sửa vo/ hay may/. Nạp sau vo/kieu.js và nang-cap/chuyen-canh.js.
//   1. Chất liệu bề mặt : tuongGach · tuongVanGo · sanGradient · cuaKinhPhanQuang
//   2. Ánh sáng 3 lớp   : nonSang · denBanCucBo · lopToiVien
//   3. Tiền cảnh 3D     : khungCuaSoPOV · khungOKinhCua · tienCanhMo
//   4. Chữ & UI gọn     : chuPhim · bienKienTruc · nhanTenDau · iconGachCheo ·
//                         timDapIcon · loaPhatThanh · dienThoaiToiGian
//   5. Chuyển động v3.0 : camRung · camBam · camPunchZoom (v3.0!) · vetVung · songVaCham ·
//                         duongTocDo (v3.0!) · buiAnhSang · parallaxLop
//   6. Tả cảnh v3.0     : canhCanVat · canHanhDongTay (v3.0!) · tiaLua · songNhiet · muaNhieuLop
//   7. Góc máy v3.0     : canMatPHIM (cận mặt biểu cảm lớn) · quaVaiPHIM (góc qua vai OTS!)
// ============================================================================

// ============================================================================
// 1 · CHẤT LIỆU BỀ MẶT PHỔ QUÁT (thay thế 2 mảng màu phẳng đơn điệu)
// ============================================================================

// Tường gạch xếp so le có mạch vữa mềm (phòng tập, ngõ phố, trường học, nhà cũ...)
function tuongGach(x, y, w, h, mauNen = '#5a493e', mauMach = 'rgba(12,10,8,0.28)', gachW = 68, gachH = 30) {
  ctx.save();
  ctx.fillStyle = mauNen; ctx.fillRect(x, y, w, h);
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
  ctx.fillStyle = mauNen; ctx.fillRect(x, y, w, h);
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

// ============================================================================
// 5 · HIỆU ỨNG CHUYỂN ĐỘNG ĐIỆN ẢNH MƯỢT MÀ (v2.6)
// ============================================================================

// Rung máy tắt dần theo hàm mũ (gọi ngay sau CAM.zoom / CAM.ease khi có va chạm BỐP!, RẦM!, kính vỡ...)
function camRung(t, t0 = 0, cuong = 10, dur = 0.28) {
  const dt = t - t0;
  if (dt < 0 || dt > dur) return;
  const suy = Math.exp(-dt * 9.5) * (1 - dt / dur);
  const dx = Math.sin(dt * 86) * cuong * suy;
  const dy = Math.cos(dt * 71) * cuong * 0.72 * suy;
  ctx.translate(dx, dy);
}

// Máy quay bám chủ thể êm mượt (smooth tracking camera kèm phóng chậm)
function camBam(t, xMucTieu, o = {}) {
  const z = (o.z0 || 1.08) * (1 + (o.rate || 0.012) * t);
  const minX = o.minX != null ? o.minX : 540;
  const maxX = o.maxX != null ? o.maxX : 740;
  const cx = clamp(xMucTieu, minX, maxX);
  const cy = o.cy != null ? o.cy : 368;
  camera(z, cx, cy);
  if (o.rungLuc != null) camRung(t, o.rungLuc, o.cuongRung || 10, o.durRung || 0.28);
}

// Vệt cung mờ chuyển động (motion smear arc) khi vung gậy/thanh inox, đấm MMA, đá ngang
function vetVung(x, y, r = 95, goc0 = -1.1, goc1 = 0.7, t = 0, t0 = 0, o = {}) {
  const dur = o.dur || 0.18;
  const dt = t - t0;
  if (dt < 0 || dt > dur) return;
  const u = dt / dur;
  const alpha = (1 - u) * (o.alpha || 0.72);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = o.mau || '#eef6ff';
  ctx.lineWidth = (o.day || 18) * (1 - u * 0.55);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, lerp(goc0, goc1, u * 0.35), goc1);
  ctx.stroke();
  ctx.lineWidth = (o.day || 18) * 0.36 * (1 - u * 0.5);
  ctx.strokeStyle = o.loi || '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.96, lerp(goc0, goc1, u * 0.45), goc1);
  ctx.stroke();
  ctx.restore();
}

// Hạt bụi lơ lửng trôi chậm trong nón sáng nonSang (tạo sức sống điện ảnh cho cảnh tĩnh)
function buiAnhSang(t = 0, x = 360, y = 80, w = 560, h = 480, o = {}) {
  const n = o.so || 18;
  const mau = o.mau || '250,238,200';
  ctx.save();
  for (let i = 0; i < n; i++) {
    const px = x + ((i * 173.7 + Math.sin(t * 0.6 + i * 2.1) * 26 + t * (6 + (i % 5) * 2.5)) % w);
    const py = y + ((i * 97.3 + Math.cos(t * 0.5 + i * 1.7) * 18 - t * (4 + (i % 4) * 2)) % h + h) % h;
    const r = 1.4 + (i % 3) * 0.9;
    const a = (0.16 + 0.20 * Math.abs(Math.sin(t * 1.4 + i))) * (o.alpha || 1);
    ctx.fillStyle = `rgba(${mau},${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Dịch chuyển lớp nền theo hệ số chiều sâu (Parallax 3 lớp: hậu cảnh 0.6 · trung cảnh 1.0 · tiền cảnh 1.35)
function parallaxLop(heSo, camDx, fn) {
  ctx.save();
  ctx.translate(camDx * (1 - heSo), 0);
  fn();
  ctx.restore();
}

// ============================================================================
// 6 · TẢ CẢNH & CẬN VẬT KỂ CHUYỆN (ESTABLISHING & CUTAWAY INSERTS v2.7)
// ============================================================================

// Sân khấu cận cảnh tả vật (đồ tiếp tế, vũ khí tự chế, điện thoại, kìm cắt xích…)
// Tạo nền bàn/sàn có chiều sâu + luồng sáng hội tụ vào vật thể, KHÔNG dùng hộp slide!
function canhCanVat(t, veVatFn, o = {}) {
  const mauNen = o.nen || '#1d252e';
  const mauMat = o.mat || '#2e3844';
  const rgb = o.rgb || '248,224,158';
  nenPhu(mauNen);
  // Mặt bàn/gạch cận cảnh có vân kẻ nhẹ
  ctx.save();
  const g = ctx.createRadialGradient(640, 360, 60, 640, 360, 740);
  g.addColorStop(0, mauMat);
  g.addColorStop(1, '#0d1218');
  ctx.fillStyle = g;
  ctx.fillRect(-260, -160, 1800, 1080);
  if (o.gach !== false) {
    ctx.strokeStyle = 'rgba(10,14,20,0.28)';
    ctx.lineWidth = 2.2;
    for (let x = -160; x <= 1440; x += 160) { ctx.beginPath(); ctx.moveTo(x, -120); ctx.lineTo(x, 840); ctx.stroke(); }
    for (let y = -120; y <= 840; y += 160) { ctx.beginPath(); ctx.moveTo(-160, y); ctx.lineTo(1440, y); ctx.stroke(); }
  }
  ctx.restore();
  nonSang(640, -60, 180, 860, 820, rgb, o.alphaSang || 0.22);
  if (veVatFn) veVatFn(t);
  buiAnhSang(t, 200, 60, 880, 600, { so: 16, mau: rgb, alpha: 0.85 });
  lopToiVien(o.toiVien || 0.34);
}

// Khung nhìn POV xuyên qua ô kính vuông nhỏ trên cửa sắt ngăn cháy / cửa phòng
function khungOKinhCua(o = {}) {
  const x = o.x || 340, y = o.y || 95, w = o.w || 600, h = o.h || 530;
  const mauCua = o.mau || '#242b33';
  ctx.save();
  screen();
  // Lớp phản quang kính nhẹ
  ctx.fillStyle = 'rgba(204,230,248,0.06)';
  ctx.beginPath();
  ctx.moveTo(x + 40, y + h); ctx.lineTo(x + 210, y); ctx.lineTo(x + 290, y); ctx.lineTo(x + 120, y + h);
  ctx.closePath(); ctx.fill();
  // 4 mảng thép cửa sắt vây quanh ô kính vuông
  ctx.fillStyle = mauCua;
  ctx.fillRect(0, 0, 1280, y);
  ctx.fillRect(0, y + h, 1280, 720 - (y + h));
  ctx.fillRect(0, y, x, h);
  ctx.fillRect(x + w, y, 1280 - (x + w), h);
  // Viền gioăng cao su + đinh tán cửa sắt
  ctx.strokeStyle = '#0b0e12'; ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = '#4e5864'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 16, y - 16, w + 32, h + 32);
  [[x - 42, y + 30], [x - 42, y + h - 30], [x + w + 42, y + 30], [x + w + 42, y + h - 30]].forEach(([rx, ry]) => {
    ell(rx, ry, 8, 8, '#3b444e', 2.2);
  });
  ctx.restore();
}

// Sóng nhiệt oi bức bốc lên (tả cảnh phòng nóng hầm hập)
function songNhiet(t = 0, x = 260, y = 260, w = 760, h = 260, so = 6) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,214,148,0.20)';
  ctx.lineWidth = 3.0;
  ctx.lineCap = 'round';
  for (let i = 0; i < so; i++) {
    const bx = x + (w / Math.max(1, so - 1)) * i;
    const off = (t * 48 + i * 37) % h;
    const by = y + h - off;
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const py = by - k * 7;
      const px = bx + Math.sin(t * 5.2 + k * 0.7 + i) * 9;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// Tia lửa bắn tung tóe (cắt xích sắt, va đập kim loại, chập điện)
function tiaLua(x, y, t = 0, t0 = 0, o = {}) {
  const dur = o.dur || 0.45;
  const dt = t - t0;
  if (dt < 0 || dt > dur) return;
  const u = dt / dur;
  const so = o.so || 14;
  ctx.save();
  for (let i = 0; i < so; i++) {
    const ang = (i / so) * Math.PI * 2 + (i % 3) * 0.27;
    const spd = 70 + (i * 37 % 110);
    const r0 = spd * u * 0.65;
    const r1 = spd * u;
    const grav = 140 * u * u;
    ctx.globalAlpha = (1 - u) * 0.95;
    ctx.strokeStyle = i % 2 ? '#ffe58a' : '#ff9848';
    ctx.lineWidth = 3.2 * (1 - u * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0 + grav * 0.6);
    ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1 + grav);
    ctx.stroke();
  }
  quangSang(x, y, 75 * (1 - u * 0.5), '255,220,120', 0.48 * (1 - u));
  ctx.restore();
}

// Mưa nhiều lớp chiều sâu (xa mờ mảnh + gần rõ dài + vệt bắn mặt sân)
function muaNhieuLop(t = 0, ySan = 575, o = {}) {
  const dam = o.dam || 1;
  ctx.save();
  // Lớp xa: mảnh, chậm hơn
  ctx.strokeStyle = `rgba(182,212,242,${(0.20 * dam).toFixed(3)})`;
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 45; i++) {
    const rx = ((i * 151 + t * 180) % 1620) - 180;
    const ry = ((i * 89 + t * 680) % 860) - 80;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 9, ry + 24); ctx.stroke();
  }
  // Lớp gần: dày, nhanh hơn
  ctx.strokeStyle = `rgba(218,238,255,${(0.38 * dam).toFixed(3)})`;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 52; i++) {
    const rx = ((i * 211 + t * 340) % 1620) - 180;
    const ry = ((i * 127 + t * 1160) % 860) - 80;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 18, ry + 48); ctx.stroke();
  }
  // Vòng nước bắn nhỏ trên mặt sân ướt
  for (let i = 0; i < 14; i++) {
    const pha = (t * 2.4 + i * 0.37) % 1;
    const px = 80 + (i * 87) % 1120;
    const py = ySan + 18 + (i * 29) % 86;
    ctx.strokeStyle = `rgba(210,235,255,${((1 - pha) * 0.34).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(px, py, 4 + pha * 16, 1.5 + pha * 4.5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// 7 · NHÃN TÊN NHÂN VẬT TRÊN ĐẦU & SÓNG VA CHẠM ĐÒN ĐÁNH (v2.8)
// ============================================================================

// Nhãn tên bật nảy gọn phía trên đầu nhân vật khi giới thiệu lần đầu (KHÔNG phải phụ đề thoại!)
// Dùng: nhanTenDau('ĐỨC GYM', 705, 250, t, 1.2, { phu: 'Tập gym · Đô con', mau: '#38a86b' })
function nhanTenDau(ten, x, y, t = 0, t0 = 0, o = {}) {
  if (t < t0) return;
  const dt = t - t0;
  const vao = clamp(dt / 0.22, 0, 1);
  const sc = vao < 0.7 ? lerp(0.45, 1.09, E.out(vao / 0.7)) : lerp(1.09, 1.0, (vao - 0.7) / 0.3);
  const ra = o.anLuc ? (1 - E.inOut(seg(t, o.anLuc, o.anLuc + 0.25))) : 1;
  const a = clamp(vao * 1.4, 0, 1) * ra;
  if (a <= 0.01) return;
  const mau = o.mau || '#f4c55c';
  const phu = o.phu || '';
  const co = o.co || 20;
  ctx.save();
  ctx.globalAlpha = a;
  at(x, y - (1 - vao) * 14, 0, sc, () => {
    ctx.font = `700 ${co}px ${_daPhong()}`;
    const sTen = typeof chuNFC === 'function' ? chuNFC(ten) : ten;
    const sPhu = phu ? (typeof chuNFC === 'function' ? chuNFC(phu) : phu) : '';
    const w1 = ctx.measureText(sTen).width;
    ctx.font = `500 13px ${_daPhong()}`;
    const w2 = sPhu ? ctx.measureText(sPhu).width : 0;
    const bw = Math.max(96, Math.max(w1, w2) + 34);
    const bh = sPhu ? 52 : 34;
    // Thẻ tối bán trong suốt gọn + thanh màu nhận diện trên đỉnh + mũi chỉ xuống đầu nhân vật
    shp(c => rrect(c, -bw / 2, -bh, bw, bh, 8), 'rgba(14,19,26,0.88)', 2.2, mau);
    shp(c => rrect(c, -bw / 2 + 6, -bh + 3, bw - 12, 4, 2), mau, 0);
    poly([[-7, 0], [7, 0], [0, 11]], mau, 0);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${co}px ${_daPhong()}`;
    ctx.fillText(sTen, 0, sPhu ? -bh + 21 : -bh / 2 + 2);
    if (sPhu) {
      ctx.fillStyle = '#d4dde6';
      ctx.font = `500 13px ${_daPhong()}`;
      ctx.fillText(sPhu, 0, -12);
    }
  });
  ctx.restore();
}

// Sóng xung kích + tia lực bung ngay điểm trúng đòn (đấm, quật thanh inox, đá ngang!)
function songVaCham(x, y, t = 0, t0 = 0, o = {}) {
  const dur = o.dur || 0.28;
  const dt = t - t0;
  if (dt < 0 || dt > dur) return;
  const u = dt / dur;
  const mau = o.mau || '#fff4c8';
  const r = lerp(16, o.rMax || 88, E.out(u));
  ctx.save();
  ctx.globalAlpha = (1 - u) * 0.92;
  // Vòng sóng xung kích mảnh bung ra
  ctx.strokeStyle = mau;
  ctx.lineWidth = 6 * (1 - u * 0.7);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  // 8 tia lực sắc nhọn tỏa ra quanh tâm va chạm
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.2;
    const r0 = r * 0.55, r1 = r * (1.12 + (i % 2) * 0.25);
    ctx.lineWidth = 3.5 * (1 - u * 0.6);
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0);
    ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1);
    ctx.stroke();
  }
  quangSang(x, y, r * 0.9, '255,240,190', 0.45 * (1 - u));
  ctx.restore();
}

// ============================================================================
// 8 · LỚP ICON NỐI MŨI TÊN TRÊN NỀN MỜ CHO ĐOẠN GIẢI THÍCH (v2.8)
// ============================================================================

function _veIconSoDo(loai, r, mau) {
  if (typeof loai === 'function') { loai(r, mau); return; }
  const s = r / 36;
  at(0, 0, 0, s, () => {
    if (loai === 'loa') {
      // Loa phát tiếng ồn + 2 vòng sóng âm
      poly([[-20, -8], [-8, -8], [6, -18], [6, 18], [-8, 8], [-20, 8]], mau, 2.8, '#0b1016');
      ctx.strokeStyle = mau; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(10, 0, 10, -0.7, 0.7); ctx.stroke();
      ctx.beginPath(); ctx.arc(10, 0, 18, -0.75, 0.75); ctx.stroke();
    } else if (loai === 'den') {
      // Bóng đèn / ánh sáng rọi
      ell(0, -6, 15, 16, mau, 2.8);
      shp(c => rrect(c, -8, 9, 16, 10, 3), '#cfd8e3', 2.4, '#0b1016');
      line([[-18, -22], [-24, -27]], 3.0, mau); line([[18, -22], [24, -27]], 3.0, mau); line([[0, -26], [0, -33]], 3.0, mau);
    } else if (loai === 'nguyHiem') {
      // Tam giác cảnh báo + dấu chấm than
      poly([[0, -24], [24, 19], [-24, 19]], mau, 3.0, '#0b1016');
      line([[0, -9], [0, 5]], 4.2, '#0b1016');
      ell(0, 12, 2.6, 2.6, '#0b1016', 0);
    } else if (loai === 'thuoc') {
      // Chữ thập y tế / hộp kháng sinh
      shp(c => rrect(c, -22, -16, 44, 32, 6), '#f2f5f7', 2.8, '#0b1016');
      shp(c => rrect(c, -5, -11, 10, 22, 2), mau, 0);
      shp(c => rrect(c, -11, -5, 22, 10, 2), mau, 0);
    } else if (loai === 'khoa') {
      // Chìa khóa / thẻ từ
      ell(-12, 0, 11, 11, mau, 2.8);
      ell(-12, 0, 4, 4, '#121922', 0);
      line([[-1, 0], [22, 0]], 4.6, mau);
      line([[12, 0], [12, 10]], 3.8, mau);
      line([[19, 0], [19, 8]], 3.8, mau);
    } else if (loai === 'khien') {
      // Khiên phòng thủ
      shp(c => {
        c.moveTo(0, -24); c.lineTo(20, -14); c.lineTo(18, 4);
        c.quadraticCurveTo(14, 18, 0, 25); c.quadraticCurveTo(-14, 18, -18, 4);
        c.lineTo(-20, -14); c.closePath();
      }, mau, 2.8, '#0b1016');
      line([[0, -16], [0, 16]], 2.6, 'rgba(11,16,22,0.45)');
    } else if (loai === 'bua') {
      // Vũ khí cận chiến (thanh sắt chéo + tia lực)
      line([[-19, 19], [19, -19]], 7.5, '#0b1016');
      line([[-19, 19], [19, -19]], 4.5, mau);
      line([[-12, -16], [16, 12]], 6.0, '#0b1016');
      line([[-12, -16], [16, 12]], 3.4, '#e6eef6');
    } else if (loai === 'mua') {
      // Đám mây mưa lớn
      ell(-8, -6, 13, 10, mau, 2.4); ell(8, -4, 12, 9, mau, 2.4); ell(0, -11, 11, 10, mau, 2.4);
      line([[-10, 9], [-14, 21]], 3.0, '#bfe3ff');
      line([[0, 9], [-4, 22]], 3.0, '#bfe3ff');
      line([[10, 9], [6, 21]], 3.0, '#bfe3ff');
    } else if (loai === 'kim') {
      // Kìm cắt xích cộng lực
      line([[-18, 20], [4, -4]], 4.4, mau);
      line([[18, 20], [-4, -4]], 4.4, mau);
      shp(c => { c.arc(0, -11, 12, 0.25 * Math.PI, 0.75 * Math.PI, true); }, null, 4.4, '#e6eef6');
      ell(0, -3, 4.2, 4.2, '#e6eef6', 2.0);
    } else if (loai === 'chay') {
      // Mũi tên đôi bứt tốc / đột phá
      poly([[-20, -14], [-2, 0], [-20, 14], [-12, 0]], mau, 2.4, '#0b1016');
      poly([[0, -14], [20, 0], [0, 14], [8, 0]], mau, 2.4, '#0b1016');
    } else if (loai === 'nuoc') {
      // Giọt nước
      shp(c => { c.moveTo(0, -24); c.bezierCurveTo(18, -2, 20, 18, 0, 22); c.bezierCurveTo(-20, 18, -18, -2, 0, -24); c.closePath(); }, mau, 2.8, '#0b1016');
    } else if (loai === 'tien') {
      // Đồng tiền (dùng cho nội dung kinh tế/tài chính)
      ell(0, 0, 21, 21, mau, 2.8);
      chuPhim('$', 0, 2, { size: 24, mau: '#0b1016', vien: mau });
    } else {
      // Mặc định: vòng tròn mục tiêu
      ell(0, 0, 20, 20, null, 3.4);
      ell(0, 0, 11, 11, mau, 2.4);
    }
  });
}

// Lớp sơ đồ icon nối mũi tên trên nền mờ tối bán trong suốt (dùng ở các đoạn giải thích quy luật / kế hoạch / cơ chế)
// cacBuoc: [{ icon: 'loa'|'den'|'nguyHiem'|'thuoc'|'khoa'|'khien'|'bua'|'mua'|'kim'|'chay'|'nuoc'|'tien'|fn, nhan: 'TIẾNG ỒN', mau: '#ff7b82' }, ...]
function soDoMuiTen(t = 0, cacBuoc = [], o = {}) {
  const t0 = o.t0 || 0;
  if (t < t0 || !cacBuoc.length) return;
  const dt = t - t0;
  const vao = clamp(dt / 0.28, 0, 1);
  const ra = o.anLuc ? (1 - E.inOut(seg(t, o.anLuc, o.anLuc + 0.26))) : 1;
  const alpha = vao * ra;
  if (alpha <= 0.01) return;

  const n = cacBuoc.length;
  const cy = o.y || 365;
  const r = o.r || 56;
  const gap = o.gap || (n <= 3 ? 290 : 230);
  const xStart = 640 - ((n - 1) * gap) / 2;
  const tre = o.tre || 0.42;

  ctx.save();
  screen();
  // 1. Nền mờ tối điện ảnh phủ êm lên bối cảnh phía sau (giữ nhân vật mờ thấp thoáng phía dưới)
  ctx.globalAlpha = alpha * (o.doMo || 0.68);
  ctx.fillStyle = '#090e15';
  ctx.fillRect(0, 0, 1280, 720);
  // Dải kính mờ ngang tinh tế làm nổi bật luồng mũi tên (KHÔNG đóng hộp cứng!)
  ctx.globalAlpha = alpha * 0.52;
  const gBand = ctx.createLinearGradient(0, cy - 150, 0, cy + 150);
  gBand.addColorStop(0, 'rgba(18,28,40,0)');
  gBand.addColorStop(0.2, 'rgba(18,28,40,0.82)');
  gBand.addColorStop(0.8, 'rgba(18,28,40,0.82)');
  gBand.addColorStop(1, 'rgba(18,28,40,0)');
  ctx.fillStyle = gBand;
  ctx.fillRect(0, cy - 150, 1280, 300);

  // 2. Tiêu đề ngắn gọn phía trên sơ đồ (nếu có)
  ctx.globalAlpha = alpha;
  if (o.tieuDe) {
    chuPhim(o.tieuDe, 640, cy - 122, { size: 24, mau: o.mauTieu || '#f4d57a' });
  }

  // 3. Mũi tên nối tuần tự giữa các icon (vẽ trượt mượt từ trái sang phải)
  for (let i = 0; i < n - 1; i++) {
    const tArr = t0 + i * tre + 0.16;
    const pArr = E.out(clamp((t - tArr) / 0.28, 0, 1));
    if (pArr <= 0.01) continue;
    const x1 = xStart + i * gap + r + 18;
    const x2 = xStart + (i + 1) * gap - r - 18;
    const xCur = lerp(x1, x2, pArr);
    const mauM = cacBuoc[i].mau || '#f4d57a';
    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    ctx.strokeStyle = mauM;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(xCur, cy);
    ctx.stroke();
    if (pArr > 0.72) {
      const aHead = clamp((pArr - 0.72) / 0.28, 0, 1);
      ctx.globalAlpha = alpha * aHead;
      poly([[xCur + 4, cy], [xCur - 14, cy - 11], [xCur - 14, cy + 11]], mauM, 2.0, '#090e15');
    }
    ctx.restore();
  }

  // 4. Các nút tròn chứa icon bật nảy tuần tự + nhãn chữ sắc nét bên dưới
  for (let i = 0; i < n; i++) {
    const b = cacBuoc[i];
    const tNode = t0 + i * tre;
    const uN = clamp((t - tNode) / 0.24, 0, 1);
    if (uN <= 0.01) continue;
    const sc = uN < 0.7 ? lerp(0.42, 1.08, E.out(uN / 0.7)) : lerp(1.08, 1.0, (uN - 0.7) / 0.3);
    const cx = xStart + i * gap;
    const mau = b.mau || '#74c0fc';
    ctx.save();
    ctx.globalAlpha = alpha * clamp(uN * 1.4, 0, 1);
    at(cx, cy, 0, sc, () => {
      // Quầng sáng mềm phía sau icon
      const rg = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.55);
      rg.addColorStop(0, 'rgba(255,255,255,0.16)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.55, 0, Math.PI * 2); ctx.fill();
      // Nền tròn tối gọn + viền màu nhận diện
      shp(c => c.arc(0, 0, r, 0, Math.PI * 2), '#131c27', 4.0, mau);
      _veIconSoDo(b.icon, r * 0.62, mau);
    });
    if (b.nhan) {
      chuPhim(b.nhan, cx, cy + r + 32, { size: 21, mau: '#ffffff' });
    }
    if (b.phu) {
      chuPhim(b.phu, cx, cy + r + 58, { size: 15, mau: '#b8c8d8' });
    }
    ctx.restore();
  }
  ctx.restore();
}

// ============================================================================
// 9 · NGÔN NGỮ ĐIỆN ẢNH TỐC ĐỘ CAO v3.0: CẬN MẶT · QUA VAI OTS · PUNCH-ZOOM · TỐC ĐỘ
// ============================================================================

// Đẩy máy giật nhanh (Punch-Zoom 0.16s) khi có biến cố, giật mình hoặc câu chốt
function camPunchZoom(t, t0 = 0, zTu = 1.04, zDen = 1.24, o = {}) {
  const dur = o.dur || 0.18;
  const cx = o.cx != null ? o.cx : 640;
  const cy = o.cy != null ? o.cy : 355;
  const u = clamp((t - t0) / Math.max(0.04, dur), 0, 1);
  const z = t < t0 ? zTu : lerp(zTu, zDen, E.outExpo(u)) + Math.max(0, t - t0 - dur) * (o.troi || 0.015);
  camera(z, cx, cy);
  if (o.rung) camRung(t, t0, o.rung, o.durRung || 0.24);
}

// Đường tốc độ truyện tranh (Speed Lines ở 4 rìa khung cho pha chạy gấp / tung đòn / sốc!)
function duongTocDo(t = 0, o = {}) {
  const so = o.so || 26;
  const mau = o.mau || 'rgba(255,255,255,0.24)';
  const tamX = o.cx != null ? o.cx : 640;
  const tamY = o.cy != null ? o.cy : 360;
  const rTrong = o.rTrong || 340;
  const buoc = Math.floor(t * 24); // đổi vị trí 24 lần/giây tạo cảm giác anime sống động
  ctx.save();
  screen();
  ctx.strokeStyle = mau;
  ctx.lineCap = 'round';
  for (let i = 0; i < so; i++) {
    const ang = (i / so) * Math.PI * 2 + ((buoc * 0.37 + i * 1.13) % 0.18);
    const r0 = rTrong + ((i * 53 + buoc * 29) % 140);
    const r1 = r0 + 240 + ((i * 31) % 180);
    ctx.lineWidth = 2.0 + (i % 3) * 1.6;
    ctx.beginPath();
    ctx.moveTo(tamX + Math.cos(ang) * r0, tamY + Math.sin(ang) * r0);
    ctx.lineTo(tamX + Math.cos(ang) * r1, tamY + Math.sin(ang) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

// Cận mặt biểu cảm lớn (Close-Up: đầu chiếm ~38-46% chiều cao khung, cắt ngang ngực!)
// Dùng ngay sau vẽ nền bối cảnh: canMatPHIM(DUC, { t, ben: 'trai', facing: 1, eyes: 'wide', nhip: [...] })
function canMatPHIM(vai, o = {}) {
  const s = o.s || 1.24;
  const x = o.x != null ? o.x : (o.ben === 'trai' ? 500 : (o.ben === 'phai' ? 780 : 640));
  const y = o.y != null ? o.y : 1015;
  // Tối nhẹ hậu cảnh phía sau để bật gương mặt rõ như xóa phông điện ảnh
  if (o.xoaPhong !== false) {
    ctx.save();
    ctx.fillStyle = `rgba(10,14,20,${o.doMoNen != null ? o.doMoNen : 0.24})`;
    ctx.fillRect(-260, -160, 1800, 1080);
    ctx.restore();
  }
  drawChar(PHIM(vai, Object.assign({ x, y, s, shadow: false }, o)));
  if (o.tocDo) duongTocDo(o.t || 0, typeof o.tocDo === 'object' ? o.tocDo : { cx: x, cy: 330 });
}

// Khung Qua Vai điện ảnh (Over-The-Shoulder / OTS — xóa cảm giác phẳng 2D trong đối thoại!)
// vaiTruoc: người tiền cảnh quay lưng (cắt mép khung, tối bóng cắt); vaiSau: người đối diện đang diễn
function quaVaiPHIM(vaiTruoc, vaiSau, o = {}) {
  const t = o.t || 0;
  const truocBenTrai = o.ben !== 'phai';
  const fSau = truocBenTrai ? -1 : 1;
  const xSau = o.xSau != null ? o.xSau : (truocBenTrai ? 790 : 490);
  const ySau = o.ySau != null ? o.ySau : 745;
  const sSau = o.sSau || 0.78;
  // 1. Vẽ nhân vật đối diện rõ nét ở trung/cận cảnh
  drawChar(PHIM(vaiSau, Object.assign({
    x: xSau, y: ySau, s: sSau, t, facing: fSau, look: 0.42,
  }, o.sau || {})));
  // 2. Vẽ nhân vật tiền cảnh quay lưng cắt mép khung (to ~1.7x, phủ tối nhẹ như bóng cắt OTS!)
  const xTruoc = o.xTruoc != null ? o.xTruoc : (truocBenTrai ? 205 : 1075);
  const yTruoc = o.yTruoc != null ? o.yTruoc : 1140;
  const sTruoc = o.sTruoc || 1.38;
  ctx.save();
  if (o.doMoTruoc != null) ctx.globalAlpha = o.doMoTruoc;
  drawChar(PHIM(vaiTruoc, Object.assign({
    x: xTruoc, y: yTruoc, s: sTruoc, t, facing: -fSau, back: true, shadow: false,
  }, o.truoc || {})));
  // Phủ tối chuyển sắc mềm ở rìa tiền cảnh (KHÔNG dùng fillRect cứng gây vệt cắt thẳng trên nền!)
  const gx0 = truocBenTrai ? -160 : 1440;
  const gx1 = truocBenTrai ? 520 : 760;
  const gOts = ctx.createLinearGradient(gx0, 0, gx1, 0);
  gOts.addColorStop(0, 'rgba(8,12,18,0.42)');
  gOts.addColorStop(0.58, 'rgba(8,12,18,0.18)');
  gOts.addColorStop(1, 'rgba(8,12,18,0)');
  ctx.fillStyle = gOts;
  ctx.fillRect(truocBenTrai ? -260 : 760, -160, 780, 1080);
  ctx.restore();
}

// Cận hành động có chuyển động thực (thay canhCanVat tĩnh — có trượt tay vào, rung cầm máy & vệt lóe!)
function canHanhDongTay(t, veHanhDongFn, o = {}) {
  const vao = E.outExpo(clamp(t / (o.durVao || 0.28), 0, 1));
  const rungX = Math.sin(t * 9.3) * (o.rung || 2.5);
  const rungY = Math.cos(t * 7.7) * (o.rung || 2.0);
  canhCanVat(t, (tt) => {
    ctx.save();
    ctx.translate((1 - vao) * (o.dxVao || 140) + rungX, (1 - vao) * (o.dyVao || 65) + rungY);
    if (veHanhDongFn) veHanhDongFn(tt, vao);
    ctx.restore();
  }, o);
}
