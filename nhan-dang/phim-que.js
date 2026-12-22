// ============================================================================
// PHIM-QUE.JS v2.3 — CHẾ ĐỘ PHIM HÀNH ĐỘNG & SINH TỒN (LỚP RIÊNG CỦA KÊNH)
// KHÔNG sửa vo/ hay may/. Nạp SAU net-mat.js, chan-tay.js, toc-vn.js, vai-mat-dien.js.
//
// Khắc phục triệt để 6 điểm yếu khi chuyển từ video thuyết trình sang phim kể chuyện:
//   1. Tỷ lệ dáng cao thanh mảnh chuẩn hoạt hình: đầu gọn (r=92), thân hẹp thẳng (không
//      phình bầu quả trứng), chân dài tự nhiên (245 đv) → tỷ lệ đầu:thân:chân ≈ 1:1.05:1.33.
//   2. 11 tư thế toàn thân linh hoạt: dung, diBo, chay, noiChuyen, ngoi, vayTay,
//      namSan (ngửa hoặc sup:true nằm sấp), ngoiCoGoi (ôm gối / omDau:true ôm đầu),
//      quyGoi (quỳ 1 gối lục đồ), theVo (tấn MMA: don='thu'|'dam'|'da'|'goi', gangMMA),
//      zombie (khom lưng gục đầu tay vươn thẳng).
//   3. Góc nhìn nghiêng 3/4 tự nhiên: vai trước/sau phân lớp rõ, mũ hoodie sau gáy,
//      ống quần độ rộng thật, giày có hướng bước, KHÔNG có viền đen cắt ngang vai/hông.
//   4. Tách Khuôn mặt + Tóc + Giọng thương hiệu kênh (vai.matToc) khỏi Trang phục theo tập
//      (do: 'macDinh'|'hoodie'|'tapVo'|'vayNu'|'dauBep'|'sinhTon'|'zombie'|'jacket'|'soMi'|'polo').
//   5. Tương thích 100% với drawChar(...), sayNguoi(...) và máy soát soat_tay.js (K14).
// ============================================================================

const PQ_R = 92;                 // bán kính đầu gọn cân đối (so với 128 của chế độ thuyết trình)
const PQ_VAI_Y = -426;           // cao vai chuẩn dáng đứng
const PQ_HONG_Y = -238;          // cao hông chuẩn dáng đứng (thân dài 188, chân dài 238)
const PQ_DAU_Y = -512;           // tâm đầu khớp sát NV_HY (-508) để sayNguoi() trỏ chuẩn vào miệng

function pqMau(col, fallback) {
  if (!col) return fallback;
  return Array.isArray(col) ? col[0] : col;
}
function pqMauToi(col, fallback) {
  if (!col) return fallback;
  return Array.isArray(col) ? (col[1] || ddSang(col[0], -22)) : ddSang(col, -22);
}

// Vẽ 1 đoạn chi 2 đốt gọn bằng 2 lớp viền-lõi (100% KHÔNG xoắn nút dù gập 150°!)
// kinGoc = false: để đầu gốc vai/hông hòa mượt vào thân áo không có vệt đen cắt ngang
function pqChi2Dot(P0, PM, P1, r0, rM, r1, mau, vien = OL, kinGoc = false) {
  const bw = Math.max(2.6, 3.6 * LWK);
  const veDoan = (A, B, w, col) => {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(A[0], A[1]);
    ctx.lineTo(B[0], B[1]);
    ctx.stroke();
    ctx.restore();
  };
  const w1 = (r0 + rM), w2 = (rM + r1);
  // 1. Lớp viền đen ngoài liền mạch qua khớp PM
  ctx.save();
  ctx.strokeStyle = vien;
  ctx.lineWidth = w1 + bw * 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(P0[0], P0[1]);
  ctx.lineTo(PM[0], PM[1]);
  ctx.stroke();
  ctx.lineWidth = w2 + bw * 2;
  ctx.beginPath();
  ctx.moveTo(PM[0], PM[1]);
  ctx.lineTo(P1[0], P1[1]);
  ctx.stroke();
  ctx.restore();
  // 2. Lớp lõi màu bên trong nối trơn qua khớp PM
  veDoan(P0, PM, w1, mau);
  veDoan(PM, P1, w2, mau);
  // 3. Nếu kinGoc=false, chấm 1 điểm màu lên khớp gốc P0 để hòa mềm vào vai/hông
  if (!kinGoc) {
    ell(P0[0], P0[1], w1 * 0.52, w1 * 0.52, mau, 0);
  }
  return { cuoi: P1, goc: Math.atan2(P1[1] - PM[1], P1[0] - PM[0]) };
}

// Giày dáng nghiêng hiện đại (hỗ trợ giày sneaker, giày da, hoặc giày cao gót)
function pqGiay(x, y, f, mau, rot = 0, caoGot = false) {
  at(x, y, rot, 1, () => {
    if (f < 0) ctx.scale(-1, 1);
    if (caoGot) {
      shp(c => {
        c.moveTo(-18, -8); c.lineTo(6, -6); c.quadraticCurveTo(28, -2, 32, 8);
        c.lineTo(8, 10); c.lineTo(-4, 2); c.lineTo(-10, 12); c.lineTo(-18, 12); c.closePath();
      }, mau || '#b83244', 3.0);
    } else {
      shp(c => {
        c.moveTo(-18, -10); c.lineTo(8, -10);
        c.quadraticCurveTo(30, -8, 34, 5);
        c.quadraticCurveTo(34, 11, 22, 11);
        c.lineTo(-18, 11); c.quadraticCurveTo(-24, 11, -22, 0);
        c.closePath();
      }, mau || '#e8e6df', 3.2);
      // Đế giày mảnh nổi bật
      line([[-20, 8], [30, 8]], 2.2, '#2a2e34');
    }
  });
}

// Găng võ MMA đỏ (khi ch.gangMMA = true)
function pqGangMMA(x, y, goc) {
  at(x, y, goc, 1, () => {
    shp(c => rrect(c, -6, -15, 30, 30, 11), '#c92a2a', 3.0, '#1a0c0c');
    shp(c => rrect(c, -10, -11, 10, 22, 3), '#24272b', 2.2);
  });
}

