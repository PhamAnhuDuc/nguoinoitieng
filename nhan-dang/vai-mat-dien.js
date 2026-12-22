// ============================================================================
// 🔒 SỔ 6 NHÂN VẬT CHÍNH ĐÃ CHỐT THƯƠNG HIỆU KÊNH — BẢN CHUẨN v2.5 (22/12/2026)
// Series: "Thành phố mất điện 1 tháng" & các video cùng hệ nhân vật của kênh.
// QUY TẮC ĐỒNG NHẤT: KHÔNG tự ý đổi tông da, kiểu tóc, nét mặt cố định của 6 vai
// DUC · MINH · LAN · ONG_HAI · CUONG · HUNG giữa các tập. Chỉ đổi biểu cảm (eyes, mouth,
// brows), góc nhìn (facing, look, back) và tư thế tay/chân (arms, walk, chan).
// Lớp riêng của kênh (nhan-dang/), KHÔNG sửa vo/ hay may/.
// Nạp SAU vo/kieu.js, nhan-dang/net-mat.js, nhan-dang/chan-tay.js:
//   <script src="../../../nhan-dang/net-mat.js"></script>
//   <script src="../../../nhan-dang/chan-tay.js"></script>
//   <script src="../../../nhan-dang/vai-mat-dien.js"></script>
// Hồ sơ đầy đủ + ảnh chuẩn đối chiếu: nhan-dang/BO-NHAN-VAT-KENH.md
// ============================================================================

// Bảng tông da người Việt hiện đại (sáng hơn mặc định bộ gốc, giữ tông da vàng ấm cho 1 số vai)
const DA_VIET = {
  trangSang: ['#fbeee4', '#e5cfc0'],          // da trắng sáng hồng hào tự nhiên (không trắng bệch)
  trangNhe:  ['#f7e5d6', '#dfc6b2'],          // da sáng tự nhiên
  vangSang:  ['#f1d5ae', '#d5b58a'],          // da vàng sáng đặc trưng người Việt
  vangNgam:  ['#e3be92', '#c49d70'],          // da vàng ngăm nắng (người lớn tuổi / làm ngoài trời)
};

// Chân tay dày dáng GỌN, hiện đại (thon hơn mặc định 30/21 của chan-tay.js)
const CHI_GON = { dayTay: 24, dayCo: 16, dayDui: 25, dayCoChan: 17 };

// ============================================================================
// A · THƯ VIỆN KIỂU TÓC NGƯỜI VIỆT HIỆN ĐẠI (tương thích ND())
// ============================================================================

// 1. Tóc Undercut (đặt tên mdTocUndercut để KHÔNG đè tocUndercut trong nhan-dang/toc-vn.js)
// Đặt hairStyle: 'none', hair + hairHi cùng màu tối cho góc quay lưng (Bẫy 1).
function mdTocUndercut(o = {}) {
  const mau = o.mau || '#242322', sang = o.sang || ddSang(mau, 24);
  const fade = o.fade || '#8c847d';           // mảng cạo sát 2 bên thái dương
  return ndCo((K) => ndDau(K, (r) => {
    // lớp cạo sát (fade) ôm thái dương & sau gáy (xén trong vòng đầu)
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(-r * 1.05, r * 0.14);
        c.quadraticCurveTo(-r * 0.78, -r * 0.04, -r * 0.68, -r * 0.40);
        c.lineTo(-r * 1.08, -r * 0.50);
        c.closePath();
      }, fade, 0);
      shp(c => {
        c.moveTo(r * 0.96, -r * 0.14);
        c.quadraticCurveTo(r * 0.88, -r * 0.30, r * 0.82, -r * 0.42);
        c.lineTo(r * 1.06, -r * 0.42);
        c.closePath();
      }, fade, 0);
    });
    // khối tóc undercut cắt cao 2 bên, đỉnh vuốt chéo sang trước có lọn tóc sắc nét
    const duong = (c) => {
      c.moveTo(r * 0.90, -r * 0.36);                                                    // chân mái bên phải
      c.quadraticCurveTo(r * 0.68, -r * 0.44, r * 0.44, -r * 0.34);                     // lọn mái nhỏ rủ nhẹ
      c.lineTo(r * 0.30, -r * 0.48);                                                    // khe tách lọn mái
      c.quadraticCurveTo(-r * 0.08, -r * 0.42, -r * 0.72, -r * 0.30);                   // đường cạo cao thẳng gọn
      c.lineTo(-r * 0.95, -r * 0.42);                                                   // góc gáy undercut sắc
      c.bezierCurveTo(-r * 1.06, -r * 0.78, -r * 0.72, -r * 1.14, -r * 0.22, -r * 1.16);
      c.lineTo(-r * 0.04, -r * 1.24);                                                   // chỏm vuốt cao giữa đỉnh
      c.bezierCurveTo(r * 0.46, -r * 1.32, r * 0.94, -r * 1.06, r * 1.12, -r * 0.70);   // mái undercut vuốt vểnh gọn ra trước
      c.quadraticCurveTo(r * 0.98, -r * 0.58, r * 1.04, -r * 0.46);                     // chỏm lọn mái trước
      c.quadraticCurveTo(r * 0.98, -r * 0.38, r * 0.90, -r * 0.36);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(r * 0.14, -r * 1.02, r * 0.56, r * 0.18, sang, 0, -0.14);
      // 2 nét chải vuốt chéo rõ chất vuốt sáp undercut
      shp(c => { c.moveTo(-r * 0.54, -r * 0.68); c.quadraticCurveTo(r * 0.04, -r * 0.96, r * 0.72, -r * 0.76); }, null, 2.2, sang);
      shp(c => { c.moveTo(-r * 0.34, -r * 0.54); c.quadraticCurveTo(r * 0.16, -r * 0.74, r * 0.64, -r * 0.56); }, null, 2.0, sang);
    });
    shp(duong, null, 4.2);
  }), { caSau: false });
}

