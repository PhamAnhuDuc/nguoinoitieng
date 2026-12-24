// ============================================================================
// PHIM-QUE.JS v3.0 — CHẾ ĐỘ PHIM HÀNH ĐỘNG & SINH TỒN TỐC ĐỘ CAO (LỚP RIÊNG KÊNH)
// KHÔNG sửa vo/ hay may/. Nạp SAU net-mat.js, chan-tay.js, toc-vn.js, vai-mat-dien.js.
//
// Nâng cấp v3.0 (dứt điểm "hoạt ảnh chậm" & "cảnh đứng yên"):
//   · Multi-Beat trong 1 shot (`nhip: [{ t: 0, tuThe, x, y, eyes, brows, mouth, ... }, ...]`):
//     1 nhân vật tự chuyển mượt qua 2-3 hành động & biểu cảm trong cùng 1 shot!
//   · Cử chỉ nói & nhún vai gắn biên độ giọng thật 30fps (`voId` → đọc `VO[voId].loud`).
//   · Đủ biểu cảm điện ảnh: `eyes: 'wide' | 'sq' | 'happy' | 'closed' | 'zombie'`,
//     `mouth: 'grit' | 'gao' | 'o' | 'D' | 'smile' | 'frown' | 'wavy' | 'line'`.
//   · 5 tư thế hành động mới (tổng 18 tư thế): `giatMinh`, `chiTay`, `dayVat`, `moCua`, `quayDau`.
//   · Đòn đánh `theVo` hỗ trợ combo nhiều cú (`tDon: [0.25, 0.95, 1.65]`, `don: ['dam','da','vung']`).
//   · Bụi chân tự động khi chạy / phanh gấp (`buiChan !== false`).
// ============================================================================