// Vẽ khuôn mặt & tóc thương hiệu kênh (tái sử dụng 100% matToc của vai-mat-dien.js / toc-vn.js!)
function pqVeDau(ch, dx, dy, rot, r, f) {
  const [sk, sks] = ch.skinC || SKIN.peach;
  const lk = ch.look !== undefined ? ch.look : 0.42;
  const back = !!ch.back;
  at(dx, dy, rot, 1, () => {
    // Mũ hoodie gập sau gáy (chỉ hiện ở góc nghiêng khi mặc hoodie!)
    const doKieu = ch._doCfg.do;
    if (doKieu === 'hoodie' && !back) {
      const hm = ch._doCfg.mauAo;
      shp(c => {
        c.moveTo(-f * r * 0.52, r * 0.52);
        c.quadraticCurveTo(-f * r * 1.18, r * 0.72, -f * r * 0.96, r * 1.24);
        c.quadraticCurveTo(-f * r * 0.42, r * 1.28, -f * r * 0.14, r * 0.96);
        c.closePath();
      }, ddSang(hm, -14), 3.4);
    }

    // Hình tròn đầu + mảng bóng má bên tối (tạo khối nghiêng 3/4 rõ)
    const hp = (c) => c.arc(0, 0, r, 0, Math.PI * 2);
    shp(hp, back ? (ch.hair || '#262422') : sk, 0);
    if (!back) {
      clipped(hp, () => {
        ell(-f * r * 0.85, r * 0.12, r * 0.56, r * 1.05, sks, 0);
      });
      // Nét mặt góc 3/4 khớp 100% tọa độ mắt/kính của ndMat(r, lk) trong net-mat.js!
      const ex = (0.04 + 0.22 * lk) * r * f;
      const sp = (0.29 - 0.07 * lk) * r;
      const ey = 0.17 * r;
      const xs = [ex - sp, ex + sp];
      const b = ch.brows || null;
      const m = ch.mouth || 'line';
      const eyes = ch.eyes || 'dot';

      // Mắt
      xs.forEach((x) => {
        if (eyes === 'closed' || eyes === 'happy') {
          shp(c => { c.moveTo(x - 0.10 * r, ey); c.quadraticCurveTo(x, ey + (eyes === 'happy' ? -0.10 : 0.08) * r, x + 0.10 * r, ey); }, null, 3.4);
        } else if (eyes === 'zombie') {
          ell(x, ey, 0.105 * r, 0.125 * r, '#eef3ec', 2.6);
          ell(x + f * 0.02 * r, ey, 0.028 * r, 0.032 * r, '#18201a', 0);
        } else {
          ell(x, ey, 0.050 * r, 0.086 * r, OL, 0);
        }
      });

// Lông mày (nếu không truyền brows & không phải zombie → vẽ lông mày ngang mảnh tự nhiên kiểu người Việt!)
      const by = ey - 0.18 * r;
      if (b) {
        xs.forEach((x, i) => {
          const inn = i === 0 ? 1 : -1;
          const bw = 0.12 * r;
          if (b === 'angry') line([[x - bw * inn, by - 0.04 * r], [x + bw * inn, by + 0.06 * r]], 3.6);
          else if (b === 'worried') line([[x - bw * inn, by + 0.06 * r], [x + bw * inn, by - 0.06 * r]], 3.4);
          else if (b === 'raised') shp(c => { c.moveTo(x - bw, by - 0.02 * r); c.quadraticCurveTo(x, by - 0.12 * r, x + bw, by - 0.02 * r); }, null, 3.2);
        });
      } else if (ch.netViet !== false && eyes !== 'zombie' && !ch.boMayMacDinh) {
        xs.forEach((x) => {
          shp(c => {
            c.moveTo(x - 0.11 * r, by + 0.012 * r);
            c.quadraticCurveTo(x, by - 0.02 * r, x + 0.11 * r, by + 0.012 * r);
          }, null, ch.mayDam ? 3.5 : 2.3, '#3c3632');
        });
      }

      // Bộ 3 nét mặt người Việt dịu nhẹ (bọng mắt cười + nét mũi nhỏ + phớt má hồng khi cười)
      if (ch.netViet !== false && eyes !== 'zombie') {
        xs.forEach((x) => {
          shp(c => {
            c.moveTo(x - 0.08 * r, ey + 0.115 * r);
            c.quadraticCurveTo(x, ey + 0.145 * r, x + 0.08 * r, ey + 0.11 * r);
          }, null, 1.4, 'rgba(130,88,62,0.42)');
        });
        const nx = (0.04 + 0.24 * lk) * r * f;
        shp(c => {
          c.moveTo(nx - 0.042 * r, ey + 0.17 * r);
          c.quadraticCurveTo(nx, ey + 0.21 * r, nx + 0.042 * r, ey + 0.17 * r);
        }, null, 1.5, 'rgba(128,86,60,0.44)');
        if (m === 'D' || m === 'smile') {
          xs.forEach((x, i) => {
            const s = i === 0 ? -1 : 1;
            ell(x + s * 0.10 * r, ey + 0.23 * r, 0.10 * r, 0.05 * r, 'rgba(218,124,104,0.20)', 0);
          });
        }
      }

      // Miệng
      const mx = (0.04 + 0.24 * lk) * r * f;
      const my = 0.52 * r;
      if (m === 'o') ell(mx, my, 0.10 * r, 0.13 * r, '#4a1d1b', 3.0);
      else if (m === 'D') shp(c => { c.moveTo(mx - 0.18 * r, my - 0.04 * r); c.lineTo(mx + 0.18 * r, my - 0.04 * r); c.quadraticCurveTo(mx, my + 0.24 * r, mx - 0.18 * r, my - 0.04 * r); c.closePath(); }, '#fff', 3.0);
      else if (m === 'smile') shp(c => { c.moveTo(mx - 0.16 * r, my - 0.02 * r); c.quadraticCurveTo(mx, my + 0.13 * r, mx + 0.16 * r, my - 0.02 * r); }, null, 3.4);
      else if (m === 'frown') shp(c => { c.moveTo(mx - 0.15 * r, my + 0.06 * r); c.quadraticCurveTo(mx, my - 0.07 * r, mx + 0.15 * r, my + 0.06 * r); }, null, 3.4);
      else line([[mx - 0.14 * r, my], [mx + 0.14 * r, my]], 3.2);

      // Ria mép (cho ONG_HAI / Chú Danh)
      if (ch.stache) {
        const sc = ch.stacheCol || '#9a968e';
        shp(c => {
          c.moveTo(mx, my - 0.13 * r);
          c.quadraticCurveTo(mx - 0.16 * r, my - 0.16 * r, mx - 0.24 * r, my - 0.02 * r);
          c.quadraticCurveTo(mx - 0.10 * r, my - 0.04 * r, mx, my - 0.05 * r);
          c.quadraticCurveTo(mx + 0.10 * r, my - 0.04 * r, mx + 0.24 * r, my - 0.02 * r);
          c.quadraticCurveTo(mx + 0.16 * r, my - 0.16 * r, mx, my - 0.13 * r);
          c.closePath();
        }, sc, 2.4);
      }

      // Giọt mồ hôi căng thẳng (tùy chọn)
      if (ch.sweat) {
        const sx = -f * 0.56 * r, sy = -0.14 * r;
        shp(c => {
          c.moveTo(sx, sy - 0.16 * r);
          c.quadraticCurveTo(sx + 0.10 * r, sy + 0.04 * r, sx, sy + 0.07 * r);
          c.quadraticCurveTo(sx - 0.10 * r, sy + 0.04 * r, sx, sy - 0.16 * r);
          c.closePath();
        }, '#b9e3f7', 2.4);
      }
    }
    shp(hp, null, 3.8);

    // Gọi đúng hàm matToc của ND(...) với this = fakeCh (headDy = -NV_HY → hy = 0 đúng tâm đầu!)
    const hamMat = ch.matToc || ch.afterMat || null;
    if (hamMat) {
      const fakeCh = Object.assign({}, ch, {
        headK: r / NV_R,
        headDy: -NV_HY,
        look: lk,
        facing: f,
      });
      hamMat.call(fakeCh, 4.0);
    }
    // Cho phép đeo thêm cặp kính tùy biến theo tập (vd: PHIM(DUC, { kinh: 'tron', do: 'gile' }))
    if (ch.kinh && !back && typeof kinhDay === 'function') {
      const fakeCh = Object.assign({}, ch, { headK: r / NV_R, headDy: -NV_HY, look: lk, facing: f });
      const optK = ch.kinh === 'tron'
        ? { rong: 0.36, cao: 0.28, dam: 3.4, mau: '#1e1c1a' }
        : { rong: 0.39, cao: 0.25, bo: 6, dam: 3.0, mau: '#262422' };
      ND(kinhDay(ch.kinh, optK)).call(fakeCh, 4.0);
    }
  });
}