// 2. Tóc "trẻ trâu" / Mohican dựng gai cá tính (2 bên cạo trắng gọn, đỉnh dựng chỏm nhọn; quay lưng vẫn thấy mào gai!)
// Đặt hairStyle: 'none', hair + hairHi cho góc quay lưng. Có tùy chọn vệt highlight (lai).
function tocTreTrau(o = {}) {
  const mau = o.mau || '#202124', sang = o.sang || ddSang(mau, 22);
  const fade = o.fade || '#857f78';           // 2 bên cạo sát thoáng
  const lai = o.lai || null;                  // tùy chọn màu vệt gẩy lai (vd '#c89e4c')
  return ndCo((K) => ndDau(K, (r) => {
    if (K.ch.back) {
      // quay lưng: vẽ dải chỏm gai dựng nhô lên đỉnh đầu để vẫn nhận ra ngay kiểu tóc trẻ trâu!
      const mao = (c) => {
        c.moveTo(-r * 0.88, -r * 0.44);
        c.lineTo(-r * 1.08, -r * 0.72); c.lineTo(-r * 0.78, -r * 0.82);
        c.lineTo(-r * 0.82, -r * 1.18); c.lineTo(-r * 0.44, -r * 1.02);
        c.lineTo(-r * 0.24, -r * 1.38); c.lineTo(r * 0.06, -r * 1.12);
        c.lineTo(r * 0.38, -r * 1.34);  c.lineTo(r * 0.50, -r * 0.98);
        c.lineTo(r * 0.84, -r * 1.06);  c.lineTo(r * 0.84, -r * 0.52);
        c.quadraticCurveTo(0, -r * 0.74, -r * 0.88, -r * 0.44);
        c.closePath();
      };
      shp(mao, mau, 0);
      if (lai) clipped(mao, () => poly([[r * 0.18, -r * 0.62], [r * 0.38, -r * 1.34], [r * 0.50, -r * 0.98], [r * 0.40, -r * 0.62]], lai, 0));
      shp(mao, null, 4.0);
      return;
    }
    // 2 bên cạo fade thấp rất gọn
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(-r * 1.05, r * 0.12);
        c.quadraticCurveTo(-r * 0.80, -r * 0.06, -r * 0.74, -r * 0.38);
        c.lineTo(-r * 1.08, -r * 0.42);
        c.closePath();
      }, fade, 0);
    });
    // khối tóc Mohican dựng gai chĩa lên trời (hoàn toàn ở nửa trên đầu y < -0.28*r)
    const duong = (c) => {
      c.moveTo(r * 0.84, -r * 0.38);                                                    // chân mái trước
      c.quadraticCurveTo(r * 0.44, -r * 0.52, 0, -r * 0.46);
      c.quadraticCurveTo(-r * 0.44, -r * 0.42, -r * 0.84, -r * 0.22);
      c.lineTo(-r * 0.98, -r * 0.38);                                                   // gáy cắt cao
      c.lineTo(-r * 1.16, -r * 0.64); c.lineTo(-r * 0.86, -r * 0.74);                   // gai sau 1
      c.lineTo(-r * 0.96, -r * 1.10); c.lineTo(-r * 0.56, -r * 0.98);                   // gai sau 2
      c.lineTo(-r * 0.44, -r * 1.38); c.lineTo(-r * 0.10, -r * 1.12);                   // gai đỉnh cao nhất
      c.lineTo(r * 0.24, -r * 1.42);  c.lineTo(r * 0.44, -r * 1.06);                    // gai trước cao
      c.lineTo(r * 0.88, -r * 1.24);  c.lineTo(r * 0.86, -r * 0.84);                    // gai mái chĩa trước
      c.lineTo(r * 1.10, -r * 0.76);  c.lineTo(r * 0.84, -r * 0.38);                    // chóp mái trước
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(r * 0.02, -r * 1.02, r * 0.52, r * 0.18, sang, 0, -0.08);
      if (lai) {
        poly([[r * 0.08, -r * 0.50], [r * 0.24, -r * 1.42], [r * 0.44, -r * 1.06], [r * 0.34, -r * 0.50]], lai, 0);
        poly([[r * 0.58, -r * 0.48], [r * 0.88, -r * 1.24], [r * 0.86, -r * 0.84], [r * 0.72, -r * 0.44]], lai, 0);
      }
    });
    shp(duong, null, 4.2);
  }), { caSau: true });
}

// 2b. Tóc Khá Bảnh (đầu moi / mullet Việt Nam: mái bằng đầu nấm trên trán + 2 bên cạo sát + đuôi gáy dài tỉa lọn)
// Đặt hairStyle: 'none', hair + hairHi cùng màu tối. Hiển thị đuôi mullet ở CẢ mặt trước lẫn quay lưng (back: true).
function tocKhaBanh(o = {}) {
  const mau = o.mau || '#1f2023', sang = o.sang || ddSang(mau, 22), toi = o.toi || ddSang(mau, -10);
  const fade = o.fade || '#918a82';           // 2 bên thái dương cạo sát thoáng
  return ndCo((K) => ndDau(K, (r) => {
    if (K.ch.back) {
      // quay lưng: đuôi tóc mullet dài tỉa 4 lọn rủ xuống kín sau gáy
      const duoiSau = (c) => {
        c.moveTo(-r * 1.00, r * 0.16);
        c.bezierCurveTo(-r * 1.20, r * 0.54, -r * 1.24, r * 0.96, -r * 1.14, r * 1.26);
        c.lineTo(-r * 0.90, r * 1.08);
        c.lineTo(-r * 0.72, r * 1.38);                                                  // lọn dài 1
        c.lineTo(-r * 0.44, r * 1.12);
        c.lineTo(-r * 0.22, r * 1.36);                                                  // lọn dài 2
        c.lineTo(r * 0.02, r * 1.10);
        c.lineTo(r * 0.24, r * 1.24);                                                   // lọn phải
        c.quadraticCurveTo(r * 0.30, r * 0.76, r * 0.12, r * 0.22);
        c.quadraticCurveTo(-r * 0.44, r * 0.36, -r * 1.00, r * 0.16);
        c.closePath();
      };
      shp(duoiSau, mau, 0);
      clipped(duoiSau, () => {
        shp(c => { c.moveTo(-r * 0.70, r * 0.34); c.quadraticCurveTo(-r * 0.78, r * 0.80, -r * 0.72, r * 1.20); }, null, 2.2, sang);
        shp(c => { c.moveTo(-r * 0.24, r * 0.36); c.quadraticCurveTo(-r * 0.26, r * 0.80, -r * 0.22, r * 1.20); }, null, 2.2, sang);
      });
      shp(duoiSau, null, 4.0);
      return;
    }
    // 1) Đuôi tóc mullet (bờm ngựa) rủ dài phía sau gáy/cổ, bám sát mép ngoài đầu để không che mặt
    const duoi = (c) => {
      c.moveTo(-r * 0.98, -r * 0.08);
      c.quadraticCurveTo(-r * 1.22, r * 0.36, -r * 1.26, r * 0.92);
      c.lineTo(-r * 1.28, r * 1.18);                                                    // lọn ngoài vểnh nhẹ
      c.lineTo(-r * 1.04, r * 1.02);
      c.lineTo(-r * 0.92, r * 1.34);                                                    // lọn giữa dài nhất
      c.lineTo(-r * 0.72, r * 1.08);
      c.lineTo(-r * 0.52, r * 1.24);                                                    // lọn trong sau cổ
      c.quadraticCurveTo(-r * 0.48, r * 0.96, -r * 0.60, r * 0.80);                     // ôm mép ngoài hàm/gáy
      c.quadraticCurveTo(-r * 0.84, r * 0.56, -r * 0.98, r * 0.08);
      c.closePath();
    };
    shp(duoi, toi, 0);
    clipped(duoi, () => {
      shp(c => { c.moveTo(-r * 1.06, r * 0.30); c.quadraticCurveTo(-r * 1.04, r * 0.76, -r * 0.92, r * 1.20); }, null, 2.0, sang);
    });
    shp(duoi, null, 4.0);

    // 2) Hai bên mai cạo trắng gọn gàng (đặc trưng đầu moi)
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(-r * 1.04, r * 0.14);
        c.quadraticCurveTo(-r * 0.76, -r * 0.02, -r * 0.68, -r * 0.32);
        c.lineTo(-r * 1.06, -r * 0.38);
        c.closePath();
      }, fade, 0);
      shp(c => {
        c.moveTo(r * 0.96, -r * 0.10);
        c.quadraticCurveTo(r * 0.88, -r * 0.24, r * 0.82, -r * 0.34);
        c.lineTo(r * 1.06, -r * 0.34);
        c.closePath();
      }, fade, 0);
    });

    // 3) Phần mái bằng đầu nấm phủ gọn phía trên trán (cắt cao trên lông mày, 2 khía tỉa tự nhiên)
    const mai = (c) => {
      c.moveTo(r * 0.98, -r * 0.26);                                                    // góc mái phải
      c.lineTo(r * 0.56, -r * 0.28);
      c.lineTo(r * 0.48, -r * 0.36);                                                    // khía tỉa nhỏ 1
      c.lineTo(r * 0.38, -r * 0.28);
      c.lineTo(-r * 0.12, -r * 0.27);
      c.lineTo(-r * 0.20, -r * 0.35);                                                   // khía tỉa nhỏ 2
      c.lineTo(-r * 0.30, -r * 0.27);
      c.quadraticCurveTo(-r * 0.66, -r * 0.26, -r * 0.98, -r * 0.18);                   // mép mái gọn trên tai
      c.lineTo(-r * 1.06, -r * 0.26);
      c.bezierCurveTo(-r * 1.16, -r * 0.78, -r * 0.70, -r * 1.18, 0, -r * 1.18);        // vòm đầu nấm tròn đều
      c.bezierCurveTo(r * 0.72, -r * 1.18, r * 1.14, -r * 0.76, r * 1.04, -r * 0.32);
      c.closePath();
    };
    shp(mai, mau, 0);
    clipped(mai, () => {
      ell(0, -r * 0.96, r * 0.60, r * 0.20, sang, 0, -0.06);
      // 2 nét rẽ sợi nhẹ trên mái
      shp(c => { c.moveTo(r * 0.44, -r * 0.72); c.quadraticCurveTo(r * 0.48, -r * 0.50, r * 0.48, -r * 0.34); }, null, 2.0, sang);
      shp(c => { c.moveTo(-r * 0.16, -r * 0.74); c.quadraticCurveTo(-r * 0.18, -r * 0.52, -r * 0.20, -r * 0.34); }, null, 2.0, sang);
    });
    shp(mai, null, 4.2);
  }), { caSau: true });
}

