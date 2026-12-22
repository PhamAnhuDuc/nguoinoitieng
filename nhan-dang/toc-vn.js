// ============================================================================
// BỘ TÓC HIỆN ĐẠI & ĐỜI THƯỜNG VIỆT NAM — lớp riêng của kênh (v2.0)
// Nạp SAU nhan-dang/net-mat.js và nhan-dang/chan-tay.js trong index.html:
//   <script src="../../../nhan-dang/toc-vn.js"></script>
// Quy tắc an toàn (LUAT-NHAN-DANG.md):
//   · Mọi mái tóc giữ phía trên y = -0.16*r (không bao giờ che mắt/lông mày).
//   · Mọi khuôn vai dựng sẵn đều đặt hair + hairHi đúng màu (tránh bẫy 1 khi quay lưng).
//   · Tóc luôn tách biệt độ sáng với da (tránh bẫy 6, 7).
// ============================================================================

function _vnMauToc(mau) {
  const m = mau || '#242120';
  return { mau: m, sang: ddSang(m, 22), toi: ddSang(m, -20) };
}

// ============================================================================
// A. TÓC NAM VIỆT NAM HIỆN ĐẠI (đặt hairStyle: 'none' trên vai)
// ============================================================================

// 1. Undercut hiện đại: hai bên mai cắt sát gọn, đỉnh vuốt phồng lệch năng động (sinh viên, nam trẻ)
function tocUndercut(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#242220');
  const fade = ddSang(mau, 38);
  return ndCo((K) => ndDau(K, (r) => {
    // phần mai cắt sát (fade nhẹ hai bên thái dương)
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(-r * 1.02, -r * 0.25); c.lineTo(-r * 0.80, -r * 0.25);
        c.lineTo(-r * 0.78, r * 0.12); c.lineTo(-r * 1.02, r * 0.08); c.closePath();
      }, fade, 0);
    });
    // khối mái đỉnh vuốt bồng
    const duong = (c) => {
      c.moveTo(-r * 0.94, -r * 0.30);
      c.quadraticCurveTo(-r * 0.48, -r * 0.44, r * 0.10, -r * 0.42);
      c.quadraticCurveTo(r * 0.58, -r * 0.40, r * 0.92, -r * 0.26);
      c.bezierCurveTo(r * 1.08, -r * 0.58, r * 0.92, -r * 1.02, r * 0.42, -r * 1.18);
      c.bezierCurveTo(0, -r * 1.32, -r * 0.62, -r * 1.18, -r * 0.96, -r * 0.84);
      c.quadraticCurveTo(-r * 1.12, -r * 0.56, -r * 0.94, -r * 0.30);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(r * 0.12, -r * 1.04, r * 0.58, r * 0.18, sang, 0, -0.14);
      shp(c => { c.moveTo(-r * 0.58, -r * 0.72); c.quadraticCurveTo(0, -r * 0.96, r * 0.68, -r * 0.70); }, null, 2.2, toi);
      shp(c => { c.moveTo(-r * 0.42, -r * 0.56); c.quadraticCurveTo(r * 0.10, -r * 0.74, r * 0.74, -r * 0.52); }, null, 2.0, toi);
    });
    shp(duong, null, 4.2);
  }), { caSau: false });
}

// 2. Side-part 7/3 công sở / thanh lịch: rẽ ngôi lệch mềm rủ nhẹ trán
function tocSidePart(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#262321');
  return ndCo((K) => ndDau(K, (r) => {
    const duong = (c) => {
      c.moveTo(-r * 0.98, r * 0.06);
      c.quadraticCurveTo(-r * 0.86, -r * 0.28, -r * 0.36, -r * 0.42);
      // đường ngôi rẽ 7/3
      c.lineTo(-r * 0.22, -r * 0.66);
      c.lineTo(-r * 0.14, -r * 0.40);
      c.quadraticCurveTo(r * 0.36, -r * 0.34, r * 0.92, -r * 0.20);
      c.bezierCurveTo(r * 1.08, -r * 0.64, r * 0.76, -r * 1.16, r * 0.12, -r * 1.20);
      c.bezierCurveTo(-r * 0.62, -r * 1.22, -r * 1.12, -r * 0.76, -r * 1.06, -r * 0.16);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(r * 0.18, -r * 0.96, r * 0.56, r * 0.18, sang, 0, 0.12);
      ell(-r * 0.88, -r * 0.22, r * 0.26, r * 0.44, toi, 0, 0.12);
      shp(c => { c.moveTo(-r * 0.18, -r * 0.64); c.quadraticCurveTo(r * 0.34, -r * 0.76, r * 0.82, -r * 0.42); }, null, 2.2, toi);
    });
    shp(duong, null, 4.2);
  }), { caSau: false });
}