// Đọc biên độ giọng nói 30fps từ VO (may/sync.js + giong.js) để lái cử chỉ tay & gật đầu tự nhiên
function pqAmLuong(voId) {
  if (!voId || typeof VO === 'undefined' || !VO || !VO[voId] || !VO[voId].loud) return 0;
  const l = VO[voId];
  const fps = typeof FPS !== 'undefined' ? FPS : 30;
  const gt = typeof GT !== 'undefined' ? GT : 0;
  const gf = typeof GF !== 'undefined' ? GF : Math.round(gt * fps);
  if (gt < l.start || gt >= l.end) return 0;
  const idx = gf - Math.round(l.start * fps);
  if (idx < 0 || idx >= l.loud.length) return 0;
  return clamp(l.loud[idx] || 0, 0, 1);
}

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
    if (back) {
      // v3.1 (chuẩn 5.5.5): lộ lưỡi liềm da gáy tối nhẹ ở đáy đầu + vệt sáng tóc sau để không thành quả bóng đen!
      clipped(hp, () => {
        ell(0, r * 0.96, r * 0.82, r * 0.44, sks, 0);
        ell(-f * r * 0.22, -r * 0.42, r * 0.44, r * 0.16, ch.hairHi || ddSang(ch.hair || '#262422', 20), 0, -0.15 * f);
      });
    } else {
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
      let eyes = ch.eyes || 'dot';
      // v2.6: Chớp mắt tự nhiên tự động (lệch pha theo vị trí nhân vật để không chớp đồng loạt)
      if (eyes === 'dot' && ch.tuChop !== false && ch.t != null) {
        const seed = Math.abs(Math.round((ch.x || 0) * 13 + (ch.pha || 0) * 97)) % 17;
        const chuKy = 3.2 + (seed % 5) * 0.35;
        const pha = (ch.t + seed * 0.41) % chuKy;
        if (pha > chuKy - 0.13) eyes = 'closed';
      }

      // Mắt (v3.0: hỗ trợ thêm 'wide' trợn mắt hoảng/sốc & 'sq' nhắm nghiền đau/nhăn!)
      xs.forEach((x, idxE) => {
        if (eyes === 'closed' || eyes === 'happy') {
          shp(c => { c.moveTo(x - 0.10 * r, ey); c.quadraticCurveTo(x, ey + (eyes === 'happy' ? -0.10 : 0.08) * r, x + 0.10 * r, ey); }, null, 3.4);
        } else if (eyes === 'wide') {
          // Trợn tròn trắng dã + đồng tử co nhỏ khi giật mình / kinh hãi
          ell(x, ey, 0.115 * r, 0.132 * r, '#ffffff', 2.8);
          ell(x + f * 0.018 * r, ey, 0.034 * r, 0.038 * r, OL, 0);
        } else if (eyes === 'sq') {
          // Mắt > < khi đau, hét hoặc gồng hết sức
          const dir = idxE === 0 ? 1 : -1;
          line([[x - dir * 0.08 * r, ey - 0.06 * r], [x + dir * 0.06 * r, ey], [x - dir * 0.08 * r, ey + 0.06 * r]], 3.4);
        } else if (eyes === 'zombie') {
          // Quầng mắt thâm sâu + tròng trắng dã + đồng tử nhỏ đờ đẫn
          ell(x, ey + 0.02 * r, 0.145 * r, 0.145 * r, 'rgba(38,44,36,0.46)', 0);
          ell(x, ey, 0.105 * r, 0.120 * r, '#eef3ec', 2.4);
          ell(x + f * 0.02 * r, ey, 0.026 * r, 0.028 * r, '#18201a', 0);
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

      // Miệng (thêm miệng 'gao' gầm gừ nhe răng cho zombie)
      const mx = (0.04 + 0.24 * lk) * r * f;
      const my = 0.52 * r;
      if (m === 'gao') {
        // Vết gân sẫm trên má + hàm há rộng gầm gừ nhe răng
        line([[mx - f * 0.42 * r, my - 0.24 * r], [mx - f * 0.30 * r, my - 0.12 * r], [mx - f * 0.36 * r, my + 0.02 * r]], 1.6, 'rgba(48,62,48,0.65)');
        shp(c => {
          c.moveTo(mx - 0.22 * r, my - 0.08 * r);
          c.quadraticCurveTo(mx, my - 0.16 * r, mx + 0.22 * r, my - 0.08 * r);
          c.quadraticCurveTo(mx + 0.24 * r, my + 0.22 * r, mx, my + 0.26 * r);
          c.quadraticCurveTo(mx - 0.24 * r, my + 0.22 * r, mx - 0.22 * r, my - 0.08 * r);
          c.closePath();
        }, '#3b1518', 2.8);
        // Răng lởm chởm trên/dưới
        poly([[mx - 0.15 * r, my - 0.08 * r], [mx - 0.08 * r, my + 0.03 * r], [mx - 0.01 * r, my - 0.08 * r]], '#e6e4d8', 1.2);
        poly([[mx + 0.02 * r, my - 0.08 * r], [mx + 0.10 * r, my + 0.04 * r], [mx + 0.16 * r, my - 0.08 * r]], '#e6e4d8', 1.2);
        poly([[mx - 0.10 * r, my + 0.20 * r], [mx - 0.03 * r, my + 0.10 * r], [mx + 0.05 * r, my + 0.20 * r]], '#dcdac8', 1.2);
      } else if (m === 'grit') {
        // Nghiến răng căng thẳng / quyết liệt (v3.0!)
        shp(c => rrect(c, mx - 0.19 * r, my - 0.06 * r, 0.38 * r, 0.15 * r, 5), '#ffffff', 2.8);
        line([[mx - 0.18 * r, my + 0.015 * r], [mx + 0.18 * r, my + 0.015 * r]], 2.0);
        line([[mx - 0.06 * r, my - 0.05 * r], [mx - 0.06 * r, my + 0.08 * r]], 1.8);
        line([[mx + 0.06 * r, my - 0.05 * r], [mx + 0.06 * r, my + 0.08 * r]], 1.8);
      } else if (m === 'wavy') {
        // Miệng run lo lắng / sợ hãi
        shp(c => {
          c.moveTo(mx - 0.16 * r, my + 0.02 * r);
          c.quadraticCurveTo(mx - 0.08 * r, my - 0.06 * r, mx, my + 0.02 * r);
          c.quadraticCurveTo(mx + 0.08 * r, my + 0.09 * r, mx + 0.16 * r, my + 0.01 * r);
        }, null, 3.2);
      } else if (m === 'o') ell(mx, my, 0.10 * r, 0.13 * r, '#4a1d1b', 3.0);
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
    // Hook vẽ phụ kiện gắn chết vào tâm đầu (mũ bảo hiểm, nón, tai nghe...) — luôn khớp 100% mọi tư thế!
    if (typeof ch.afterDau === 'function') ch.afterDau(r, f);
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

    // v3.1 (chuẩn 5.1.4): Khi quay lưng (back: true, vd góc quaVaiPHIM) KHÔNG vẽ chi tiết mặt trước (túi ngực, ống nghe, cà vạt, cúc)!
    if (ch.back) {
      if (cfg.do === 'hoodie') {
        // Mũ hoodie gập sau gáy nhìn từ phía sau
        shp(c => {
          c.moveTo(-wTop * 0.56, vaiY + 4);
          c.quadraticCurveTo(0, vaiY + 54, wTop * 0.56, vaiY + 4);
          c.lineTo(wTop * 0.44, vaiY - 4);
          c.lineTo(-wTop * 0.44, vaiY - 4);
          c.closePath();
        }, ddSang(ao, -16), 2.8);
      } else if (cfg.do === 'baLo') {
        const da = (ch.skinC || SKIN.peach)[0];
        ell(-wTop + xShift + 4, vaiY + 28, 22, 34, da, 2.6);
        ell(wTop + xShift - 4, vaiY + 28, 22, 34, da, 2.6);
      }
      return;
    }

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
    } else if (cfg.do === 'doNgu') {
      // ĐỒ NGỦ KÝ TÚC XÁ (pyjama kẻ sọc nhàu nhĩ + cổ bẻ lệch + vết bẩn sinh tồn)
      const dx = f * 8;
      const soc = cfg.mauSoc || 'rgba(255,255,255,0.28)';
      for (let sx = -wTop + 8; sx <= wTop - 8; sx += 16) {
        line([[sx, vaiY], [sx, hongY + 8]], 3.0, soc);
      }
      // Cổ áo pyjama mở chữ V lệch + hàng cúc bung
      poly([[dx - 18, vaiY], [dx + 18, vaiY], [dx + 4, vaiY + 42]], (ch.skinC || ['#b2bca8'])[0], 2.0);
      line([[dx + 4, vaiY + 42], [dx + 2, hongY + 6]], 2.2, 'rgba(20,24,20,0.45)');
      [vaiY + 62, vaiY + 98, vaiY + 136].forEach(cy => ell(dx + 8, cy, 3.2, 3.2, '#e6e2d5', 1.2));
      // Vết nhàu / vết bẩn tối trên áo ngủ
      ell(-f * 14, hongY - 54, 18, 12, 'rgba(42,32,28,0.36)', 0);
      line([[10, vaiY + 74], [32, vaiY + 88]], 2.2, '#1d221c');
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

  // Vai & hông tự giãn theo vóc dáng — chuẩn phối cảnh 3/4 luôn thấy RÕ 2 TAY hai bên thân:
  //   vaiXa  (Larm, vẽ sau thân): mép vai phía trước/xa máy (+f), vươn thoáng ra trước thân
  //   vaiGan (Rarm, vẽ trước thân): mép vai phía gần máy (-f), hiện rõ toàn bộ cánh tay bên gần
  const wOut = Math.max(vd.wTop, vd.wBot) + (ch.vocDang === 'dam' ? 12 : 0);
  const vaiXa = [f * (vd.wTop - 6), PQ_VAI_Y + 26];
  const vaiGan = [-f * (vd.wTop - 12), PQ_VAI_Y + 28];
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
    Larm = { P0: vaiXa, to: [vaiXa[0] + f * (sup ? 48 : 34), vaiXa[1] + 138], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiGan, to: [vaiGan[0] - f * (sup ? 26 : 30), vaiGan[1] + 132], ban: sup ? 'xoe' : 'buong', khuyu: f };
  } else if (tuThe === 'ngoiCoGoi') {
    // NGỒI BỆT CO 2 GỐI SÁT NGỰC (tuyệt vọng / nấp góc tường / omDau:true ôm đầu 2 bên!)
    bodyDy = 178;
    bodyRot = -f * 0.08;
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 96, PQ_HONG_Y - 42], P1: [hongSau[0] + f * 68, -184], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 108, PQ_HONG_Y - 34], P1: [hongTruoc[0] + f * 84, -184], gRot: 0 };
    if (ch.omDau) {
      Larm = { P0: vaiXa, to: [f * 62, PQ_DAU_Y - 24], ban: 'xoe', khuyu: -f };
      Rarm = { P0: vaiGan, to: [-f * 52, PQ_DAU_Y - 26], ban: 'xoe', khuyu: f };
    } else {
      // Hai tay tách lớp rõ ôm gọn 2 bên đầu gối
      Larm = { P0: vaiXa, to: [f * (wOut + 64), PQ_HONG_Y - 40], ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: [f * (wOut + 26), PQ_HONG_Y - 14], ban: 'nam', khuyu: f };
    }
  } else if (tuThe === 'quyGoi') {
    // QUỲ 1 GỐI CÚI NGƯỜI LỤC BA LÔ / NHẶT ĐỒ (2 tay tách lớp rõ)
    bodyDy = 96;
    bodyRot = f * 0.22;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 26, -106], P1: [hongSau[0] - f * 110, -104], gRot: f * 1.1 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 96, -210], P1: [hongTruoc[0] + f * 94, -104], gRot: 0 };
    const nhip = Math.sin(t * 4.5) * 14;
    Larm = { P0: vaiXa, to: [f * (wOut + 72), PQ_HONG_Y + 26 + nhip], ban: 'nam', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 8), PQ_HONG_Y + 46 - nhip], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'theVo') {
    // TẤN VÕ & ĐÒN ĐÁNH 4 PHA THỰC TẾ v3.0 (hỗ trợ cả đòn đơn lẫn COMBO mảng `tDon: [0.25, 0.95, 1.65]` + `don: ['dam','da','vung']`!)
    let don = ch.don || 'thu';
    let dtDon;
    if (Array.isArray(ch.tDon) && ch.tDon.length > 0) {
      let bestIdx = 0;
      for (let i = 0; i < ch.tDon.length; i++) {
        if (t >= ch.tDon[i] - 0.28) bestIdx = i;
      }
      dtDon = t - ch.tDon[bestIdx];
      if (Array.isArray(ch.don) && ch.don.length > 0) {
        don = ch.don[bestIdx % ch.don.length];
      }
    } else {
      dtDon = ch.tDon != null ? (t - ch.tDon) : (((t + (ch.pha || 0)) % 1.05) - 0.34);
    }
    // Tính đường cong lực 4 pha p ∈ [-1..+1]: âm = rút vai lấy đà, +1 = bùng đòn cực đại, 0 = thế thủ
    const tinhPha = () => {
      if (dtDon < -0.26) return 0;                                                          // đứng thủ chờ
      if (dtDon < 0) return -E.inOut((dtDon + 0.26) / 0.26);                                // Pha 1: rút vai lấy đà (-1)
      if (dtDon < 0.11) return lerp(-1, 1.08, E.outExpo(dtDon / 0.11));                     // Pha 2: bùng đòn cực nhanh (+1.08 overshoot!)
      if (dtDon < 0.26) return lerp(1.08, 0.94, (dtDon - 0.11) / 0.15);                     // Pha 3: giữ lực va chạm (hit-hold)
      if (dtDon < 0.56) return lerp(0.94, 0, E.inOut((dtDon - 0.26) / 0.30));               // Pha 4: hồi về thế thủ mượt
      return 0;
    };
    const p = tinhPha();
    const dangBung = p > 0;
    const wBack = Math.max(0, -p), wHit = Math.max(0, p);

    if (don === 'da') {
      // ĐÁ NGANG / ĐÁ TỐNG CÓ CO GỐI LẤY ĐÀ (chamber → snap → thu chân!)
      bodyRot = f * (0.08 * wBack - 0.24 * wHit);
      bodyDx = f * (-12 * wBack + 18 * wHit);
      bodyDy = 16 + 10 * wBack - 8 * wHit;
      headRot = -bodyRot * 0.45;
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * (18 + 16 * wHit), -122], P1: [hongSau[0] - f * (46 + 14 * wHit), -14], gRot: 0 };
      // Chân phải: co gối lên cao khi lấy đà → duỗi thẳng tống mạnh ra trước khi bùng đòn!
      const kP1 = dangBung
        ? [hongTruoc[0] + f * lerp(68, 192, wHit), lerp(-180, -218, wHit)]
        : [hongTruoc[0] + f * lerp(72, 46, wBack), lerp(-18, -148, wBack)];
      const kPM = ndGiaiKhop(hongTruoc, kP1, 126, 124, -f);
      Rleg = { P0: hongTruoc, PM: kPM, P1: kP1, gRot: f * (-0.42 * wHit + 0.35 * wBack) };
      Larm = { P0: vaiXa, to: [f * (wOut + 58 - 28 * wHit), PQ_VAI_Y + 34 + 26 * wHit], ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: [-f * (wOut * 0.25 + 48 * wHit), PQ_VAI_Y + 84 + 22 * wHit], ban: 'nam', khuyu: f };
    } else if (don === 'goi') {
      // BẬT THÚC ĐẦU GỐI LÊN CAO CÓ ĐÀ
      bodyRot = f * (0.12 * wBack - 0.14 * wHit);
      bodyDy = 16 + 14 * wBack - 36 * wHit;
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 16, -118], P1: [hongSau[0] - f * 34, -12], gRot: 0 };
      const kP1 = [hongTruoc[0] + f * lerp(64, 52, wHit), lerp(-18, -196, wHit)];
      const kPM = [hongTruoc[0] + f * lerp(52, 134, wHit), lerp(-124, -296, wHit)];
      Rleg = { P0: hongTruoc, PM: kPM, P1: kP1, gRot: f * 0.36 * wHit };
      Larm = { P0: vaiXa, to: [f * (wOut + 64), PQ_VAI_Y + 24 + 22 * wHit], ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: [f * (22 - 14 * wHit), PQ_VAI_Y + 56 + 18 * wHit], ban: 'nam', khuyu: f };
    } else if (don === 'vung') {
      // QUẬT / VUNG VŨ KHÍ (thanh inox, đáy bình CO₂): giơ vồng qua đầu lấy đà → bổ/quật mạnh đổ toàn thân!
      bodyRot = f * (-0.16 * wBack + 0.28 * wHit + 0.08 * (1 - wBack - wHit));
      bodyDx = f * (-22 * wBack + 44 * wHit);
      bodyDy = 16 + 10 * wBack + 12 * wHit;
      headRot = f * (0.08 * wBack - 0.08 * wHit);
      const lp1 = [hongSau[0] - f * (56 + 34 * wHit), -14];
      const rp1 = [hongTruoc[0] + f * (68 + 38 * wHit), -14];
      Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 124, 124, -f), P1: lp1, gRot: -0.18 * wHit * f };
      Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 124, 124, -f), P1: rp1, gRot: 0 };
      // Tay gần (tay cầm thanh inox): vồng cao qua vai khi lấy đà → vung chém mạnh ra trước-xuống!
      const rTo = dangBung
        ? [f * lerp(wOut + 10, wOut + 108, wHit), lerp(PQ_DAU_Y - 52, PQ_VAI_Y + 62, wHit)]
        : [f * lerp(-wOut * 0.15, -wOut - 22, wBack), lerp(PQ_VAI_Y + 84, PQ_DAU_Y - 68, wBack)];
      const lTo = dangBung
        ? [f * lerp(wOut + 72, -wOut * 0.25, wHit), lerp(PQ_VAI_Y + 28, PQ_VAI_Y + 96, wHit)]
        : [f * (wOut + 76 + 18 * wBack), PQ_VAI_Y + 26 - 24 * wBack];
      Larm = { P0: vaiXa, to: lTo, ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: rTo, ban: 'nam', khuyu: dangBung ? f : -f, dai: true };
    } else if (don === 'dam') {
      // CÚ ĐẤM THẲNG / ĐẤM CHÉO CÓ XOAY VAI, ĐỔ THÂN & CHÙN CHÂN TẤN THỰC TẾ!
      bodyRot = f * (-0.14 * wBack + 0.26 * wHit + 0.10 * (1 - wBack - wHit));
      bodyDx = f * (-18 * wBack + 42 * wHit);
      bodyDy = 18 + 10 * wBack + 12 * wHit;
      headRot = f * (0.06 * wBack - 0.08 * wHit);
      const lp1 = [hongSau[0] - f * (58 + 34 * wHit), -14];
      const rp1 = [hongTruoc[0] + f * (68 + 36 * wHit), -14];
      Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 124, 124, -f), P1: lp1, gRot: -0.22 * wHit * f };
      Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 124, 124, -f), P1: rp1, gRot: 0 };
      // Tay đánh (vaiGan hoặc vaiXa) rút sâu về sau vai khi lấy đà → phóng thẳng căng ra trước cực mạnh, tay kia kéo giật về hông tạo lực xoắn!
      const rTo = dangBung
        ? [f * lerp(wOut + 12, wOut + 114, wHit), lerp(PQ_VAI_Y + 42, PQ_VAI_Y + 14, wHit)]
        : [f * lerp(-wOut * 0.15, -wOut - 34, wBack), lerp(PQ_VAI_Y + 78, PQ_VAI_Y + 32, wBack)];
      const lTo = dangBung
        ? [f * lerp(wOut + 76, -wOut * 0.25, wHit), lerp(PQ_VAI_Y + 26, PQ_VAI_Y + 82, wHit)]
        : [f * (wOut + 76 + 16 * wBack), PQ_VAI_Y + 26 - 10 * wBack];
      Larm = { P0: vaiXa, to: lTo, ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: rTo, ban: 'nam', khuyu: f, dai: true };
    } else {
      // Thế thủ MMA sẵn sàng (có nhịp nhún tấn nhẹ sống động)
      const nhun = Math.sin(t * 5.2) * 4;
      bodyRot = f * 0.13;
      bodyDy = 18 + nhun;
      const lp1 = [hongSau[0] - f * 60, -16];
      const rp1 = [hongTruoc[0] + f * 72, -16];
      Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 124, 124, -f), P1: lp1, gRot: 0 };
      Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 124, 124, -f), P1: rp1, gRot: 0 };
      Larm = { P0: vaiXa, to: [f * (wOut + 76), PQ_VAI_Y + 28 + tho], ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: [-f * (wOut * 0.15), PQ_VAI_Y + 86 - tho], ban: 'nam', khuyu: f };
    }
  } else if (tuThe === 'zombieChay') {
    // ZOMBIE CHẠY NƯỚC RÚT (không đi chậm như phim — người đổ gập về trước, gối gập ĐÚNG hướng -f, khóa bước nếu có quangDuong!)
    const pha = ch.pha || 0;
    const sc = ch.s || 0.50;
    const ph = ch.quangDuong != null
      ? (ch.quangDuong / Math.max(20, 190 * sc)) * Math.PI * 2 + pha
      : t * Math.PI * 2 * 3.1 + pha;
    const sv = Math.sin(ph), liftL = Math.pow(Math.max(0, Math.cos(ph)), 0.78), liftR = Math.pow(Math.max(0, -Math.cos(ph)), 0.78);
    const phTre = ph - 0.55; // v2.6 follow-through cho đầu
    bodyRot = f * (0.28 + Math.sin(ph * 1.4) * 0.04);
    bodyDy = -Math.abs(sv) * 15 + 14;
    headRot = f * (-0.12 + Math.sin(phTre * 1.6) * 0.08);
    const L1 = 126, L2 = 126;
    const lp1 = [hongSau[0] + sv * 98 * f, -12 - liftL * 56];
    const rp1 = [hongTruoc[0] - sv * 98 * f, -12 - liftR * 56];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, -f), P1: lp1, gRot: (liftL * 0.30 - Math.max(0, -sv) * 0.14) * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, -f), P1: rp1, gRot: (liftR * 0.30 - Math.max(0, sv) * 0.14) * f };
    const vo = Math.sin(ph - 0.35) * 28;
    Larm = { P0: vaiXa, to: [f * (wOut + 108) + vo * f, PQ_VAI_Y + 14 - Math.abs(vo) * 0.4], ban: 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 76) - vo * f, PQ_VAI_Y + 52 + Math.abs(vo) * 0.3], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'zombieGiat') {
    // ZOMBIE ĐỨNG IM LÌM, THI THOẢNG GIẬT MẠNH CÁI ĐẦU (đầu cầu thang / mái hiên tối)
    const pha = ch.pha || 0;
    const cyc = (t * 0.85 + pha) % 1;
    const giat = (cyc > 0.72 && cyc < 0.86) ? Math.sin((cyc - 0.72) / 0.14 * Math.PI * 3) * 0.32 : 0;
    bodyRot = f * (0.14 + giat * 0.15);
    headRot = f * (0.22 + giat);
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 10, -122], P1: [hongSau[0] - f * 10, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 18, -122], P1: [hongTruoc[0] + f * 14, -12], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 34), PQ_VAI_Y + 158 + giat * 18], ban: 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [-f * (wOut + 10), PQ_VAI_Y + 168 - giat * 14], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'zombie') {
    // ZOMBIE LAO VỀ TRƯỚC (gối gập ĐÚNG hướng -f, 2 tay vươn so le rõ ràng)
    const pha = ch.pha || 0;
    const sc = ch.s || 0.50;
    const ph = ch.quangDuong != null
      ? (ch.quangDuong / Math.max(20, 125 * sc)) * Math.PI * 2 + pha
      : t * Math.PI * 2 * 1.6 + pha;
    const sv = Math.sin(ph), liftL = Math.pow(Math.max(0, Math.cos(ph)), 0.8), liftR = Math.pow(Math.max(0, -Math.cos(ph)), 0.8);
    bodyRot = f * (0.20 + Math.sin(ph) * 0.04);
    headRot = f * (0.12 + Math.sin(ph - 0.45) * 0.05);
    const L1 = 124, L2 = 124;
    const lp1 = [hongSau[0] + sv * 56 * f, -12 - liftL * 22];
    const rp1 = [hongTruoc[0] - sv * 56 * f, -12 - liftR * 22];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, -f), P1: lp1, gRot: liftL * 0.18 * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, -f), P1: rp1, gRot: liftR * 0.18 * f };
    Larm = { P0: vaiXa, to: [f * (wOut + 104), PQ_VAI_Y + 18 + Math.sin(ph - 0.3) * 14], ban: 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 64), PQ_VAI_Y + 56 - Math.sin(ph - 0.3) * 12], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'chay') {
    // CHẠY NƯỚC RÚT NGHIÊNG THÂN MẠNH MẼ (khóa bước theo `quangDuong` nếu có + nhún trọng lực + đầu trễ pha!)
    const sc = ch.s || 0.50;
    const ph = ch.quangDuong != null
      ? (ch.quangDuong / Math.max(20, 176 * sc)) * Math.PI * 2 + (ch.pha || 0)
      : t * Math.PI * 2 * 2.5 + (ch.pha || 0);
    const sv = Math.sin(ph), liftL = Math.pow(Math.max(0, Math.cos(ph)), 0.78), liftR = Math.pow(Math.max(0, -Math.cos(ph)), 0.78);
    const svTre = Math.sin(ph - 0.32); // v2.6 follow-through cho tay & đầu
    bodyRot = f * (0.18 + Math.sin(ph * 2) * 0.02);
    bodyDy = -Math.abs(sv) * 14 + 4;
    headRot = f * (-0.04 + Math.sin(ph * 2 - 0.5) * 0.035);
    const L1 = 126, L2 = 126;
    const lp1 = [hongSau[0] + sv * 88 * f, -12 - liftL * 50];
    const rp1 = [hongTruoc[0] - sv * 88 * f, -12 - liftR * 50];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, -f), P1: lp1, gRot: (liftL * 0.28 - Math.max(0, -sv) * 0.12) * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, -f), P1: rp1, gRot: (liftR * 0.28 - Math.max(0, sv) * 0.12) * f };
    Larm = { P0: vaiXa, to: [f * (wOut + 46) - svTre * 34 * f, PQ_VAI_Y + 108 - Math.max(0, -svTre) * 30], ban: 'nam', khuyu: f };
    Rarm = { P0: vaiGan, to: [-f * (wOut * 0.55) + svTre * 54 * f, PQ_VAI_Y + 114 - Math.max(0, svTre) * 30], ban: 'nam', khuyu: f };
  } else if (tuThe === 'diBo') {
    // ĐI BỘ TỰ NHIÊN (khóa bước theo `quangDuong` nếu có + nhún hông 2 nhịp + đầu/tay follow-through!)
    const sc = ch.s || 0.50;
    const ph = ch.quangDuong != null
      ? (ch.quangDuong / Math.max(20, 112 * sc)) * Math.PI * 2 + (ch.pha || 0)
      : t * Math.PI * 2 * 1.45 + (ch.pha || 0);
    const sv = Math.sin(ph), liftL = Math.pow(Math.max(0, Math.cos(ph)), 0.80), liftR = Math.pow(Math.max(0, -Math.cos(ph)), 0.80);
    const svTre = Math.sin(ph - 0.28);
    bodyRot = f * 0.04;
    bodyDy = -Math.abs(sv) * 6;
    headRot = f * Math.sin(ph * 2 - 0.45) * 0.025;
    const L1 = 124, L2 = 124;
    const lp1 = [hongSau[0] + sv * 56 * f, -12 - liftL * 20];
    const rp1 = [hongTruoc[0] - sv * 56 * f, -12 - liftR * 20];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, L1, L2, -f), P1: lp1, gRot: liftL * 0.16 * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, L1, L2, -f), P1: rp1, gRot: liftR * 0.16 * f };
    Larm = { P0: vaiXa, to: [f * (wOut + 36) - svTre * 26 * f, PQ_VAI_Y + 150], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiGan, to: [-f * (wOut * 0.65) + svTre * 38 * f, PQ_VAI_Y + 154], ban: 'buong', khuyu: f };
  } else if (tuThe === 'ngoi') {
    bodyDy = 92;
    Lleg = { P0: hongSau, PM: [hongSau[0] + f * 86, PQ_HONG_Y + 6], P1: [hongSau[0] + f * 88, -104], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 94, PQ_HONG_Y + 12], P1: [hongTruoc[0] + f * 96, -104], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 46), PQ_HONG_Y - 10], ban: 'buong', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * 12, PQ_HONG_Y + 4], ban: 'buong', khuyu: f };
  } else if (tuThe === 'vayTay') {
    const vay = Math.sin(t * 9.5) * 32;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 6, -120], P1: [hongSau[0] - f * 12, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 8, -120], P1: [hongTruoc[0] + f * 14, -12], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 46) + vay, PQ_DAU_Y - 58], ban: 'xoe', khuyu: -f };
    Rarm = { P0: vaiGan, to: [-f * (wOut + 18), PQ_VAI_Y + 168], ban: 'buong', khuyu: f };
  } else if (tuThe === 'giatMinh') {
    // GIẬT MÌNH LÙI BẬT NGƯỜI (v3.0: phản xạ nảy theo tGiat, 2 tay giơ thủ trước ngực!)
    const tG = ch.tGiat != null ? Math.max(0, t - ch.tGiat) : t;
    const bat = tG < 0.22 ? E.outExpo(tG / 0.22) : Math.max(0.55, 1 - (tG - 0.22) * 0.35);
    const run = tG < 0.45 ? Math.sin(tG * 46) * 4 * (1 - tG / 0.45) : 0;
    bodyRot = -f * (0.16 * bat);
    bodyDx = -f * (22 * bat) + run;
    bodyDy = -18 * Math.sin(Math.min(1, tG / 0.24) * Math.PI) + 10 * bat;
    headRot = f * (0.08 * bat);
    const lp1 = [hongSau[0] - f * (48 * bat + 14), -12];
    const rp1 = [hongTruoc[0] + f * (26 * bat + 12), -12 - 14 * Math.sin(Math.min(1, tG / 0.24) * Math.PI)];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 124, 124, -f), P1: lp1, gRot: 0 };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 124, 124, -f), P1: rp1, gRot: -0.18 * f * bat };
    Larm = { P0: vaiXa, to: [f * (wOut + 76), PQ_VAI_Y + 10 - 22 * bat], ban: 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 26), PQ_VAI_Y + 26 - 18 * bat], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'chiTay') {
    // CHỈ TAY QUYẾT LIỆT / RA LỆNH (v3.0: thân chồm trước, tay trỏ thẳng có nhịp nhấn!)
    const nhan = Math.sin(t * 7.5) * 8;
    bodyRot = f * 0.11;
    bodyDx = f * 12;
    bodyDy = 6;
    headRot = -f * 0.04;
    const lp1 = [hongSau[0] - f * 24, -12];
    const rp1 = [hongTruoc[0] + f * 32, -12];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 124, 124, -f), P1: lp1, gRot: 0 };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 124, 124, -f), P1: rp1, gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 112) + nhan * f, PQ_VAI_Y + 18], ban: 'chi', khuyu: f };
    Rarm = { P0: vaiGan, to: [-f * (wOut * 0.45), PQ_VAI_Y + 118], ban: 'nam', khuyu: f };
  } else if (tuThe === 'dayVat') {
    // GỒNG SỨC ĐẨY BÀN / CHẶN CỬA / KÉO ĐỒ NẶNG (v3.0: chồm 0.28 rad + rung gồng lực!)
    const gong = Math.sin(t * 18) * 2.8;
    const day = Math.sin(t * 4.5) * 10;
    bodyRot = f * 0.28;
    bodyDx = f * (18 + day * 0.4) + gong;
    bodyDy = 24;
    headRot = -f * 0.12;
    const lp1 = [hongSau[0] - f * 86, -12];
    const rp1 = [hongTruoc[0] + f * 48, -12];
    Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 126, 126, -f), P1: lp1, gRot: -0.24 * f };
    Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 126, 126, -f), P1: rp1, gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 114 + day), PQ_VAI_Y + 34], ban: 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 92 + day), PQ_VAI_Y + 56], ban: 'xoe', khuyu: f };
  } else if (tuThe === 'moCua') {
    // VƯƠN TAY VẶN TAY NẮM / KÉO MỞ HOẶC ĐÓNG CỬA (v3.0)
    const uMo = clamp(t / (ch.durMo || 0.7), 0, 1);
    const keo = Math.sin(uMo * Math.PI) * 34;
    bodyRot = f * (0.12 - 0.08 * uMo);
    bodyDy = 6;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 12, -120], P1: [hongSau[0] - f * 22, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 18, -120], P1: [hongTruoc[0] + f * 28, -12], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 106 - keo), PQ_VAI_Y + 46], ban: 'nam', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (wOut + 36), PQ_VAI_Y + 126], ban: 'buong', khuyu: f };
  } else if (tuThe === 'quayDau') {
    // CHẠY HOẶC ĐỨNG NGOÁI ĐẦU NHÌN LẠI PHÍA SAU (v3.0: tạo kịch tính rượt đuổi!)
    const sc = ch.s || 0.50;
    const dangChay = ch.quangDuong != null || ch.chay;
    if (dangChay) {
      const ph = ch.quangDuong != null
        ? (ch.quangDuong / Math.max(20, 176 * sc)) * Math.PI * 2 + (ch.pha || 0)
        : t * Math.PI * 2 * 2.5 + (ch.pha || 0);
      const sv = Math.sin(ph), liftL = Math.pow(Math.max(0, Math.cos(ph)), 0.78), liftR = Math.pow(Math.max(0, -Math.cos(ph)), 0.78);
      bodyRot = f * 0.16;
      bodyDy = -Math.abs(sv) * 14 + 4;
      headRot = -f * 0.18;
      const lp1 = [hongSau[0] + sv * 84 * f, -12 - liftL * 46];
      const rp1 = [hongTruoc[0] - sv * 84 * f, -12 - liftR * 46];
      Lleg = { P0: hongSau, PM: ndGiaiKhop(hongSau, lp1, 126, 126, -f), P1: lp1, gRot: liftL * 0.25 * f };
      Rleg = { P0: hongTruoc, PM: ndGiaiKhop(hongTruoc, rp1, 126, 126, -f), P1: rp1, gRot: liftR * 0.25 * f };
      Larm = { P0: vaiXa, to: [f * (wOut + 46) - sv * 30 * f, PQ_VAI_Y + 106], ban: 'nam', khuyu: f };
      Rarm = { P0: vaiGan, to: [-f * (wOut * 0.4) + sv * 42 * f, PQ_VAI_Y + 110], ban: 'nam', khuyu: f };
    } else {
      bodyRot = f * 0.05;
      headRot = -f * 0.18;
      Lleg = { P0: hongSau, PM: [hongSau[0] - f * 6, -120], P1: [hongSau[0] - f * 16, -12], gRot: 0 };
      Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 10, -120], P1: [hongTruoc[0] + f * 20, -12], gRot: 0 };
      Larm = { P0: vaiXa, to: [f * (wOut + 36), PQ_VAI_Y + 148], ban: 'xoe', khuyu: f };
      Rarm = { P0: vaiGan, to: [-f * (wOut + 22), PQ_VAI_Y + 150], ban: 'buong', khuyu: f };
    }
  } else if (tuThe === 'noiChuyen') {
    // v3.0: Cử chỉ nói sống động gắn biên độ giọng thật 30fps (pqAmLuong) + gật đầu + nhún vai!
    const lv = pqAmLuong(ch.voId);
    const cuong = lv > 0.08 ? (0.65 + lv * 1.35) : 0.72;
    const n1 = Math.sin(t * 5.6) * 24 * cuong;
    const n2 = Math.cos(t * 3.8) * 14 * cuong;
    bodyRot = f * (0.03 + Math.sin(t * 2.9) * 0.03 * cuong);
    bodyDy = Math.sin(t * 5.6) * 3.5 * cuong;
    headRot = f * (Math.sin(t * 6.2) * 0.065 * cuong);
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 6, -120], P1: [hongSau[0] - f * 14, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 10, -120], P1: [hongTruoc[0] + f * 18, -12], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 78 + n2), PQ_VAI_Y + 54 + n1], ban: lv > 0.48 ? 'chi' : 'xoe', khuyu: f };
    Rarm = { P0: vaiGan, to: [f * (lv > 0.35 ? 18 : -wOut - 12), PQ_VAI_Y + (lv > 0.35 ? 108 - n1 * 0.45 : 158 - n1 * 0.3)], ban: lv > 0.35 ? 'xoe' : 'buong', khuyu: f };
  } else {
    // Dáng đứng có sức sống nhẹ (đảo trọng tâm & chuyển đầu tự nhiên, không đông cứng!)
    const dao = Math.sin(t * 1.9 + (ch.pha || 0)) * 4;
    bodyRot = f * Math.sin(t * 1.4 + (ch.pha || 0)) * 0.018;
    headRot = (ch.headRot || 0) + Math.sin(t * 1.7 + (ch.pha || 0)) * 0.028;
    Lleg = { P0: hongSau, PM: [hongSau[0] - f * 4, -122], P1: [hongSau[0] - f * 12, -12], gRot: 0 };
    Rleg = { P0: hongTruoc, PM: [hongTruoc[0] + f * 6, -122], P1: [hongTruoc[0] + f * 14, -12], gRot: 0 };
    Larm = { P0: vaiXa, to: [f * (wOut + 24) + dao * 0.4, PQ_VAI_Y + 174 + tho], ban: 'buong', khuyu: -f };
    Rarm = { P0: vaiGan, to: [-f * (wOut + 18) - dao * 0.4, PQ_VAI_Y + 174 - tho], ban: 'buong', khuyu: f };
  }

  // Cho phép tùy biến tay riêng lẻ (ch.tayPhai / ch.tayTrai hoặc hold đồ vật!)
  if (ch.tayTrai) Larm = Object.assign({}, Larm, ch.tayTrai);
  if (ch.tayPhai) Rarm = Object.assign({}, Rarm, ch.tayPhai);

  return { bodyRot, bodyDx, bodyDy, headRot, Lleg, Rleg, Larm, Rarm, caoGot, tho };
}