// 3. Tóc Side Part 7/3 hiện đại gọn gàng (đặt tên mdTocSidePart để KHÔNG đè tocSidePart trong toc-vn.js)
function mdTocSidePart(o = {}) {
  const mau = o.mau || '#242322', sang = o.sang || ddSang(mau, 18);
  return ndCo((K) => ndDau(K, (r) => {
    const duong = (c) => {
      c.moveTo(r * 0.98, -r * 0.14);                                                    // mai trước
      c.quadraticCurveTo(r * 0.82, -r * 0.34, r * 0.46, -r * 0.36);                     // phần mái lớn (7)
      c.lineTo(r * 0.34, -r * 0.54);                                                    // khe rẽ ngôi 7/3 rõ
      c.quadraticCurveTo(r * 0.02, -r * 0.38, -r * 0.52, -r * 0.34);                    // phần mái nhỏ (3)
      c.quadraticCurveTo(-r * 0.84, -r * 0.22, -r * 1.00, r * 0.10);                    // sau gáy gọn
      c.bezierCurveTo(-r * 1.12, -r * 0.62, -r * 0.66, -r * 1.14, 0, -r * 1.16);
      c.bezierCurveTo(r * 0.68, -r * 1.16, r * 1.10, -r * 0.68, r * 0.98, -r * 0.14);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(-r * 0.06, -r * 0.94, r * 0.58, r * 0.20, sang, 0, 0.08);
      // vạch rẽ ngôi mảnh
      shp(c => { c.moveTo(r * 0.34, -r * 0.54); c.quadraticCurveTo(r * 0.26, -r * 0.86, r * 0.08, -r * 1.08); }, null, 2.2, sang);
    });
    shp(duong, null, 4.2);
  }), { caSau: false });
}

// 4. Tóc nữ mái bay gọn + đuôi ngựa cao hiện đại (chải gọn thanh lịch, vẽ cả quay lưng)
function tocNuHienDai(o = {}) {
  const mau = o.mau || '#2b2421', sang = o.sang || ddSang(mau, 18), day = o.day || '#4d7c8a';
  return ndCo((K) => ndDau(K, (r) => {
    // đuôi ngựa buộc cao nhẹ phía sau gáy (vẽ cả mặt trước lẫn quay lưng)
    at(-r * 0.95, -r * 0.32, 0, 1, () => {
      shp(c => {
        c.moveTo(0, 0);
        c.bezierCurveTo(-r * 0.40, -r * 0.02, -r * 0.56, r * 0.44, -r * 0.34, r * 0.94);
        c.bezierCurveTo(-r * 0.20, r * 0.62, -r * 0.10, r * 0.34, 0, 0);
        c.closePath();
      }, mau, 3.4);
      ell(-r * 0.02, 0, r * 0.11, r * 0.13, day, 2.4);                                  // dây buộc tóc tông áo
    });
    if (K.ch.back) return;
    // mái bay rẽ mềm 2 bên trán
    const duong = (c) => {
      c.moveTo(r * 1.00, r * 0.06);                                                     // lọn tóc mai bên phải ôm má
      c.quadraticCurveTo(r * 0.90, -r * 0.32, r * 0.46, -r * 0.46);                     // vòm mái bay phải
      c.lineTo(r * 0.22, -r * 0.56);                                                    // rẽ mái giữa nhẹ
      c.quadraticCurveTo(-r * 0.34, -r * 0.44, -r * 0.84, -r * 0.14);                   // mái bay trái
      c.quadraticCurveTo(-r * 0.94, r * 0.04, -r * 1.02, r * 0.16);
      c.bezierCurveTo(-r * 1.14, -r * 0.58, -r * 0.66, -r * 1.15, 0, -r * 1.15);
      c.bezierCurveTo(r * 0.68, -r * 1.15, r * 1.12, -r * 0.62, r * 1.00, r * 0.06);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => ell(0, -r * 0.94, r * 0.58, r * 0.20, sang, 0, 0.08));
    shp(duong, null, 4.2);
  }), { caSau: true });
}

