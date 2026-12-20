// ============================================================================
// LỚP NHẬN DẠNG — nét vẽ cho NGƯỜI THẬT CÓ TÊN
// Lớp riêng của kênh, KHÔNG thuộc bộ gốc. Nạp sau vo/kieu.js trong index.html:
//   <script src="../../../nhan-dang/net-mat.js"></script>
// Không sửa một dòng nào trong vo/ — mọi nét gắn qua hook `after` của drawChar.
// Đọc luật trước khi dùng: nhan-dang/LUAT-NHAN-DANG.md
// ============================================================================

// ---------- bộ gộp: trả hàm `after` ----------
// Dùng: drawChar(P(JENSEN, { x: 640, y: 700, s: 0.95 }))  — JENSEN đã có sẵn after
//   hoặc drawChar(P(F1, { ..., after: ND(nhanTran(3), ranhMuiMa()) }))
function ND(...nets) {
  const ds = nets.flat().filter(Boolean);
  return function (alw) {
    const ch = this;                                   // drawChar gọi ch.after(alw) → this = ch
    const sk = ch.skinC || SKIN.peach;
    const K = {
      ch, alw,
      f: ch.facing === -1 ? -1 : 1,
      r: NV_R * (ch.headK || 1),
      hy: NV_HY + (ch.headDy || 0),
      lk: ch.look || 0,
      da: sk[0], daT: sk[1],
      ao: ch.cloth || CLOTH.navy,
    };
    const guc = ch.dang === 'ngoiGuc';                 // 'ngoiGuc' đổi khung toạ độ → nét trên THÂN không khớp
    ds.forEach(n => {
      if (ch.back && !n.caSau) return;                 // quay lưng: bỏ mọi nét MẶT (tóc / áo vẫn vẽ)
      if (guc && n.thanNguoi) return;                  // ngồi gục: bỏ nét trên thân
      n(K);
    });
  };
}
// đánh dấu nét: caSau = vẫn vẽ khi quay lưng · thanNguoi = vẽ ở khung toạ độ NGƯỜI (không phải đầu)
function ndCo(fn, co) { return Object.assign(fn, co); }

// vào khung toạ độ ĐẦU: gốc = tâm đầu, +x LUÔN là phía mặt quay về (đã lật theo facing)
function ndDau(K, fn) {
  at(0, K.hy, 0, 1, () => { if (K.f < 0) ctx.scale(-1, 1); fn(K.r, K.lk, K); });
}
// tâm mắt / miệng trong khung đầu (khớp đúng nv2.js)
function ndMat(r, lk) { return { y: 0.17 * r, x: (0.04 + 0.22 * lk) * r, sp: (0.29 - 0.07 * lk) * r }; }
function ndMieng(r, lk) { return { y: 0.52 * r, x: (0.04 + 0.24 * lk) * r, w: 0.15 * r }; }
// đường tròn đầu, để xén nét không tràn ra ngoài mặt
function ndXenDau(r, fn) { clipped(c => c.arc(0, 0, r * 0.995, 0, 7), fn); }

// ============================================================================
// 1 · TÓC  — dấu nhận ra mạnh nhất ở cỡ vẽ này. Đặt hairStyle: 'none' ở vai.
// ============================================================================