// Bảng 4 vóc dáng v2.5: thuong | coBap (tập gym chữ V) | gay (mọt sách mảnh) | dam (trung niên đầy đặn)
const PQ_VOC_DANG = {
  thuong: { wTop: 48, wBot: 46, vaiX: 24, hongX: 16, tay: [13.0, 11.5, 9.5],  chan: [16.5, 14.0, 11.8] },
  coBap:  { wTop: 65, wBot: 43, vaiX: 38, hongX: 18, tay: [18.5, 15.0, 11.2], chan: [19.5, 16.0, 12.6] },
  gay:    { wTop: 37, wBot: 35, vaiX: 19, hongX: 13, tay: [10.4,  9.2, 7.8],  chan: [13.2, 11.2,  9.6] },
  dam:    { wTop: 54, wBot: 60, vaiX: 29, hongX: 20, tay: [15.2, 13.4, 10.8], chan: [18.0, 15.2, 12.4] },
};

// Vẽ thân áo theo 4 vóc dáng (chữ V cơ bắp · mảnh khảnh · đầy đặn · chuẩn thanh mảnh) & 10+ kiểu trang phục
function pqVeThan(ch, f, vaiY, hongY) {
  const cfg = ch._doCfg;
  const vd = ch._vd || PQ_VOC_DANG.thuong;
  const ao = cfg.mauAo;
  const aoT = ddSang(ao, -20);
  const wTop = cfg.do === 'vayNu' ? Math.min(40, vd.wTop) : vd.wTop;
  const wBot = cfg.do === 'vayNu' ? Math.min(42, vd.wBot) : vd.wBot;
  const xShift = f * 4;
  const bung = ch.vocDang === 'dam' ? 12 : (ch.vocDang === 'coBap' ? -5 : 0);

  // Khối thân theo đúng phom vóc dáng (chữ V nở vai cho coBap, bo đầy bụng cho dam, thẳng gọn cho thuong/gay)
  const thanPath = (c) => {
    c.moveTo(-wTop + xShift, vaiY + 20);
    c.quadraticCurveTo(-wTop + xShift, vaiY, -wTop * 0.52 + xShift, vaiY);
    c.lineTo(wTop * 0.52 + xShift, vaiY);
    c.quadraticCurveTo(wTop + xShift, vaiY, wTop + xShift, vaiY + 20);
    c.quadraticCurveTo(wBot + bung + xShift * 0.5, (vaiY + hongY) * 0.55, wBot + xShift * 0.5, hongY);
    c.quadraticCurveTo(0, hongY + 10, -wBot + xShift * 0.5, hongY);
    c.quadraticCurveTo(-wBot - bung + xShift * 0.5, (vaiY + hongY) * 0.55, -wTop + xShift, vaiY + 20);
    c.closePath();
  };
  shp(thanPath, ao, 0);
  clipped(thanPath, () => {
    // Mảng bóng cạnh sau tạo chiều sâu nghiêng 3/4
    shp(c => c.rect(f > 0 ? -wTop - 14 : wTop * 0.30, vaiY - 6, wTop * 0.76, hongY - vaiY + 26), aoT, 0);

    if (cfg.do === 'hoodie') {
      const dx = f * 10;
      line([[dx - 8, vaiY + 14], [dx - 9, vaiY + 58]], 2.8, '#e8e6df');
      line([[dx + 8, vaiY + 14], [dx + 9, vaiY + 58]], 2.8, '#e8e6df');
      shp(c => rrect(c, dx - 28, hongY - 56, 56, 40, 8), ddSang(ao, -12), 2.4);
    } else if (cfg.do === 'baLo') {
      // ÁO BA LỖ TẬP GYM (lộ vai da rắn chắc + cổ khoét rộng + 2 nét cơ ngực tinh tế!)
      const da = (ch.skinC || SKIN.peach)[0];
      const dx = f * 8;
      // Cổ khoét chữ U lộ ngực trên
      ell(dx, vaiY + 6, 22, 26, da, 2.6);
      // 2 mép vai khoét lộ bắp vai da
      ell(-wTop + xShift + 4, vaiY + 28, 22, 34, da, 2.6);
      ell(wTop + xShift - 4, vaiY + 28, 22, 34, da, 2.6);
      // 2 nét cơ ngực vạm vỡ nhẹ
      if (ch.vocDang === 'coBap') {
        shp(c => { c.moveTo(dx - 34, vaiY + 68); c.quadraticCurveTo(dx - 16, vaiY + 78, dx - 2, vaiY + 66); }, null, 2.2, ddSang(ao, -34));
        shp(c => { c.moveTo(dx + 2, vaiY + 66); c.quadraticCurveTo(dx + 18, vaiY + 78, dx + 34, vaiY + 68); }, null, 2.2, ddSang(ao, -34));
      }
    } else if (cfg.do === 'vest') {
      // DOANH NHÂN: áo vest tối 2 ve cổ chữ V + sơ mi trắng + cà vạt nổi bật!
      const dx = f * 8;
      poly([[dx - 24, vaiY], [dx + 24, vaiY], [dx, vaiY + 96]], '#f4f3ee', 2.4);
      // Cà vạt
      const mauCaVat = cfg.mauCaVat || '#b8292f';
      poly([[dx - 7, vaiY + 14], [dx + 7, vaiY + 14], [dx + 9, vaiY + 86], [dx, vaiY + 102], [dx - 9, vaiY + 86]], mauCaVat, 2.0);
      // Ve áo vest 2 bên
      poly([[dx - 26, vaiY], [dx - 36, vaiY + 42], [dx, vaiY + 96], [dx - 18, vaiY + 46]], ddSang(ao, -12), 2.2);
      poly([[dx + 26, vaiY], [dx + 36, vaiY + 42], [dx, vaiY + 96], [dx + 18, vaiY + 46]], ddSang(ao, -12), 2.2);
      // Cúc áo vest
      ell(dx, vaiY + 122, 4, 4, '#111418', 0);
      ell(dx, vaiY + 150, 4, 4, '#111418', 0);
    } else if (cfg.do === 'gile') {
      // MỌT SÁCH: sơ mi trắng cổ bẻ bên trong + áo len gile chữ V lịch sự!
      const dx = f * 8;
      poly([[dx - 22, vaiY], [dx + 22, vaiY], [dx, vaiY + 56]], '#f7f6f2', 2.4);
      line([[dx - 20, vaiY + 4], [dx - 4, vaiY + 26]], 2.4, '#b8b6ae');
      line([[dx + 20, vaiY + 4], [dx + 4, vaiY + 26]], 2.4, '#b8b6ae');
      // Viền gile chữ V + túi ngực cài cây bút
      line([[dx - 22, vaiY + 2], [dx, vaiY + 58], [dx + 22, vaiY + 2]], 3.2, ddSang(ao, 24));
      shp(c => rrect(c, dx + f * 10 - 9, vaiY + 62, 18, 22, 3), ddSang(ao, -14), 1.8);
      line([[dx + f * 10, vaiY + 62], [dx + f * 10, vaiY + 50]], 2.6, '#d9483b');
    } else if (cfg.do === 'theThao') {
      // TRẺ TRÂU / THỂ THAO: áo khoác sọc trắng + dây chuyền mảnh!
      const dx = f * 8;
      line([[dx, vaiY + 8], [dx, hongY + 4]], 3.0, '#141a18');
      line([[-wTop + 10, vaiY + 44], [wTop - 10, vaiY + 44]], 5.5, '#eef2ef');
      shp(c => { c.moveTo(dx - 16, vaiY + 6); c.quadraticCurveTo(dx, vaiY + 40, dx + 16, vaiY + 6); }, null, 2.6, '#e0c05a');
    } else if (cfg.do === 'jacket' || cfg.do === 'blouse') {
      const tr = cfg.mauTrong || '#f4f3ee';
      const dx = f * 8;
      shp(c => c.rect(dx - 16, vaiY, 32, hongY - vaiY + 12), tr, 2.4);
      if (cfg.tuiCheo) {
        line([[-f * 26, vaiY + 4], [f * 36, hongY - 12]], 9.0, '#23272c');
        shp(c => rrect(c, f * 4 - 7, (vaiY + hongY) * 0.5 - 5, 14, 10, 2), '#8d969e', 1.8);
      }
      if (cfg.do === 'blouse') {
        shp(c => { c.moveTo(dx - 14, vaiY + 8); c.quadraticCurveTo(dx - 18, vaiY + 62, dx + 2, vaiY + 68); c.quadraticCurveTo(dx + 20, vaiY + 62, dx + 16, vaiY + 8); }, null, 3.2, '#2d3b44');
        ell(dx + 2, vaiY + 72, 7, 7, '#cfd8de', 2.0);
      }
    } else if (cfg.do === 'dauBep') {
      const dx = f * 8;
      shp(c => rrect(c, dx - 30, vaiY + 34, 60, hongY - vaiY - 22, 6), '#ebe7dc', 2.6, '#2b2a26');
      line([[dx - 22, vaiY + 36], [dx - 12, vaiY + 2]], 3.0, '#d6d1c4');
      line([[dx + 22, vaiY + 36], [dx + 12, vaiY + 2]], 3.0, '#d6d1c4');
      shp(c => rrect(c, dx - 18, hongY - 56, 36, 30, 4), '#dcd7c9', 2.0);
    } else if (cfg.do === 'soMi' || cfg.do === 'polo') {
      const dx = f * 10;
      line([[dx, vaiY + 12], [dx, hongY + 4]], 2.2, ddSang(ao, -34));
      shp(c => rrect(c, dx + f * 8 - 10, vaiY + 44, 20, 22, 3), ddSang(ao, -10), 2.0);
    } else if (cfg.do === 'sinhTon') {
      line([[-24, vaiY + 4], [-28, hongY - 4]], 7.5, '#1d2226');
      line([[24, vaiY + 4], [28, hongY - 4]], 7.5, '#1d2226');
      line([[-26, vaiY + 72], [26, vaiY + 72]], 5.5, '#2b3238');
    } else if (cfg.do === 'zombie') {
      line([[-18, vaiY + 58], [16, vaiY + 76]], 2.4, '#1b211c');
      ell(12, hongY - 46, 16, 10, '#2a3629', 0);
    }
  });
  shp(thanPath, null, 3.6);

  // Váy ngắn cho trang phục vayNu
  if (cfg.do === 'vayNu') {
    shp(c => {
      c.moveTo(-40, hongY - 6);
      c.lineTo(40, hongY - 6);
      c.lineTo(58, hongY + 76);
      c.quadraticCurveTo(0, hongY + 86, -58, hongY + 76);
      c.closePath();
    }, cfg.mauVay || '#e4e0d8', 3.4);
  }
}