// ============================================================================
// B · TRANG PHỤC GỌN GÀNG HIỆN ĐẠI CHUẨN NGƯỜI VIỆT (tương thích ND())
// ============================================================================

// 1. Áo khoác jacket nhẹ mở khóa trên áo thun trắng + túi đeo chéo tối giản (trai văn phòng/tech VN)
function aoJacketTuiCheo(o = {}) {
  const aoTrong = o.trong || '#f5f4f0', day = o.day || '#2a2d32', khoa = o.khoa || '#b8b2a6';
  const mauKhoac = o.mau || '#c4b8a6', toi = ddSang(mauKhoac, -20);
  return ndCo((K) => {
    const top = NV_T.top, bot = NV_T.bot, f = K.f, sx = (6 + 18 * K.lk) * f;
    if (K.ch.back) {
      // quay lưng: túi đeo chéo nhỏ gọn vắt chéo lưng (rất chuẩn thanh niên Việt)
      clipped(nvTorsoPath, () => {
        line([[-58, top + 6], [66, bot - 30]], 14, OL);
        line([[-58, top + 6], [66, bot - 30]], 9, day);
      });
      at(4 * f, top + 126, -0.32 * f, 1, () => {
        shp(c => rrect(c, -46, -34, 92, 68, 14), day, 3.0);
        line([[-34, -10], [34, -10]], 2.4, '#6e737c');                                  // khóa kéo túi chéo
      });
      return;
    }
    // mặt trước: dải áo thun trắng gọn giữa ngực + 2 đường khóa jacket mở
    clipped(nvTorsoPath, () => {
      poly([[sx - 28, top - 6], [sx + 28, top - 6], [sx + 22, bot + 14], [sx - 22, bot + 14]], aoTrong, 2.4);
      // cổ tròn áo thun bên trong
      shp(c => { c.moveTo(sx - 24, top - 2); c.quadraticCurveTo(sx, top + 20, sx + 24, top - 2); }, null, 2.4);
      // 2 nẹp khóa jacket gọn 2 bên
      [-1, 1].forEach(s => line([[sx + s * 24, top + 6], [sx + s * 19, bot + 10]], 2.2, toi));
      // dây túi đeo chéo vắt từ vai sang hông đối diện
      const xA = sx - 44 * f, xB = sx + 64 * f;
      line([[xA, top + 4], [xB, bot - 28]], 14, OL);
      line([[xA, top + 4], [xB, bot - 28]], 9, day);
      // khóa kim loại nhỏ trên dây đeo chéo
      shp(c => rrect(c, (xA + xB) / 2 - 9, top + 104, 18, 12, 3), khoa, 2.0);
    });
    shp(nvTorsoPath, null, 4.7);
  }, { caSau: true, thanNguoi: true });
}

// 2. Ống nghe y tế thanh mảnh + thẻ bác sĩ gọn (cho BS. Lan dáng blouse hiện đại)
function ongNgheGon(o = {}) {
  const day = o.day || '#2d3b44', kim = o.kim || '#d4dce0', vien = ddSang(kim, -35);
  return ndCo((K) => {
    const top = NV_T.top, f = K.f, sx = (6 + 18 * K.lk) * f;
    if (K.ch.back) {
      shp(c => { c.moveTo(-36, top + 2); c.quadraticCurveTo(0, top + 22, 36, top + 2); }, null, 7.6, OL);
      shp(c => { c.moveTo(-36, top + 2); c.quadraticCurveTo(0, top + 22, 36, top + 2); }, null, 4.0, day);
      return;
    }
    const veDay = (fn) => { shp(fn, null, 7.6, OL); shp(fn, null, 4.0, day); };
    veDay(c => { c.moveTo(sx - 30, top + 2); c.bezierCurveTo(sx - 48, top + 52, sx - 50, top + 114, sx - 38, top + 150); });
    veDay(c => { c.moveTo(sx + 30, top + 2); c.bezierCurveTo(sx + 48, top + 48, sx + 48, top + 104, sx + 38, top + 136); });
    ell(sx - 38, top + 156, 12, 12, vien, 2.4);
    ell(sx - 38, top + 156, 7, 7, kim, 1.6);
    shp(c => { c.moveTo(sx + 38, top + 136); c.lineTo(sx + 30, top + 154); c.moveTo(sx + 38, top + 136); c.lineTo(sx + 46, top + 154); }, null, 3.2, kim);
    ell(sx + 29, top + 156, 3.8, 3.8, OL);
    ell(sx + 47, top + 156, 3.8, 3.8, OL);
    // bảng tên y tế nhỏ bên ngực
    shp(c => rrect(c, sx + 14 * f - 16, top + 74, 32, 16, 3), '#e6f0f2', 2.0);
    line([[sx + 14 * f - 10, top + 82], [sx + 14 * f + 10, top + 82]], 2.0, '#4d7c8a');
  }, { caSau: true, thanNguoi: true });
}

// 3. Sơ mi kỹ sư điện Việt Nam gọn gàng (túi ngực cài 2 bút + dải phản quang vai mảnh + thắt lưng da)
function aoSoMiKySu(o = {}) {
  const tui = o.tui || '#93aec4', phanQuang = o.phanQuang || '#e6dfd0', lung = o.lung || '#3b332b';
  return ndCo((K) => {
    const top = NV_T.top, bot = NV_T.bot, f = K.f, sx = (6 + 18 * K.lk) * f;
    clipped(nvTorsoPath, () => {
      if (K.ch.back) {
        line([[-88, top + 58], [88, top + 58]], 5.5, phanQuang);
        line([[-88, top + 58], [88, top + 58]], 1.6, OL);
        nenRect(lung, -110, bot - 12, 110, bot + 14);
        line([[-110, bot - 12], [110, bot - 12]], 2.2, OL);
        return;
      }
      // dải thắt lưng da gọn sát gấu áo sơ-vin + khóa kim loại
      nenRect(lung, -110, bot - 12, 110, bot + 14);
      line([[-110, bot - 12], [110, bot - 12]], 2.2, OL);
      shp(c => rrect(c, sx - 12, bot - 11, 24, 16, 3), '#c9b27c', 2.0);
      // túi ngực nhỏ gọn + 2 cây bút kỹ thuật (đặc trưng kỹ sư điện VN)
      const tx = sx + 34 * f - 17;
      shp(c => rrect(c, tx, top + 66, 34, 36, 4), tui, 2.2);
      line([[tx, top + 76], [tx + 34, top + 76]], 1.8);
      line([[tx + 10, top + 52], [tx + 10, top + 66]], 3.2, '#283852');                 // bút xanh
      line([[tx + 22, top + 54], [tx + 22, top + 66]], 3.2, '#a83c36');                 // bút đỏ
    });
    shp(nvTorsoPath, null, 4.7);
  }, { caSau: true, thanNguoi: true });
}