// tóc vuốt ngược, trán cao, khối phồng ra sau (người lớn tuổi, nhà điều hành)
function tocVuotNguoc(o = {}) {
  const mau = o.mau || '#b9b4ab', sang = o.sang || ddSang(o.mau || '#b9b4ab', 18), toi = o.toi || ddSang(o.mau || '#b9b4ab', -26);
  const hoi = o.hoi == null ? 0.18 : o.hoi;          // 0..1 trán cao dần (chân tóc lùi lên)
  const phong = o.phong == null ? 1 : o.phong;       // độ bồng của khối tóc
  const dai = o.dai == null ? 1 : o.dai;             // tóc sau gáy dài thêm
  return ndCo((K) => ndDau(K, (r) => {
    const h = 0.34 + 0.24 * hoi;                     // cao chân tóc giữa trán
    const duong = (c) => {
      c.moveTo(r * 0.96, -r * 0.20);                                                        // mai trước
      c.quadraticCurveTo(r * 0.88, -r * (h + 0.12), r * 0.60, -r * (h + 0.24));             // GÓC TRÁN LÙI phía trước
      c.quadraticCurveTo(r * 0.42, -r * (h + 0.27), r * 0.30, -r * (h + 0.16));             // chóp tóc giữa trán (nhẹ)
      c.quadraticCurveTo(r * 0.16, -r * (h + 0.26), -r * 0.30, -r * (h + 0.22));            // góc trán lùi phía sau
      c.quadraticCurveTo(-r * 0.68, -r * (h + 0.16), -r * 0.94, -r * 0.24);                 // xuống mai sau
      c.lineTo(-r * (0.99 + 0.07 * dai), r * (0.08 + 0.18 * dai));                          // tóc sau gáy
      c.bezierCurveTo(-r * 1.22 * phong, -r * 0.30, -r * 1.12 * phong, -r * 0.90 * phong, -r * 0.50, -r * 1.10 * phong);
      c.bezierCurveTo(-r * 0.10, -r * 1.28 * phong, r * 0.30, -r * 1.24 * phong, r * 0.56, -r * 1.00 * phong);
      c.bezierCurveTo(r * 0.82, -r * 0.82 * phong, r * 0.98, -r * 0.62, r * 0.97, -r * 0.40);              // khối bồng dồn về phía TRƯỚC
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => {
      ell(-r * 0.04, -r * 1.02 * phong, r * 0.64, r * 0.22, sang, 0, -0.16);                // vệt sáng trên khối
      ell(-r * 0.92, -r * 0.04, r * 0.30, r * 0.46, toi, 0, 0.1);                           // khối tối sau gáy
      for (let i = 0; i < 3; i++) {                                                          // nếp tóc chải ngược (ngắn, chéo ra sau)
        const y0 = -r * (0.96 - i * 0.19);
        shp(c => { c.moveTo(r * (0.52 - i * 0.12), y0 + r * 0.12); c.quadraticCurveTo(-r * 0.16, y0 - r * 0.06, -r * (0.78 + 0.05 * i), y0 + r * 0.26); }, null, 2.0, toi);
      }
    });
    shp(duong, null, 4.3);
  }), { caSau: false });
}

// tóc bù xù nhiều khối (người xuề xoà, nhà sáng chế)
function tocBuXu(o = {}) {
  const mau = o.mau || '#45413c', sang = o.sang || ddSang(o.mau || '#45413c', 16);
  const phong = o.phong == null ? 1 : o.phong;
  return ndCo((K) => ndDau(K, (r) => {
    const duong = (c) => {
      c.moveTo(r * 0.82, -r * 0.34);
      c.arc(0, 0, r, -22 * Math.PI / 180, Math.PI * 1.03, true);
      c.lineTo(-r * 1.04, r * 0.08);
      const n = 9;                                                                // mép răng cưa tròn, chồm ra ngoài
      for (let i = 0; i <= n; i++) {
        const a = Math.PI * (1.03 - i / n * 1.15), rr = r * (1.12 + 0.16 * phong * (i % 2 ? 1 : 0.45));
        c.quadraticCurveTo(Math.cos(a - 0.1) * rr * 1.1, Math.sin(a - 0.1) * rr * 1.1, Math.cos(a) * rr, Math.sin(a) * rr);
      }
      c.closePath();
    };
    shp(duong, mau, 0);
    clipped(duong, () => ell(-r * 0.2, -r * 0.98, r * 0.6, r * 0.22, sang, 0, -0.14));
    shp(duong, null, 4.3);
  }), { caSau: false });
}

