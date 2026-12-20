// ===== LỚP VỎ KÊNH MẪU · do-vat.js — đồ vật dùng chung (màu đời mới, nét theo LWK) =====
// Nền dựng sẵn: nen.js. Đồ riêng một đề (phong bì, biển cửa hàng, băng VHS của đề thuê băng): vi-du-de/blockbuster.js — KHÔNG nạp mặc định.
// Danh sách mọi hàm: HAM.md
// ---- ĐỒ DÙNG CHUNG (đời mới) ----
function soft(x, y, rx, ry, a = 0.16) { ctx.fillStyle = `rgba(30,26,22,${a})`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function rect(x, y, w, h, fill, lw = 2.6) { shp(c => c.rect(x, y, w, h), fill, lw); }
function cone(x, y, wTop, wBot, h, a = 0.12) { // nón đèn trong suốt, mép cứng (1GowFT 380.0)
  ctx.fillStyle = `rgba(255,248,225,${a})`; ctx.beginPath(); ctx.moveTo(x - wTop / 2, y); ctx.lineTo(x + wTop / 2, y); ctx.lineTo(x + wBot / 2, y + h); ctx.lineTo(x - wBot / 2, y + h); ctx.closePath(); ctx.fill();
}
function plant(x, y, s = 1) {
  at(x, y, 0, s, () => {
    poly([[-34, 0], [34, 0], [42, -62], [-42, -62]], '#b8734e', 3); poly([[-46, -62], [46, -62], [46, -76], [-46, -76]], '#a5653f', 3);
    [[-50, -170, -0.5], [0, -200, 0], [46, -168, 0.5], [-26, -140, -0.3], [28, -134, 0.3]].forEach(([lx, ly, a]) => at(0, -74, a, 1, () => shp(c => { c.moveTo(0, 0); c.quadraticCurveTo(-22, ly * 0.5, 0, ly); c.quadraticCurveTo(22, ly * 0.5, 0, 0); c.closePath(); }, '#6f8f58', 2.6)));
  });
}
function frame(x, y, w, h, inner, rot = 0) { at(x, y, rot, 1, () => { rect(-w / 2, -h / 2, w, h, '#6f4c35', 3); rect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, '#e9e2cf', 2.4); if (inner) clipped(c => c.rect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18), () => inner(w - 18, h - 18)); }); }
function clock(x, y, r, t) { ell(x, y, r, r, '#f1ede2', 3); ell(x, y, r * 0.86, r * 0.86, null, 1.6); line([[x, y], [x, y - r * 0.62]], 3); const a = -1 + t * 0.05; line([[x, y], [x + Math.cos(a) * r * 0.48, y + Math.sin(a) * r * 0.48]], 3); }
function mug(x, y, col = '#e9e6dd', s = 1) { at(x, y, 0, s, () => { shp(c => { c.moveTo(14, -30); c.quadraticCurveTo(30, -26, 28, -14); c.quadraticCurveTo(26, -6, 14, -8); }, null, 3); poly([[-16, 0], [16, 0], [18, -36], [-18, -36]], col, 3); ell(0, -36, 18, 5, '#5a3a28', 2.4); }); }
function paperStack(x, y, n = 4, s = 1) { at(x, y, 0, s, () => { for (let i = 0; i < n; i++) poly([[-50 + i * 2, -i * 7], [50 + i, -i * 7 - 2], [54, -i * 7 - 9], [-46, -i * 7 - 7]], i % 2 ? '#f2f1ec' : '#e3e1d9', 2.2); }); }
// phong bì (thư / đĩa gửi qua bưu điện): thân màu + nắp tam giác sẫm, chữ tuỳ chọn (mặc định rỗng). Vd: phongBi(0, 0, 80, -0.1, 'PAID')
function phongBi(x, y, w, rot = 0, txt = '', col = '#c4423b', flap = '#7c2622', txtCol = '#f4efe6') {
  at(x, y, rot, 1, () => {
    const h = w * 0.58;
    rect(-w / 2, -h / 2, w, h, col, Math.max(2.4, w / 50));
    shp(c => { c.moveTo(-w / 2, -h / 2); c.lineTo(0, h * 0.08); c.lineTo(w / 2, -h / 2); }, null, Math.max(2, w / 60), flap);
    if (txt) label(txt, 0, h * 0.26, w * 0.15, txtCol, 'center', 0.5);
  });
}
// bàn gỗ nhìn chéo (mặt + mép trước) — màu gỗ trầm của đời mới (1GowFT 234.0)
function deskBox(x0, y0, x1, y1, depth, front, opt = {}) {
  const top = opt.top || '#8f5a3c', side = opt.side || '#77492f', dk = opt.edge || '#6a4029';
  poly([[x0 + depth, y0], [x1 - depth * 0.2, y0], [x1, y1], [x0, y1]], top, 3);
  poly([[x0, y1], [x1, y1], [x1, y1 + front], [x0, y1 + front]], side, 3);
  line([[x0, y1 + 10], [x1, y1 + 10]], 2, dk);
  for (let i = 1; i < 4; i++) { const yy = lerp(y0, y1, i / 4); line([[lerp(x0 + depth, x0, i / 4) + 40, yy], [lerp(x1 - depth * 0.2, x1, i / 4) - 120 + i * 30, yy]], 1.6, '#7a4c33'); }
}
// ghế văn phòng lưng cao (sau người)
function chairBack(x, y, w, h, col = '#3a3b3e') { shp(c => rrect(c, x - w / 2, y - h, w, h, w * 0.3), col, 3); shp(c => rrect(c, x - w / 2 + 12, y - h + 14, w * 0.36, h - 40, w * 0.15), 'rgba(255,255,255,0.06)', 0); }
// tường có ván ốp (văn phòng đời mới)
function wallPanels(col, dk, x0, x1, y0, y1, n = 4) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); const w = (x1 - x0) / n; for (let i = 0; i < n; i++) shp(c => rrect(c, x0 + i * w + 22, y0 + 40, w - 44, (y1 - y0) - 80, 6), null, 2, dk); }
function floorPlank(col, ln, x0, x1, y0, y1) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); for (let y = y0 + 30; y < y1; y += 34) line([[x0, y], [x1, y]], 1.4, ln); }
// =====================================================================
// ---- ĐỒ ĐỜI CŨ (nét dày kiểu bản đầu) — VẪN DÙNG ĐƯỢC: tiền, thùng dầu, mây, giàn khoan. Chữ trên đồ đều là tham số, mặc định rỗng ----
// =====================================================================
function groundShadow(x, y, rx, ry, col = '#b3b3b3') { ell(x, y, rx, ry, col); }
function barrel(x, y, w, h, label = '', rot = 0) {
  at(x, y, rot, 1, () => {
    const hw = w / 2, top = -h, bulge = w * 0.09, ery = w * 0.16;
    const body = c => { c.moveTo(-hw, top + ery * 0.2); c.quadraticCurveTo(-hw - bulge, top / 2, -hw, -ery * 0.2); c.ellipse(0, -ery * 0.2, hw, ery, 0, Math.PI, 0, true); c.quadraticCurveTo(hw + bulge, top / 2, hw, top + ery * 0.2); c.closePath(); };
    clipped(body, () => {
      ctx.fillStyle = '#9a6538'; ctx.fillRect(-w, top - w, 2 * w, h + 2 * w);
      ctx.fillStyle = '#6e4424'; ctx.fillRect(hw - w * 0.24, top - w, w, h + 2 * w);
      [-0.33, 0.05, 0.4].forEach(k => line([[k * w, top + 10], [k * w * 1.05, -6]], 2, '#3a2412'));
      [0.18, 0.8].forEach(k => { ctx.fillStyle = '#3b2a1f'; ctx.beginPath(); ctx.ellipse(0, top + h * k, hw + bulge, ery * 0.95, 0, 0, Math.PI); ctx.ellipse(0, top + h * k + 9, hw + bulge, ery * 0.95, 0, Math.PI, 0, true); ctx.fill(); });
    });
    shp(body, null, 3.6);
    ell(0, top + ery * 0.2, hw, ery, '#b88250', 3.6);
    ell(0, top + ery * 0.2, hw * 0.72, ery * 0.65, null, 2);
    if (label) { shp(c => rrect(c, -w * 0.36, top + h * 0.3, w * 0.7, h * 0.36, 4), '#ead9ad', 2.6); }
    if (label) { const ls = label.split('|'); ls.forEach((l, i) => propText(l, 0, top + h * 0.48 + (i - (ls.length - 1) / 2) * w * 0.16, w * (ls.length > 1 ? 0.155 : 0.2), '#1a120c')); }
  });
}
function billStack(x, y, n, rot = 0) {
  at(x, y, rot, 1, () => {
    for (let i = 0; i < n; i++) {
      const yy = -i * 13;
      poly([[-40, yy], [40, yy], [40, yy - 13], [-40, yy - 13]], '#449c44', 2.6);
      [-20, 0, 20].forEach(k => line([[k, yy - 3], [k, yy - 10]], 1.5, '#2e6b2e'));
    }
    const ty = -n * 13;
    poly([[-40, ty], [40, ty], [52, ty - 18], [-28, ty - 18]], '#7cbc7c', 2.6);
    ell(6, ty - 9, 15, 7, null, 2, 0);
    propText('$', 6, ty - 9, 15, '#2e6b2e');
  });
}
function coinStack(x, y, n) {
  at(x, y, 0, 1, () => {
    for (let i = 0; i < n; i++) { const yy = -i * 9; shp(c => { c.moveTo(-20, yy); c.lineTo(-20, yy - 9); c.lineTo(20, yy - 9); c.lineTo(20, yy); c.ellipse(0, yy, 20, 6, 0, 0, Math.PI); }, '#d9a93a', 2.4); line([[10, yy - 2], [10, yy - 7]], 1.4, '#7a5a12'); }
    ell(0, -n * 9, 20, 6, '#f0c85a', 2.4);
  });
}
// túi tiền. v1.4: opt.dau = '$' (mặc định, y hình cũ) | false (túi trơn) | 'chu' (chữ "TIỀN") | 'dong' (đồng tiền lỗ vuông) | chuỗi bất kỳ (chữ đó) · opt.mau (màu túi, mặc định vàng cũ; đề Việt xưa hợp vải mộc '#cdb68a')
function moneyBag(x, y, s = 1, opt = {}) {
  const col = opt.mau || '#ebb767', dau = opt.dau === undefined ? '$' : opt.dau;
  at(x, y, 0, s, () => {
    shp(c => { c.moveTo(-14, -78); c.bezierCurveTo(-60, -60, -62, 0, -30, 0); c.lineTo(30, 0); c.bezierCurveTo(62, 0, 60, -60, 14, -78); c.closePath(); }, col, 3.4);
    shp(c => { c.moveTo(-16, -78); c.lineTo(-24, -96); c.lineTo(-6, -88); c.lineTo(0, -100); c.lineTo(8, -88); c.lineTo(24, -96); c.lineTo(16, -78); c.closePath(); }, col, 3);
    line([[-16, -78], [16, -78]], 5, '#8a5a22');
    if (dau === '$') propText('$', 0, -36, 46, '#3d9a3d', 'center', 2);
    else if (dau === 'dong') tienDong(0, -36, 19);
    else if (dau) propText(dau === 'chu' ? 'TIỀN' : String(dau), 0, -34, 23, '#6e4318', 'center', 0.8);
  });
}
// tờ giấy chứng nhận cầm tay. txt: 'DÒNG 1|DÒNG 2' (mặc định rỗng = giấy trơn có dấu đỏ). Vd: certificate(0.1, 'ACME|CO.')
function certificate(rot, txt = '') {
  at(0, 0, rot, 1, () => {
    const p = c => { c.moveTo(-150, -70); c.lineTo(20, -78); c.lineTo(28, 40); c.lineTo(-142, 52); c.closePath(); };
    clipped(p, () => { ctx.fillStyle = '#f3e7b5'; ctx.fillRect(-170, -90, 220, 160); ctx.fillStyle = '#cdbd84'; ctx.beginPath(); ctx.moveTo(-160, 30); ctx.lineTo(40, 20); ctx.lineTo(40, 70); ctx.lineTo(-160, 70); ctx.fill(); });
    shp(p, null, 3.2);
    const ls = txt ? String(txt).split('|') : []; if (ls[0]) propText(ls[0], -62, -42, 26, '#1d1813'); if (ls[1]) propText(ls[1], -60, -14, 26, '#1d1813');
    ell(-12, 18, 13, 13, '#c0392b', 2.4);
  });
}
function cloud(x, y, s) { at(x, y, 0, s, () => { ctx.fillStyle = '#ffffff'; ctx.beginPath(); [[-50, 0, 28], [-18, -18, 36], [22, -10, 30], [52, 2, 22]].forEach(([a, b, r]) => { ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, Math.PI * 2); }); ctx.rect(-78, 0, 152, 22); ctx.fill(); }); }
function derrick(x, y, h, lw = 2) {
  const w = h * 0.34;
  poly([[x - w / 2, y], [x + w / 2, y], [x + 4, y - h], [x - 4, y - h]], '#6e4a2e', lw);
  for (let i = 0; i < 4; i++) { const y1 = y - h * i / 4, y2 = y - h * (i + 1) / 4; const w1 = lerp(w / 2, 4, i / 4), w2 = lerp(w / 2, 4, (i + 1) / 4); line([[x - w1, y1], [x + w2, y2]], lw * 0.8); line([[x + w1, y1], [x - w2, y2]], lw * 0.8); line([[x - w2, y2], [x + w2, y2]], lw * 0.8); }
}