// 4. Áo khoác gió thể thao hiện đại gọn gàng (vibe shipper công nghệ / Gen Z VN — xanh lá đậm phối trắng)
function aoKhoacTheThao(o = {}) {
  const mau = o.mau || '#3c6e57', toi = ddSang(mau, -22), soc = o.soc || '#eff2ef';
  const trong = o.trong || '#26292e';
  return ndCo((K) => {
    const top = NV_T.top, bot = NV_T.bot, f = K.f, sx = (6 + 18 * K.lk) * f;
    clipped(nvTorsoPath, () => {
      // mảng phối vai hiện đại (2 tông thể thao)
      nenRect(toi, -110, top - 12, 110, top + 66);
      line([[-110, top + 66], [110, top + 66]], 6.0, soc);                              // đường viền trắng mảnh sắc nét
      line([[-110, top + 66], [110, top + 66]], 1.8, OL);
      if (K.ch.back) return;
      // cổ chữ V gọn lộ áo thun đen trong + khóa kéo mảnh
      poly([[sx - 20, top - 6], [sx + 20, top - 6], [sx, top + 46]], trong, 2.2);
      line([[sx, top + 46], [sx, bot + 10]], 2.4, '#1f2326');
      // 2 túi khóa chéo gọn bên hông
      [-1, 1].forEach(s => line([[sx + s * 36, bot - 68], [sx + s * 54, bot - 34]], 2.4, '#1f2326'));
    });
    shp(nvTorsoPath, null, 4.7);
  }, { caSau: true, thanNguoi: true });
}

// 5. Áo Polo hiện đại gọn gàng (cổ bẻ viền trắng thanh lịch + 2 nút, chuẩn doanh nhân/chủ tiệm VN)
function aoPoloHienDai(o = {}) {
  const vien = o.vien || '#ebe8e0', toi = o.toi || '#20293d', co = o.co || '#3f4c6b';
  return ndCo((K) => {
    const top = NV_T.top, f = K.f, sx = (6 + 18 * K.lk) * f;
    if (K.ch.back) {
      shp(c => { c.moveTo(-34, top + 2); c.quadraticCurveTo(0, top + 16, 34, top + 2); }, null, 4.2, vien);
      return;
    }
    // 2 lá cổ polo sắc nét nằm dưới cằm + viền trắng thanh lịch + 2 nút sáng
    [-1, 1].forEach(s => {
      poly([[sx, top + 16], [sx + s * 34, top + 4], [sx + s * 28, top + 30]], co, 2.4);
      line([[sx + s * 2, top + 16], [sx + s * 26, top + 28]], 2.4, vien);
    });
    line([[sx, top + 16], [sx, top + 76]], 2.6, toi);
    [top + 38, top + 58].forEach(y => ell(sx + 7, y, 2.8, 2.8, vien, 1.4));
  }, { caSau: true, thanNguoi: true });
}

// ============================================================================
// C · ĐẠO CỤ CẦM TAY SINH TỒN (dùng trong arms: [{ ..., hold: () => doDenPin() }])
// ============================================================================