// đuôi ngựa buộc sau gáy (thêm vào tóc sẵn có, không cần hairStyle: 'none')
function duoiNgua(o = {}) {
  const mau = o.mau || '#2f302f';
  return ndCo((K) => ndDau(K, (r) => {
    at(-r * 0.96, -r * 0.18, 0, 1, () => {
      shp(c => { c.moveTo(0, 0); c.bezierCurveTo(-r * 0.34, r * 0.06, -r * 0.46, r * 0.5, -r * 0.3, r * 0.92); c.bezierCurveTo(-r * 0.16, r * 0.6, -r * 0.08, r * 0.3, 0, 0); c.closePath(); }, mau, 3.4);
      ell(0, 0, r * 0.12, r * 0.1, ddSang(mau, -20), 2.6);                        // dây buộc
    });
  }), { caSau: true });
}

// ============================================================================
// 2 · NÉT MẶT — tuổi tác và tính cách. Mỗi nét là một nét bút, không tô bóng.
// ============================================================================

// nếp nhăn trán (dấu tuổi mạnh nhất). Chỉ dùng khi trán hở: hairStyle 'none' + tóc vuốt ngược, hoặc 'bald'
function nhanTran(n = 3, o = {}) {
  const y0 = o.y0 == null ? -0.46 : o.y0, buoc = o.buoc == null ? 0.15 : o.buoc, w = o.w == null ? 0.34 : o.w;
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMat(r, lk);
    ndXenDau(r, () => {
      for (let i = 0; i < n; i++) {
        const y = r * (y0 + i * buoc), ww = r * w * (1 - i * 0.06);
        shp(c => { c.moveTo(m.x - ww, y); c.quadraticCurveTo(m.x, y - r * 0.055, m.x + ww, y); }, null, 2.3);
      }
    });
  });
}

// rãnh mũi–má (hai bên miệng): làm mặt già và nghiêm
function ranhMuiMa(o = {}) {
  const d = o.dam == null ? 2.2 : o.dam;
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    ndXenDau(r, () => [-1, 1].forEach(s => shp(c => {
      c.moveTo(m.x + s * r * 0.15, m.y - r * 0.15);
      c.quadraticCurveTo(m.x + s * r * 0.25, m.y - r * 0.08, m.x + s * r * 0.23, m.y + r * 0.01);
    }, null, d)));
  });
}

// vết chân chim đuôi mắt
function chanChim(n = 2, o = {}) {
  return (K) => ndDau(K, (r, lk) => {
    const e = ndMat(r, lk);
    ndXenDau(r, () => [-1, 1].forEach(s => {
      const x = e.x + s * (e.sp + r * (o.ra == null ? 0.25 : o.ra));
      for (let i = 0; i < n; i++) {
        const dy = r * (0.015 + i * 0.045);
        shp(c => { c.moveTo(x, e.y + dy * 0.4); c.lineTo(x + s * r * 0.055, e.y + dy + r * 0.035); }, null, 1.8);
      }
    }));
  });
}

// bọng mắt / mí trĩu
function tuiMat(o = {}) {
  return (K) => ndDau(K, (r, lk) => {
    const e = ndMat(r, lk);
    ndXenDau(r, () => [-1, 1].forEach(s => shp(c => {
      const x = e.x + s * e.sp;
      c.moveTo(x - r * 0.08, e.y + r * 0.10); c.quadraticCurveTo(x, e.y + r * 0.16, x + r * 0.08, e.y + r * 0.10);
    }, null, o.dam || 2.0)));
  });
}

// mày rậm cố định (khác `brows` của bộ: `brows` là cảm xúc, cái này là tướng mặt)
function mayRam(o = {}) {
  const d = o.dam == null ? 5.2 : o.dam, mau = o.mau;
  return (K) => ndDau(K, (r, lk) => {
    const e = ndMat(r, lk), by = e.y - r * 0.21;
    ndXenDau(r, () => [-1, 1].forEach(s => shp(c => {
      const x = e.x + s * e.sp;
      c.moveTo(x - r * 0.11, by + r * 0.015); c.quadraticCurveTo(x, by - r * 0.045, x + r * 0.11, by + r * 0.01);
    }, null, d, mau || OL)));
  });
}