// 3. Tóc Layer Nam Gen Z / sinh viên: mái lọn mềm tỉa nhẹ ngang trán
function tocLayerNam(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#272422');
  return ndCo((K) => ndDau(K, (r) => {
    const duong = (c) => {
      c.moveTo(-r * 1.02, r * 0.16);
      c.lineTo(-r * 0.88, -r * 0.18);
      // 4 lọn mái tỉa nhẹ (giữ trên y = -0.18*r)
      c.lineTo(-r * 0.56, -r * 0.24); c.lineTo(-r * 0.38, -r * 0.36);
      c.lineTo(-r * 0.12, -r * 0.20); c.lineTo(r * 0.14, -r * 0.34);
      c.lineTo(r * 0.42, -r * 0.19); c.lineTo(r * 0.66, -r * 0.32);
      c.lineTo(r * 0.94, -r * 0.18);
      c.bezierCurveTo(r * 1.12, -r * 0.64, r * 0.82, -r * 1.18, r * 0.08, -r * 1.24);
      c.bezierCurveTo(-r * 0.68, -r * 1.24, -r * 1.18, -r * 0.72, -r * 1.08, r * 0.04);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(0, -r * 1.00, r * 0.64, r * 0.18, sang, 0, -0.06);
      ell(-r * 0.90, -r * 0.12, r * 0.28, r * 0.46, toi, 0, 0.1);
    });
    shp(duong, null, 4.2);
  }), { caSau: false });
}

// 4. Tóc đầu đinh / húi cua gọn (võ sĩ, vận động viên, chú bảo vệ)
function tocDauDinh(o = {}) {
  const { mau, sang } = _vnMauToc(o.mau || '#2d2b29');
  return ndCo((K) => ndDau(K, (r) => {
    const duong = (c) => {
      c.moveTo(-r * 0.96, -r * 0.12);
      c.quadraticCurveTo(-r * 0.74, -r * 0.46, 0, -r * 0.52);
      c.quadraticCurveTo(r * 0.74, -r * 0.46, r * 0.96, -r * 0.16);
      c.arc(0, 0, r * 1.05, -0.16, Math.PI + 0.12, true);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => ell(0, -r * 0.90, r * 0.52, r * 0.14, sang, 0, 0));
    shp(duong, null, 4.0);
  }), { caSau: false });
}

// ============================================================================
// B. TÓC NỮ VIỆT NAM HIỆN ĐẠI (đặt hairStyle: 'none' trên vai)
// ============================================================================

// 5. Tóc Bob ngắn ôm cằm + mái bay (nữ trẻ năng động, văn phòng)
function tocBobNu(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#2b231f');
  return ndCo((K) => ndDau(K, (r) => {
    // khối tóc sau ôm 2 bên cằm
    const sau = (c) => {
      c.moveTo(-r * 1.08, -r * 0.24);
      c.bezierCurveTo(-r * 1.24, r * 0.34, -r * 1.10, r * 0.96, -r * 0.66, r * 1.04);
      c.quadraticCurveTo(-r * 0.52, r * 0.66, -r * 0.68, r * 0.10);
      c.closePath();
    };
    shp(sau, toi, 3.8);
    // mái bob phủ đỉnh + lọn ôm má sau
    const chinh = (c) => {
      c.moveTo(-r * 1.02, r * 0.86);
      c.bezierCurveTo(-r * 1.24, r * 0.16, -r * 1.18, -r * 0.86, -r * 0.32, -r * 1.16);
      c.bezierCurveTo(r * 0.46, -r * 1.24, r * 1.06, -r * 0.84, r * 1.04, -r * 0.18);
      // mái bay tách nhẹ sang hai bên, mở thoáng mắt
      c.quadraticCurveTo(r * 0.72, -r * 0.36, r * 0.18, -r * 0.42);
      c.quadraticCurveTo(-r * 0.44, -r * 0.34, -r * 0.74, r * 0.10);
      c.quadraticCurveTo(-r * 0.68, r * 0.64, -r * 0.78, r * 0.96);
      c.quadraticCurveTo(-r * 0.92, r * 0.98, -r * 1.02, r * 0.86);
      c.closePath();
    };
    shp(chinh, mau, 0);
    clipped(chinh, () => ell(r * 0.08, -r * 0.94, r * 0.62, r * 0.16, sang, 0, -0.08));
    shp(chinh, null, 4.2);
  }), { caSau: false });
}