function doDenPin(bat = true) {
  at(8, 0, -0.25, 1, () => {
    if (bat) {
      ctx.save(); ctx.fillStyle = 'rgba(242, 212, 122, 0.28)';
      ctx.beginPath(); ctx.moveTo(42, -16); ctx.lineTo(190, -78); ctx.lineTo(190, 56); ctx.lineTo(42, 16); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    shp(c => rrect(c, -26, -11, 56, 22, 5), '#3a3e44', 2.8);
    poly([[26, -15], [44, -20], [44, 20], [26, 15]], '#585e66', 2.8);
    shp(c => rrect(c, 42, -16, 6, 32, 2), bat ? '#f2d984' : '#9aa4ad', 2.0);
    ell(0, -11, 5, 3, '#c4423b', 1.8);
  });
}

function doHopYTe() {
  at(0, 26, 0, 1, () => {
    shp(c => rrect(c, -16, -34, 32, 14, 6), null, 3.6);
    shp(c => rrect(c, -40, -24, 80, 56, 8), '#f0ede6', 3.0);
    shp(c => rrect(c, -7, -11, 14, 30, 2), '#b8423a', 1.8);
    shp(c => rrect(c, -15, -3, 30, 14, 2), '#b8423a', 1.8);
  });
}

function doCoLe() {
  at(4, -6, -0.55, 1, () => {
    shp(c => rrect(c, -12, -52, 24, 88, 6), '#8f969e', 2.8);
    shp(c => {
      c.arc(0, -56, 22, 0.35 * Math.PI, 2.15 * Math.PI);
      c.lineTo(8, -68); c.lineTo(-8, -68); c.closePath();
    }, '#a6adb5', 2.8);
    ell(0, 28, 12, 12, '#a6adb5', 2.6);
    ell(0, 28, 5, 5, '#4c5056', 1.8);
  });
}

function doBinhNuoc() {
  at(4, 6, 0.12, 1, () => {
    shp(c => rrect(c, -18, -32, 36, 64, 10), '#4f7a8a', 2.8);
    shp(c => rrect(c, -11, -44, 22, 14, 4), '#2a2d30', 2.6);
    line([[-16, -8], [16, -8]], 2.2, '#8fb4c2');
    line([[-16, 12], [16, 12]], 2.2, '#8fb4c2');
  });
}

function doSoTay() {
  at(6, -4, -0.18, 1, () => {
    shp(c => rrect(c, -26, -34, 52, 68, 5), '#6e4e35', 2.8);
    shp(c => rrect(c, -20, -28, 42, 56, 3), '#e6dec8', 2.0);
    [-14, -4, 6, 16].forEach(y => line([[-12, y], [14, y]], 2.0, '#7a7365'));
  });
}

// ============================================================================
// D · 5 NHÂN VẬT CHÍNH — SERIES "THÀNH PHỐ MẤT ĐIỆN 1 THÁNG"
// ============================================================================

// --- 1. TRẦN MINH (28 tuổi · Nhân viên văn phòng → Người dẫn dắt) ---
// Tông da: Trắng sáng hiện đại (DA_VIET.trangSang).
// 3 dấu nhận ra (N1): tóc Undercut hiện đại (fade 2 bên) · kính gọng vuông mảnh · áo jacket be mở khóa + áo thun trắng + túi đeo chéo đen.
// Nét tuổi 28 (N2): bọng mắt nhẹ thiếu ngủ, gương mặt trẻ gọn.
// Nguồn (N6): Nhân vật hư cấu nguyên bản cho series "Thành phố mất điện 1 tháng" (tạo hình trung tính N4).
const JACKET_BE = ['#c4b8a6', '#a89c8a', '#d6ccbc'];
const MINH = {
  skinC: DA_VIET.trangSang,
  cloth: JACKET_BE,
  outfit: 'tron',                                       // nền thân trơn sạch để aoJacketTuiCheo vẽ gọn
  hairStyle: 'none',
  glasses: false,                                       // Bẫy 3: tắt kính bộ gốc
  quan: '#363b42', giay: '#e6e4de',                     // quần tây xám đậm · sneaker trắng kem hiện đại
  chiDay: CHI_GON,
  hair: '#242322', hairHi: '#3d3b39',                   // Bẫy 1: tóc đen khi quay lưng
  matToc: ND(
    mdTocUndercut({ mau: '#242322', fade: '#8c837c' }),
    tuiMat({ dam: 1.0 }),
    kinhDay('vuong', { rong: 0.39, cao: 0.25, bo: 6, dam: 2.9, mau: '#262422' })
  ),
  macDinhPhim: { do: 'jacket', mauAo: '#c4b8a6', mauTrong: '#f5f4f0', mauQuan: '#363b42', mauGiay: '#e6e4de', tuiCheo: true },
  after: ND(
    mdTocUndercut({ mau: '#242322', fade: '#8c837c' }),
    tuiMat({ dam: 1.0 }),
    kinhDay('vuong', { rong: 0.39, cao: 0.25, bo: 6, dam: 2.9, mau: '#262422' }),
    aoJacketTuiCheo({ mau: '#c4b8a6', trong: '#f5f4f0', day: '#2a2d32' })
  ),
};

// --- 2. BÁC SĨ NGUYỄN LAN (34 tuổi · Bác sĩ cấp cứu / Trụ cột y tế) ---
// Tông da: Trắng sáng (DA_VIET.trangSang).
// 3 dấu nhận ra (N1): tóc nữ mái bay buộc đuôi ngựa · áo blouse trắng ngà dáng gọn + áo xanh mint · ống nghe thanh mảnh + bảng tên.
// Nét tuổi 34 (N2): 1 vết chân chim nhẹ + bọng mắt mỏng.
// Nguồn (N6): Nhân vật hư cấu nguyên bản cho series "Thành phố mất điện 1 tháng" (tạo hình trung tính N4).
const BLOUSE_TRANG = ['#efede7', '#d8d5cd', '#f8f7f3'];
const LAN = {
  skinC: DA_VIET.trangSang,
  cloth: BLOUSE_TRANG,
  outfit: 'suit',
  tie: false,
  shirt: '#5a949e',                                     // áo y tế xanh mint hiện đại bên trong
  hairStyle: 'none',
  glasses: false,
  quan: '#364d59', giay: '#e6e3db',                     // quần tây xanh than · sneaker trắng kem gọn gàng
  chiDay: CHI_GON,
  hair: '#2b2421', hairHi: '#423934',                   // Bẫy 1: tóc nâu đen khi quay lưng
  matToc: ND(
    tocNuHienDai({ mau: '#2b2421', day: '#5a949e' }),
    chanChim(1),
    tuiMat({ dam: 0.9 })
  ),
  macDinhPhim: { do: 'blouse', mauAo: '#efede7', mauTrong: '#5a949e', mauQuan: '#364d59', mauGiay: '#e6e3db' },
  after: ND(
    tocNuHienDai({ mau: '#2b2421', day: '#5a949e' }),
    chanChim(1),
    tuiMat({ dam: 0.9 }),
    ongNgheGon({ day: '#2d3b44', kim: '#d4dce0' })
  ),
};

// --- 3. ÔNG HAI (62 tuổi · Cựu kỹ sư điện / Bộ não kỹ thuật) ---
// Tông da: Vàng ngăm nắng tự nhiên người Việt (DA_VIET.vangNgam — giữ nét da vàng ấm).
// 3 dấu nhận ra (N1): tóc bạc chải gọn trán cao · kính tròn + ria mép bạc · sơ mi xanh dương nhạt gọn gàng cài 2 bút kỹ thuật + thắt lưng da.
// Nét tuổi 62 (N2): 3 nếp nhăn trán rõ + chân chim + rãnh mũi-má.
// Nguồn (N6): Nhân vật hư cấu nguyên bản cho series "Thành phố mất điện 1 tháng" (tạo hình trung tính N4).
const ONG_HAI = {
  skinC: DA_VIET.vangNgam,
  cloth: CLOTH.sky,
  outfit: 'shirt',
  hairStyle: 'none',
  glasses: false,                                       // Bẫy 3: tắt kính bộ gốc
  stache: true, stacheCol: '#9a968e',
  quan: '#4b463f', giay: '#2a241f',                     // quần kaki xám nâu · giày da tối
  bo: '#dce7f0',                                        // cổ tay sơ mi sáng gọn
  chiDay: CHI_GON,
  hair: '#a6a29a', hairHi: '#bfbbb3',                   // Bẫy 1: tóc bạc khi quay lưng
  matToc: ND(
    tocVuotNguoc({ mau: '#a6a29a', hoi: 0.46, phong: 0.94 }),
    nhanTran(3, { y0: -0.35, buoc: 0.11, w: 0.27 }),
    chanChim(2),
    ranhMuiMa({ dam: 1.9 }),
    kinhDay('tron', { rong: 0.36, cao: 0.26, mau: '#3a322a', dam: 3.0 })
  ),
  macDinhPhim: { do: 'soMi', mauAo: '#9fc0d9', mauQuan: '#4b463f', mauGiay: '#2a241f' },
  after: ND(
    tocVuotNguoc({ mau: '#a6a29a', hoi: 0.46, phong: 0.94 }),
    nhanTran(3, { y0: -0.35, buoc: 0.11, w: 0.27 }),    // Bẫy 4: trán cao thoáng, không đè tóc
    chanChim(2),
    ranhMuiMa({ dam: 1.9 }),
    kinhDay('tron', { rong: 0.36, cao: 0.26, mau: '#3a322a', dam: 3.0 }),
    aoSoMiKySu({ tui: '#93aec4' })
  ),
};

// --- 4. PHẠM CƯỜNG (21 tuổi · Sinh viên & Shipper công nghệ / Trinh sát nhanh nhẹn) ---
// Tông da: Trắng sáng (DA_VIET.trangNhe).
// 3 dấu nhận ra (N1): kiểu tóc Khá Bảnh (đầu moi / mullet mái bằng + đuôi gáy dài tỉa lọn) · áo khoác gió thể thao xanh công nghệ phối viền trắng gọn · quần jogger đen + sneaker trắng.
// Nét tuổi 21 (N2): trẻ nhất nhóm, không nếp nhăn, lông mày gọn sắc nét.
// Nguồn (N6): Nhân vật hư cấu nguyên bản cho series "Thành phố mất điện 1 tháng" (tạo hình trung tính N4).
const AO_SHIPPER = ['#3c6e57', '#2d5744', '#50856c'];
const CUONG = {
  skinC: DA_VIET.trangNhe,
  cloth: AO_SHIPPER,
  outfit: 'tron',
  hairStyle: 'none',
  glasses: false,
  quan: '#2b2e34', giay: '#ebeae4',                     // quần jogger đen than · sneaker trắng hiện đại
  chiDay: CHI_GON,
  hair: '#1f2023', hairHi: '#383a40',                   // Bẫy 1: tóc đen khi quay lưng
  matToc: ND(
    mayRam({ dam: 3.8, mau: '#1f2023' }),
    tocKhaBanh({ mau: '#1f2023', fade: '#918a82' })
  ),
  macDinhPhim: { do: 'hoodie', mauAo: '#3c6e57', mauQuan: '#2b2e34', mauGiay: '#ebeae4' },
  after: ND(
    aoKhoacTheThao({ mau: '#3c6e57', soc: '#eff2ef' }),
    mayRam({ dam: 3.8, mau: '#1f2023' }),
    tocKhaBanh({ mau: '#1f2023', fade: '#918a82' })
  ),
};
const LINH = CUONG; // alias tương thích ngược cho các dự án cũ trong _lam/

// --- 5. ĐỖ HÙNG (43 tuổi · Chủ tiệm tạp hóa / Đối trọng thực dụng) ---
// Tông da: Vàng sáng người Việt (DA_VIET.vangSang — giữ nét da vàng tự nhiên).
// 3 dấu nhận ra (N1): tóc Side Part 7/3 chải gọn · áo polo xanh than cổ bẻ viền trắng hiện đại · râu cằm ngắn + quai hàm vuông + mày rậm.
// Nét tuổi 43 (N2): rãnh mũi-má + 1 chân chim + quai hàm vuông (không dùng nhanTran vì mái 7/3 phủ trán, đúng Bẫy 4).
// Nguồn (N6): Nhân vật hư cấu nguyên bản cho series "Thành phố mất điện 1 tháng" (tạo hình trung tính N4).
const HUNG = {
  skinC: DA_VIET.vangSang,
  cloth: CLOTH.navy,
  outfit: 'tron',
  hairStyle: 'none',
  glasses: false,
  quan: '#524b42', giay: '#2e2620',                     // quần kaki nâu sáng · giày lười nâu sẫm (tách bậc rõ)
  chiDay: CHI_GON,
  hair: '#242322', hairHi: '#3b3a38',                   // Bẫy 1: tóc đen khi quay lưng
  matToc: ND(
    mdTocSidePart({ mau: '#242322' }),
    mayRam({ dam: 4.8, mau: '#242322' }),
    chanChim(1),
    ranhMuiMa({ dam: 1.7 }),
    hamVuong({ do: 0.85 }),
    rauCam({ mau: '#2c2927' })
  ),
  macDinhPhim: { do: 'polo', mauAo: '#2a3752', mauQuan: '#524b42', mauGiay: '#2e2620' },
  after: ND(
    mdTocSidePart({ mau: '#242322' }),
    mayRam({ dam: 4.8, mau: '#242322' }),
    chanChim(1),
    ranhMuiMa({ dam: 1.7 }),
    hamVuong({ do: 0.85 }),
    rauCam({ mau: '#2c2927' }),
    aoPoloHienDai({ vien: '#ebe8e0', toi: '#20293d' })
  ),
};

// --- 6. NHÂN VẬT CHỦ KÊNH — ĐỨC (`DUC` / alias `CHU_KENH`, ĐÃ CHỐT THEO ẢNH GỐC) ---
// Tông da: Sáng vàng hồng ấm tự nhiên (['#f5d7b8', '#dab693']).
// 3 dấu nhận ra (N1):
//   1. Tóc đen cắt ngắn ôm gọn hai bên thái dương, trán cao thoáng rộng + 1 lọn mái mảnh rẽ nhẹ.
//   2. Khuôn mặt tròn phúc hậu không kính, bọng mắt cười hiền + lông mày ngang mảnh + chòm râu cằm lún phún chấm mềm.
//   3. Trang phục mặc định: Áo HOODIE hiện đại (xanh dương #2378c8, có dây rút + túi bụng + mũ sau gáy; dễ đổi màu theo tập).
// Nguồn (N6): Dựng theo ảnh chân dung do chủ kênh cung cấp trực tiếp.
function tocNganTranCao(o = {}) {
  const mau = o.mau || '#18191c';
  const sang = o.sang || '#32353b';
  return ndCo((K) => ndDau(K, (r) => {
    if (K.ch.back) {
      const sau = (c) => {
        c.arc(0, 0, r * 1.02, Math.PI * 0.90, Math.PI * 2.10, false);
        c.quadraticCurveTo(0, r * 0.34, -r * 0.99, r * 0.28);
        c.closePath();
      };
      shp(sau, mau, 0);
      clipped(sau, () => ell(0, -r * 0.72, r * 0.56, r * 0.20, sang, 0));
      shp(sau, null, 3.8);
      return;
    }
    const duong = (c) => {
      c.moveTo(r * 0.98, r * 0.04);
      c.quadraticCurveTo(r * 0.90, -r * 0.24, r * 0.76, -r * 0.46);
      c.quadraticCurveTo(r * 0.50, -r * 0.58, r * 0.18, -r * 0.59);
      c.lineTo(r * 0.05, -r * 0.48);
      c.lineTo(-r * 0.03, -r * 0.60);
      c.quadraticCurveTo(-r * 0.42, -r * 0.60, -r * 0.76, -r * 0.42);
      c.quadraticCurveTo(-r * 0.92, -r * 0.16, -r * 0.99, r * 0.12);
      c.bezierCurveTo(-r * 1.07, -r * 0.62, -r * 0.68, -r * 1.07, 0, -r * 1.07);
      c.bezierCurveTo(r * 0.68, -r * 1.07, r * 1.06, -r * 0.62, r * 0.98, r * 0.04);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(r * 0.04, -r * 0.90, r * 0.48, r * 0.15, sang, 0, -0.05);
      shp(c => { c.moveTo(-r * 0.24, -r * 0.78); c.quadraticCurveTo(0, -r * 0.86, r * 0.26, -r * 0.74); }, null, 1.8, sang);
    });
    shp(duong, null, 3.6);
  }), { caSau: true });
}