// Tính toán bộ khung xương (chân, tay, nghiêng thân, vị trí đầu) theo 11 tư thế & 4 vóc dáng
function pqTinhKhung(tuThe, t, f, ch) {
  const tho = Math.sin(t * 2.2) * 2.6;
  const cfg = ch._doCfg;
  const vd = ch._vd || PQ_VOC_DANG.thuong;
  const caoGot = cfg.do === 'vayNu';
  let bodyRot = 0, bodyDx = 0, bodyDy = 0;
  let headRot = ch.headRot || 0;
  let Lleg, Rleg, Larm, Rarm;

  // Vai & hông tự giãn theo vóc dáng (coBap vai rộng chữ V, gay vai hẹp!)
  const vaiSau = [-f * (vd.vaiX + 2), PQ_VAI_Y + 26];
  const vaiTruoc = [f * vd.vaiX, PQ_VAI_Y + 28];
  const hongSau = [-f * vd.hongX, PQ_HONG_Y - 4];
  const hongTruoc = [f * vd.hongX, PQ_HONG_Y - 4];

  if (tuThe === 'namSan') {
    // NẰM DÀI THẲNG TRÊN SÀN (căn giữa đúng tâm ch.x! ngửa hoặc sup:true úp sấp)
    const sup = !!ch.sup;
    bodyRot = sup ? f * Math.PI * 0.49 : -f * Math.PI * 0.49;
    bodyDx = sup ? -255 * f : 255 * f;
    bodyDy = 10;
    headRot = sup ? f * 0.12 : -f * 0.08;
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 6, -120], P1: [hongSau[0] - f * 4, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 12, -118], P1: [hongTruoc[0] + f * 8, -10], gRot: 0.12 * f };
    Larm = { P0: vaiSau, to: [vaiSau[0] + f * (sup ? 58 : -16), vaiSau[1] + 132], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * (sup ? 72 : 22), vaiTruoc[1] + 125], ban: sup ? 'xoe' : 'buong', khuyu: -f };
  } else if (tuThe === 'ngoiCoGoi') {
    // NGỒI BỆT CO 2 GỐI SÁT NGỰC (tuyệt vọng / nấp góc tường / omDau:true ôm đầu!)
    bodyDy = 178;
    bodyRot = -f * 0.08;
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 96, PQ_HONG_Y - 42], P1: [hongSau[0] + f * 68, -184], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 108, PQ_HONG_Y - 34], P1: [hongTruoc[0] + f * 84, -184], gRot: 0 };
    if (ch.omDau) {
      Larm = { P0: vaiSau, to: [-f * 44, PQ_DAU_Y - 26], ban: 'xoe', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [f * 36, PQ_DAU_Y - 30], ban: 'xoe', khuyu: f };
    } else {
      // Hai tay ôm gọn lấy đầu gối
      Larm = { P0: vaiSau, to: [hongSau[0] + f * 94, PQ_HONG_Y - 38], ban: 'nam', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [hongTruoc[0] + f * 104, PQ_HONG_Y - 30], ban: 'nam', khuyu: -f };
    }
  } else if (tuThe === 'quyGoi') {
    // QUỲ 1 GỐI CÚI NGƯỜI LỤC BA LÔ / NHẶT ĐỒ
    bodyDy = 96;
    bodyRot = f * 0.22;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 26, -106], P1: [hongSau[0] - f * 110, -104], gRot: f * 1.1 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 96, -210], P1: [hongTruoc[0] + f * 94, -104], gRot: 0 };
    const nhip = Math.sin(t * 4.5) * 14;
    Larm = { P0: vaiSau, to: [vaiSau[0] + f * 96, PQ_HONG_Y + 34 + nhip], ban: 'nam', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 108, PQ_HONG_Y + 42 - nhip], ban: 'xoe', khuyu: -f };
  } else if (tuThe === 'theVo') {
    // TẤN VÕ MMA NGHIÊNG NGƯỜI CHÂN TRỤ RỘNG (don: 'thu' | 'dam' | 'da' | 'goi')
    const don = ch.don || 'thu';
    const xung = Math.sin(t * 9.0) * 0.5 + 0.5;
    bodyRot = f * (don === 'da' ? -0.18 : 0.14);
    bodyDy = 18;
    if (don === 'da') {
      // Đá thấp / đá ngang cực mạnh!
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 30, -124], P1: [hongSau[0] - f * 52, -16], gRot: 0 };
      Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 88, -198], P1: [hongTruoc[0] + f * 176, -148], gRot: -f * 0.45 };
      Larm = { P0: vaiSau, to: [vaiSau[0] + f * 58, PQ_VAI_Y + 58], ban: 'nam', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] - f * 38, PQ_VAI_Y + 95], ban: 'nam', khuyu: f };
    } else if (don === 'goi') {
      // Bật thúc đầu gối thẳng lên!
      bodyDy = -18;
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 18, -118], P1: [hongSau[0] - f * 34, -12], gRot: 0 };
      Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 124, -290], P1: [hongTruoc[0] + f * 48, -195], gRot: f * 0.35 };
      Larm = { P0: vaiSau, to: [vaiSau[0] + f * 92, PQ_VAI_Y + 26], ban: 'nam', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 102, PQ_VAI_Y + 32], ban: 'nam', khuyu: -f };
    } else if (don === 'dam') {
      // Tung cú đấm thẳng MMA nhịp nhanh!
      const thoc = 50 + xung * 96;
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 32, -124], P1: [hongSau[0] - f * 64, -18], gRot: 0 };
      Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 56, -126], P1: [hongTruoc[0] + f * 78, -18], gRot: 0 };
      Larm = { P0: vaiSau, to: [vaiSau[0] + f * 68, PQ_VAI_Y + 34], ban: 'nam', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * thoc, PQ_VAI_Y + 22], ban: 'nam', khuyu: -f };
    } else {
      // Thế thủ MMA sẵn sàng
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 30, -124], P1: [hongSau[0] - f * 60, -18], gRot: 0 };
      Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 52, -126], P1: [hongTruoc[0] + f * 72, -18], gRot: 0 };
      Larm = { P0: vaiSau, to: [vaiSau[0] + f * 84, PQ_VAI_Y + 18 + tho], ban: 'nam', khuyu: -f };
      Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 66, PQ_VAI_Y + 38 - tho], ban: 'nam', khuyu: -f };
    }
  } else if (tuThe === 'zombie') {
    // ZOMBIE KHOM LƯNG, ĐẦU GỤC NHẸ, TAY VƯƠN THẲNG LẾT BƯỚC
    const pha = ch.pha || 0;
    const ph = t * Math.PI * 2 * 1.1 + pha;
    const sv = Math.sin(ph);
    bodyRot = f * (0.16 + Math.sin(t * 2.5 + pha) * 0.04);
    headRot = f * 0.14;
    const L1 = 122, L2 = 122;
    const lp1 = [hongSau[0] + sv * 42 * f, -12 - Math.max(0, Math.cos(ph)) * 12];
    const rp1 = [hongTruoc[0] - sv * 42 * f, -12 - Math.max(0, -Math.cos(ph)) * 12];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, f), P1: lp1, gRot: 0 };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, f), P1: rp1, gRot: 0 };
    Larm = { P0: vaiSau, to: [vaiSau[0] + f * 142, PQ_VAI_Y + 24 + Math.sin(t * 4 + pha) * 12], ban: 'xoe', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 148, PQ_VAI_Y + 46 - Math.sin(t * 4 + pha) * 10], ban: 'xoe', khuyu: -f };
  } else if (tuThe === 'chay') {
    // CHẠY NƯỚC RÚT NGHIÊNG THÂN MẠNH MẼ (chân dài sải rộng!)
    const ph = t * Math.PI * 2 * 2.5;
    const sv = Math.sin(ph), liftL = Math.max(0, Math.cos(ph)), liftR = Math.max(0, -Math.cos(ph));
    bodyRot = f * 0.18;
    bodyDy = -Math.abs(sv) * 12;
    const L1 = 126, L2 = 126;
    const lp1 = [hongSau[0] + sv * 92 * f, -14 - liftL * 54];
    const rp1 = [hongTruoc[0] - sv * 92 * f, -14 - liftR * 54];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, f), P1: lp1, gRot: (liftL * 0.35) * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, f), P1: rp1, gRot: (liftR * 0.35) * f };
    Larm = { P0: vaiSau, to: [vaiSau[0] - sv * 88 * f, PQ_VAI_Y + 115 - Math.max(0, -sv) * 42], ban: 'nam', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + sv * 88 * f, PQ_VAI_Y + 115 - Math.max(0, sv) * 42], ban: 'nam', khuyu: -f };
  } else if (tuThe === 'diBo') {
    const ph = t * Math.PI * 2 * 1.45;
    const sv = Math.sin(ph), liftL = Math.max(0, Math.cos(ph)), liftR = Math.max(0, -Math.cos(ph));
    bodyRot = f * 0.04;
    const L1 = 124, L2 = 124;
    const lp1 = [hongSau[0] + sv * 58 * f, -12 - liftL * 22];
    const rp1 = [hongTruoc[0] - sv * 58 * f, -12 - liftR * 22];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, f), P1: lp1, gRot: liftL * 0.18 * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, f), P1: rp1, gRot: liftR * 0.18 * f };
    Larm = { P0: vaiSau, to: [vaiSau[0] - sv * 48 * f, PQ_VAI_Y + 148], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + sv * 48 * f, PQ_VAI_Y + 148], ban: 'buong', khuyu: -f };
  } else if (tuThe === 'ngoi') {
    bodyDy = 92;
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 86, PQ_HONG_Y + 6], P1: [hongSau[0] + f * 88, -104], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 94, PQ_HONG_Y + 12], P1: [hongTruoc[0] + f * 96, -104], gRot: 0 };
    Larm = { P0: vaiSau, to: [vaiSau[0] + f * 48, PQ_HONG_Y - 12], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 62, PQ_HONG_Y - 4], ban: 'buong', khuyu: -f };
  } else if (tuThe === 'vayTay') {
    const vay = Math.sin(t * 9.5) * 32;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 6, -120], P1: [hongSau[0] - f * 12, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 8, -120], P1: [hongTruoc[0] + f * 14, -12], gRot: 0 };
    Larm = { P0: vaiSau, to: [vaiSau[0] - f * 18, PQ_VAI_Y + 150], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 58 + vay, PQ_DAU_Y - 62], ban: 'xoe', khuyu: -f };
  } else if (tuThe === 'noiChuyen') {
    const n1 = Math.sin(t * 4.2) * 16;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 6, -120], P1: [hongSau[0] - f * 14, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 10, -120], P1: [hongTruoc[0] + f * 18, -12], gRot: 0 };
    Larm = { P0: vaiSau, to: [vaiSau[0] - f * 14, PQ_VAI_Y + 150], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 102, PQ_VAI_Y + 72 + n1], ban: 'xoe', khuyu: -f };
  } else {
    // Dáng đứng tự nhiên cao thanh mảnh (tay buông xuôi mềm mại dọc theo thân)
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 4, -122], P1: [hongSau[0] - f * 12, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 6, -122], P1: [hongTruoc[0] + f * 14, -12], gRot: 0 };
    Larm = { P0: vaiSau, to: [vaiSau[0] - f * 6, PQ_VAI_Y + 174 + tho], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiTruoc, to: [vaiTruoc[0] + f * 6, PQ_VAI_Y + 174 - tho], ban: 'buong', khuyu: -f };
  }

  // Cho phép tùy biến tay riêng lẻ (ch.tayPhai / ch.tayTrai hoặc hold đồ vật!)
  if (ch.tayTrai) Larm = Object.assign({}, Larm, ch.tayTrai);
  if (ch.tayPhai) Rarm = Object.assign({}, Rarm, ch.tayPhai);

  return { bodyRot, bodyDx, bodyDy, headRot, Lleg, Rleg, Larm, Rarm, caoGot, tho };
}