// 6. Tóc dài mái bay hiện đại (nữ sinh viên, nhân vật nữ chính)
function tocMaiBayDai(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#2a221d');
  return ndCo((K) => ndDau(K, (r) => {
    // dải tóc dài rủ qua vai phía sau gáy
    const duoi = (c) => {
      c.moveTo(-r * 1.06, -r * 0.10);
      c.bezierCurveTo(-r * 1.32, r * 0.52, -r * 1.26, r * 1.38, -r * 0.88, r * 1.72);
      c.quadraticCurveTo(-r * 0.56, r * 1.56, -r * 0.54, r * 1.12);
      c.quadraticCurveTo(-r * 0.66, r * 0.48, -r * 0.72, 0);
      c.closePath();
    };
    shp(duoi, mau, 4.0);
    // khối mái đỉnh + mái bay cong 2 bên thái dương
    const mai = (c) => {
      c.moveTo(-r * 1.06, r * 0.12);
      c.bezierCurveTo(-r * 1.18, -r * 0.76, -r * 0.62, -r * 1.20, r * 0.12, -r * 1.18);
      c.bezierCurveTo(r * 0.78, -r * 1.12, r * 1.08, -r * 0.66, r * 1.00, -r * 0.16);
      // lọn mái bay ôm nhẹ bên phải & trái trán
      c.quadraticCurveTo(r * 0.74, -r * 0.34, r * 0.24, -r * 0.44);
      c.quadraticCurveTo(-r * 0.12, -r * 0.48, -r * 0.56, -r * 0.24);
      c.quadraticCurveTo(-r * 0.80, -r * 0.04, -r * 0.84, r * 0.28);
      c.closePath();
    };
    shp(mai, mau, 0);
    clipped(mai, () => {
      ell(r * 0.06, -r * 0.96, r * 0.60, r * 0.16, sang, 0, -0.06);
      shp(c => { c.moveTo(-r * 0.84, r * 0.18); c.quadraticCurveTo(-r * 0.96, r * 0.86, -r * 0.82, r * 1.52); }, null, 2.2, toi);
    });
    shp(mai, null, 4.2);
  }), { caSau: false });
}

// 7. Tóc búi cao củ tỏi + kẹp tóc (nữ trẻ ở nhà / năng động)
function tocBuiCao(o = {}) {
  const { mau, sang } = _vnMauToc(o.mau || '#2c2420');
  const kep = o.kep || '#c75a52';
  return ndCo((K) => ndDau(K, (r) => {
    // củ tỏi trên đỉnh sau đầu (vẫn thấy khi quay lưng)
    ell(-r * 0.34, -r * 1.26, r * 0.36, r * 0.30, mau, 4.0, -0.22);
    ell(-r * 0.38, -r * 1.34, r * 0.20, r * 0.09, sang, 0, -0.22);
    shp(c => rrect(c, -r * 0.54, -r * 1.04, r * 0.40, r * 0.11, 5), kep, 2.4);
    if (!K.ch.back) {
      const mai = (c) => {
        c.moveTo(-r * 1.02, -r * 0.06);
        c.bezierCurveTo(-r * 1.12, -r * 0.78, -r * 0.54, -r * 1.16, r * 0.14, -r * 1.14);
        c.bezierCurveTo(r * 0.74, -r * 1.08, r * 1.04, -r * 0.62, r * 0.98, -r * 0.18);
        c.quadraticCurveTo(r * 0.48, -r * 0.44, -r * 0.08, -r * 0.44);
        c.quadraticCurveTo(-r * 0.66, -r * 0.42, -r * 0.88, -r * 0.04);
        c.closePath();
      };
      shp(mai, mau, 0);
      clipped(mai, () => ell(r * 0.05, -r * 0.92, r * 0.56, r * 0.14, sang, 0, -0.05));
      shp(mai, null, 4.0);
    }
  }), { caSau: true });
}