function pqVeTay(arm, ch, f, laSau = false) {
  const cfg = ch._doCfg;
  const aoGoc = cfg.mauTay || cfg.mauAo;
  const aoMau = laSau ? ddSang(aoGoc, -14) : aoGoc;
  const da = laSau ? ddSang((ch.skinC || SKIN.peach)[0], -12) : (ch.skinC || SKIN.peach)[0];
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
    doNgu:   { do: 'doNgu',   mauAo: '#7c94ab', mauSoc: 'rgba(232,240,248,0.34)', mauQuan: '#5f7488', mauGiay: '#b8c2b0' },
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
    mauSoc: o.mauSoc || preset.mauSoc || 'rgba(255,255,255,0.28)',
    mauQuan: o.mauQuan || preset.mauQuan,
    mauGiay: o.mauGiay || preset.mauGiay,
    tuiCheo: o.tuiCheo !== undefined ? o.tuiCheo : !!preset.tuiCheo,
  };
}

// v2.6: Nội suy mượt giữa 2 bộ khung xương (Pose Blending có overshoot nhẹ 4%)
function _pqLerpPt(A, B, u) { return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; }
function pqGhepKhung(K1, K2, rawU) {
  const u0 = clamp(rawU, 0, 1);
  // Ease-out có độ nảy nhẹ (overshoot ~3.5%) tạo quán tính hoạt hình tự nhiên
  const u = u0 >= 1 ? 1 : (u0 <= 0 ? 0 : 1 - Math.pow(1 - u0, 3) + Math.sin(u0 * Math.PI) * 0.035);
  const gLeg = (a, b) => ({ P0: _pqLerpPt(a.P0, b.P0, u), PM: _pqLerpPt(a.PM, b.PM, u), P1: _pqLerpPt(a.P1, b.P1, u), gRot: lerp(a.gRot, b.gRot, u) });
  const gArm = (a, b) => Object.assign({}, u < 0.5 ? a : b, {
    P0: _pqLerpPt(a.P0, b.P0, u),
    to: (a.to && b.to) ? _pqLerpPt(a.to, b.to, u) : (b.to || a.to),
  });
  return {
    bodyRot: lerp(K1.bodyRot, K2.bodyRot, u),
    bodyDx: lerp(K1.bodyDx, K2.bodyDx, u),
    bodyDy: lerp(K1.bodyDy, K2.bodyDy, u),
    headRot: lerp(K1.headRot, K2.headRot, u),
    Lleg: gLeg(K1.Lleg, K2.Lleg),
    Rleg: gLeg(K1.Rleg, K2.Rleg),
    Larm: gArm(K1.Larm, K2.Larm),
    Rarm: gArm(K1.Rarm, K2.Rarm),
    caoGot: K2.caoGot,
    tho: lerp(K1.tho, K2.tho, u),
  };
}