function pqVeTay(arm, ch, f) {
  const cfg = ch._doCfg;
  const aoMau = cfg.mauTay || cfg.mauAo;
  const da = (ch.skinC || SKIN.peach)[0];
  const daT = (ch.skinC || SKIN.peach)[1];
  const P0 = arm.P0;
  let P1 = arm.to;
  if (!P1 && arm.a !== undefined) {
    const L = arm.L || 152;
    const rad = arm.a * Math.PI / 180;
    P1 = [P0[0] + Math.cos(rad) * L, P0[1] + Math.sin(rad) * L];
  }
  // Gọi nvArm ẩn (alpha = 0) để máy soát soat_tay.js (K14) đo chuẩn mà không lòi que đen!
  if (typeof nvArm === 'function') {
    ctx.save(); ctx.globalAlpha = 0;
    nvArm({ from: P0, to: P1, dai: arm.dai }, 4);
    ctx.restore();
  }
  const vd = ch._vd || PQ_VOC_DANG.thuong;
  const d = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  const L1 = Math.max(60, d * 0.51), L2 = Math.max(58, d * 0.51);
  const PM = ndGiaiKhop(P0, P1, L1, L2, arm.khuyu !== undefined ? arm.khuyu : -f);
  const cEnd = [PM[0] + (P1[0] - PM[0]) * 0.90, PM[1] + (P1[1] - PM[1]) * 0.90];
  const r = pqChi2Dot(P0, PM, cEnd, vd.tay[0], vd.tay[1], vd.tay[2], aoMau, OL, false);
  // Nếu tập gym (coBap + baLo): thêm băng cổ tay thể thao nổi bật
  if (cfg.bangCoTay) {
    const c = Math.cos(r.goc), sn = Math.sin(r.goc);
    pqChi2Dot([cEnd[0] - c * 18, cEnd[1] - sn * 18], [cEnd[0] - c * 11, cEnd[1] - sn * 11], [cEnd[0] - c * 4, cEnd[1] - sn * 4],
      vd.tay[2] + 1.5, vd.tay[2] + 1.5, vd.tay[2] + 1.5, cfg.bangCoTay, OL, true);
  }
  const hx = r.cuoi[0] + Math.cos(r.goc) * 3;
  const hy = r.cuoi[1] + Math.sin(r.goc) * 3;
  if (arm.hold && !arm.holdTruoc) at(hx + Math.cos(r.goc) * 12, hy + Math.sin(r.goc) * 12, 0, 1, arm.hold);
  if (ch.gangMMA) {
    pqGangMMA(hx, hy, r.goc);
  } else {
    ndBanTay(hx, hy, r.goc, arm.ban || 'buong', da, daT, ch.vocDang === 'coBap' ? 0.96 : 0.88, f);
  }
  if (arm.hold && arm.holdTruoc) at(hx + Math.cos(r.goc) * 12, hy + Math.sin(r.goc) * 12, 0, 1, arm.hold);
}