// 8. Tóc buộc thấp sau gáy + mái lưa thưa dịu dàng
function tocBuocThap(o = {}) {
  const { mau, sang } = _vnMauToc(o.mau || '#2b2420');
  const day = o.day || '#7a4a44';
  return ndCo((K) => ndDau(K, (r) => {
    // đuôi cột thấp sau gáy (thấy cả khi quay lưng)
    at(-r * 0.96, r * 0.34, 0, 1, () => {
      shp(c => {
        c.moveTo(0, 0); c.bezierCurveTo(-r * 0.36, r * 0.16, -r * 0.44, r * 0.78, -r * 0.22, r * 1.18);
        c.bezierCurveTo(-r * 0.06, r * 0.82, -r * 0.02, r * 0.42, r * 0.06, r * 0.08); c.closePath();
      }, mau, 3.8);
      ell(0, 0, r * 0.14, r * 0.12, day, 2.6);
    });
    if (!K.ch.back) {
      const mai = (c) => {
        c.moveTo(-r * 1.02, r * 0.28);
        c.bezierCurveTo(-r * 1.16, -r * 0.64, -r * 0.62, -r * 1.18, r * 0.10, -r * 1.16);
        c.bezierCurveTo(r * 0.76, -r * 1.10, r * 1.04, -r * 0.64, r * 0.98, -r * 0.18);
        c.quadraticCurveTo(r * 0.52, -r * 0.38, 0, -r * 0.40);
        c.quadraticCurveTo(-r * 0.60, -r * 0.36, -r * 0.86, r * 0.12);
        c.closePath();
      };
      shp(mai, mau, 0);
      clipped(mai, () => ell(r * 0.04, -r * 0.94, r * 0.56, r * 0.14, sang, 0, -0.05));
      shp(mai, null, 4.2);
    }
  }), { caSau: true });
}

// ============================================================================
// C. ĐỜI THƯỜNG / CÔ BÁN VE CHAI / LAO ĐỘNG VIỆT NAM
// ============================================================================

// 9. Cô bán ve chai / cô bán hàng: tóc búi gọn + khăn vải trùm/buộc đầu (khăn rằn hoặc khăn hoa)
function tocKhanQuang(o = {}) {
  const { mau } = _vnMauToc(o.mauToc || '#2e2926');
  const khan = o.mauKhan || '#5d7a6e', soc = ddSang(khan, -28), sangK = ddSang(khan, 22);
  return ndCo((K) => ndDau(K, (r) => {
    // búi tóc sau gáy ló ra dưới khăn
    ell(-r * 1.00, r * 0.28, r * 0.24, r * 0.22, mau, 3.6);
    // khăn trùm kín đỉnh đầu, buộc nút gọn sau gáy
    const duong = (c) => {
      c.moveTo(-r * 1.04, r * 0.12);
      c.bezierCurveTo(-r * 1.22, -r * 0.68, -r * 0.68, -r * 1.24, r * 0.08, -r * 1.20);
      c.bezierCurveTo(r * 0.78, -r * 1.14, r * 1.08, -r * 0.64, r * 1.00, -r * 0.22);
      c.quadraticCurveTo(r * 0.42, -r * 0.46, -r * 0.16, -r * 0.44);
      c.quadraticCurveTo(-r * 0.72, -r * 0.38, -r * 0.90, r * 0.16);
      c.closePath();
    };
    shp(duong, khan, 0);
    clipped(duong, () => {
      ell(0, -r * 0.96, r * 0.62, r * 0.18, sangK, 0, -0.1);
      // sọc caro nhẹ kiểu khăn rằn
      for (let i = -3; i <= 3; i++) {
        line([[i * r * 0.30, -r * 1.3], [i * r * 0.30 - r * 0.22, r * 0.2]], 2.2, soc);
      }
      line([[-r * 1.2, -r * 0.74], [r * 1.2, -r * 0.62]], 2.2, soc);
    });
    shp(duong, null, 4.2);
    // hai vạt nút khăn rủ ngắn sau gáy
    poly([[-r * 0.98, r * 0.10], [-r * 1.28, r * 0.38], [-r * 1.16, r * 0.50], [-r * 0.90, r * 0.20]], khan, 2.8);
  }), { caSau: true });
}