// v3.0: Giải mã chuỗi nhiều nhịp hành động trong 1 shot (`ch.nhip: [{ t: 0, ... }, { t: 1.3, ... }]`)
function _pqGiaiNhip(ch) {
  const ds = ch.nhip || ch.beats;
  if (!Array.isArray(ds) || ds.length === 0) return ch;
  const t = ch.t || 0;
  let idx = 0;
  for (let i = 0; i < ds.length; i++) {
    if (t >= (ds[i].t || 0)) idx = i;
  }
  const cur = ds[idx];
  const prev = idx > 0 ? ds[idx - 1] : null;
  const next = idx + 1 < ds.length ? ds[idx + 1] : null;
  const out = Object.assign({}, ch, cur);
  // Nội suy tọa độ x/y êm mượt từ nhịp hiện tại tới nhịp kế tiếp nếu cả 2 có tọa độ
  if (next && (cur.x != null || next.x != null)) {
    const t0 = cur.t || 0, t1 = next.t || (t0 + 1);
    const u = E.inOut(clamp((t - t0) / Math.max(0.05, t1 - t0), 0, 1));
    const x0 = cur.x != null ? cur.x : ch.x;
    const x1 = next.x != null ? next.x : x0;
    const y0 = cur.y != null ? cur.y : ch.y;
    const y1 = next.y != null ? next.y : y0;
    out.x = lerp(x0, x1, u);
    out.y = lerp(y0, y1, u);
    if (out.quangDuong == null && Math.abs(x1 - x0) > 8) {
      out.quangDuong = Math.abs(out.x - x0);
    }
  }
  if (prev && prev.tuThe && cur.tuThe && prev.tuThe !== cur.tuThe && out.tuTheTruoc == null) {
    out.tuTheTruoc = prev.tuThe;
    out.tChuyen = cur.t || 0;
    out.durChuyen = cur.durChuyen || 0.22;
  }
  if (cur.tuThe === 'giatMinh' && out.tGiat == null) out.tGiat = cur.t || 0;
  return out;
}