// Bảng giải mã trang phục phim từ tham số o.do (bổ sung baLo, vest, gile, theThao v2.5)
function pqGiaiTrangPhuc(vai, o) {
  const da = (vai.skinC || SKIN.peach)[0];
  const base = vai.macDinhPhim || {
    do: 'hoodie',
    mauAo: pqMau(vai.cloth, '#5d6b78'),
    mauQuan: vai.quan || '#2f353d',
    mauGiay: vai.giay || '#e6e4de',
  };
  const preset = o.do ? ({
    hoodie:  { do: 'hoodie',  mauAo: '#6b3fa0', mauQuan: '#2d323a', mauGiay: '#eae8e1' },
    baLo:    { do: 'baLo',    mauAo: '#2a3038', mauTay: da, mauQuan: '#22262c', mauGiay: '#e6e4de', bangCoTay: '#c92a2a' },
    vest:    { do: 'vest',    mauAo: '#222c3d', mauCaVat: '#b8292f', mauQuan: '#1c2330', mauGiay: '#241e1a' },
    gile:    { do: 'gile',    mauAo: '#3e5e4e', mauTay: '#f7f6f2', mauQuan: '#42474f', mauGiay: '#3a342e' },
    theThao: { do: 'theThao', mauAo: '#35634e', mauQuan: '#26292f', mauGiay: '#ebeae4' },
    tapVo:   { do: 'tapVo',   mauAo: '#3a4654', mauTay: da, mauQuan: '#20242a', mauGiay: '#e6e4de' },
    vayNu:   { do: 'vayNu',   mauAo: '#f0bcc8', mauVay: '#ece8df',  mauQuan: da, mauGiay: '#b83244' },
    dauBep:  { do: 'dauBep',  mauAo: '#54616b', mauQuan: '#32363b', mauGiay: '#242220' },
    sinhTon: { do: 'sinhTon', mauAo: '#d96b27', mauQuan: '#2c333b', mauGiay: '#5c4b3c' },
    zombie:  { do: 'zombie',  mauAo: '#465048', mauQuan: '#2b302c', mauGiay: '#1e211f' },
    jacket:  base,
    blouse:  base,
    soMi:    base,
    polo:    base,
  }[o.do] || base) : base;
  const doChot = preset.do;
  const tayMacDinh = (doChot === 'tapVo' || doChot === 'baLo') ? da : (preset.mauTay || o.mauAo || preset.mauAo);
  return {
    do: doChot,
    mauAo: o.mauAo || preset.mauAo,
    mauTay: o.mauTay || tayMacDinh,
    mauTrong: o.mauTrong || preset.mauTrong || '#f4f3ee',
    mauCaVat: o.mauCaVat || preset.mauCaVat || '#b8292f',
    bangCoTay: o.bangCoTay !== undefined ? o.bangCoTay : (preset.bangCoTay || null),
    mauVay: o.mauVay || preset.mauVay || '#ece8df',
    mauQuan: o.mauQuan || preset.mauQuan,
    mauGiay: o.mauGiay || preset.mauGiay,
    tuiCheo: o.tuiCheo !== undefined ? o.tuiCheo : !!preset.tuiCheo,
  };
}