// 10. Nón lá đời thường (cô bán ve chai / bán hàng rong) — tương thích 100% NGUOI()
function tocNonLaHienDai(o = {}) {
  const { mau } = _vnMauToc(o.mauToc || '#2e2926');
  const non = o.mauNon || '#d6be86', nonToi = ddSang(non, -24), quai = o.quai || '#9c433c';
  return ndCo((K) => ndDau(K, (r) => {
    // búi tóc sau gáy + mái tóc ló dưới vành nón
    ell(-r * 0.96, r * 0.26, r * 0.24, r * 0.22, mau, 3.6);
    if (!K.ch.back) {
      shp(c => {
        c.moveTo(-r * 0.96, r * 0.04); c.quadraticCurveTo(-r * 0.5, -r * 0.44, r * 0.92, -r * 0.22);
        c.quadraticCurveTo(r * 0.2, -r * 0.60, -r * 0.96, -r * 0.34); c.closePath();
      }, mau, 3.0);
    }
    // quai nón ôm hai bên cằm
    if (!K.ch.back) {
      shp(c => {
        c.moveTo(-r * 0.72, -r * 0.36); c.quadraticCurveTo(-r * 0.60, r * 0.88, r * 0.08, r * 0.94);
        c.quadraticCurveTo(r * 0.62, r * 0.86, r * 0.68, -r * 0.32);
      }, null, 3.0, quai);
    }
    // hình nón lá rộng vành (3 vòng nan)
    const chop = (c) => {
      c.moveTo(-r * 1.62, -r * 0.26);
      c.lineTo(0, -r * 1.56);
      c.lineTo(r * 1.62, -r * 0.26);
      c.quadraticCurveTo(0, -r * 0.04, -r * 1.62, -r * 0.26);
      c.closePath();
    };
    shp(chop, non, 0);
    clipped(chop, () => {
      // nửa phải đổ bóng nhẹ 2 tông
      poly([[0, -r * 1.6], [r * 1.7, -r * 0.2], [r * 1.7, 0], [r * 0.12, 0]], nonToi, 0);
      // 3 vòng nan nón
      [-0.56, -0.88, -1.18].forEach((yy, i) => {
        const w = r * (1.24 - i * 0.36);
        shp(c => { c.moveTo(-w, r * yy); c.quadraticCurveTo(0, r * (yy + 0.14), w, r * yy); }, null, 2.0, '#967c4c');
      });
    });
    shp(chop, null, 4.4);
  }), { caSau: true });
}

// ============================================================================
// D. ÔNG / BÀ NGƯỜI LỚN TUỔI VIỆT NAM
// ============================================================================

// 11. Ông già Việt Nam: tóc bạc muối tiêu thưa hai bên thái dương, chải gọn nếp
function tocOngGia(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#b7b2a8');
  const hoi = o.hoi == null ? 0.36 : o.hoi;
  return ndCo((K) => ndDau(K, (r) => {
    const h = 0.42 + 0.16 * hoi;
    const duong = (c) => {
      c.moveTo(-r * 1.00, r * 0.10);
      c.quadraticCurveTo(-r * 0.86, -r * 0.20, -r * 0.56, -r * h);
      c.quadraticCurveTo(0, -r * (h + 0.16), r * 0.62, -r * h);
      c.quadraticCurveTo(r * 0.88, -r * 0.32, r * 0.96, -r * 0.18);
      c.bezierCurveTo(r * 1.06, -r * 0.62, r * 0.72, -r * 1.12, 0, -r * 1.14);
      c.bezierCurveTo(-r * 0.76, -r * 1.14, -r * 1.12, -r * 0.66, -r * 1.04, 0);
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(0, -r * 0.94, r * 0.52, r * 0.16, sang, 0, 0);
      for (let i = 0; i < 3; i++) {
        shp(c => { c.moveTo(-r * 0.62, -r * (0.86 - i * 0.16)); c.quadraticCurveTo(0, -r * (0.94 - i * 0.16), r * 0.64, -r * (0.80 - i * 0.16)); }, null, 1.8, toi);
      }
    });
    shp(duong, null, 4.0);
  }), { caSau: false });
}