function rauCamLunPhun(o = {}) {
  const mau = o.mau || 'rgba(58,50,45,0.45)';
  return ndCo((K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    const cy = Math.min(r * 0.85, m.y + r * 0.28);
    ndXenDau(r, () => {
      ell(m.x, cy, r * 0.19, r * 0.058, 'rgba(72,62,54,0.22)', 0);
      [
        [-0.12, -0.01], [-0.07, 0.01], [-0.02, 0.02], [0.03, 0.02], [0.08, 0.01], [0.12, -0.01],
        [-0.08, -0.025], [0.0, -0.018], [0.07, -0.025],
      ].forEach(([dx, dy]) => {
        ell(m.x + dx * r, cy + dy * r, r * 0.014, r * 0.011, mau, 0);
      });
    });
  }), { caSau: false });
}

function netMatHien() {
  return ndCo((K) => ndDau(K, (r, lk) => {
    const mt = ndMat(r, lk);
    const m = ndMieng(r, lk);
    if (!K.ch.brows) {
      [-1, 1].forEach(s => {
        const bx = mt.x + s * mt.sp;
        const by = mt.y - r * 0.16;
        shp(c => {
          c.moveTo(bx - r * 0.115, by + r * 0.012);
          c.quadraticCurveTo(bx, by - r * 0.022, bx + r * 0.115, by + r * 0.012);
        }, null, 2.3, '#423d39');
      });
    }
    [-1, 1].forEach(s => {
      const bx = mt.x + s * mt.sp;
      shp(c => {
        c.moveTo(bx - r * 0.085, mt.y + r * 0.115);
        c.quadraticCurveTo(bx, mt.y + r * 0.145, bx + r * 0.085, mt.y + r * 0.11);
      }, null, 1.5, 'rgba(130,88,62,0.46)');
    });
    if (K.ch.mouth === 'D' || K.ch.mouth === 'smile') {
      [-1, 1].forEach(s => {
        ell(mt.x + s * (mt.sp + r * 0.11), mt.y + r * 0.24, r * 0.11, r * 0.055, 'rgba(218,124,104,0.22)', 0);
      });
      shp(c => {
        c.moveTo(m.x - r * 0.045, mt.y + r * 0.17);
        c.quadraticCurveTo(m.x, mt.y + r * 0.21, m.x + r * 0.045, mt.y + r * 0.17);
      }, null, 1.6, 'rgba(128,86,60,0.48)');
    }
  }), { caSau: false });
}