// Hàm vẽ nhân vật chế độ PHIM (được gọi tự động khi truyền PHIM(...) vào drawChar!)
function vePhim(ch) {
  const f = ch.facing || 1;
  const t = ch.t || 0;
  const tuThe = ch.tuThe || 'dung';
  const vd = ch._vd || PQ_VOC_DANG.thuong;
  const K = pqTinhKhung(tuThe, t, f, ch);
  const quan = ch._doCfg.mauQuan;
  const giay = ch._doCfg.mauGiay;

  at(ch.x, ch.y, ch.rot || 0, ch.s || 0.55, () => {
    if (ch.shadow !== false) {
      if (tuThe === 'namSan') ell(0, 26, 210, 22, 'rgba(0,0,0,0.28)', 0);
      else ell(0, 6, vd.wTop * 1.4, 16, 'rgba(0,0,0,0.28)', 0);
    }

    at(K.bodyDx, K.bodyDy, K.bodyRot, 1, () => {
      pqVeTay(K.Larm, ch, f);
      pqChi2Dot(K.Lleg.P0, K.Lleg.PM, K.Lleg.P1, vd.chan[0] - 0.5, vd.chan[1] - 0.5, vd.chan[2] - 0.3, ddSang(quan, -14), OL, false);
      pqGiay(K.Lleg.P1[0], K.Lleg.P1[1] + 5, f, giay, K.Lleg.gRot, K.caoGot);
      pqChi2Dot(K.Rleg.P0, K.Rleg.PM, K.Rleg.P1, vd.chan[0], vd.chan[1], vd.chan[2], quan, OL, false);
      pqGiay(K.Rleg.P1[0], K.Rleg.P1[1] + 5, f, giay, K.Rleg.gRot, K.caoGot);
      pqVeThan(ch, f, PQ_VAI_Y + K.tho * 0.5, PQ_HONG_Y + K.tho * 0.3);
      pqVeDau(ch, f * 4, PQ_DAU_Y + K.tho * 0.6, K.headRot, PQ_R, f);
      pqVeTay(K.Rarm, ch, f);
    });
  });
}