// Hàm vẽ nhân vật chế độ PHIM (được gọi tự động khi truyền PHIM(...) vào drawChar!)
function vePhim(chRaw) {
  const ch = _pqGiaiNhip(chRaw);
  const f = ch.facing || 1;
  const t = ch.t || 0;
  const tuThe = ch.tuThe || 'dung';
  const vd = ch._vd || PQ_VOC_DANG.thuong;
  // v2.6/v3.0: Hỗ trợ chuyển tư thế mượt qua { tuTheTruoc, tChuyen, durChuyen } hoặc ch.nhip
  let K;
  if (ch.tuTheTruoc && ch.tChuyen != null) {
    const dur = ch.durChuyen || 0.22;
    if (t <= ch.tChuyen) {
      K = pqTinhKhung(ch.tuTheTruoc, t, f, ch);
    } else if (t < ch.tChuyen + dur) {
      const K1 = pqTinhKhung(ch.tuTheTruoc, t, f, ch);
      const K2 = pqTinhKhung(tuThe, t, f, ch);
      K = pqGhepKhung(K1, K2, (t - ch.tChuyen) / dur);
    } else {
      K = pqTinhKhung(tuThe, t, f, ch);
    }
  } else {
    K = pqTinhKhung(tuThe, t, f, ch);
  }
  const quan = ch._doCfg.mauQuan;
  const giay = ch._doCfg.mauGiay;

  at(ch.x, ch.y, ch.rot || 0, ch.s || 0.55, () => {
    if (ch.shadow !== false) {
      if (tuThe === 'namSan') ell(0, 26, 210, 22, 'rgba(0,0,0,0.28)', 0);
      else ell(0, 6, vd.wTop * 1.4, 16, 'rgba(0,0,0,0.28)', 0);
    }
    // v3.0: Bụi chân tự động khi chạy nước rút tạo cảm giác tốc độ thật!
    if ((tuThe === 'chay' || tuThe === 'zombieChay') && ch.buiChan !== false) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const pha = (t * 4.2 + i * 0.33) % 1;
        ctx.globalAlpha = (1 - pha) * 0.42;
        ell(-f * (52 + pha * 115), -6 - pha * 26 - i * 4, 12 + pha * 24, 7 + pha * 12, 'rgba(218,212,198,0.85)', 0);
      }
      ctx.restore();
    }

    at(K.bodyDx, K.bodyDy, K.bodyRot, 1, () => {
      pqVeTay(K.Larm, ch, f, true);
      pqChi2Dot(K.Lleg.P0, K.Lleg.PM, K.Lleg.P1, vd.chan[0] - 0.5, vd.chan[1] - 0.5, vd.chan[2] - 0.3, ddSang(quan, -14), OL, false);
      pqGiay(K.Lleg.P1[0], K.Lleg.P1[1] + 5, f, giay, K.Lleg.gRot, K.caoGot);
      pqChi2Dot(K.Rleg.P0, K.Rleg.PM, K.Rleg.P1, vd.chan[0], vd.chan[1], vd.chan[2], quan, OL, false);
      pqGiay(K.Rleg.P1[0], K.Rleg.P1[1] + 5, f, giay, K.Rleg.gRot, K.caoGot);
      pqVeThan(ch, f, PQ_VAI_Y + K.tho * 0.5, PQ_HONG_Y + K.tho * 0.3);
      // Nếu tư thế quayDau → lật hướng nhìn mặt ngược lại thân để ngoái nhìn rõ!
      const chDau = (tuThe === 'quayDau') ? Object.assign({}, ch, { look: -(ch.look || 0.42) }) : ch;
      pqVeDau(chDau, f * 4, PQ_DAU_Y + K.tho * 0.6, K.headRot, PQ_R, tuThe === 'quayDau' ? -f : f);
      pqVeTay(K.Rarm, ch, f, false);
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
  if ((ch.tuThe === 'zombie' || ch.tuThe === 'zombieChay' || ch.tuThe === 'zombieGiat') && !ch.eyes) ch.eyes = 'zombie';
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