// quai hàm vuông: viền hàm + cằm, làm đầu tròn đọc ra mặt vuông
function hamVuong(o = {}) {
  const k = o.do == null ? 1 : o.do;
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(m.x - r * (0.46 + 0.06 * k), r * 0.42);
        c.bezierCurveTo(m.x - r * (0.44 + 0.08 * k), r * (0.76 + 0.06 * k), m.x + r * (0.30 + 0.08 * k), r * (0.80 + 0.06 * k), m.x + r * (0.44 + 0.06 * k), r * 0.40);
      }, null, 2.4);
    });
  });
}

// cằm chẻ
function camChe() {
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    ndXenDau(r, () => shp(c => { c.moveTo(m.x, m.y + r * 0.16); c.lineTo(m.x, m.y + r * 0.24); }, null, 2.4));
  });
}

// ============================================================================
// 3 · RÂU — vẽ đè lên mặt, nên gọi SAU các nét mặt
// ============================================================================

// râu quai nón ngắn (phủ hàm + cằm + ria)
function rauQuaiNon(o = {}) {
  const mau = o.mau || '#4a443d', dam = o.dam == null ? 1 : o.dam;
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    ndXenDau(r, () => {
      shp(c => {
        c.moveTo(m.x - r * (0.52 + 0.05 * dam), r * 0.10);
        c.bezierCurveTo(m.x - r * 0.56, r * 0.86, m.x + r * 0.46, r * 0.88, m.x + r * (0.50 + 0.05 * dam), r * 0.08);
        c.bezierCurveTo(m.x + r * 0.34, r * 0.34, m.x + r * 0.22, r * 0.30, m.x + r * 0.16, r * 0.40);   // mép trong ôm quanh miệng
        c.bezierCurveTo(m.x, r * 0.46, m.x - r * 0.18, r * 0.44, m.x - r * 0.26, r * 0.36);
        c.bezierCurveTo(m.x - r * 0.36, r * 0.28, m.x - r * 0.44, r * 0.30, m.x - r * (0.52 + 0.05 * dam), r * 0.10);
        c.closePath();
      }, mau, 2.6);
    });
  });
}

// râu cằm (dê)
function rauCam(o = {}) {
  const mau = o.mau || '#4a443d';
  return (K) => ndDau(K, (r, lk) => {
    const m = ndMieng(r, lk);
    ndXenDau(r, () => shp(c => {
      c.moveTo(m.x - r * 0.19, m.y + r * 0.06);
      c.bezierCurveTo(m.x - r * 0.22, m.y + r * 0.40, m.x + r * 0.22, m.y + r * 0.40, m.x + r * 0.19, m.y + r * 0.06);
      c.bezierCurveTo(m.x + r * 0.08, m.y + r * 0.14, m.x - r * 0.08, m.y + r * 0.14, m.x - r * 0.19, m.y + r * 0.06);
      c.closePath();
    }, mau, 2.4));
  });
}

// ============================================================================
// 4 · KÍNH — bộ gốc chỉ có gọng chữ nhật mảnh (ch.glasses). Tắt nó khi dùng mấy cái này.
// ============================================================================

// kinhDay('tron' | 'vuong' | 'khongVien' | 'phiCong')
function kinhDay(kieu = 'vuong', o = {}) {
  const mau = o.mau || '#2b2622', d = o.dam == null ? 3.6 : o.dam, kinh = o.kinh || 'rgba(214,228,236,0.30)';
  return (K) => ndDau(K, (r, lk) => {
    const e = ndMat(r, lk), gw = (o.rong || 0.46) * r, gh = (o.cao || 0.30) * r;
    const xs = [e.x - e.sp, e.x + e.sp];
    xs.forEach(x => {
      if (kieu === 'tron') ell(x, e.y, gw * 0.46, gw * 0.46, kinh, d, 0);
      else if (kieu === 'phiCong') shp(c => { c.moveTo(x - gw / 2, e.y - gh / 2); c.lineTo(x + gw / 2, e.y - gh / 2); c.bezierCurveTo(x + gw / 2, e.y + gh * 0.5, x + gw * 0.12, e.y + gh * 0.78, x - gw * 0.06, e.y + gh * 0.3); c.closePath(); }, kinh, d, mau);
      else if (kieu === 'khongVien') { line([[x - gw / 2, e.y - gh / 2], [x + gw / 2, e.y - gh / 2]], d * 0.8, mau); shp(c => rrect(c, x - gw / 2, e.y - gh / 2, gw, gh, 5), kinh, 0); }
      else shp(c => rrect(c, x - gw / 2, e.y - gh / 2, gw, gh, o.bo == null ? 6 : o.bo), kinh, d, mau);
    });
    line([[xs[0] + gw / 2, e.y - gh * 0.18], [xs[1] - gw / 2, e.y - gh * 0.18]], d * 0.75, mau);            // cầu kính
    line([[xs[1] + gw / 2, e.y - gh * 0.30], [xs[1] + gw / 2 + r * 0.12, e.y - gh * 0.44]], d * 0.7, mau);  // càng kính phía trước
  });
}