// =====================================================================
// ---- v1.4 · ĐỒ VIỆT XƯA (đề Việt đầu thế kỷ 20, sách 5.9.3). Vẽ kỹ hơn người (sách 7.5): 2 tông + chi tiết kể chuyện, nét theo LWK ----
// =====================================================================
const TIEN_DONG_MAU = ['#c9984a', '#a07432', '#e8c77e'];   // đồng vàng xỉn: nền, tối, sáng
// đồng tiền lỗ vuông: vành nổi, lỗ vuông thủng (thấy nền sau), gờ quanh lỗ, 4 dấu chữ quanh lỗ (vạch giản lược, không viết chữ Hán thật), bóng + vệt sáng.
// tienDong(x, y, r = 18, opt) — opt.nghieng 0..0,85 (dẹt theo chiều đứng: đồng nằm trên bàn) · opt.rot · opt.mau [nền, tối, sáng] · opt.chu (false = mặt trơn)
function tienDong(x, y, r = 18, opt = {}) {
  const [cb, cs, chi] = opt.mau || TIEN_DONG_MAU, k = 1 - Math.min(0.85, opt.nghieng || 0), ry = r * k, hl = r * 0.26;
  at(x, y, opt.rot || 0, 1, () => {
    const P = c => { c.ellipse(0, 0, r, ry, 0, 0, Math.PI * 2); c.moveTo(-hl, -hl * k); c.lineTo(-hl, hl * k); c.lineTo(hl, hl * k); c.lineTo(hl, -hl * k); c.closePath(); };
    clipped(P, () => {
      ctx.fillStyle = cs; ctx.fillRect(-r - 2, -ry - 2, 2 * r + 4, 2 * ry + 4);
      ctx.fillStyle = cb; ctx.beginPath(); ctx.ellipse(-r * 0.09, -ry * 0.09, r * 0.95, ry * 0.95, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = chi; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, r * 0.1) * LWK; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.86, ry * 0.86, 0, Math.PI * 1.02, Math.PI * 1.5); ctx.stroke();
    });
    shp(c => c.ellipse(0, 0, r * 0.76, ry * 0.76, 0, 0, 7), null, Math.max(1, r * 0.055), cs);                       // vành trong
    shp(c => c.rect(-hl - r * 0.09, (-hl - r * 0.09) * k, 2 * (hl + r * 0.09), 2 * (hl + r * 0.09) * k), null, Math.max(1, r * 0.05), cs);   // gờ quanh lỗ
    if (opt.chu !== false) {   // 4 dấu chữ: trên, phải, dưới, trái
      const m = r * 0.5, w = Math.max(0.9, r * 0.05), d = r * 0.08;
      line([[-d, -m * k - d * k], [d, -m * k - d * k]], w, cs); line([[-d, -m * k + d * k], [d, -m * k + d * k]], w, cs);
      line([[m - d, 0], [m + d, 0]], w, cs); line([[m, -d * k], [m, d * k]], w, cs);
      line([[0, m * k - d * k], [0, m * k + d * k]], w, cs); line([[-d, m * k], [d, m * k]], w, cs);
      line([[-m - d * 0.5, -d * k], [-m - d * 0.5, d * k]], w, cs); line([[-m + d * 0.5, -d * k], [-m + d * 0.5, d * k]], w, cs);
    }
    shp(P, null, Math.min(3.4, Math.max(1.5, r * 0.1)));
  });
}
// xâu tiền (quan tiền): dây gai luồn qua lỗ vuông, đồng nghiêng chồng nhau dọc dây võng, 2 đầu dây thắt nút, 1 đầu có tua đỏ.
// xauTien(x, y, s = 1, opt) — gốc = giữa xâu · opt.n (14 đồng) · opt.dai (240) · opt.vong (độ võng px, 24; 0 = thẳng) · opt.rot · opt.tua (true) · opt.mau · opt.seed
function xauTien(x, y, s = 1, opt = {}) {
  const n = opt.n || 14, L = opt.dai || 240, sag = opt.vong === undefined ? 24 : opt.vong, R = 21, rr = rng(opt.seed || 7);
  const [cb, cs, chi] = opt.mau || TIEN_DONG_MAU, day = '#8a6440';
  const yAt = u => sag * (1 - Math.pow(2 * u - 1, 2)), slope = u => sag * -4 * (2 * u - 1) * 2 / L;
  at(x, y, opt.rot || 0, s, () => {
    const e = 30, x0 = -L / 2 - e, x1 = L / 2 + e;
    shp(c => { c.moveTo(x0, -8); c.quadraticCurveTo(0, 2 * sag + 10, x1, -8); }, null, 3.4, day);   // dây
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, cx = -L / 2 + L * u, cy = yAt(u), a = Math.atan(slope(u)) + (rr() - 0.5) * 0.3, k = 0.5 + rr() * 0.22;
      at(cx, cy, a, 1, () => {
        clipped(c => c.ellipse(0, 0, R * k, R, 0, 0, 7), () => {
          ctx.fillStyle = cs; ctx.fillRect(-R, -R - 2, 2 * R, 2 * R + 4);
          ctx.fillStyle = cb; ctx.beginPath(); ctx.ellipse(-R * k * 0.16, -R * 0.06, R * k * 0.9, R * 0.95, 0, 0, 7); ctx.fill();
          ctx.fillStyle = chi; ctx.beginPath(); ctx.ellipse(-R * k * 0.45, -R * 0.35, R * k * 0.16, R * 0.32, 0, 0, 7); ctx.fill();
        });
        shp(c => c.rect(-R * k * 0.22, -R * 0.26, R * k * 0.44, R * 0.52), day, 1.4);   // lỗ vuông nhìn nghiêng, dây luồn qua
        shp(c => c.ellipse(0, 0, R * k, R, 0, 0, 7), null, 2);
      });
    }
    [[x0, -8], [x1, -8]].forEach(([kx, ky]) => ell(kx, ky, 7, 6, day, 2.2));   // nút thắt 2 đầu
    if (opt.tua !== false) at(x1 + 4, -4, 0.25, 1, () => {   // tua đỏ
      shp(c => { c.moveTo(-4, 0); c.quadraticCurveTo(-16, 30, -10, 58); c.lineTo(14, 58); c.quadraticCurveTo(16, 30, 4, 0); c.closePath(); }, '#b8463c', 2.4);
      [-4, 3].forEach(dx => line([[dx, 16], [dx + 1, 54]], 1.4, '#8a3530'));
      shp(c => c.rect(-7, 4, 14, 9), '#d9b04a', 1.8);
    });
  });
}
// tàu hơi nước đường sông đầu thế kỷ 20: mạn đen + sơn chống hà đỏ dưới nước, chỉ kem dọc mép boong, cửa sổ tròn viền đồng, neo mũi,
// lan can boong, ca bin gỗ kem 2 tầng có mái hiên, mái bạt phía lái, buồng lái, phao cứu sinh, ống khói đỏ chóp đen (chếch về lái) + còi hơi,
// khói 2 tông bay theo t, cột cờ mũi + dây néo + cờ bay, bảng tên ở mạn mũi (chữ bằng `label`, không bị lật khi dir = −1), bọt sóng mũi.
// tauHoiNuoc(x, y, s = 1, dir = 1, t = 0, opt) — gốc = giữa đáy thân ở mặt nước, dài ~560 khi s = 1, dir 1 = mũi bên phải.
// opt: ten ('' = bảng trống) · khoi (true | false | 'xam') · co (màu cờ, '#c4423b') · than, soc, cabin, ong (màu) · cu (tàu cũ đi thuê: vá đinh tán, vệt gỉ, khói xám) · song (true) · lac (true: bập bềnh theo t)
function tauHoiNuoc(x, y, s = 1, dir = 1, t = 0, opt = {}) {
  const than = opt.than || '#2e3036', soc = opt.soc || '#9a3b2f', cab = opt.cabin || '#eee5cf', cabS = '#d3c7ab', go = '#6a4a36', ong = opt.ong || '#b8473a';
  const kinh = '#a9c4cf', dong = '#c9a45a', kem = '#ebdfc1', lac = opt.lac !== false;
  const khoi = opt.khoi === undefined ? true : opt.khoi, khoiXam = khoi === 'xam' || opt.cu;
  at(x, y + (lac ? Math.sin(t * 1.7 + x * 0.01) * 2 : 0), lac ? Math.sin(t * 1.5 + x * 0.013) * 0.008 : 0, s, () => {
    ctx.save(); ctx.scale(dir, 1);
    // khói (sau cùng về phía lái, vẽ trước ống khói)
    if (khoi) for (let i = 4; i >= 0; i--) {
      const u = (t * 0.32 + i / 5) % 1, px = -34 - u * 210, py = -322 - u * 120 + Math.sin(u * 5 + i) * 6, rx = 20 + u * 34, ry = 15 + u * 24;
      const c0 = khoiXam ? '#8d8a85' : '#ece9e2', c1 = khoiXam ? '#6f6c68' : '#cbc6bc';
      clipped(c => c.ellipse(px, py, rx, ry, 0, 0, 7), () => { ctx.fillStyle = c1; ctx.fillRect(px - rx, py - ry, 2 * rx, 2 * ry); ctx.fillStyle = c0; ctx.beginPath(); ctx.ellipse(px - rx * 0.16, py - ry * 0.18, rx * 0.92, ry * 0.88, 0, 0, 7); ctx.fill(); });
      ell(px, py, rx, ry, null, 2.4);
    }
    // ống khói + còi hơi
    poly([[-32, -168], [8, -168], [-6, -312], [-46, -312]], ong, 3);
    poly([[-27, -170], [-17, -170], [-35, -310], [-43, -310]], 'rgba(255,255,255,0.16)', 0);
    poly([[-44.6, -298], [-4.6, -298], [-6, -312], [-46, -312]], '#26262a', 2.6);
    ell(-26, -312, 20, 5, '#151517', 2.4);
    shp(c => c.rect(12, -246, 7, 78), dong, 2); shp(c => c.rect(9, -256, 13, 11), dong, 2);
    // cột cờ mũi + dây néo + cờ
    line([[226, -100], [226, -278]], 4.6, go);
    line([[226, -276], [292, -102]], 1.4); line([[226, -276], [132, -236]], 1.4);
    const w = Math.sin(t * 6) * 4;
    shp(c => { c.moveTo(226, -278); c.quadraticCurveTo(250, -274 + w, 272, -270 - w * 0.5); c.quadraticCurveTo(262, -258, 270, -246 + w * 0.5); c.quadraticCurveTo(248, -250 - w, 226, -248); c.closePath(); }, opt.co || '#c4423b', 2.2);
    // tầng trên: mái bạt phía lái (cột + bạt diềm răng cưa) và buồng lái phía mũi
    [-190, -118, -48].forEach(px => line([[px, -172], [px, -222]], 2.6, go));
    shp(c => { c.moveTo(-204, -222); c.lineTo(-36, -222); c.lineTo(-40, -232); c.lineTo(-200, -232); c.closePath(); }, kem, 2.4);
    shp(c => { c.moveTo(-204, -222); for (let i = 0; i < 8; i++) c.quadraticCurveTo(-204 + i * 21 + 10.5, -210, -204 + (i + 1) * 21, -222); }, '#b8463c', 2);
    shp(c => c.rect(30, -224, 102, 54), cab, 2.8);
    shp(c => c.rect(30, -184, 102, 14), cabS, 0);
    [0, 1, 2].forEach(i => shp(c => rrect(c, 40 + i * 31, -214, 22, 22, 4), kinh, 2));
    poly([[22, -224], [142, -224], [136, -236], [28, -236]], go, 2.6);
    // lan can tầng trên
    line([[-204, -188], [146, -188]], 2); for (let i = 0; i < 12; i++) line([[-200 + i * 30, -188], [-200 + i * 30, -172]], 1.6);
    // ca bin chính
    shp(c => c.rect(-200, -158, 352, 76), cab, 3);
    shp(c => c.rect(-200, -96, 352, 14), cabS, 0);
    for (let i = 0; i < 6; i++) { shp(c => rrect(c, -188 + i * 44, -146, 24, 28, 5), kinh, 2.2); line([[-182 + i * 44, -140], [-176 + i * 44, -146]], 1.4, '#e8f1f4'); }
    shp(c => rrect(c, 84, -148, 26, 62, 3), go, 2.4); ell(104, -116, 2.4, 2.4, dong, 0);   // cửa
    at(132, -122, 0, 1, () => {   // phao cứu sinh
      ell(0, 0, 13, 13, '#f4efe6', 2.2);
      [0, 1, 2, 3].forEach(q => { ctx.beginPath(); ctx.arc(0, 0, 9.5, q * Math.PI / 2 + 0.3, q * Math.PI / 2 + 0.95); ctx.strokeStyle = '#c4423b'; ctx.lineWidth = 6 * LWK; ctx.stroke(); });
      ell(0, 0, 6, 6, cab, 1.8);
    });
    poly([[-214, -158], [166, -158], [158, -172], [-206, -172]], go, 2.8);   // mái hiên
    line([[-212, -160], [164, -160]], 1.6, '#4a3326');
    // lan can boong chính
    line([[-252, -110], [262, -122]], 2.2); for (let i = 0; i < 18; i++) { const px = -248 + i * 29; line([[px, -88 + px * -0.01], [px, -110 - (px + 252) * 0.023]], 1.6); }
    // thân
    const Hp = c => { c.moveTo(-268, -86); c.quadraticCurveTo(10, -76, 292, -102); c.quadraticCurveTo(272, -40, 236, 0); c.quadraticCurveTo(0, 8, -236, 0); c.quadraticCurveTo(-262, -30, -268, -86); c.closePath(); };
    clipped(Hp, () => {
      ctx.fillStyle = than; ctx.fillRect(-280, -120, 590, 140);
      ctx.fillStyle = '#3d4049'; ctx.beginPath(); ctx.moveTo(-280, -70); ctx.quadraticCurveTo(10, -60, 300, -86); ctx.lineTo(300, -66); ctx.quadraticCurveTo(10, -44, -280, -54); ctx.closePath(); ctx.fill();   // mảng sáng dưới chỉ kem
      ctx.fillStyle = soc; ctx.beginPath(); ctx.moveTo(-280, -24); ctx.quadraticCurveTo(10, -18, 300, -30); ctx.lineTo(300, 20); ctx.lineTo(-280, 20); ctx.closePath(); ctx.fill();
      line([[-280, -24], [10, -21], [300, -30]], 2, '#6e2a22');
      shp(c => { c.moveTo(-280, -75); c.quadraticCurveTo(10, -65, 300, -91); }, null, 4.2, kem);   // chỉ kem
      for (let i = 0; i < 6; i++) { const px = -196 + i * 54; ell(px, -46, 9, 9, dong, 2); ell(px, -46, 5.6, 5.6, kinh, 1.4); }   // cửa sổ tròn
      shp(c => rrect(c, 108, -60, 104, 26, 4), '#23252a', 2);   // bảng tên
      at(250, -66, 0.15, 1, () => {   // neo
        shp(c => c.ellipse(0, -14, 5, 5, 0, 0, 7), null, 2, '#8d9096'); line([[0, -9], [0, 14]], 2.6, '#8d9096'); line([[-7, -4], [7, -4]], 2.2, '#8d9096');
        shp(c => { c.moveTo(-10, 6); c.quadraticCurveTo(0, 20, 10, 6); }, null, 2.4, '#8d9096');
      });
      if (opt.cu) {
        [[-210, -62, 44, 30], [40, -58, 38, 26]].forEach(([px, py, ww, hh]) => { rect(px, py, ww, hh, '#5f564b', 2); [[4, 4], [ww - 4, 4], [4, hh - 4], [ww - 4, hh - 4]].forEach(([a, b]) => ell(px + a, py + b, 2.2, 2.2, '#2a2620', 0)); });
        [[-130, -38], [-20, -40], [170, -34]].forEach(([px, py]) => shp(c => { c.moveTo(px, py - 8); c.quadraticCurveTo(px + 6, py + 8, px + 2, py + 18); c.quadraticCurveTo(px - 6, py + 6, px, py - 8); c.closePath(); }, '#8a5a3a', 0));
      }
    });
    shp(Hp, null, 3.4);
    if (opt.song !== false) {   // bọt sóng ở mũi + vạch nước dọc thân
      shp(c => { c.moveTo(-250, 3); for (let i = 0; i < 10; i++) c.quadraticCurveTo(-250 + i * 50 + 25, 9 + Math.sin(t * 3 + i) * 1.5, -250 + (i + 1) * 50, 3); }, null, 2.4, '#eef4f2');
      [[246, -4, 1], [262, 4, 0.8]].forEach(([px, py, k]) => shp(c => { c.moveTo(px, py); c.quadraticCurveTo(px + 18 * k, py - 10 * k, px + 34 * k, py + 2); }, null, 2.6, '#eef4f2'));
    }
    ctx.restore();
    if (opt.ten) label(opt.ten, dir * 160, -47, 21, '#f1e4bf', 'center', 0.4);
  });
}
// bàn thờ gia tiên: hương án sơn son (mặt bàn đầu cuốn, diềm chạm ô nẹp vàng, chân quỳ, thanh giằng), ảnh thờ khung gỗ trên giá,
// bát hương men lam + nhang đỏ khói bay theo t, đôi chân nến đồng (nến đỏ, lửa lay theo t), đĩa quả, khay 3 chén nước.
// banTho(x, y, s = 1, t = 0, opt) — gốc = giữa chân bàn trên sàn; cao ~480 (tới đỉnh ảnh) khi s = 1, rộng ~460.
// opt: anh ((w, h) => {...} tự vẽ trong khung ảnh, gốc ở tâm; mặc định chân dung xám người đã khuất, khăn xếp) · bangDen (true: băng tang góc ảnh) · tAnh (giây hiện băng tang)
//      nhang (3) · khoi (true) · nen (true: nến đang cháy) · qua (true: đĩa quả) · chen (true: khay chén nước) · mau ([sơn, bóng, vàng])
function banTho(x, y, s = 1, t = 0, opt = {}) {
  const [son, sonS, vang] = opt.mau || ['#7d2f23', '#5a1f17', '#c9a24a'], yM = -250, dong = '#c9a24a', dongS = '#9c782f';
  at(x, y, 0, s, () => {
    soft(0, 4, 236, 16);
    // chân sau + thanh giằng (tối, lùi sau)
    [-1, 1].forEach(sd => rect(sd * 132 - 9, yM + 44, 18, -yM - 48, sonS, 2.4));
    rect(-150, -66, 300, 14, sonS, 2.4);
    // chân trước: chân quỳ, bàn chân hất ra ngoài
    [-1, 1].forEach(sd => {
      const L = c => { c.moveTo(sd * 150, yM + 50); c.lineTo(sd * 178, yM + 50); c.bezierCurveTo(sd * 180, -130, sd * 168, -44, sd * 186, -10); c.lineTo(sd * 196, 0); c.lineTo(sd * 150, 0); c.bezierCurveTo(sd * 158, -30, sd * 152, -130, sd * 150, yM + 50); c.closePath(); };
      clipped(L, () => { ctx.fillStyle = son; ctx.fillRect(sd * 140 - 80, yM, 160, -yM + 4); ctx.fillStyle = sonS; ctx.fillRect(sd > 0 ? 150 : -160, yM, 10, -yM + 4); });
      shp(L, null, 3);
    });
    // diềm: 3 ô chạm nẹp vàng, giữa ô tròn chữ thọ giản lược
    rect(-186, yM + 16, 372, 36, son, 3);
    [-1, 0, 1].forEach(i => shp(c => rrect(c, i * 118 - 50, yM + 22, 100, 24, 5), sonS, 1.8, vang));
    ell(0, yM + 34, 9, 9, null, 1.8, vang); line([[-5, yM + 34], [5, yM + 34]], 1.6, vang); line([[0, yM + 29], [0, yM + 39]], 1.6, vang);
    [-1, 1].forEach(sd => shp(c => rrect(c, sd * 118 - 38, yM + 27, 76, 14, 3), null, 1.4, vang));   // ô chạm 2 bên: khung đôi
    // mặt bàn + đầu cuốn 2 bên
    poly([[-200, yM - 2], [200, yM - 2], [190, yM - 14], [-190, yM - 14]], '#93392b', 2.6);
    rect(-202, yM - 2, 404, 20, son, 3);
    line([[-200, yM + 14], [200, yM + 14]], 1.8, vang);
    [-1, 1].forEach(sd => shp(c => { c.moveTo(sd * 196, yM + 18); c.quadraticCurveTo(sd * 228, yM + 14, sd * 230, yM - 12); c.quadraticCurveTo(sd * 230, yM - 32, sd * 212, yM - 30); c.quadraticCurveTo(sd * 200, yM - 26, sd * 206, yM - 16); c.quadraticCurveTo(sd * 214, yM - 12, sd * 202, yM - 2); c.closePath(); }, son, 2.6));
    // ảnh thờ trên giá
    poly([[-34, yM - 12], [34, yM - 12], [26, yM - 56], [-26, yM - 56]], '#5a3424', 2.4);
    at(0, yM - 136, 0, 1, () => {
      const w = 124, h = 156;
      shp(c => rrect(c, -w / 2, -h / 2, w, h, 6), '#4a2a1c', 3);
      shp(c => rrect(c, -w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 3), null, 1.8, vang);
      const iw = w - 24, ih = h - 24;
      clipped(c => c.rect(-iw / 2, -ih / 2, iw, ih), () => {
        ctx.fillStyle = '#d4d0c6'; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
        if (opt.anh) opt.anh(iw, ih);
        else {   // chân dung xám (người đã khuất → xám, sách 5.4): vai áo the, đầu tròn, khăn xếp
          shp(c => { c.moveTo(-46, ih / 2 + 4); c.quadraticCurveTo(-44, 22, 0, 20); c.quadraticCurveTo(44, 22, 46, ih / 2 + 4); c.closePath(); }, '#6f6f6d', 2);
          ell(0, -6, 28, 28, '#a9a9a6', 2);
          shp(c => { c.moveTo(-29, -12); c.quadraticCurveTo(-31, -40, 0, -42); c.quadraticCurveTo(31, -40, 29, -12); c.quadraticCurveTo(0, -6, -29, -12); c.closePath(); }, '#555553', 2);
          [-22, -30].forEach(yy => line([[-28, yy], [0, yy - 6], [28, yy]], 1.2, '#3e3e3c'));
          ell(-9, 2, 2.2, 3.4, '#3a3a38', 0); ell(9, 2, 2.2, 3.4, '#3a3a38', 0); line([[-6, 12], [6, 12]], 1.4, '#3a3a38');
        }
      });
      shp(c => c.rect(-iw / 2, -ih / 2, iw, ih), null, 1.6);
      if (opt.bangDen && on(t, opt.tAnh || 0)) poly([[w / 2 - 44, -h / 2], [w / 2, -h / 2], [w / 2, -h / 2 + 44]], '#151515', 2);
    });
    // đĩa quả (sau, bên trái) + khay 3 chén nước (sau, bên phải)
    if (opt.qua !== false) at(-92, yM - 14, 0, 1, () => {
      poly([[-12, 0], [12, 0], [7, -14], [-7, -14]], dong, 2); ell(0, -16, 34, 6, dong, 2.2);
      [[-18, -30, 14, '#e08a3a'], [16, -30, 14, '#e39a42'], [0, -34, 15, '#8fa84c'], [-6, -52, 13, '#e08a3a'], [12, -50, 12, '#d9b23e']].forEach(([fx, fy, fr, fc]) => { ell(fx, fy, fr, fr, fc, 2.2); line([[fx - fr * 0.4, fy - fr * 0.3], [fx - fr * 0.1, fy - fr * 0.55]], 1.4, 'rgba(255,255,255,0.55)'); });
    });
    if (opt.chen !== false) at(92, yM - 14, 0, 1, () => {
      poly([[-36, 0], [36, 0], [32, -7], [-32, -7]], sonS, 2);
      [-20, 0, 20].forEach(cx => { poly([[cx - 8, -7], [cx + 8, -7], [cx + 10, -20], [cx - 10, -20]], '#efe9dc', 1.8); line([[cx - 9, -15], [cx + 9, -15]], 1.4, '#3f5f9a'); });
    });
    // đôi chân nến đồng
    [-1, 1].forEach(sd => at(sd * 140, yM - 8, 0, 1, () => {
      ell(0, 0, 24, 6, dongS, 2.2);
      shp(c => { c.moveTo(-20, -2); c.quadraticCurveTo(-6, -8, -5, -26); c.lineTo(5, -26); c.quadraticCurveTo(6, -8, 20, -2); c.closePath(); }, dong, 2.2);
      shp(c => c.rect(-4, -96, 8, 70), dong, 2); line([[-2, -90], [-2, -32]], 1.6, '#e7cf8a');
      [-40, -70].forEach(ky => ell(0, ky, 8, 5, dong, 2));
      ell(0, -98, 18, 5, dong, 2.2);
      rect(-7, -148, 14, 50, '#b8463c', 2.2); line([[-3, -146], [-3, -102]], 1.6, '#d46a5f');
      line([[0, -148], [0, -154]], 1.6);
      if (opt.nen !== false) { const fl = 1 + Math.sin(t * 9 + sd) * 0.12;
        shp(c => { c.moveTo(0, -152); c.quadraticCurveTo(9, -158, 0, -152 - 22 * fl); c.quadraticCurveTo(-9, -158, 0, -152); c.closePath(); }, '#f2b347', 1.6);
        shp(c => { c.moveTo(0, -153); c.quadraticCurveTo(4, -157, 0, -153 - 11 * fl); c.quadraticCurveTo(-4, -157, 0, -153); c.closePath(); }, '#fff2b0', 0);
      }
    }));
    // bát hương men lam + nhang + khói
    at(0, yM - 6, 0, 1, () => {
      poly([[-24, 0], [24, 0], [26, -8], [-26, -8]], '#d9d2c2', 2);
      const B = c => { c.moveTo(-42, -52); c.quadraticCurveTo(-42, -10, -24, -8); c.lineTo(24, -8); c.quadraticCurveTo(42, -10, 42, -52); c.closePath(); };
      clipped(B, () => { ctx.fillStyle = '#d6cfbf'; ctx.fillRect(-44, -54, 88, 50); ctx.fillStyle = '#efe9dc'; ctx.beginPath(); ctx.ellipse(-8, -34, 36, 30, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#3f5f9a'; ctx.fillRect(-44, -42, 88, 9);
        shp(c => { c.moveTo(-30, -24); c.quadraticCurveTo(-20, -30, -12, -22); c.quadraticCurveTo(-4, -14, 6, -22); c.quadraticCurveTo(14, -30, 24, -22); }, null, 1.6, '#3f5f9a'); });
      shp(B, null, 2.6);
      ell(0, -52, 42, 8, '#efe9dc', 2.6); ell(0, -51, 36, 5.5, '#cfc6b4', 1.4);
      const nh = opt.nhang || 3;
      for (let i = 0; i < nh; i++) {
        const bx = (i - (nh - 1) / 2) * 9, tx = bx * 1.8, ty = -102 - (i % 2) * 6;
        line([[bx, -52], [tx, ty]], 2.4, '#a8443f'); ell(tx, ty, 2.6, 2.6, '#f08a3a', 0);
        if (opt.khoi !== false) { ctx.beginPath(); for (let k = 0; k <= 14; k++) { const yy = ty - 4 - k * 9, xx = tx + Math.sin(k * 0.55 + t * 2.2 + i * 1.7) * (2 + k * 0.7); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
          ctx.strokeStyle = 'rgba(236,233,226,0.6)'; ctx.lineWidth = 2.6 * LWK; ctx.lineCap = 'round'; ctx.stroke(); }
      }
    });
  });
}

// =====================================================================
// ---- v1.5 · LẤP LÁNH (cú bật "của cải / thành công") + ĐÒN GÁNH, THÚNG, ĐỒ CŨ (đề Việt xưa, sách 5.9.3 · 7.5) ----
// =====================================================================
const LAP_LANH_MAU = ['#f2d26a', '#fff3b8'];   // vàng của bộ + lõi sáng (tông 2)
// 1 ngôi sao lấp lánh ở (x, y): canh 4 (mặc định, sao 4 cánh nhọn như bộ) · 5 · 6 · 8 (4 cánh dài + 4 cánh ngắn). r = nửa sải cánh dài.
function saoLapLanh(x, y, r, canh = 4, rot = 0, mau = LAP_LANH_MAU, lw = 2.4) {
  const n = Math.max(4, Math.min(8, Math.round(canh))), ri = r * (n === 4 ? 0.34 : n === 8 ? 0.33 : 0.44);
  const P = k => c => { for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? ri * k : (n === 8 && (i / 2) % 2 ? r * 0.62 : r) * k;
    if (i) c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); };
  at(x, y, rot, 1, () => {
    shp(P(1), mau[0], 0);
    at(-r * 0.07, -r * 0.07, 0, 1, () => shp(P(0.46), mau[1] || mau[0], 0));   // lõi sáng lệch lên trái
    shp(P(1), null, lw);
  });
}
// vùng cấm của lapLanh: nhân vật (đúng đối tượng đưa cho drawChar → đầu + mũ / vương miện qua diemDau) hoặc vòng { x, y, r }
function vungTranhLL(v, le) {
  if (!v) return null;
  if (v.r !== undefined && v.s === undefined) return { x: v.x, y: v.y, r: v.r + le };
  const d = diemDau(v), s = v.s || 1, cy = v.y + (NV_HY + (v.headDy || 0)) * s, top = d.dinh[1], bot = cy + d.r * 1.04;
  const rong = d.r * (v.mu === 'nonLa' ? 1.8 : v.mu === 'muCat' ? 1.3 : v.mu === 'khanXep' ? 1.14 : v.crown ? 1.15 : 1.1);
  return { x: v.x, y: (top + bot) / 2, r: Math.max((bot - top) / 2, rong) + le };
}
// lapLanh(t, o) — 4–6 sao vàng viền đen nảy theo t, hiện lần lượt (mỗi sao bật 0 → 1,3 → 1 trong 0,26 s, rồi phập phồng).
// o.tam [x, y] (640, 360) · rong (360) · cao (260): sao rải quanh vành elip này · HOẶC o.diem [[x, y, r?], …] (đặt sẵn từng sao)
// o.n (5) · co (22, nửa sải cánh) · canh (4 | 5 | 6 | 8 | mảng, xoay vòng theo sao) · t0 (0, giây sao đầu) · cach (0,12 s giữa 2 sao) · nhip (9) · bien (0,22) · mau · lw (2,4) · seed
// o.tranh [ch1, ch2, { x, y, r }] — VÙNG KHÔNG VẼ: sao rơi vào đầu / mặt (cộng lề o.le, 8) thì dời ra ngoài vành vùng; dời không được (vướng vùng khác / chồng sao khác) thì bỏ.
// o.doi (true; false = bỏ luôn sao vướng, không dời). Trả mảng sao đã đặt [{ x, y, r, canh, thu }] (toạ độ thế giới) để soát.
function lapLanh(t, o = {}) {
  const rr = rng(o.seed || 11), co = o.co || 22, bien = o.bien === undefined ? 0.22 : o.bien, nhip = o.nhip || 9, t0 = o.t0 || 0, cach = o.cach === undefined ? 0.12 : o.cach;
  const kMax = 1.3 * (1 + bien), le = o.le === undefined ? 8 : o.le, cs = [].concat(o.canh || 4);
  let ds;
  if (o.diem) ds = o.diem.map(([x, y, r], i) => ({ x, y, r: r || co * (0.85 + rr() * 0.3), thu: i }));
  else {
    const n = o.n || 5, [cx, cy] = o.tam || [640, 360], ax = (o.rong || 360) / 2, ay = (o.cao || 260) / 2, a0 = rr() * 6.283;
    ds = []; for (let k = 0; k < n; k++) { const a = a0 + (k + (rr() - 0.5) * 0.5) * 6.283 / n, f = 0.8 + rr() * 0.25;
      ds.push({ x: cx + Math.cos(a) * ax * f, y: cy + Math.sin(a) * ay * f, r: co * (0.8 + rr() * 0.4), thu: 0 }); }
    const ord = ds.map((_, i) => i); for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    ord.forEach((k, i) => { ds[k].thu = i; });
  }
  ds.forEach((p, i) => { p.canh = cs[i % cs.length]; p.ph = i * 2.1; });
  const cam = [].concat(o.tranh || []).map(v => vungTranhLL(v, le)).filter(Boolean);
  const vuong = p => cam.some(z => Math.hypot(p.x - z.x, p.y - z.y) < z.r + p.r * kMax - 0.5);
  const giu = [];
  ds.slice().sort((a, b) => a.thu - b.thu).forEach(p => {
    if (vuong(p) && o.doi !== false) for (let it = 0; it < 4 && vuong(p); it++) cam.forEach(z => {
      const dx = p.x - z.x, dy = p.y - z.y, d = Math.hypot(dx, dy), need = z.r + p.r * kMax;
      if (d >= need) return; const ux = d > 1e-3 ? dx / d : (p.x >= z.x ? 1 : -1), uy = d > 1e-3 ? dy / d : 0;
      p.x = z.x + ux * (need + 1); p.y = z.y + uy * (need + 1); });
    if (vuong(p)) return;
    if (giu.some(q => Math.hypot(p.x - q.x, p.y - q.y) < (p.r + q.r) * 0.95)) return;   // dời xong chồng lên sao khác → bỏ
    giu.push(p);
  });
  giu.forEach((p, i) => {
    p.thu = i; const ts = t0 + i * cach; if (t < ts) return;
    const pop = t < ts + 0.12 ? 1.3 * E.out(seg(t, ts, ts + 0.12)) : lerp(1.3, 1, seg(t, ts + 0.12, ts + 0.26));
    const k = pop * (1 + bien * Math.sin((t - ts) * nhip + p.ph)), rot = 0.12 * Math.sin((t - ts) * nhip * 0.45 + p.ph);
    if (k > 0.02) saoLapLanh(p.x, p.y, p.r * k, p.canh, rot, o.mau || LAP_LANH_MAU, o.lw || 2.4);
  });
  return giu.map(({ x, y, r, canh, thu }) => ({ x, y, r, canh, thu }));
}

// ---- đồ cũ (đồ đồng nát / đồ ve chai trong thúng, trên kệ): gốc = giữa đáy, cao ~50–64 khi s = 1 ----
// doCu(kieu, x, y, s = 1, rot = 0) — kieu: 'am' (ấm đồng có quai xách) · 'den' (đèn dầu bóng thuỷ tinh) · 'dongho' (đồng hồ quả lắc để bàn)
//   'binh' (bình men lam) · 'o' (ô gập, cán cong) · 'ghe' (ghế đẩu gỗ) · 'mam' (mâm đồng dựng nghiêng)
const DO_CU_KIEU = ['am', 'den', 'dongho', 'binh', 'o', 'ghe', 'mam'];
function doCu(k, x, y, s = 1, rot = 0) {
  const DONG = ['#c48a46', '#9a6630', '#e9bd7c'], VANG = ['#c9a24a', '#9c782f', '#ead08a'], GO = ['#7a4e34', '#5c3925', '#94664a'];
  const toi = (path, x0, col) => clipped(path, () => { ctx.fillStyle = col; ctx.fillRect(x0, -200, 200, 260); });   // mảng tối mép cứng phía phải
  at(x, y, rot, s, () => {
    if (k === 'am') {
      const B = c => { c.moveTo(-24, -4); c.bezierCurveTo(-36, -18, -30, -40, -14, -42); c.lineTo(14, -42); c.bezierCurveTo(30, -40, 36, -18, 24, -4); c.quadraticCurveTo(0, 2, -24, -4); c.closePath(); };
      shp(c => { c.moveTo(24, -24); c.quadraticCurveTo(40, -26, 48, -46); c.lineTo(52, -44); c.quadraticCurveTo(46, -18, 26, -12); c.closePath(); }, DONG[1], 2.2);   // vòi
      shp(B, DONG[0], 0); toi(B, 12, DONG[1]);
      shp(c => { c.moveTo(-20, -30); c.quadraticCurveTo(-22, -16, -14, -8); }, null, 3.2, DONG[2]);
      shp(B, null, 2.4);
      line([[-22, -12], [22, -12]], 1.4, DONG[1]);
      shp(c => c.ellipse(0, -42, 15, 4.5, 0, 0, 7), DONG[1], 2); shp(c => c.arc(0, -46, 8, Math.PI, 0), DONG[0], 2); ell(0, -55, 3.4, 3.4, DONG[1], 1.8);   // nắp + núm
      shp(c => { c.moveTo(-15, -40); c.bezierCurveTo(-16, -72, 16, -72, 15, -40); }, null, 3, '#3b2a1f');   // quai xách
    } else if (k === 'den') {
      ell(0, -3, 20, 5, VANG[1], 2); shp(c => { c.moveTo(-18, -3); c.quadraticCurveTo(-6, -8, -6, -16); c.lineTo(6, -16); c.quadraticCurveTo(6, -8, 18, -3); c.closePath(); }, VANG[0], 2);   // đế
      const Bau = c => { c.moveTo(-6, -16); c.bezierCurveTo(-22, -18, -24, -36, -10, -40); c.lineTo(10, -40); c.bezierCurveTo(24, -36, 22, -18, 6, -16); c.closePath(); };
      shp(Bau, '#d9a441', 0); toi(Bau, 6, '#b58230'); ell(-9, -29, 3, 5, '#f3d488', 0); shp(Bau, null, 2.2);   // bầu dầu
      shp(c => c.rect(-11, -46, 22, 7), VANG[0], 2); shp(c => c.rect(-11, -46, 22, 3), VANG[2], 0);   // khoá vặn
      const Bong = c => { c.moveTo(-8, -46); c.bezierCurveTo(-18, -52, -16, -64, -6, -68); c.lineTo(-5, -86); c.lineTo(5, -86); c.lineTo(6, -68); c.bezierCurveTo(16, -64, 18, -52, 8, -46); c.closePath(); };
      shp(Bong, 'rgba(226,236,232,0.78)', 0); toi(Bong, 4, 'rgba(180,196,196,0.6)');
      shp(c => { c.moveTo(0, -50); c.quadraticCurveTo(6, -56, 0, -64); c.quadraticCurveTo(-6, -56, 0, -50); c.closePath(); }, '#f2b347', 1.2);   // lửa
      line([[-9, -54], [-6, -62]], 1.6, 'rgba(255,255,255,0.85)'); shp(Bong, null, 2);
    } else if (k === 'dongho') {
      const V = c => { c.moveTo(-20, 0); c.lineTo(-20, -44); c.bezierCurveTo(-20, -66, 20, -66, 20, -44); c.lineTo(20, 0); c.closePath(); };
      shp(c => c.rect(-24, -5, 48, 6), GO[1], 2);
      shp(V, GO[0], 0); toi(V, 12, GO[1]); line([[-15, -6], [-15, -46]], 1.8, GO[2]); shp(V, null, 2.4);
      ell(0, -44, 13, 13, '#f2ecd8', 2); ell(0, -44, 13, 13, null, 1.4, 0);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.cos(a) * 10, -44 + Math.sin(a) * 10], [Math.cos(a) * 12, -44 + Math.sin(a) * 12]], 1, '#3b2a1f'); }
      line([[0, -44], [0, -53]], 1.8); line([[0, -44], [6, -41]], 1.8); ell(0, -44, 1.6, 1.6, OL, 0);
      shp(c => rrect(c, -9, -28, 18, 22, 3), '#3a2a20', 1.6); line([[0, -27], [0, -14]], 1.2, VANG[0]); ell(0, -12, 4, 4, VANG[0], 1.2);   // ô quả lắc
      ell(0, -64, 3.6, 3.6, VANG[0], 1.6);
    } else if (k === 'binh') {
      const B = c => { c.moveTo(-8, -58); c.lineTo(8, -58); c.quadraticCurveTo(5, -44, 18, -30); c.bezierCurveTo(28, -18, 22, -2, 12, 0); c.lineTo(-12, 0); c.bezierCurveTo(-22, -2, -28, -18, -18, -30); c.quadraticCurveTo(-5, -44, -8, -58); c.closePath(); };
      shp(B, '#eee8da', 0); toi(B, 9, '#d4ccba');
      clipped(B, () => { ctx.fillStyle = '#3f5f9a'; ctx.fillRect(-30, -10, 60, 4); ctx.fillRect(-30, -42, 60, 3);
        shp(c => { c.moveTo(-16, -24); c.quadraticCurveTo(-8, -32, 0, -24); c.quadraticCurveTo(8, -16, 16, -24); }, null, 1.6, '#3f5f9a');
        ell(-4, -20, 3, 3, '#3f5f9a', 0); ell(7, -28, 2.4, 2.4, '#3f5f9a', 0); });
      line([[-12, -36], [-16, -20]], 2, 'rgba(255,255,255,0.8)'); shp(B, null, 2.2); ell(0, -58, 9, 2.6, '#d4ccba', 1.8);
    } else if (k === 'o') {
      at(-4, -10, -0.42, 1, () => {
        line([[0, -4], [0, -96]], 3, '#3b2a1f');
        const T = c => { c.moveTo(0, -94); c.bezierCurveTo(-11, -70, -12, -36, -6, -20); c.lineTo(6, -20); c.bezierCurveTo(12, -36, 11, -70, 0, -94); c.closePath(); };
        shp(T, '#3a4d6a', 0); clipped(T, () => { ctx.fillStyle = '#2b3a52'; ctx.fillRect(1, -100, 20, 90); }); line([[-4, -26], [-1, -86]], 1.2, '#5a6f8e'); shp(T, null, 2.2);
        shp(c => { c.moveTo(-6, -26); c.lineTo(6, -24); c.lineTo(5, -19); c.lineTo(-5, -21); c.closePath(); }, '#b8463c', 1.6);   // dây buộc
        shp(c => { c.moveTo(0, -18); c.lineTo(0, 0); c.quadraticCurveTo(0, 12, 10, 12); c.quadraticCurveTo(18, 12, 18, 4); }, null, 4.4, OL);
        shp(c => { c.moveTo(0, -18); c.lineTo(0, 0); c.quadraticCurveTo(0, 12, 10, 12); c.quadraticCurveTo(18, 12, 18, 4); }, null, 2.6, GO[2]);   // cán cong
      });
    } else if (k === 'ghe') {
      [[-20, -2, -15, -34], [20, -2, 15, -34], [4, -8, 3, -34]].forEach(([a, b, c2, d], i) => shp(c => { c.moveTo(a - 3, b); c.lineTo(c2 - 3, d); c.lineTo(c2 + 3, d); c.lineTo(a + 3, b); c.closePath(); }, i === 2 ? GO[1] : GO[0], 1.8));
      line([[-17, -18], [17, -18]], 2.6, GO[1]);
      shp(c => c.ellipse(0, -38, 26, 8, 0, 0, 7), GO[2], 2); shp(c => { c.moveTo(-26, -38); c.lineTo(-26, -33); c.ellipse(0, -33, 26, 8, 0, Math.PI, 0, true); c.lineTo(26, -38); c.ellipse(0, -38, 26, 8, 0, 0, Math.PI); c.closePath(); }, GO[1], 2);
      line([[-12, -40], [10, -42]], 1.2, GO[0]);
    } else if (k === 'mam') {
      at(0, -34, 0, 1, () => {
        const M = c => c.ellipse(0, 0, 22, 34, 0, 0, 7);   // mâm đồng dựng, nhìn chếch: vành rộng sáng, lòng mâm tối, núm hoa giữa
        shp(M, '#d8b45a', 0); clipped(M, () => { ctx.fillStyle = VANG[1]; ctx.beginPath(); ctx.ellipse(5, 0, 16, 27, 0, 0, 7); ctx.fill(); ctx.fillStyle = VANG[0]; ctx.beginPath(); ctx.ellipse(7, 1, 12, 22, 0, 0, 7); ctx.fill(); });
        shp(c => c.ellipse(5, 0, 16, 27, 0, 0, 7), null, 1.6, '#7a5a22'); ell(7, 1, 4, 6, VANG[2], 1.2);
        shp(c => c.ellipse(0, 0, 22, 34, 0, Math.PI * 0.62, Math.PI * 1.1), null, 2.2, VANG[2]); shp(M, null, 2.4);
      });
    }
  });
}