// 12. Bà già Việt Nam: tóc bạc rẽ ngôi giữa, búi tròn sau gáy có trâm cài
function tocBaGiaBui(o = {}) {
  const { mau, sang, toi } = _vnMauToc(o.mau || '#c2bdb4');
  const tram = o.tram || '#8a5c38';
  return ndCo((K) => ndDau(K, (r) => {
    // trâm cài xuyên qua búi tóc sau gáy (thấy cả khi quay lưng)
    line([[-r * 1.38, -r * 0.18], [-r * 0.84, r * 0.44]], 4.4, tram);
    ell(-r * 1.38, -r * 0.18, r * 0.08, r * 0.08, '#c9a24b', 2.2);
    ell(-r * 1.08, r * 0.14, r * 0.34, r * 0.32, mau, 4.0);
    ell(-r * 1.12, r * 0.06, r * 0.16, r * 0.10, sang, 0, -0.3);
    if (!K.ch.back) {
      const mai = (c) => {
        c.moveTo(-r * 1.00, r * 0.22);
        c.bezierCurveTo(-r * 1.16, -r * 0.64, -r * 0.62, -r * 1.18, r * 0.08, -r * 1.16);
        c.bezierCurveTo(r * 0.74, -r * 1.10, r * 1.04, -r * 0.64, r * 0.98, -r * 0.18);
        c.quadraticCurveTo(r * 0.50, -r * 0.40, r * 0.04, -r * 0.46);
        c.quadraticCurveTo(-r * 0.56, -r * 0.36, -r * 0.86, r * 0.14);
        c.closePath();
      };
      shp(mai, mau, 0);
      clipped(mai, () => {
        ell(0, -r * 0.92, r * 0.56, r * 0.14, sang, 0, 0);
        line([[r * 0.04, -r * 1.12], [r * 0.04, -r * 0.46]], 2.0, toi); // đường ngôi giữa
      });
      shp(mai, null, 4.0);
    }
  }), { caSau: true });
}

// ============================================================================
// E. 6 KHUÔN VAI VIỆT NAM DỰNG SẴN (dùng thẳng qua NGUOI(VN_..., { ... }))
// ============================================================================
const VN_NAM_TRE = {
  skinC: SKIN.peach, cloth: ['#4c6882', '#394f63', '#61809c'], outfit: 'hoodie', tie: false,
  hairStyle: 'none', hair: '#242220', hairHi: '#3d3936', glasses: false,
  quan: '#3c4047', giay: '#dfd9cc',
  after: ND(tocUndercut({ mau: '#242220' }))
};

const VN_NU_TRE = {
  skinC: SKIN.peach, cloth: ['#c77b89', '#a35f6c', '#db95a2'], outfit: 'dress', tie: false,
  hairStyle: 'none', hair: '#2a221d', hairHi: '#4a3d34', glasses: false,
  quan: '#e3ddd0', giay: '#8c7666',
  after: ND(tocMaiBayDai({ mau: '#2a221d' }))
};

const VN_CONG_SO = {
  skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', tie: '#4a6b82', shirt: '#f0ece1',
  hairStyle: 'none', hair: '#262321', hairHi: '#423d39', glasses: false,
  quan: '#2b3344', giay: '#191d26',
  after: ND(tocSidePart({ mau: '#262321' }), kinhDay('khongVien', { rong: 0.40, cao: 0.25 }))
};

const VN_VE_CHAI = {
  skinC: SKIN.tan, cloth: ['#7b8558', '#606943', '#929c6d'], outfit: 'shirt', tie: false,
  hairStyle: 'none', hair: '#2e2926', hairHi: '#4a423d', glasses: false,
  quan: '#3c3e42', giay: '#5c5248',
  after: ND(chanChim(1), ranhMuiMa({ dam: 1.5 }), tocNonLaHienDai({ mauToc: '#2e2926' }))
};

const VN_ONG = {
  skinC: SKIN.tan, cloth: ['#8f7e65', '#73644e', '#a6947a'], outfit: 'shirt', tie: false,
  hairStyle: 'none', hair: '#b7b2a8', hairHi: '#cecac0', glasses: false,
  quan: '#42403c', giay: '#282623',
  after: ND(
    tocOngGia({ mau: '#b7b2a8', hoi: 0.38 }),
    nhanTran(2, { y0: -0.34, buoc: 0.12, w: 0.26 }),
    chanChim(2), ranhMuiMa({ dam: 1.9 }),
    kinhDay('tron', { rong: 0.36, cao: 0.26, mau: '#5a5046' })
  )
};

const VN_BA = {
  skinC: SKIN.peach, cloth: ['#7a5262', '#5e3d4b', '#916678'], outfit: 'shirt', tie: false,
  hairStyle: 'none', hair: '#c2bdb4', hairHi: '#d8d4cc', glasses: false,
  quan: '#363338', giay: '#232024',
  after: ND(
    tocBaGiaBui({ mau: '#c2bdb4' }),
    chanChim(2), ranhMuiMa({ dam: 1.7 })
  )
};