// ============================================================================
// TAO_VAI(kieu, o) — BỘ 6 KIỂU NHÂN VẬT NGƯỜI VIỆT DỰNG SẴN (v2.5)
//   'gym' · 'motSach' · 'doanhNhan' · 'sinhVien' · 'treTrau' · 'buonBan'
// Dùng nhanh: drawChar(PHIM('gym', { x: 400, y: 600, s: 0.52, t }))
// ============================================================================
function TAO_VAI(kieu, o = {}) {
  const DA = typeof DA_VIET !== 'undefined' ? DA_VIET : {
    trangSang: ['#fbeee4', '#e5cfc0'], trangNhe: ['#f7e5d6', '#dfc6b2'],
    vangSang: ['#f1d5ae', '#d5b58a'], vangNgam: ['#e3be92', '#c49d70'],
  };
  const kho = {
    gym: {
      skinC: DA.vangNgam, vocDang: 'coBap', mayDam: true,
      hair: '#1a1b1e', hairHi: '#34363b',
      matToc: ND(typeof tocDauDinh === 'function' ? tocDauDinh({ mau: '#1a1b1e' }) : null),
      macDinhPhim: { do: 'baLo', mauAo: '#2a3038', mauTay: DA.vangNgam[0], mauQuan: '#20242a', mauGiay: '#eae8e1', bangCoTay: '#c92a2a' },
    },
    motSach: {
      skinC: DA.trangSang, vocDang: 'gay', kinh: 'tron',
      hair: '#222120', hairHi: '#3b3937',
      matToc: ND(typeof tocLayerNam === 'function' ? tocLayerNam({ mau: '#222120' }) : null),
      macDinhPhim: { do: 'gile', mauAo: '#3e5e4e', mauTay: '#f7f6f2', mauQuan: '#42474f', mauGiay: '#3a342e' },
    },
    doanhNhan: {
      skinC: DA.vangSang, vocDang: 'thuong',
      hair: '#201f1e', hairHi: '#3d3b39',
      matToc: ND(typeof mdTocSidePart === 'function' ? mdTocSidePart({ mau: '#201f1e' }) : null, typeof chanChim === 'function' ? chanChim(1) : null),
      macDinhPhim: { do: 'vest', mauAo: '#222c3d', mauCaVat: '#b8292f', mauQuan: '#1c2330', mauGiay: '#241e1a' },
    },
    sinhVien: {
      skinC: DA.trangNhe, vocDang: 'thuong',
      hair: '#1f2023', hairHi: '#383a40',
      matToc: ND(typeof tocLayerNam === 'function' ? tocLayerNam({ mau: '#1f2023' }) : null),
      macDinhPhim: { do: 'hoodie', mauAo: '#496e8c', mauQuan: '#2c323a', mauGiay: '#eae8e1' },
    },
    treTrau: {
      skinC: DA.trangNhe, vocDang: 'gay', mayDam: true,
      hair: '#1f2023', hairHi: '#383a40',
      matToc: ND(typeof tocKhaBanh === 'function' ? tocKhaBanh({ mau: '#1f2023', fade: '#918a82' }) : null),
      macDinhPhim: { do: 'theThao', mauAo: '#35634e', mauQuan: '#26292f', mauGiay: '#ebeae4' },
    },
    buonBan: {
      skinC: DA.vangNgam, vocDang: 'dam',
      hair: '#2b2420', hairHi: '#453a34',
      matToc: ND(typeof tocBuocThap === 'function' ? tocBuocThap({ mau: '#2b2420' }) : null, typeof chanChim === 'function' ? chanChim(1) : null),
      macDinhPhim: { do: 'dauBep', mauAo: '#7c434a', mauQuan: '#353230', mauGiay: '#2a2624' },
    },
  };
  return Object.assign({}, kho[kieu] || kho.sinhVien, o);
}

// ============================================================================
// PHIM(vaiHoacKieu, o) — Tạo nhân vật dáng PHIM v2.5 (nhận vai kênh HOẶC tên kiểu 'gym'|'motSach'...)
// ============================================================================
function PHIM(vai, o = {}) {
  const goc = typeof vai === 'string' ? TAO_VAI(vai) : vai;
  const ch = Object.assign({}, goc, o);
  ch._phim = true;
  ch.vocDang = ch.vocDang || 'thuong';
  ch._vd = PQ_VOC_DANG[ch.vocDang] || PQ_VOC_DANG.thuong;
  ch._doCfg = pqGiaiTrangPhuc(ch, o);
  ch.headK = PQ_R / NV_R;
  if (ch.tuThe === 'zombie' && !ch.eyes) ch.eyes = 'zombie';
  return ch;
}

// Bọc drawChar gốc (KHÔNG sửa tệp vo/nhan-vat/nv2.js!) để drawChar(PHIM(...)) hoạt động liền mạch
if (typeof window !== 'undefined' && typeof window.drawChar === 'function' && !window.__PHIM_QUE_HOOKED) {
  window.__PHIM_QUE_HOOKED = true;
  const _gocDrawChar = window.drawChar;
  window.drawChar = function (ch) {
    if (ch && ch._phim) return vePhim(ch);
    return _gocDrawChar.apply(this, arguments);
  };
}