// ============================================================================
// 5 · DẤU HIỆU TRÊN NGƯỜI — vẽ ở khung toạ độ NGƯỜI (chân ở 0,0)
// ============================================================================

// cổ áo khoác da: ve áo to lật ra, khoá kéo, không cà vạt. Đặt outfit: 'suit', tie: false ở vai.
function aoKhoacDa(o = {}) {
  const mau = o.mau || '#26272a', sang = o.sang || ddSang(o.mau || '#26272a', 26), trong = o.trong || '#1b1c1e';
  return ndCo((K) => {
    const f = K.f, top = NV_T.top, sx = (6 + 18 * K.lk) * f;
    at(0, 0, 0, 1, () => {
      poly([[sx - 30, top - 6], [sx + 30, top - 6], [sx, top + 104]], trong, 2.6);                   // khoảng hở cổ, áo trong
      [-1, 1].forEach(s => shp(c => {                                                                 // ve áo da to, mép lật
        c.moveTo(sx + s * 30, top - 8);
        c.lineTo(sx + s * 58, top + 4);
        c.lineTo(sx + s * 30, top + 62);
        c.lineTo(sx + s * 6, top + 104);
        c.lineTo(sx + s * 2, top + 40);
        c.closePath();
      }, s * f > 0 ? sang : mau, 2.8));
      line([[sx + 2, top + 104], [sx + 4, NV_T.bot - 26]], 2.4);                                      // đường khoá kéo
      for (let i = 0; i < 4; i++) ell(sx + 3, top + 128 + i * 26, 2.4, 2.4, null, 1.8);               // răng khoá
      shp(c => rrect(c, sx + 44 * f - 9, top + 96, 18, 26, 4), sang, 2.2);                            // túi ngực nhỏ
    });
  }, { caSau: true, thanNguoi: true });
}

// cổ lọ (áo len cổ cao)
function coLo(o = {}) {
  const mau = o.mau || '#2d2f33';
  return ndCo((K) => {
    const top = NV_T.top, sx = (6 + 18 * K.lk) * K.f;
    shp(c => { c.moveTo(sx - 40, top + 16); c.quadraticCurveTo(sx, top - 26, sx + 40, top + 16); c.quadraticCurveTo(sx, top + 44, sx - 40, top + 16); c.closePath(); }, mau, 2.8);
  }, { caSau: true, thanNguoi: true });
}

// thẻ đeo cổ (hội nghị, nhân viên)
function theDeoCo(o = {}) {
  const day = o.day || '#3a3f46', the = o.the || '#f1ece1';
  return ndCo((K) => {
    const top = NV_T.top, sx = (6 + 18 * K.lk) * K.f;
    [-1, 1].forEach(s => line([[sx + s * 26, top + 6], [sx + s * 8, top + 92]], 2.4, day));
    shp(c => rrect(c, sx - 22, top + 92, 44, 30, 3), the, 2.4);
    line([[sx - 14, top + 104], [sx + 14, top + 104]], 2.0, '#8c8878');
    line([[sx - 14, top + 112], [sx + 6, top + 112]], 2.0, '#8c8878');
  }, { caSau: true, thanNguoi: true });
}