const HOODIE_DUC = ['#2378c8', '#195a99', '#4a98de'];
const DUC = {
  skinC: ['#f5d7b8', '#dab693'],
  cloth: HOODIE_DUC,
  outfit: 'hoodie',
  hairStyle: 'none',
  glasses: false,
  quan: '#2b323b', giay: '#eae8e1',                     // quần jogger xám than · sneaker trắng hiện đại
  chiDay: CHI_GON,
  hair: '#18191c', hairHi: '#32353b',                   // Bẫy 1: tóc đen khi quay lưng
  matToc: ND(
    tocNganTranCao({ mau: '#18191c' }),
    netMatHien(),
    rauCamLunPhun()
  ),
  macDinhPhim: { do: 'hoodie', mauAo: '#2378c8', mauQuan: '#2b323b', mauGiay: '#eae8e1' },
  after: ND(
    tocNganTranCao({ mau: '#18191c' }),
    netMatHien(),
    rauCamLunPhun()
  ),
};
const CHU_KENH = DUC;

// Bảng tra cứu nhanh 6 nhân vật chính ĐÃ CHỐT thương hiệu kênh (hình + giọng VieNeu cố định)
const DANH_SACH_MAT_DIEN = [
  { ma: 'DUC', ten: 'Đức (Chủ kênh)', tuoi: 28, vaiTro: 'Nhân vật chính thương hiệu kênh', vai: DUC,
    theThoai: 'duc', giong: 'Xuân Vĩnh',
    dau: ['Tóc đen ngắn ôm 2 bên, trán cao + lọn mái mảnh', 'Mặt tròn phúc hậu, bọng mắt cười + râu cằm lún phún', 'Áo Hoodie xanh dương hiện đại + jogger đen + sneaker trắng'] },
  { ma: 'MINH', ten: 'Trần Minh', tuoi: 28, vaiTro: 'Nhân viên văn phòng · Người dẫn dắt', vai: MINH,
    theThoai: 'minh', giong: 'Xuân Vĩnh',
    dau: ['Tóc Undercut fade gọn', 'Kính vuông mảnh', 'Áo jacket be + thun trắng + túi đeo chéo'] },
  { ma: 'LAN', ten: 'BS. Nguyễn Lan', tuoi: 34, vaiTro: 'Bác sĩ cấp cứu · Trụ cột y tế', vai: LAN,
    theThoai: 'lan', giong: 'Ngọc Linh',
    dau: ['Tóc nữ mái bay buộc đuôi ngựa', 'Áo blouse gọn + áo xanh mint', 'Ống nghe mảnh + sneaker kem'] },
  { ma: 'ONG_HAI', ten: 'Ông Hai', tuoi: 62, vaiTro: 'Cựu kỹ sư điện · Bộ não kỹ thuật', vai: ONG_HAI,
    theThoai: 'ong_hai', giong: 'Thiền Tâm Đức',
    dau: ['Tóc bạc chải gọn + 3 nếp nhăn trán', 'Kính tròn + ria mép bạc', 'Sơ mi xanh cài 2 bút kỹ thuật'] },
  { ma: 'CUONG', ten: 'Phạm Cường', tuoi: 21, vaiTro: 'Shipper công nghệ · Trinh sát', vai: CUONG,
    theThoai: 'cuong', giong: 'Quốc Tuấn',
    dau: ['Tóc Khá Bảnh (mullet đầu moi)', 'Áo khoác gió thể thao xanh phối trắng', 'Quần jogger đen + sneaker trắng'] },
  { ma: 'HUNG', ten: 'Đỗ Hùng', tuoi: 43, vaiTro: 'Chủ tiệm tạp hóa · Đối trọng thực dụng', vai: HUNG,
    theThoai: 'hung', giong: 'Thiện Minh',
    dau: ['Tóc Side Part 7/3 gọn gàng', 'Râu cằm ngắn + quai hàm vuông', 'Áo polo xanh than viền cổ trắng'] },
];

// Alias ngắn gọn để gọi thống nhất trong mọi kịch bản video của kênh
const BO_NHAN_VAT_KENH = { DUC, CHU_KENH, MINH, LAN, ONG_HAI, CUONG, HUNG };
