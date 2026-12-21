// ============================================================================
// CHUYỂN CẢNH & HIỆU ỨNG TRUYỆN KỂ (lớp riêng v2.0 — BỎ TUYỆT ĐỐI THẺ ĐEN CHUYỂN CẢNH)
// Nạp SAU vo/kieu.js và nhan-dang/*.js trong index.html:
//   <script src="../../../nang-cap/chuyen-canh.js"></script>
// Thay cho blackCard / theChuong màn đen: lồng thẳng mốc thời gian, địa điểm & chữ hiệu ứng
// vào ngay cảnh có bối cảnh thật.
// ============================================================================

// 1. Dải thẻ thời gian / địa điểm lồng thẳng vào cảnh mới (trượt êm vào, không dùng màn đen!)
//    Ví dụ: theDiaDiem(t, 'NGÀY 4 · MÁY BÁN HÀNG TỰ ĐỘNG', 'Sảnh tầng 1 · Thư viện')
function theDiaDiem(t, tieuDe, phuDe = '', o = {}) {
  const t0 = o.t0 == null ? 0.08 : o.t0;
  const vao = E.out(seg(t, t0, t0 + 0.34));
  const ra = o.anLuc ? (1 - E.inOut(seg(t, o.anLuc, o.anLuc + 0.32))) : 1;
  const a = vao * ra;
  if (a <= 0.01) return;
  const goc = o.goc || 'tren-trai';    // 'tren-trai' | 'duoi-trai' | 'tren-phai'
  const mauThanh = o.mau || '#c45242';
  const w = o.w || Math.max(360, Math.min(720, tieuDe.length * 19 + 76));
  const h = phuDe ? 88 : 56;
  const xBase = goc.includes('phai') ? (1236 - w) : 44;
  const yBase = goc.includes('duoi') ? (676 - h) : 36;
  const dx = (1 - vao) * (goc.includes('phai') ? 48 : -48);
  ctx.save();
  screen();
  ctx.globalAlpha = a;
  // thẻ bán trong suốt tối ấm viền mảnh + thanh màu nhấn bên trái
  shp(c => rrect(c, xBase + dx, yBase, w, h, 10), o.nen || 'rgba(28,26,24,0.82)', 2.4, 'rgba(240,234,216,0.35)');
  shp(c => rrect(c, xBase + dx, yBase, 10, h, 4), mauThanh, 0);
  // tiêu đề chính (phông đủ dấu Việt)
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

// 2. Chuyển cảnh mượt nhẹ (fade-in nhanh 0,16 s ở đầu cảnh mới, không đen kéo dài)
function chuyenCanhMo(t, dur = 0.16) {
  if (t >= dur) return;
  const a = 1 - E.out(clamp(t / dur, 0, 1));
  ctx.save();
  screen();
  ctx.fillStyle = `rgba(18,17,16,${(a * 0.55).toFixed(3)})`;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

// 3. Chữ hiệu ứng truyện tranh bật nảy ngay tại chỗ trong cảnh ('BỐP!', 'XOẸT...', 'TẮT!', 'RENG!')
function chuHieuUng(txt, x, y, t, t0 = 0, o = {}) {
  if (t < t0) return;
  const u = clamp((t - t0) / 0.18, 0, 1);
  const sc = u < 0.65 ? lerp(0.35, 1.18, u / 0.65) : lerp(1.18, 1.0, (u - 0.65) / 0.35);
  const mauNen = o.nen || '#ebd278', mauChu = o.mau || '#8f2f28';
  at(x, y, o.rot || -0.07, sc, () => {
    // 6 tia bung nhỏ quanh chữ khi vừa bật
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

// 4. Quầng sáng đèn mềm (đèn đường, đèn bàn, ánh nắng sớm)
function quangSang(x, y, r, mau = '240,210,130', a = 0.28) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${mau},${a})`);
  g.addColorStop(0.55, `rgba(${mau},${(a * 0.35).toFixed(3)})`);
  g.addColorStop(1, `rgba(${mau},0)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
}