// ---- thúng tre ----
const THUNG_MAU = { nan: '#d3ae6b', toi: '#b38c4f', van: '#97743f', vanh: '#a77e3f', vanhS: '#c99d56', trong: '#56402a' };
// đồ chất trong thúng (gốc = tâm miệng thúng, R = bán kính miệng). spec: hàm (R) => {} · 'doCu' · 'rau' · 'tien' · tên 1 món đồ cũ · mảng [tên | [tên, dx, dy, s, rot]]
function thungDo(spec, R) {
  if (!spec) return;
  if (typeof spec === 'function') return spec(R);
  if (spec === 'rau') {   // rau cải chất ngọn: đống lá tối, 2 lớp lá (sau tối, trước sáng), 2 lá vắt ra ngoài vành
    const LA = ['#76a04e', '#5a833c', '#8fb862', '#44682e'], r = rng(5);
    const la = (lx, ly, a, k, col) => at(lx, ly, a, k, () => { shp(c => { c.moveTo(0, 12); c.bezierCurveTo(-13, 2, -11, -22, 0, -30); c.bezierCurveTo(11, -22, 13, 2, 0, 12); c.closePath(); }, col, 1.8);
      line([[0, 10], [0, -23]], 1.3, LA[3]); line([[0, -4], [-5, -12]], 1, LA[3]); line([[0, -10], [5, -18]], 1, LA[3]); });
    shp(c => { c.moveTo(-R + 6, 6); c.bezierCurveTo(-R + 2, -30, R - 2, -30, R - 6, 6); c.closePath(); }, LA[3], 2.2);
    for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7 * 2 - 1; la(u * (R - 14), -10 - (1 - u * u) * 14, u * 0.7 + (r() - 0.5) * 0.4, 1.05 + r() * 0.2, LA[1]); }
    la(-R * 0.66, -6, -1.2, 0.9, LA[0]); la(R * 0.64, -4, 1.25, 0.85, LA[2]);
    for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6 * 2 - 1; la(u * (R - 22), -2 - (1 - u * u) * 8 + r() * 4, u * 1.0 + (r() - 0.5) * 0.5, 0.8 + r() * 0.25, i % 2 ? LA[0] : LA[2]); }
    return;
  }
  if (spec === 'tien') {   // đống tiền đồng đầy miệng thúng + 1 xâu tiền nằm trên
    shp(c => { c.moveTo(-R + 6, 6); c.bezierCurveTo(-R + 2, -44, R - 2, -44, R - 6, 6); c.closePath(); }, '#a07432', 2.2);
    const r = rng(9); for (let i = 0; i < 18; i++) { const u = r() * 2 - 1, cx = u * (R - 22), cy = -2 - (1 - u * u) * 24 - r() * 6; tienDong(cx, cy, 12, { nghieng: 0.55, rot: (r() - 0.5) * 0.6 }); }
    xauTien(-6, -22, 0.4, { n: 10, dai: 150, vong: 12, rot: -0.12, seed: 3 });
    tienDong(-R * 0.48, -12, 13, { nghieng: 0.2, rot: -0.3 }); tienDong(R * 0.42, -10, 12, { nghieng: 0.35, rot: 0.4 }); tienDong(4, -36, 12, { nghieng: 0.45 });
    return;
  }
  const ds = spec === 'doCu' ? [['mam', -30, 2, 1, -0.2], ['o', 28, 4, 0.9], ['am', -18, 4], ['dongho', 16, 4, 0.9]]
    : typeof spec === 'string' ? [[spec, 0, 4]] : spec;
  const n = ds.length;
  ds.forEach((d, i) => { const [kk, dx, dy, ss, ro] = typeof d === 'string' ? [d, (n > 1 ? (i / (n - 1) - 0.5) * R : 0), 4, 1, 0] : d;
    doCu(kk, dx, dy || 0, ss || 1, ro || 0); });
}
// thung(x, y, s = 1, o) — thúng tre đan (nong mốt): miệng rộng ~128, cao ~62 khi s = 1, gốc = giữa đáy. Vành tre cuộn 2 tông có lạt buộc, thân 2 tông (mảng tối phía phải),
//   nan dọc theo bụng thúng, ô đan so le, lòng thúng tối; đồ chất trong miệng, chân đồ khuất sau thành thúng.
// o.do: hàm (R) => {} (gốc = tâm miệng) · 'doCu' (mâm, ô, ấm, đồng hồ) · 'rau' · 'tien' · tên 1 món (DO_CU_KIEU) · mảng [tên | [tên, dx, dy, s, rot]]
// o.mau (đè từng màu THUNG_MAU) · o.bong (true: bóng mềm dưới đáy) · o.rot · o.R (64) · o.H (62)
function thung(x, y, s = 1, o = {}) {
  const M = Object.assign({}, THUNG_MAU, o.mau || {}), R = o.R || 64, H = o.H || 60, rb = R * 0.62, ry = R * 0.17, dv = 7;   // dv = bề dày vành
  const w = v => R - (R - rb) * Math.pow(v, 2.4), ryv = v => ry * (1 - 0.3 * v);
  const P = (u, v) => [w(v) * u, -H + H * v + ryv(v) * Math.sqrt(Math.max(0, 1 - u * u))];   // u −1..1 ngang · v 0 (vành) → 1 (đáy) · điểm ở mặt trước
  const canh = sd => { const a = []; for (let i = 0; i <= 16; i++) a.push([sd * w(i / 16), -H + H * i / 16]); return a; };
  const B = c => { const L = canh(-1), Rr = canh(1).reverse(); c.moveTo(L[0][0], L[0][1]); L.forEach(p => c.lineTo(p[0], p[1]));
    c.ellipse(0, 0, rb, ry * 0.7, 0, Math.PI, 0, true); Rr.forEach(p => c.lineTo(p[0], p[1])); c.ellipse(0, -H, R, ry, 0, 0, Math.PI, false); c.closePath(); };
  const duong = (fn, n) => { ctx.beginPath(); for (let i = 0; i <= n; i++) { const [px, py] = fn(i / n); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } };
  at(x, y, o.rot || 0, s, () => {
    if (o.bong !== false) soft(0, 2, R * 0.95, 9);
    // 1. mặt trên vòng vành (nửa sau) + lòng thúng tối
    ell(0, -H, R + 5, ry + 4, M.vanhS, 2.4); ell(0, -H, R - 5, ry - 1, M.trong, 1.8);
    // 2. đồ chất trong thúng (chân đồ khuất sau thành thúng)
    at(0, -H, 0, 1, () => thungDo(o.do, R));
    // 3. thân: nền + ô đan so le + mảng tối phải + đáy tối + nan
    shp(B, M.nan, 0);
    clipped(B, () => {
      const NU = 10, NV = 6;
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) if ((i + j) % 2 === 0) {
        const u0 = i / NU * 2 - 1, u1 = (i + 1) / NU * 2 - 1, v0 = j / NV, v1 = (j + 1) / NV;
        poly([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], 'rgba(150,112,58,0.22)', 0);
      }
      ctx.fillStyle = M.toi; duong(v => P(0.45, v), 12); ctx.lineTo(R + 20, 20); ctx.lineTo(R + 20, -H - 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(80,52,24,0.16)'; duong(u => P(u * 2 - 1, 0.8), 20); ctx.lineTo(R + 20, 20); ctx.lineTo(-R - 20, 20); ctx.closePath(); ctx.fill();
      for (let j = 1; j < NV; j++) { duong(u => P(u * 2 - 1, j / NV), 20); ctx.lineWidth = 1.2 * LWK; ctx.strokeStyle = M.van; ctx.stroke(); }
      for (let i = 1; i < NU; i++) { const u = i / NU * 2 - 1; line([P(u, 0), P(u, 0.5), P(u, 0.8), P(u, 1)], 1.3, M.van); }
      line([P(-0.7, 0.14), P(-0.74, 0.66)], 2.6, 'rgba(255,240,205,0.42)');   // vệt sáng trái
    });
    shp(B, null, 2.6);
    // 4. vành trước: mặt cạnh dày dv (tối) có lạt buộc chéo + mặt trên (sáng)
    const Canh = c => { c.ellipse(0, -H, R + 5, ry + 4, 0, 0, Math.PI, false); c.lineTo(-R - 5, -H + dv); c.ellipse(0, -H + dv, R + 5, ry + 4, 0, Math.PI, 0, true); c.closePath(); };
    shp(Canh, M.vanh, 0);
    for (let i = 0; i < 9; i++) { const a = 0.22 + i * (Math.PI - 0.44) / 8, px = Math.cos(a) * (R + 5), py = -H + Math.sin(a) * (ry + 4);
      line([[px - 3, py + 1], [px + 3, py + dv - 1]], 1.6, M.van); }
    shp(Canh, null, 2.4);
    shp(c => { c.ellipse(0, -H, R + 5, ry + 4, 0, 0, Math.PI, false); c.ellipse(0, -H, R - 5, ry - 1, 0, Math.PI, 0, true); c.closePath(); }, M.vanhS, 1.8);
  });
}
// đòn gánh tre + 2 quang dây + 2 thúng. donGanh(x, y, s = 1, trai, phai, lac = 0, o) — (x, y) = điểm tựa vai (giữa đòn), dài ~490 khi s = 1, đáy thúng thấp hơn vai 250.
//   trai / phai = đồ trong thúng trái / phải, cùng cách viết như thung o.do (hàm, 'doCu', 'rau', 'tien', tên món, mảng); null = thúng rỗng.
//   lac (px): bập bênh khi bước (thúng trái xuống thì phải lên) + 2 thúng đưa nhẹ theo; truyền vd. 6 * Math.sin(t * 7).
//   o.dai (nửa đòn, 240) · o.cong (độ võng 2 đầu do tải, 16) · o.treo (móc → đáy thúng, 250) · o.coThung (cỡ thúng so với đòn, 1,25) · o.thung (o của thung cho cả 2) · o.tre [nền, tối, đốt]
// Trả { vai: [x, y], moc: [[x, y], [x, y]] } toạ độ thế giới. Người gánh: xem HAM mục 6 (gọi TRƯỚC drawChar, đòn nằm sau gáy, tay que vịn đè lên đòn).
function donGanh(x, y, s = 1, trai, phai, lac = 0, o = {}) {
  const L = o.dai || 240, cong = o.cong === undefined ? 16 : o.cong, treo = o.treo || 250, ct = o.coThung || 1.25, [tre, treT, dot] = o.tre || ['#c9a359', '#a17c3d', '#86642f'], day = '#6b5236';
  const yL = cong + lac * 0.35, yR = cong - lac * 0.35, a = (yL + yR) / 2, b = (yR - yL) / 2, yAt = u => a * u * u + b * u, sw = lac * 0.004;
  const moc = [];
  at(x, y, 0, s, () => {
    // thúng + quang (sau đòn)
    [[-1, trai], [1, phai]].forEach(([sd, spec]) => {
      const u = sd * (L - 18) / L, hx = u * L, hy = yAt(u); moc.push([x + hx * s, y + hy * s]);
      at(hx, hy, sw, 1, () => {
        const R = ((o.thung && o.thung.R) || 64) * ct, H = ((o.thung && o.thung.H) || 60) * ct, ry = R * 0.17, ym = treo - H, k = 38, v5 = 5 * ct, dv = 7 * ct;
        line([[0, 2], [0, k]], 2.2, day);
        line([[0, k], [0, ym - ry - v5]], 1.8, day);   // dây sau
        at(0, treo, 0, ct, () => thung(0, 0, 1, Object.assign({ bong: false }, o.thung, { do: spec })));
        [[-R - 3, ym + 2], [R + 3, ym + 2], [-R * 0.3, ym + ry + v5]].forEach(([px, py]) => line([[0, k], [px, py]], 1.8, day));   // dây trái, phải, trước
        [-1, 1].forEach(e => shp(c => { c.moveTo(e * (R + 3), ym + 2); c.quadraticCurveTo(e * (R + 1), ym + H * 0.62, e * R * 0.62, treo - 2); }, null, 1.8, day));   // quang ôm bụng thúng
        line([[-R * 0.3, ym + ry + v5], [-R * 0.3, ym + ry + v5 + dv], [-R * 0.22, treo + ry * 0.5]], 1.6, day);
        ell(0, k, 4.5, 3.5, day, 1.6);   // nút gom dây
      });
    });
    // đòn tre: dày giữa, thon 2 đầu, mảng tối dưới, đốt tre, vệt sáng
    const th = u => 6 - 1.6 * Math.abs(u), N = 24, T = [], D = [];
    for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1; T.push([u * L, yAt(u) - th(u)]); D.push([u * L, yAt(u) + th(u)]); }
    const Don = c => { c.moveTo(T[0][0], T[0][1]); T.forEach(p => c.lineTo(p[0], p[1])); c.quadraticCurveTo(L + 6, yAt(1), D[N][0], D[N][1]); for (let i = N; i >= 0; i--) c.lineTo(D[i][0], D[i][1]); c.quadraticCurveTo(-L - 6, yAt(-1), T[0][0], T[0][1]); c.closePath(); };
    shp(Don, tre, 0);
    clipped(Don, () => { ctx.fillStyle = treT; ctx.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1; ctx.lineTo(u * L, yAt(u) + th(u) * 0.15); } ctx.lineTo(L + 10, yAt(1) + 12); ctx.lineTo(-L - 10, yAt(-1) + 12); ctx.closePath(); ctx.fill();
      line(T.slice(3, N - 2).map(p => [p[0], p[1] + 2.2]), 1.6, 'rgba(255,240,200,0.55)'); });
    [-0.78, -0.46, -0.14, 0.2, 0.52, 0.84].forEach(u => { const px = u * L, py = yAt(u), h = th(u) + 1; line([[px - 2, py - h], [px - 2, py + h]], 1.4, dot); line([[px + 2, py - h], [px + 2, py + h]], 1.4, dot); });
    shp(Don, null, 2.4);
    // mấu chặn ngoài vòng dây + vòng dây quàng qua đòn
    [-1, 1].forEach(sd => { const u = sd * (L - 6) / L, px = u * L, py = yAt(u); line([[px, py - th(u)], [px + sd * 2, py - th(u) - 7]], 2.6, treT);
      const uu = sd * (L - 18) / L; shp(c => c.ellipse(uu * L, yAt(uu), 4.5, th(uu) + 3, 0, 0, 7), null, 2.2, day); });
  });
  return { vai: [x, y], moc };
}
// điểm tựa vai cho donGanh của 1 người (đúng đối tượng đưa cho drawChar): đòn nằm ngang sau gáy, dưới cằm, trên vai.
function diemGanh(ch) { const s = ch.s || 1; return [ch.x, ch.y - 366 * s]; }
