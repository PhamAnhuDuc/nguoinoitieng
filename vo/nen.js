// ===== LỚP VỎ KÊNH MẪU · nen.js — NỀN CHUNG DÙNG LẠI (v1.1 + v1.2: ngoài trời dày, bản đồ + v1.3: bản đồ dời tâm tự do, cửa sổ theo thời, 2 tông nền mát + v1.4: bản đồ Việt Nam đủ Hoàng Sa / Trường Sa + máy chặn, bến chiều / đêm + v1.5: hai quần đảo cân nhau + máy soát đủ / cân, phố Việt xưa) =====
// Lấy cách vẽ + mã màu từ các cảnh đã qua của đoạn 60 giây mẫu (vo/vi-du-day-du, giám khảo 8/10), viết thành hàm có tham số.
// Không chữ riêng đề: chữ trên biển / băng rôn là tham số, mặc định rỗng.
// LUẬT CHUNG:
//  - Mọi nền mặc định phủ kín khung + BIÊN 20 % mỗi phía (o.bien), để máy quay lùi tới 0,8 hay lia lệch tâm không hở mép trắng.
//  - Toạ độ thế giới 1280×720 như mọi cảnh. Gọi SAU camera()/CAM.* và TRƯỚC người. Đồ tiền cảnh (bàn, khán giả) là hàm riêng, gọi SAU người.
//  - o.lat = true: lật ngang cả nền (đổi bố cục trái ↔ phải). Mỗi hàm trả về vài điểm neo để đặt người / đồ (đã tính lật).
//  - Đừng dựng lại nguyên một khung kênh mẫu (sách 16.3): đổi vị trí nhà / cây / cửa / đèn qua tham số cho mỗi cảnh.
// Danh sách hàm + ví dụ: HAM.md

const NEN_BIEN = 0.2;
function nenKhung(b = NEN_BIEN) { return { X0: -1280 * b, Y0: -720 * b, X1: 1280 * (1 + b), Y1: 720 * (1 + b) }; }
function nenRect(col, x0, y0, x1, y1) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
// phủ nền an toàn: đổ 1 màu cả khung + biên. Cảnh tự vẽ thì gọi dòng đầu tiên
function nenPhu(mau = '#bead97', bien = NEN_BIEN) { const K = nenKhung(bien); nenRect(mau, K.X0, K.Y0, K.X1, K.Y1); }
// lật ngang quanh giữa khung (x = 640) nếu lat; fn vẽ bình thường
function nenLat(lat, fn) { if (!lat) return fn(); ctx.save(); ctx.translate(1280, 0); ctx.scale(-1, 1); const r = fn(); ctx.restore(); return r; }
const nenX = (lat, x) => lat ? 1280 - x : x;

// ---------------------------------------------------------------------
// BẢNG MÀU đã đạt (khung kênh mẫu nguồn ghi bên cạnh)
// ---------------------------------------------------------------------
const NEN_MAU = {
  ngay: { troi: '#cfe2ea', nui: '#8f9ca6', tuyet: '#eef1f0', doi1: '#7d876c', doi2: '#6c7650', dat: '#777f56', bui: ['#5d6a43', '#51573a'],
    cay: ['#7a8458', '#5f6842'], cayTron: ['#5f7f4e', '#4c6a3e'], loi: '#a89b7d', loiVach: '#a48d66', co: '#56693d' },          // S18 · tsZIyy 23.0–25.5
  chieu: { troi: ['#6f6a96', '#c98f86', '#e8b08a'], may: '#d69a90', nui: '#5d5a78', doi1: '#6a8a58', doi2: '#5a7a4c', dat: '#5f6f4a', bui: ['#4f6c42', '#3e5634'],
    cay: ['#5f7f4e', '#4c6a3e'], cayTron: ['#58764a', '#45603a'], loi: '#8f8670', loiVach: '#7d7562', co: '#4a5e36' },               // S01 · eS1zZK 37.5–39.0 (doi2/dat/loi: suy từ cỏ #6a8a58 hạ sáng)
  gach: { tuong: '#8f4a3e', mach: '#74392f', vienCua: '#e9e1cf', kinh: '#9fb7c2', vom: '#d9cdb4', go: '#5a3a2a', co: '#737d50', coDam: '#5f6a40', he: '#7a756b', heVach: '#6a655c', den: '#f0d898' }, // S02 · AKrjI9 54.0 (gạch: 1GowFT 108.5)
  giamDoc: { tuong: '#bead97', khung: '#4f3329', bauCua: '#3e2a22', kinh: '#b8d2e7', ghe: '#3a3330' },                                // S13 / S04 · AKrjI9 46.5
  ban: { toi: ['#4a3d36', '#342b27', '#2c2421', '#3b302b'], nau: ['#5a3f33', '#403029', '#352820', '#583a28'] },                     // S13 (tối) · S04 (nâu)
  dem: { tuong: '#55544c', san: '#46453f', sanVach: '#3a3934', vung: '#77766b', ghe: ['#5e3232', '#6c3c3b'], ban: ['#7d5a3e', '#5f4430', '#6c4d36', '#4f3828'] }, // S17 · PJ4QiF 373–375
  sanKhau: { tuong: '#4a3d39', diem: '#3b302d', man: '#2f4a74', vang: '#e3b84a', rem: '#6b3a33', remNep: '#552d28', san: '#8a7358', sanVach: '#76614a', bucTruoc: '#5c4a3b',
    bangRon: '#f1efe8', soc1: '#b8423a', soc2: '#2f5f9f', buc: ['#7f5a3e', '#6a4b33', '#9a6e4c', '#86603f', '#6f4e35'] },               // S19 · 1GowFT 603.5
  // ---- v1.2 ----
  ngoaiCo: { troi: '#a7c8d2', may: '#ffffff', nuiXa: '#a3b3bf', nui: '#93a6b4', doiXa: '#687a6c', rung: ['#506246', '#43543b'], coSang: '#7f8a59', coGiua: '#677151', coTruoc: '#565e40',
    cay: ['#707b50', '#58613f'], bui: ['#5f6f45', '#4e5d3a'], toi: ['#474f37', '#383f2d'], loi: '#afa17e', loiVach: '#978a6c', co: '#4f5f37', da: ['#8f8b7e', '#737066'] },   // tsZIyy 24.5 (f00050): núi, cỏ, bụi, cây, lối đất, góc tối (hạ sáng 3–6 L cho dải ĐẠT) · trời theo AKrjI9 54.0 (#9cc4c9) cho khỏi chói
  ngoaiTuyet: { troi: '#a6c1cf', may: '#f3efe6', nuiXa: '#8e9fab', nuiXaToi: '#7c8c99', nui: '#768796', nuiToi: '#647483', tuyetNui: '#e6ddcb', tuyetNuiToi: '#c4bcac',
    tuyet: '#d6cab2', tuyetXa: '#c8bea9', tuyetToi: '#c1b59b', tuyetSau: '#ab9f85', tuyetVach: '#a8987b', thong: ['#3f5443', '#2e3d33'], thongXa: ['#56685a', '#4a5b4f'],
    da: ['#6d6a64', '#55524d'], go: ['#8a5a3c', '#6e4630', '#5a3826'], mai: '#5a4a42', den: '#f2cf6a', khoi: '#eee9e0', co: '#c4423b' },   // suy từ tsZIyy 24.5 (trời, núi, nét) + luật tuyết kem ấm (không trắng tinh, không xám xanh)
  benCang: { troi: '#a7c8d2', nui: '#99acba', doiXa: '#687a6c', doiXaToi: '#5a6b5e', nuoc: '#5f8f8c', nuocToi: '#507c7b', nuocSau: '#436b6b', nuocSang: '#8fbab4', la: ['#5d6e45', '#4a5937'], go: ['#86684e', '#6a503b', '#4e3a2a'],
    tau: ['#3d4b5e', '#c9a45a', '#efe6d2'], thung: ['#6a4a32', '#523826'], da: ['#5f5d58', '#4a4844'] },   // trời / núi tsZIyy 24.5 · nước theo dải sóng viền đen 1GowFT 374.0, hạ sáng cho bến
  banDo: { sau: '#1e6466', vua: '#26737b', nong: '#2c848c', dat: '#9ad660', langGieng: '#52702c', ghim: '#c4423b', duong: '#c4423b',
    langGieng2: '#6f8a3a', langGieng3: '#7a7440' },   // 1GowFT 206.5–208.5 (f00414–f00418): biển 3 tầng, đất nổi bật xanh non, láng giềng ô liu · v1.4: 2 tông ô liu phụ cho nước láng giềng sát nhau (Lào, Campuchia khác màu Trung Quốc)
  // ---- v1.3 ----
  kemLanh: { tuong: '#bec7c2', tuongToi: '#a1aaa5', san: '#3c454a' },   // tường kem ngả xám xanh · eS1zZK 308.0 (f00617): tường vùng (590,60)–(680,380), mép tối (1250,30)–(1280,380), dải sàn tối (560,500)–(1280,560)
  xamXanh: { tuong: '#9ca3ab', san: '#d7d9d6', cot: '#666a6d' },        // tường xám xanh nhạt · H5GYXh 72.0 (f00145): tường (20,20)–(260,180), sàn sáng (1150,430)–(1280,520), cột (860,0)–(915,280). Gần: 1GowFT 14.0 tường #a0adb5 / #929fa7, sàn #3c4648
  ngoaiCua: {   // cảnh ngoài cửa sổ theo thời (canhNgoaiCua): ngày lấy trời kính #c9d8e3 của 'pho', đêm lấy #2f3a4c của 'dem'; cửa sổ đêm vàng ấm (sách 8.2.3 #e2b46a)
    ngay: { troi: '#c9d8e3', xa: '#b1c1cd', tuong: ['#dccdb2', '#cfbb9c', '#d8c3a6', '#c6a78e'], mai: ['#8c6a5e', '#7b6660', '#98705f'], ongKhoi: '#a3897a', cua: '#8fa6b5', vien: '#6c7a88',
      nhaTho: '#aab9c5', nhaThoMai: '#93a5b3', cay: ['#8ea486', '#788f74'], doi: '#a7b8b4', suong: 'rgba(201,216,227,0.24)' },
    dem: { troi: '#2f3a4c', xa: '#39455a', tuong: ['#4b566c', '#444f65', '#515b70', '#485168'], mai: ['#2e3646', '#353c4c', '#2a3140'], ongKhoi: '#3b4353', cua: '#38435a', sang: ['#e2b46a', '#efcf86'], vien: '#20262f',
      nhaTho: '#3e4a5c', nhaThoMai: '#343f50', cay: ['#2d3b3c', '#243132'], doi: '#33404a', sao: '#e9e2c8', trang: '#efe2b6' } },
  // ---- v1.4 ----
  benThoi: {   // nền sông / bến theo thời (nenBenCang thoi): chiều lấy mẫu máy eS1zZK 37.5–38.5 (f00076: trời #524571 → #73577e → #a46d70 → #bc7d6c, mây #b58378 dải đáy #976872, cây #334b3b / #23392c); đêm suy từ ngoaiCua.dem
    chieu: { troi: ['#524571', '#73577e', '#a46d70', '#bc7d6c'], sao: '#efe6dc', may: '#b58378', mayDay: '#976872', mat: '#f0c07a', nui: '#5d5a78', cay: ['#334b3b', '#23392c'],
      nha: ['#a88d86', '#9a7f7a', '#8c7470'], mai: ['#6e3f3a', '#5a4448', '#4a4a58'], den: '#f2cf6a', nuoc: '#686b8a', nuocToi: '#5f6281', nuocSau: '#555876', nuocXa: '#8e7890', nuocSang: '#e8a880', bong: '#3c4a4a',
      go: ['#6e5546', '#574233', '#3e2f25'], la: ['#2f4236', '#25352c'], thung: ['#55402f', '#3f2f22'], da: ['#504c4e', '#3e3b3e'], tau: ['#323b4c', '#a88a4c', '#dcc3b2'] },
    dem: { troi: ['#1b2137', '#252e48', '#303a55', '#3b4661'], sao: '#e9e2c8', may: '#3a4560', mayDay: '#2f3850', mat: '#efe2b6', nui: '#2b3348', cay: ['#25332f', '#1b2724'],
      nha: ['#4b566c', '#444f65', '#515b70'], mai: ['#2e3646', '#353c4c', '#2a3140'], den: '#efcf86', nuoc: '#2c3651', nuocToi: '#263048', nuocSau: '#202840', nuocXa: '#3a4562', nuocSang: '#e6d6a0', bong: '#1a2422',
      go: ['#4a3f38', '#3b322c', '#2c2521'], la: ['#1f2b26', '#18221e'], thung: ['#3b2f26', '#2c231c'], da: ['#3a3a3e', '#2d2d31'], tau: ['#262e3b', '#8f7744', '#9a9cab'] } },
  // ---- v1.5 ----
  phoViet: {   // phố Việt xưa thời Pháp (nhaPhoViet / nenPhoVietXua): tường vàng đất, ngói đỏ, cửa chớp xanh, gờ chỉ kem; tông đã hạ sáng theo bài thử bàn giao 5 (t5_nhaPho: tường #c6b48c, trời #a3bdc7, đất #786b52 — qua do_sang)
    ngay: { troi: '#a3bdc7', troi2: '#b7cbd1', may: '#eef1ec', xa: '#94a5a9', xaMai: '#8b6e62', tuong: ['#c7a96e', '#c2a877', '#ccb07c', '#bd9f6b'], toi: 'rgba(70,45,20,0.15)', vien: '#e6dabd',
      mai: ['#a3503b', '#984936', '#aa5940'], maiToi: '#78382a', chop: ['#4e7d68', '#58876c', '#467667'], chopToi: '#355a4c', kinh: '#3b3833', sang: ['#3b3833', '#3b3833'], lanCan: '#2f2c29',
      trong: '#4a3a2e', trongToi: '#382b22', hang: ['#b8913e', '#8f6243', '#c9b48a', '#6f7a46'], hien: [['#a9574a', '#e3d3b4'], ['#3f6a7a', '#e3d3b4'], ['#6c7745', '#e3d3b4'], ['#a37c3a', '#ece0c3']],
      bien: '#2e3b2f', bienChu: '#f2d98c', go: '#7a5236', goToi: '#5e3e29', he: '#968a72', heVach: '#82775f', duong: '#786b52', duongVach: '#8a7a58', cot: '#3a3a38', den: '#f2cf6a', cay: ['#4f6c42', '#3e5634'], suong: null },
    chieu: { troi: ['#524571', '#73577e', '#a46d70', '#bc7d6c'], may: '#b58378', mayDay: '#976872', xa: '#7f6a78', xaMai: '#6a4a4a', tuong: ['#b98f66', '#b4906d', '#bf9870', '#ad8660'], toi: 'rgba(60,30,40,0.2)', vien: '#d8c2a6',
      mai: ['#8f4636', '#86402f', '#964d3a'], maiToi: '#62302a', chop: ['#47695c', '#4f7262', '#41625a'], chopToi: '#304a42', kinh: '#35302f', sang: ['#e2b46a', '#35302f'], lanCan: '#2a2626',
      trong: '#43352c', trongToi: '#33281f', hang: ['#a8823a', '#7f573c', '#b49f7c', '#5f6a40'], hien: [['#985044', '#d6c2a3'], ['#3a5e6c', '#d6c2a3'], ['#606a3f', '#d6c2a3'], ['#916f36', '#ddcdb0']],
      bien: '#2a3429', bienChu: '#efcf86', go: '#6b4832', goToi: '#523726', he: '#857766', heVach: '#726555', duong: '#6a5d4c', duongVach: '#7a6a52', cot: '#2f2e2e', den: '#f2cf6a', cay: ['#334b3b', '#23392c'], suong: null },
    dem: { troi: '#2f3a4c', sao: '#e9e2c8', trang: '#efe2b6', xa: '#39455a', xaMai: '#333c4c', tuong: ['#5d5e68', '#58596a', '#615f6a', '#555767'], toi: 'rgba(10,12,25,0.22)', vien: '#7a7a82',
      mai: ['#4a3636', '#433234', '#4f3a37'], maiToi: '#332628', chop: ['#3b4f50', '#405553', '#37494c'], chopToi: '#2a3a3c', kinh: '#262a33', sang: ['#e2b46a', '#efcf86'], lanCan: '#1e1d20',
      trong: '#b98a4a', trongToi: '#8a6436', hang: ['#7a5a2e', '#5e432a', '#8a7552', '#4a5232'], hien: [['#6e3e3a', '#9a8c78'], ['#2f4a56', '#9a8c78'], ['#4a5236', '#9a8c78'], ['#6e5630', '#a0927c']],
      bien: '#232b26', bienChu: '#efcf86', go: '#4e3a2c', goToi: '#3a2b21', he: '#4c4a4e', heVach: '#3f3d42', duong: '#3a3a40', duongVach: '#454349', cot: '#1f1f22', den: '#efcf86', cay: ['#25332f', '#1b2724'], suong: null } },
};

// ---------------------------------------------------------------------
// ĐỒ CẢNH dùng trong nền (dùng riêng cũng được)
// ---------------------------------------------------------------------
// khối lá: nhiều vòng tròn hợp nhất, 1 viền ngoài, mảng tối nhẹ mép cứng (S18)
function cumLa(cs, fill, dark, lw = 3) {
  const path = c => cs.forEach(([x, y, r]) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); });
  shp(path, null, lw * 2);
  ctx.fillStyle = fill; ctx.beginPath(); path(ctx); ctx.fill();
  if (dark) clipped(path, () => { ctx.fillStyle = dark; ctx.beginPath(); cs.forEach(([x, y, r]) => { ctx.moveTo(x + r + 16, y + 18); ctx.arc(x + 16, y + 18, r, 0, 7); }); ctx.fill(); ctx.fillStyle = fill; ctx.beginPath(); cs.forEach(([x, y, r]) => { ctx.moveTo(x + r - 8, y - 10); ctx.arc(x - 8, y - 10, r, 0, 7); }); ctx.fill(); });
}
// cây to tán nhiều cụm hai tông, thân chẻ nhánh (S18 · tsZIyy 23.0). Gốc ở (x, y), cao ~480 khi s = 1
function cayTo(x, y, s = 1, mau = NEN_MAU.ngay.cay) {
  at(x, y, 0, s, () => {
    poly([[-22, 0], [22, 0], [14, -150], [60, -250], [46, -258], [6, -190], [-4, -290], [-18, -288], [-12, -190], [-58, -236], [-68, -228], [-16, -150]], '#5e4a35', 3);
    const cs = [[-100, -300, 78], [-20, -380, 92], [70, -340, 86], [120, -250, 70], [-120, -220, 72], [0, -270, 84], [-60, -190, 58], [70, -190, 58]];
    cumLa(cs, mau[0], mau[1], 3);
    [[-100, -300, 78], [-20, -380, 92], [70, -340, 86], [0, -270, 84]].forEach(([cx, cy, r]) => shp(c => c.arc(cx + 6, cy + 10, r * 0.55, Math.PI * 1.05, Math.PI * 1.75), null, 2.2));
    poly([[-6, -160], [-34, -204], [-26, -210], [2, -180]], '#5e4a35', 2.4);
    poly([[6, -168], [32, -210], [40, -204], [14, -160]], '#5e4a35', 2.4);
  });
}
// cây tròn nhỏ (S01): thân que + 5 cụm, mảng tối góc dưới phải. Cao ~190 khi s = 1
function cayTron(x, y, s = 1, mau = NEN_MAU.ngay.cayTron) {
  at(x, y, 0, s, () => { line([[0, 0], [0, -70]], 10, '#4a3a2c');
    const cl = [[-46, -96, 44], [0, -130, 56], [44, -96, 46], [-20, -70, 40], [26, -66, 38]];
    const U_ = c => cl.forEach(([cx, cy, r]) => { c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, 7); });
    shp(U_, null, 5.2); shp(U_, mau[0], 0);
    clipped(U_, () => { ctx.fillStyle = mau[1]; ctx.beginPath(); ctx.ellipse(36, -40, 90, 70, 0, 0, 7); ctx.fill(); });
    shp(c => { c.moveTo(-30, -110); c.quadraticCurveTo(-10, -126, 14, -112); }, null, 2); });
}
function bui(x, y, s = 1, mau = ['#71874f', '#61763f']) { at(x, y, 0, s, () => cumLa([[-50, -30, 40], [0, -48, 50], [52, -28, 38]], mau[0], mau[1], 3)); }
// mây trắng phẳng không viền (đời mới, S18)
function mayTrang(x, y, s = 1, col = '#ffffff') { at(x, y, 0, s, () => { ctx.fillStyle = col; ctx.beginPath(); [[-50, 0, 28], [-18, -18, 36], [22, -10, 30], [52, 2, 22]].forEach(([a, b, r]) => { ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, Math.PI * 2); }); ctx.rect(-78, 0, 152, 22); ctx.fill(); }); }
// mây chiều có viền (S01)
function mayChieu(x, y, s = 1, col = NEN_MAU.chieu.may) { at(x, y, 0, s, () => shp(c => { c.moveTo(-90, 10); c.quadraticCurveTo(-70, -16, -36, -12); c.quadraticCurveTo(-10, -36, 26, -22); c.quadraticCurveTo(60, -30, 80, -4); c.quadraticCurveTo(96, 8, 80, 12); c.lineTo(-86, 12); c.closePath(); }, col, 2.4)); }
// xe con nhìn ngang, phẳng (S01). dir = 1 đầu xe sang phải
function xeCon(x, y, s = 1, col = '#8a94a4', dir = 1) {
  at(x, y, 0, s, () => { ctx.save(); ctx.scale(dir, 1);
    shp(c => { c.moveTo(-90, 0); c.lineTo(-90, -26); c.quadraticCurveTo(-86, -34, -66, -36); c.lineTo(-42, -60); c.lineTo(34, -60); c.lineTo(58, -36); c.lineTo(84, -32); c.quadraticCurveTo(94, -28, 92, 0); c.closePath(); }, col, 2.6);
    poly([[-36, -54], [-2, -54], [-2, -36], [-54, -36]], '#a9bcc8', 2); poly([[4, -54], [30, -54], [48, -36], [4, -36]], '#a9bcc8', 2);
    [-56, 56].forEach(wx => { ell(wx, 0, 17, 17, '#2a2a2c', 2.4); ell(wx, 0, 7, 7, '#9a9a9a', 1.6); });
    ell(86, -22, 5, 4, '#f3e3a0', 1.4); ctx.restore(); });
}
// trụ cổng đá có quả cầu (S18 · tsZIyy 23.0). side = 1 mặt bên ở phải, -1 ở trái. Chân trụ kéo xuống y = bot
function truCong(x, top, w, side = 1, bot = 900) {
  const d = 40 * side, x1 = x + w, sx = side > 0 ? x1 : x;
  poly([[sx, top], [sx + d, top + 14], [sx + d, bot], [sx, bot]], '#9b8f77', 3);
  rect(x, top, w, bot - top, '#b6a98f', 3);
  [[0.2, 60], [0.55, 120], [0.15, 190], [0.6, 240]].forEach(([k, dy]) => line([[x + w * k, top + dy], [x + w * k + 40, top + dy]], 2, '#8d8169'));
  poly([[x - 12, top - 22], [x1 + 12, top - 22], [x1 + 12, top], [x - 12, top]], '#a99c82', 3);
  rect(x + w / 2 - 22, top - 44, 44, 22, '#a99c82', 2.6);
  ell(x + w / 2, top - 74, 34, 34, '#b9ab8f', 3);
}
// đèn đường (S01)
function denDuong(x, y, h = 110) { line([[x, y], [x, y - h]], 4); line([[x, y - h], [x + 26, y - h - 4]], 4); ell(x + 28, y - h, 9, 5, '#f3e3a0', 2); }
// toà cao tầng xa: thân + mặt tối hẹp + lưới cửa (S03 đêm / S07)
function toaXa(x, yb, w, h, col, sh, win, k = 0, lit = '#efe2b6') {
  poly([[x, yb], [x + w, yb], [x + w, yb - h], [x, yb - h]], col, 2.4);
  poly([[x + w * 0.78, yb], [x + w, yb], [x + w, yb - h], [x + w * 0.78, yb - h]], sh, 0);
  poly([[x, yb], [x + w, yb], [x + w, yb - h], [x, yb - h]], null, 2.4);
  const r = rng(91 + k), cols = Math.max(2, Math.round(w / 26)), rows = Math.floor((h - 30) / 30);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const wx = x + 8 + j * (w - 16) / cols, wy = yb - h + 18 + i * 30;
    poly([[wx, wy], [wx + (w - 16) / cols - 6, wy], [wx + (w - 16) / cols - 6, wy + 16], [wx, wy + 16]], r() < 0.12 ? lit : win, 1.4);
  }
}
// nhà cửa hàng 1 tầng nhìn 3/4 (S18): n = { x, base, w, h, ben: 1|-1|0, mau, mauBen, mai, maiBen, cuaSo, bienHieu: {chu, mau, chuMau} | false }
function nhaCuaHang(n) {
  const x = n.x, w = n.w || 540, h = n.h || 248, base = n.base, top = base - h, b = n.ben === undefined ? 1 : n.ben, d = 90 * (n.w || 540) / 540;
  soft(x + w / 2, base + 2, w * 0.6, 20);
  if (b) { const sx = b > 0 ? x + w : x;
    poly([[sx, top], [sx + d * b, top + 20], [sx + d * b, base - 14], [sx, base]], n.mauBen || '#c7b998', 3);
    [top + 64, top + 144].forEach(y => { const wx = b > 0 ? sx + 20 : sx - 66; poly([[wx, y], [wx + 46, y + 8 * b], [wx + 46, y + 62 + 4 * b], [wx, y + 58]], '#d4c486', 2.4); }); }
  rect(x, top, w, h, n.mau || '#dccfb4', 3);
  poly([[x - 14, top - 22], [x + w + 14, top - 22], [x + w + 14, top + 2], [x - 14, top + 2]], n.mai || '#5d626c', 3);
  if (b) { const sx = b > 0 ? x + w + 14 : x - 14; poly([[sx, top - 22], [sx + (d - 2) * b, top], [sx + (d - 2) * b, top + 22], [sx, top + 2]], n.maiBen || '#4f545d', 3); }
  if (n.bienHieu) { const bh = n.bienHieu, sw = w * 0.67, sh = sw * 0.24, sy = top + 54; rect(x + w / 2 - sw / 2, sy - sh / 2, sw, sh, bh.mau || '#2f5f9f', 3); if (bh.chu) label(bh.chu, x + w / 2, sy + 2, sh * 0.52, bh.chuMau || '#f2c94c', 'center', 1.2); }
  const dx = x + w / 2 - 38, nw = n.cuaSo === undefined ? 4 : n.cuaSo, ww = 76 * w / 540, half = Math.ceil(nw / 2), gap = Math.min(0.185, 0.37 / Math.max(1, half));
  for (let i = 0; i < nw; i++) { const k = i < half ? i : i - half, wx = x + w * ((i < half ? 0.052 : 0.633) + k * gap);
    rect(wx, top + 114, ww, 86, n.cuaSoMau || '#e2cc86', 3); line([[wx + ww / 2, top + 114], [wx + ww / 2, top + 200]], 2.2); }
  rect(dx, base - 120, 76, 120, n.cua || '#7b5a40', 3); ell(dx + 64, base - 56, 3.4, 3.4, OL);
  poly([[dx - 16, base], [dx + 92, base], [dx + 104, base + 16], [dx - 28, base + 16]], '#c9c2b2', 2.6);
  return [x + w / 2, base + 16];
}
// toà văn phòng kính (S01): mái răng cưa sáng + thân xanh than + lưới cửa sáng đèn ngẫu nhiên
function nhaVanPhong(n) {
  const x = n.x, w = n.w || 900, h = n.h || 200, base = n.base, top = base - h, r = rng(n.hat || 44), lit = n.sang === undefined ? 0.62 : n.sang;
  poly([[x + 30, top - 30], [x + w - 50, top - 46], [x + w + 10, top + 4], [x - 10, top + 4]], '#cfcdc6', 2.6);
  for (let i = 0; i < 16; i++) { const x0 = lerp(x + 50, x + w - 70, i / 16), x1 = lerp(x + 50, x + w - 70, (i + 1) / 16), y0 = lerp(top - 30, top - 46, i / 16), y1 = lerp(top - 30, top - 46, (i + 1) / 16); poly([[x0 + 6, y0 + 8], [x1 - 6, y1 + 8], [(x0 + x1) / 2, (y0 + y1) / 2 + 30]], '#5f6f86', 1.8); }
  poly([[x, top + 4], [x + w, top - 12], [x + w, base - 10], [x, base]], n.mau || '#3e4f6e', 2.6);
  const rows = Math.max(1, Math.floor((h - 50) / 40)), cols = Math.floor((w - 40) / 37.5);
  for (let row = 0; row < rows; row++) for (let i = 0; i < cols; i++) { const wx = x + 20 + i * 37.5, wy = lerp(top + 14, top - 2, i / cols) + row * 40; poly([[wx, wy], [wx + 28, wy - 1], [wx + 28, wy + 26], [wx, wy + 27]], r() < lit ? '#e8cf86' : '#55688a', 1.4); }
  const cx = x + w / 2, cb = base - 5;
  poly([[cx - 90, cb - 100], [cx + 90, cb - 105], [cx + 90, cb], [cx - 90, cb + 2]], '#2c3a54', 2.6); poly([[cx - 64, cb - 76], [cx + 64, cb - 79], [cx + 64, cb], [cx - 64, cb + 2]], '#f0d898', 2.2); line([[cx, cb - 78], [cx, cb + 1]], 2.2);
  poly([[cx - 102, cb - 100], [cx + 102, cb - 106], [cx + 110, cb - 118], [cx - 110, cb - 112]], '#d9d6cc', 2.4);
  ctx.fillStyle = 'rgba(255,236,170,0.16)'; ctx.beginPath(); ctx.moveTo(cx - 64, cb + 2); ctx.lineTo(cx + 64, cb); ctx.lineTo(cx + 140, cb + 80); ctx.lineTo(cx - 130, cb + 82); ctx.fill();
  return [cx, cb + 2];
}

// =====================================================================
// 1) CẢNH LẬP PHỐ / NHÀ — ngày hoặc chiều (S18 + S01 · khung tsZIyy 24.5, eS1zZK 38.5)
// =====================================================================
// o = { gio: 'ngay'|'chieu', chan: 440 (đường chân trời / mặt đất), hat: số gieo (đổi dáng núi, mây),
//       nui: true, doi: true, phoXa: false (toà xa sau đồi), may: true, mayTroi: 6 (px/giây),
//       nha: [ {kieu: 'cuaHang'|'vanPhong', x, base, w, h, ben, bienHieu, ...} ] | false   (mặc định 1 cửa hàng giữa-trái),
//       cay: [[x, y, s, 'to'|'tron'], ...], bui: [[x, y, s], ...],
//       loi: 'dat' (lối đất cong từ cửa) | 'bai' (bãi xe) | 'thang' (lối thẳng) | false,
//       xe: [[x, y, s, màu, dir], ...] (xe đỗ, khi loi = 'bai'), xeChay: {y, x0, x1, mau, dir} (chạy theo t / độ dài cảnh o.dai),
//       tuong: false (tường đá + trụ cổng 2 bên), den: [x, ...] (đèn đường), lat, bien }
// Trả về { chan, cua: [x, y] (chân cửa nhà đầu tiên) }
function nenCanhLap(t = 0, o = {}) {
  const K = nenKhung(o.bien), gio = o.gio || 'ngay', M = NEN_MAU[gio] || NEN_MAU.ngay, C = o.chan || (gio === 'chieu' ? 470 : 440), lat = !!o.lat;
  const r = rng(o.hat || 7);
  return nenLat(lat, () => {
    // trời
    if (gio === 'chieu') { const g = ctx.createLinearGradient(0, K.Y0, 0, C); g.addColorStop(0, M.troi[0]); g.addColorStop(0.6, M.troi[1]); g.addColorStop(1, M.troi[2]); ctx.fillStyle = g; ctx.fillRect(K.X0, K.Y0, K.X1 - K.X0, C - K.Y0 + 2);
      for (let i = 0; i < 18; i++) { const rr = rng(5 + i); ell(lerp(K.X0, K.X1, rr()), lerp(K.Y0, 160, rr()), 1.6, 1.6, '#f4efe6'); } }
    else nenRect(M.troi, K.X0, K.Y0, K.X1, C + 2);
    if (o.may !== false) { const sp = o.mayTroi === undefined ? 6 : o.mayTroi; const n = 4;
      for (let i = 0; i < n; i++) { const x = lerp(K.X0 + 150, K.X1 - 150, (i + r() * 0.6) / n) + sp * t, y = 60 + r() * 110, s = 0.8 + r() * 0.6; gio === 'chieu' ? mayChieu(x, y, s * 0.9) : mayTrang(x, y, s); } }
    // núi xa (đỉnh có tuyết ban ngày)
    if (o.nui !== false) {
      const pts = [[K.X0, C - 110]], peaks = []; let x = K.X0;
      while (x < K.X1) { const w = 180 + r() * 220, hy = C - 170 - r() * 110; pts.push([x + w * 0.5, hy]); peaks.push([x + w * 0.5, hy, 36 + r() * 12]); pts.push([x + w, C - 120 - r() * 50]); x += w; }
      pts.push([K.X1, C - 10], [K.X0, C - 10]); poly(pts, M.nui, 0);
      if (gio !== 'chieu') peaks.forEach(([px, py, w], i) => { if (i % 2) return; poly([[px - w, py + w * 0.62], [px, py], [px + w, py + w * 0.66], [px + w * 0.4, py + w * 0.5], [px, py + w * 0.7], [px - w * 0.4, py + w * 0.48]], M.tuyet, 0); });
    }
    if (o.phoXa) [[0.08, 150, 90], [0.2, 210, 120], [0.62, 180, 100], [0.74, 240, 130], [0.86, 170, 90]].forEach(([k, h, w], i) => { const tx = lerp(K.X0 + 200, K.X1 - 300, k); toaXa(tx, C - 20, w, h, gio === 'chieu' ? '#6d6a86' : '#a9b6bf', gio === 'chieu' ? '#5d5a78' : '#97a5ae', gio === 'chieu' ? '#7d7a98' : '#bccad2', 30 + i, gio === 'chieu' ? '#e8cf86' : '#d9e4ea'); });
    // đồi nhiều lớp
    if (o.doi !== false) {
      poly([[K.X0, C - 60], [K.X0 + 400, C - 90], [lerp(K.X0, K.X1, 0.45), C - 68], [lerp(K.X0, K.X1, 0.66), C - 95], [K.X1, C - 72], [K.X1, C], [K.X0, C]], M.doi1, 0);
      poly([[K.X0, C - 30], [lerp(K.X0, K.X1, 0.33), C - 44], [lerp(K.X0, K.X1, 0.6), C - 32], [K.X1, C - 48], [K.X1, C + 20], [K.X0, C + 20]], M.doi2, 0);
    }
    // mặt đất
    nenRect(M.dat, K.X0, C, K.X1, K.Y1); line([[K.X0, C], [K.X1, C]], 2.4);
    (o.bui || [[300, C + 10, 0.9], [1000, C + 12, 1.0]]).forEach(([x, y, s]) => bui(x, y, s, M.bui));
    // nhà
    const nha = o.nha === false ? [] : (o.nha || [{ kieu: 'cuaHang', x: 360, base: C + 44, w: 540, h: 248, ben: 1 }]);
    let cua = null;
    nha.forEach(n => { const p = n.kieu === 'vanPhong' ? nhaVanPhong(Object.assign({ base: C + 20 }, n)) : nhaCuaHang(Object.assign({ base: C + 44 }, n)); if (!cua) cua = p; });
    if (!cua) cua = [640, C + 60];
    // lối đi
    const loi = o.loi === undefined ? 'dat' : o.loi;
    if (loi === 'bai') {
      const y0 = C + 40; nenRect('#4a4c52', K.X0, y0, K.X1, K.Y1); line([[K.X0, y0], [K.X1, y0]], 2.6); nenRect('#6a8a58', K.X0, y0 - 10, K.X1, y0 + 2);
      for (let x = K.X0 + 60; x < K.X1; x += 130) line([[x, y0 + 24], [x - 40, y0 + 104]], 2, '#8a8c90');
      (o.xe || [[120, y0 + 64, 0.95, '#8a94a4', 1], [860, y0 + 60, 0.95, '#a8443f', -1], [1060, y0 + 64, 0.9, '#d8d4c8', 1]]).forEach(a => xeCon(...a));
    } else if (loi === 'dat') {
      const [dx, dy] = cua, bot = K.Y1;
      shp(c => { c.moveTo(dx - 50, dy); c.bezierCurveTo(dx - 110, dy + 60, dx + 70, dy + 100, dx - 90, dy + 150); c.quadraticCurveTo(dx - 200, bot - 120, dx - 300, bot); c.lineTo(dx + 260, bot); c.quadraticCurveTo(dx + 140, bot - 160, dx + 190, dy + 120); c.bezierCurveTo(dx + 250, dy + 70, dx + 70, dy + 40, dx + 50, dy); c.closePath(); }, M.loi, 3);
      [[-40, 100, 0], [60, 170, 1], [-120, 210, 2]].forEach(([ox, oy]) => line([[dx + ox, dy + oy], [dx + ox + 40, dy + oy - 6]], 2, M.loiVach));
    } else if (loi === 'thang') {
      const [dx, dy] = cua; poly([[dx - 54, dy], [dx + 54, dy], [dx + 240, K.Y1], [dx - 240, K.Y1]], M.loi, 3);
    }
    if (o.xeChay) { const v = o.xeChay, u = clamp(t / (o.dai || 3)), xx = lerp(v.x0, v.x1, u); xeCon(xx, v.y, v.s || 1.05, v.mau || '#4f6b52', v.dir || 1); }
    (o.den || (gio === 'chieu' ? [lerp(K.X0, K.X1, 0.4), lerp(K.X0, K.X1, 0.62)] : [])).forEach(x => denDuong(x, C + 40));
    // cây
    const cay = o.cay || [[90, C + 120, 1.2, 'to'], [1210, C + 60, 1.0, 'to'], [1080, C + 30, 0.8, 'tron'], [-120, C + 300, 1.3, 'tron']];
    cay.forEach(([x, y, s, k]) => k === 'tron' ? cayTron(x, y, s, M.cayTron) : cayTo(x, y, s, M.cay));
    // tường đá + trụ cổng 2 bên (tuỳ chọn)
    if (o.tuong) { const ty = C + 100;
      rect(K.X0, ty, 180 - K.X0, K.Y1 - ty + 10, '#a89c84', 3); rect(1120, ty, K.X1 - 1120, K.Y1 - ty + 10, '#a89c84', 3);
      [[-150, ty + 40], [20, ty + 80], [1160, ty + 50], [1300, ty + 90]].forEach(([x, y]) => line([[x, y], [x + 60, y]], 2, '#8d8169'));
      truCong(180, ty - 30, 150, 1, K.Y1 + 10); truCong(970, ty - 30, 150, -1, K.Y1 + 10); }
    // cỏ lún phún
    for (let i = 0; i < 6; i++) { const x = lerp(K.X0 + 200, K.X1 - 200, r()), y = C + 70 + r() * (K.Y1 - C - 120); line([[x, y], [x - 4, y - 10]], 2, M.co); line([[x + 6, y], [x + 8, y - 12]], 2, M.co); }
    return { chan: C, cua: [nenX(lat, cua[0]), cua[1]] };
  });
}

// =====================================================================
// 2) MẶT TIỀN GẠCH + CỬA VÒM + DẢI CỎ + VỈA HÈ CHÉO (S02 · khung AKrjI9 54.0)
// =====================================================================
// o = { yTrai: 420, yPhai: 400 (chân tường 2 đầu — vỉa hè chéo), cuaVom: {x: 1050} | false, bienCua: {chu: '', mau, chuMau} | false,
//       cuaSo: [[x, y], ...] (mặc định 3 ô bên trái), den: true (2 đèn tường cạnh cửa), chau: [x, y, s] | false (chậu cây), mau: {...NEN_MAU.gach}, lat, bien }
// Trả về { he: x => y (mép trên vỉa hè tại x, để đặt chân người), cua: [x, y] }
function nenMatTienGach(o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.gach, o.mau || {}), lat = !!o.lat;
  const yL = o.yTrai === undefined ? 420 : o.yTrai, yR = o.yPhai === undefined ? 400 : o.yPhai;
  const yAt = x => lerp(yL, yR, (x - (-60)) / 1400);          // chân tường tại x (đường thẳng qua (-60, yL) và (1340, yR))
  const vom = o.cuaVom === undefined ? { x: 1050 } : o.cuaVom;
  return nenLat(lat, () => {
    nenRect(M.tuong, K.X0, K.Y0, K.X1, Math.max(yAt(K.X0), yAt(K.X1)) + 10);
    const sl = (yR - yL) / 1400 * 0.3;                          // mạch ngang hơi chéo theo vỉa hè
    for (let y = K.Y0 + 20; y < Math.max(yL, yR) + 10; y += 32) { line([[K.X0, y], [K.X1, y + (K.X1 - K.X0) * sl - 6]], 1.6, M.mach); const row = Math.round((y - K.Y0) / 32);
      for (let x = K.X0 + (row % 2) * 42; x < K.X1; x += 84) line([[x, y - (x + 60) * 0.0043], [x, y + 32 - (x + 60) * 0.0043]], 1.4, M.mach); }
    (o.cuaSo || [[-40, 60], [240, 40], [560, 30]]).forEach(([x, y]) => { shp(c => rrect(c, x, y, 150, 200, 6), M.vienCua, 3); shp(c => rrect(c, x + 12, y + 12, 126, 176, 4), M.kinh, 2.4); line([[x + 75, y + 12], [x + 75, y + 188]], 6, M.vienCua); line([[x + 12, y + 100], [x + 138, y + 100]], 6, M.vienCua); });
    let cua = null;
    if (vom) { const cx = vom.x, cb = yAt(cx);
      shp(c => { c.moveTo(cx - 150, cb); c.lineTo(cx - 150, 170); c.arc(cx, 170, 150, Math.PI, 0); c.lineTo(cx + 150, cb); c.closePath(); }, M.vom, 3.2);
      shp(c => { c.moveTo(cx - 120, cb); c.lineTo(cx - 120, 180); c.arc(cx, 180, 120, Math.PI, 0); c.lineTo(cx + 120, cb); c.closePath(); }, M.go, 3);
      line([[cx, 64], [cx, cb]], 3); [cx - 30, cx + 30].forEach(x => ell(x, 300, 6, 6, '#d9b052', 2));
      if (o.bienCua) { const b = o.bienCua; shp(c => rrect(c, cx - 90, 18, 180, 40, 6), b.mau || '#2f5f9f', 2.6); if (b.chu) label(b.chu, cx, 39, 26, b.chuMau || '#f2c94c'); }
      if (o.den !== false) [cx - 180, cx + 180].forEach(x => { line([[x, 230], [x, 200]], 3); shp(c => rrect(c, x - 14, 200, 28, 40, 6), M.den, 2.6); });
      cua = [cx, cb]; }
    // dải cỏ + vỉa hè chéo
    poly([[K.X0, yAt(K.X0)], [K.X1, yAt(K.X1)], [K.X1, yAt(K.X1) + 40], [K.X0, yAt(K.X0) + 50]], M.co, 2.6);
    for (let x = K.X0 + 40; x < K.X1; x += 160) shp(c => c.arc(x, yAt(x) + 12, 30, Math.PI, 0), M.coDam, 2.2);
    const he = x => lerp(yAt(K.X0) + 50, yAt(K.X1) + 40, (x - K.X0) / (K.X1 - K.X0));
    ctx.fillStyle = M.he; ctx.beginPath(); ctx.moveTo(K.X0, he(K.X0)); ctx.lineTo(K.X1, he(K.X1)); ctx.lineTo(K.X1, K.Y1); ctx.lineTo(K.X0, K.Y1); ctx.fill(); line([[K.X0, he(K.X0)], [K.X1, he(K.X1)]], 3);
    for (let x = K.X0 - 120; x < K.X1; x += 170) line([[x, K.Y1], [x + 160 * (K.Y1 - 466) / 334, he(x + 160 * (K.Y1 - 466) / 334)]], 1.8, M.heVach);
    if (o.chau !== false) { const [px, py, ps] = o.chau || [1260, null, 0.9]; plant(px, py === null ? he(px) : py, ps); }
    return { he: x => he(nenX(lat, x)), cua: cua ? [nenX(lat, cua[0]), cua[1]] : null };
  });
}

// =====================================================================
// v1.3 — CẢNH NGOÀI CỬA SỔ THEO THỜI (đề lịch sử: không toà kính): phố cổ thấp tầng / cây / trời, ngày hoặc đêm
//    Vẽ MỘT cảnh liền trong hộp cửa sổ (x0, y0)–(x1, y1). Cùng `hat` → cùng cảnh, nên vẽ lại trong từng ô kính (đã kẹp) vẫn liền như nhìn qua một cửa.
//    o = { kieu: 'pho-xua'|'cay'|'troi', dem: false, hat: 11, s: 1 (cỡ nhà; 1 = cửa cao 420), thap: true (tháp chuông xa), thapX: 0..1, trang: false (trăng, đêm), mau }
//    Đêm: cửa sổ vàng ấm (#e2b46a / #efcf86), sao nhỏ. Ngày: phủ một lớp sương kính mỏng như phố 'pho' cho lùi ra sau.
// =====================================================================
// nhà phố cổ 1 căn: tường + mái đầu hồi (hoi) hoặc mái dốc nhìn ngang (doc), ống khói, cửa sổ ô nhỏ chữ thập. Đáy ở yb (khuất dưới bậu cửa)
function nhaXua(x, yb, w, h, mh, M, r, s = 1, dem = false) {
  const lw = 1.6, tc = M.tuong[Math.floor(r() * M.tuong.length)], mc = M.mai[Math.floor(r() * M.mai.length)], hoi = r() < 0.55, top = yb - h;
  const coKhoi = r() < 0.8, ox = x + w * (0.18 + r() * 0.6);
  if (coKhoi) { const ow = 12 * s, oy = top - mh * (hoi ? 0.55 : 0.62) - 16 * s;
    shp(c => c.rect(ox, oy, ow, top - oy), M.ongKhoi, lw, M.vien); shp(c => c.rect(ox - 2 * s, oy - 4 * s, ow + 4 * s, 5 * s), M.ongKhoi, lw, M.vien); }
  shp(c => c.rect(x, top, w, h + 6), tc, lw, M.vien);
  if (hoi) poly([[x - 5 * s, top], [x + w / 2, top - mh], [x + w + 5 * s, top]], mc, lw, M.vien);
  else poly([[x - 5 * s, top], [x + w * 0.16, top - mh * 0.7], [x + w * 0.84, top - mh * 0.7], [x + w + 5 * s, top]], mc, lw, M.vien);
  const ww = 15 * s, wh = 20 * s, tang = Math.max(1, Math.floor(h / (44 * s))), cot = Math.max(1, Math.floor((w - 10 * s) / (30 * s))), gap = (w - cot * ww) / (cot + 1);
  for (let i = 0; i < tang; i++) for (let j = 0; j < cot; j++) {
    const wx = x + gap * (j + 1) + j * ww, wy = top + 14 * s + i * 44 * s, u = r(), col = dem && u < 0.5 ? M.sang[u < 0.25 ? 0 : 1] : M.cua;
    shp(c => c.rect(wx, wy, ww, wh), col, lw, M.vien);
    line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 1.1, M.vien); line([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 1.1, M.vien);
  }
  const u2 = r(); if (hoi && mh > 30 * s) shp(c => c.rect(x + w / 2 - 6 * s, top - mh * 0.5, 12 * s, 14 * s), dem && u2 < 0.4 ? M.sang[0] : M.cua, 1.3, M.vien);
}
// tháp chuông xa (thân + ô chuông vòm tối + gờ + chóp nhọn + quả cầu đỉnh). Chân ở yb, thân cao tới `top`, rộng w
function thapChuong(x, yb, top, w, M, s = 1) {
  const lw = 1.4, ch = w * 2.2;
  shp(c => c.rect(x - w / 2, top, w, yb - top), M.nhaTho, lw, M.vien);
  const ax = w * 0.22, ay = top + 16 * s;
  shp(c => { c.moveTo(x - ax, ay + 24 * s); c.lineTo(x - ax, ay + 8 * s); c.arc(x, ay + 8 * s, ax, Math.PI, 0); c.lineTo(x + ax, ay + 24 * s); c.closePath(); }, M.vien, 0);
  shp(c => c.rect(x - w / 2 - 3 * s, top - 4 * s, w + 6 * s, 6 * s), M.nhaThoMai, lw, M.vien);
  poly([[x - w / 2 - s, top - 4 * s], [x, top - ch], [x + w / 2 + s, top - 4 * s]], M.nhaThoMai, lw, M.vien);
  line([[x, top - ch], [x, top - ch - 10 * s]], 1.6, M.vien); ell(x, top - ch - 12 * s, 3 * s, 3 * s, M.nhaThoMai, 1.2);
}
function canhNgoaiCua(x0, y0, x1, y1, o = {}) {
  const dem = !!o.dem, M = Object.assign({}, NEN_MAU.ngoaiCua[dem ? 'dem' : 'ngay'], o.mau || {}), s = o.s || 1, kieu = o.kieu || 'pho-xua', r = rng(o.hat || 11), W = x1 - x0, yb = y1 + 4;
  nenRect(M.troi, x0, y0, x1, y1);
  if (dem) { const troi = kieu === 'troi';
    for (let i = 0; i < Math.round(W / (troi ? 26 : 40)); i++) { const xx = lerp(x0, x1, r()), yy = lerp(y0, troi ? y1 - 20 * s : yb - 260 * s, r()); ell(xx, yy, 1.4 * s, 1.4 * s, M.sao, 0); }
    if (o.trang || troi) { const mx = lerp(x0, x1, o.trangX === undefined ? (troi ? 0.5 : 0.7) : o.trangX), my = troi ? lerp(y0, y1, 0.3) : Math.max(y0 + 50 * s, yb - 330 * s), mr = (troi ? 34 : 24) * s;
      ell(mx, my, mr, mr, M.trang, 0); ell(mx + mr * 0.42, my - mr * 0.25, mr * 0.88, mr * 0.88, M.troi, 0); } }
  if (kieu === 'troi') { if (!dem) { mayTrang(lerp(x0, x1, 0.25), yb - 280 * s, 0.8 * s, '#e8eff3'); mayTrang(lerp(x0, x1, 0.7), yb - 200 * s, 0.6 * s, '#e8eff3'); nenRect(M.suong, x0, y0, x1, y1); } return; }
  if (kieu === 'pho-viet-xua') {   // v1.5: dãy nhà phố Việt thời Pháp (mái ngói đỏ, cửa chớp xanh, ban công) sau dãy mái xa phẳng — không tháp chuông
    const xa = [[x0 - 20, yb + 10]]; let x = x0 - 20;
    while (x < x1 + 20) { const w = (70 + r() * 50) * s, h = (205 + r() * 40) * s; xa.push([x, yb - h], [x + w * 0.12, yb - h - 16 * s], [x + w * 0.88, yb - h - 16 * s], [x + w, yb - h]); x += w; }
    xa.push([x, yb + 10]); poly(xa, M.xa, 0);
    x = x0 - (20 + r() * 60) * s;
    while (x < x1 + 20) { const w = (150 + r() * 60) * s, h = (165 + r() * 45) * s, x_ = x; at(x_, yb, 0, s, () => nhaPhoViet(0, 0, w / s, h / s, { gio: dem ? 'dem' : 'ngay', r, bienHieu: '' })); x += w; }
    if (!dem) nenRect(M.suong, x0, y0, x1, y1);
    return;
  }
  if (kieu === 'cay') {
    nenDoi(nenSongDoi(x0, x1, yb - 150 * s, 40 * s, 160 * s, r), M.doi, 0, yb + 10);
    for (let x = x0 - 40 * s; x < x1 + 60 * s; x += (100 + r() * 50) * s) { const cy = yb - (90 + r() * 60) * s, rr = (42 + r() * 20) * s, cs = [[x - rr * 0.7, cy + rr * 0.2, rr * 0.8], [x, cy - rr * 0.3, rr], [x + rr * 0.75, cy + rr * 0.25, rr * 0.78]];
      const U_ = c => cs.forEach(([a, b, q]) => { c.moveTo(a + q, b); c.arc(a, b, q, 0, 7); });
      line([[x, cy + rr], [x, yb + 10]], 6 * s, M.vien); shp(U_, null, 3.2, M.vien); ctx.fillStyle = M.cay[0]; ctx.beginPath(); U_(ctx); ctx.fill();   // viền ngoài 1 nét (như cumLa), không viền từng vòng
      clipped(U_, () => { ctx.fillStyle = M.cay[1]; ctx.beginPath(); ctx.ellipse(x + rr * 0.6, cy + rr * 0.6, rr * 1.2, rr * 0.8, 0, 0, 7); ctx.fill(); }); }
    if (!dem) nenRect(M.suong, x0, y0, x1, y1);
    return;
  }
  // pho-xua: dãy mái xa (phẳng, không viền) → tháp chuông → hàng nhà gần
  const xa = [[x0 - 20, yb + 10]]; let x = x0 - 20;
  while (x < x1 + 20) { const w = (50 + r() * 40) * s, h = (150 + r() * 34) * s; xa.push([x, yb - h], [x + w / 2, yb - h - 22 * s], [x + w, yb - h]); x += w; }
  xa.push([x, yb + 10]); poly(xa, M.xa, 0);
  if (o.thap !== false) thapChuong(lerp(x0, x1, o.thapX === undefined ? 0.15 + r() * 0.7 : o.thapX), yb, yb - 250 * s, 34 * s, M, s);
  x = x0 - (30 + r() * 40) * s;
  while (x < x1 + 20) { const w = (70 + r() * 50) * s, h = (90 + r() * 70) * s, mh = (36 + r() * 24) * s; nhaXua(x, yb, w, h, mh, M, r, s, dem); x += w + (r() < 0.3 ? 8 * s : 0); }
  if (!dem) nenRect(M.suong, x0, y0, x1, y1);
}
// đổi tên cảnh ngoài cửa theo thời: thoi 'xua' → 'pho' thành 'pho-xua', 'dem' thành 'dem-xua'. Trả [kieu, dem] cho canhNgoaiCua, hoặc null (giữ cách vẽ cũ)
const NGOAI_CUA_V13 = { 'pho-xua': ['pho-xua', false], 'dem-xua': ['pho-xua', true], 'cay': ['cay', false], 'cay-dem': ['cay', true], 'troi-dem': ['troi', true],
  'pho-viet-xua': ['pho-viet-xua', false], 'dem-viet-xua': ['pho-viet-xua', true] };   // v1.5: phố Việt xưa (nhà phố thời Pháp) ngày / đêm
function ngoaiCuaThoi(ngoai, thoi) { const ng = thoi === 'xua' ? ({ pho: 'pho-xua', dem: 'dem-xua' }[ngoai] || ngoai) : ngoai; return NGOAI_CUA_V13[ng] || null; }

// =====================================================================
// 2c) v1.5 PHỐ VIỆT XƯA (Sài Gòn / Hà Nội thời Pháp, 1900–1940) — gốc t5_nhaPho (bài thử bàn giao 5), làm sạch + vẽ kỹ như hoạ sĩ, nét theo bộ
//   nhaPhoViet(x, yb, w, h, o): 1 căn nhà phố mặt tiền hẹp, chân ở yb. Mái ngói đỏ (hàng ngói + rãnh ngói + bờ nóc), gờ chỉ kem, cột trụ 2 bên, tường vàng đất (vệt ố),
//     tầng trên cửa chớp xanh (mở áp tường / đóng có nan), vòm cửa, ban công lan can sắt (song + vòng hoa sắt + con sơn), tầng trệt mở cửa hàng (cửa xếp gỗ 2 bên, kệ hàng bên trong),
//     biển hàng (chữ qua `label`), mái hiên vải sọc mép lượn.
//     o = { gio: 'ngay'|'chieu'|'dem', tang: 2|3, cuaSo: 2|3 (số cửa một tầng; mặc định theo bề rộng), mo: 0,5 (phần cửa chớp mở), vom (mặc định ngẫu nhiên), banCong: true,
//           bienHieu: 'chữ' | '' (biển trơn, mặc định) | false (không biển), hien: [màu, màu sọc] | false, tuong, mai, chop, hang: (x, y, w, h) => {} (tự vẽ trong cửa hàng), r: rng(số) | hat, mau }
//     Trả { cua: [x giữa, yb] (chân cửa hàng), mai: y đỉnh mái }
//   nenPhoVietXua(t, o): dãy nhà phố phủ kín khung + biên 20 % (xem chú thích hàm)
// =====================================================================
function nhaPhoViet(x, yb, w, h, o = {}) {
  const gio = o.gio === 'chieu' || o.gio === 'dem' ? o.gio : (o.dem ? 'dem' : 'ngay'), dem = gio === 'dem', M = Object.assign({}, NEN_MAU.phoViet[gio], o.mau || {}), r = o.r || rng(o.hat || 5);
  const chon = a => a[Math.floor(r() * a.length) % a.length];
  const tuong = o.tuong || chon(M.tuong), mai = o.mai || chon(M.mai), chop = o.chop || chon(M.chop), hien = o.hien === false ? null : (o.hien || chon(M.hien));
  const vom = o.vom === undefined ? r() < 0.45 : !!o.vom, tang = o.tang === 3 ? 3 : 2, n = o.cuaSo || (w >= 215 ? 3 : 2), mo = o.mo === undefined ? 0.5 : o.mo;
  const mh = Math.min(h * 0.16, 52), yT = yb - h + mh, H = yb - yT, yG = yb - H * (tang === 3 ? 0.34 : 0.43), pw = Math.max(9, w * 0.065), fh = (yG - yT) / (tang - 1);
  soft(x + w / 2, yb + 4, w * 0.56, 12);
  // mái ngói nhìn từ phố: mặt mái hình thang, hàng ngói ngang + rãnh ngói dọc toả nhẹ, bờ nóc sẫm
  const m0 = [[x - 10, yT + 4], [x + w + 10, yT + 4], [x + w - 2, yT - mh], [x + 2, yT - mh]];
  poly(m0, mai, 2.6);
  clipped(c => { c.moveTo(m0[0][0], m0[0][1]); m0.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); }, () => {
    for (let yy = yT - mh + 9; yy < yT + 2; yy += 9) line([[x - 12, yy], [x + w + 12, yy]], 1.2, M.maiToi);
    for (let xx = x + 6; xx < x + w; xx += 13) line([[xx + (xx - x - w / 2) * 0.07, yT + 4], [xx, yT - mh]], 1, M.maiToi); });
  rect(x - 2, yT - mh - 6, w + 4, 8, M.maiToi, 2.2);
  // tường + mảng tối phía phải + cột trụ + gờ chỉ + vệt ố
  rect(x, yT, w, H, tuong, 2.6);
  ctx.fillStyle = M.toi; ctx.fillRect(x + w * 0.86, yT, w * 0.14, H);
  ctx.fillStyle = 'rgba(60,40,20,0.07)'; for (let i = 0; i < 3; i++) { const sx = x + pw + (w - 2 * pw) * r(); ctx.fillRect(sx, yT + 9, 4 + r() * 6, 14 + r() * 26); }
  [x, x + w - pw].forEach(px => rect(px, yT, pw, H, M.vien, 1.6));
  rect(x - 5, yT, w + 10, 9, M.vien, 2);
  // tầng trên: cửa chớp (tầng sát trệt có ban công + cửa đi dài)
  const cw = Math.min(48, (w - 2 * pw) / (n * 1.75));
  for (let f = 0; f < tang - 1; f++) {
    const fy0 = yT + 9 + f * fh, fy1 = yT + (f + 1) * fh, coBC = o.banCong !== false && f === tang - 2;
    const wh = (fy1 - fy0) * (coBC ? 0.72 : 0.56), wy = coBC ? fy1 - 8 - wh : fy0 + (fy1 - fy0) * 0.22;
    for (let i = 0; i < n; i++) {
      const cx = x + pw + (w - 2 * pw) * (i + 0.5) / n, wx = cx - cw / 2, moCua = r() < mo, sangCua = dem && r() < 0.6, la = cw * 0.2;
      if (vom) shp(c => { c.moveTo(wx - 6, wy); c.arc(cx, wy, cw / 2 + 6, Math.PI, 0); c.lineTo(wx + cw + 6, wy); c.closePath(); }, M.vien, 1.8);
      rect(wx - 6, wy - (vom ? 0 : 6), cw + 12, wh + (vom ? 5 : 11), M.vien, 1.8);
      if (vom) { shp(c => { c.moveTo(wx, wy); c.arc(cx, wy, cw / 2, Math.PI, 0); c.closePath(); }, sangCua ? M.sang[1] : M.kinh, 1.4);
        for (let a = 1; a < 4; a++) line([[cx, wy], [cx - Math.cos(a * Math.PI / 4) * cw / 2, wy - Math.sin(a * Math.PI / 4) * cw / 2]], 1, M.vien); }
      rect(wx, wy, cw, wh, moCua ? (sangCua ? M.sang[0] : M.kinh) : chop, 1.8);
      if (moCua) [-1, 1].forEach(sd => { const lx = sd < 0 ? wx - 6 - la : wx + cw + 6; rect(lx, wy, la, wh, chop, 1.5); for (let yy = wy + 6; yy < wy + wh - 3; yy += 6) line([[lx + 1.5, yy], [lx + la - 1.5, yy]], 1, M.chopToi); });
      else { for (let yy = wy + 6; yy < wy + wh - 3; yy += 6) { line([[wx + 3, yy], [cx - 2, yy]], 1, M.chopToi); line([[cx + 2, yy], [wx + cw - 3, yy]], 1, M.chopToi); } line([[cx, wy], [cx, wy + wh]], 1.6); }
    }
    if (coBC) { const by = fy1, bx0 = x + pw * 0.4, bx1 = x + w - pw * 0.4, ty = by - 30;
      [bx0 + 10, bx1 - 10].forEach(bx => poly([[bx - 6, by + 6], [bx + 6, by + 6], [bx, by + 20]], M.vien, 1.4));   // con sơn
      rect(bx0 - 6, by - 2, bx1 - bx0 + 12, 8, M.vien, 2);
      for (let bx = bx0; bx <= bx1 + 0.1; bx += 8) line([[bx, by - 2], [bx, ty]], 1.3, M.lanCan);
      for (let bx = bx0 + 8; bx < bx1 - 4; bx += 16) ell(bx, by - 16, 3.4, 4.6, null, 1.1);
      line([[bx0, by - 8], [bx1, by - 8]], 1.3, M.lanCan); line([[bx0 - 4, ty], [bx1 + 4, ty]], 2.6, M.lanCan); }
  }
  // tầng trệt: cửa hàng mở (kệ hàng tối, cửa xếp gỗ đẩy gọn 2 bên)
  const oy0 = yG + 40, ox0 = x + pw + 3, ox1 = x + w - pw - 3, ow = ox1 - ox0;
  rect(ox0, oy0, ow, yb - oy0, M.trong, 2.2);
  if (o.hang) o.hang(ox0, oy0, ow, yb - oy0);
  else clipped(c => c.rect(ox0, oy0, ow, yb - oy0), () => {
    [0.36, 0.64].forEach(u => { const yy = oy0 + (yb - oy0) * u; nenRect(M.trongToi, ox0, yy, ox1, yy + 4); });
    for (let i = 0; i < 5; i++) { const hx = ox0 + 16 + (ow - 32) * (i + r() * 0.6) / 5, hy = oy0 + (yb - oy0) * (i % 2 ? 0.64 : 0.36), c2 = chon(M.hang);
      if (r() < 0.5) ell(hx, hy - 9, 8, 9, c2, 1.4); else rect(hx - 9, hy - 16, 18, 16, c2, 1.4); }
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(ox0, oy0, ow, 24); });
  [ox0, ox1 - ow * 0.13].forEach(c0 => { rect(c0, oy0, ow * 0.13, yb - oy0, M.go, 1.8); for (let k = 1; k < 3; k++) line([[c0 + ow * 0.13 * k / 3, oy0 + 2], [c0 + ow * 0.13 * k / 3, yb - 2]], 1, M.goToi); });
  // biển hàng (chữ qua label; '' = biển trơn) + mái hiên vải sọc, mép dưới lượn
  if (o.bienHieu !== false) { const sw = Math.min(ow * 0.7, 180); rect(x + w / 2 - sw / 2, yG + 10, sw, 24, M.bien, 2); if (o.bienHieu) { ctx.save(); ctx.translate(x + w / 2, yG + 22); if (ctx.getTransform().a < 0) ctx.scale(-1, 1); label(o.bienHieu, 0, 0, 17, M.bienChu, 'center'); ctx.restore(); } }   // nền lật (lat) thì chữ biển không bị ngược
  if (hien) { const ay0 = yG + 38, ay1 = yG + 64, ax0 = ox0 - 4, ax1 = ox1 + 4, ns = Math.max(4, Math.round((ax1 - ax0) / 17)), tx = u => lerp(ax0, ax1, u), bx = u => lerp(ax0 - 12, ax1 + 12, u);
    for (let i = 0; i < ns; i++) { const u0 = i / ns, u1 = (i + 1) / ns, col = hien[i % 2];
      poly([[tx(u0), ay0], [tx(u1), ay0], [bx(u1), ay1], [bx(u0), ay1]], col, 0);
      shp(c => { c.moveTo(bx(u0), ay1); c.quadraticCurveTo((bx(u0) + bx(u1)) / 2, ay1 + 12, bx(u1), ay1); c.closePath(); }, col, 1.6); }
    poly([[ax0, ay0], [ax1, ay0], [ax1 + 12, ay1], [ax0 - 12, ay1]], null, 2.2); }
  return { cua: [x + w / 2, yb], mai: yT - mh - 6 };
}
// cột đèn gang kiểu Pháp trên vỉa hè (chân ở y, cao h); đêm: đèn sáng + quầng
function denGang(x, y, h = 210, dem = false, M = NEN_MAU.phoViet.ngay) {
  if (dem) { ctx.fillStyle = 'rgba(239,207,134,0.13)'; ctx.beginPath(); ctx.ellipse(x + 30, y - h + 18, 70, 70, 0, 0, 7); ctx.fill(); }
  rect(x - 7, y - 16, 14, 16, M.cot, 1.6); line([[x, y - 16], [x, y - h]], 5, M.cot);
  line([[x, y - h + 14], [x + 16, y - h - 2], [x + 30, y - h + 4]], 3, M.cot);
  poly([[x + 21, y - h + 8], [x + 39, y - h + 8], [x + 42, y - h + 32], [x + 18, y - h + 32]], dem ? M.den : '#e6dec6', 2);
  poly([[x + 16, y - h + 8], [x + 44, y - h + 8], [x + 30, y - h - 4]], M.cot, 1.8); line([[x + 30, y - h + 8], [x + 30, y - h + 32]], 1.2, M.cot);
}
// NỀN PHỐ VIỆT XƯA: trời (ngày / chiều / đêm), dãy mái xa phẳng, hàng nhà phố (nhaPhoViet) liền nhau, vỉa hè lát + mép vỉa, đường đất, cột đèn gang, cây to 2 mép (khối tối, sách 7.20)
// o = { gio: 'ngay'|'chieu'|'dem', chan: 500 (chân nhà = mép trong vỉa hè), cao: 300 (cao nhà), hat: 7 (đổi dãy nhà), bienHieu: ['TẠP HÓA', '', 'VẢI', ...] (chữ biển các nhà THẤY TRONG KHUNG, trái → phải; mặc định biển trơn),
//       nha: [{ x, w, h, ...tuỳ chọn nhaPhoViet }] (tự đặt từng nhà, thay dãy tự sinh), xa: true (dãy mái xa), may: true, den: [x, ...] | false (cột đèn), cay: [[x, y, s], ...] | false,
//       trang: [x, y] (đêm), mau, lat, bien (biên, mặc định 20 %) }
// Trả { chan, he (mép ngoài vỉa hè), cua: [[x, y], ...] (chỗ đứng trước cửa từng nhà trong khung), diem: [x, y] (chỗ đứng giữa đường, s ≈ 0,45–0,6) }
function nenPhoVietXua(t = 0, o = {}) {
  const K = nenKhung(o.bien), gio = o.gio === 'chieu' || o.gio === 'dem' ? o.gio : 'ngay', dem = gio === 'dem', M = Object.assign({}, NEN_MAU.phoViet[gio], o.mau || {}), lat = !!o.lat;
  const chan = o.chan === undefined ? 500 : o.chan, he = chan + 34, cao = o.cao || 300, hat = o.hat || 7, r = rng(hat);
  return nenLat(lat, () => {
    if (gio === 'chieu') { const b = [K.Y0, chan - 330, chan - 240, chan - 150, chan]; M.troi.forEach((c, i) => nenRect(c, K.X0, b[i], K.X1, b[i + 1])); }
    else { nenRect(M.troi, K.X0, K.Y0, K.X1, chan); if (!dem) nenRect(M.troi2, K.X0, chan - 170, K.X1, chan); }
    if (dem) { for (let i = 0; i < 46; i++) ell(lerp(K.X0, K.X1, r()), lerp(K.Y0, chan - cao, r()), 1.5, 1.5, M.sao, 0);
      const [mx, my] = o.trang || [980, 80]; ell(mx, my, 30, 30, M.trang, 0); ell(mx + 13, my - 8, 26, 26, M.troi, 0); }
    else if (o.may !== false) { if (gio === 'chieu') { mayHong(290, 96, 1.1, M.may, M.mayDay); mayHong(990, 60, 0.8, M.may, M.mayDay); } else { mayTrang(250, 84, 1.2, M.may); mayTrang(1000, 52, 0.9, M.may); } }
    if (o.xa !== false) { const pts = [[K.X0 - 20, chan]]; let x = K.X0 - 20;
      while (x < K.X1 + 20) { const w = 70 + r() * 60, hh = cao * (1.06 + r() * 0.24); pts.push([x, chan - hh], [x + w * 0.12, chan - hh - 20], [x + w * 0.88, chan - hh - 20], [x + w, chan - hh]); x += w; }
      pts.push([x, chan]); poly(pts, M.xa, 0); }
    // hàng nhà: tự sinh (bề rộng 190–260, 1 / 5 nhà 3 tầng) hoặc o.nha
    const ds = [];
    if (Array.isArray(o.nha)) o.nha.forEach(nn => ds.push(Object.assign({ w: 220, h: cao }, nn)));
    else { let x = K.X0 - r() * 60; while (x < K.X1 + 10) { const w = 190 + r() * 70, tang = r() < 0.2 ? 3 : 2; ds.push({ x, w, h: cao * (0.9 + r() * 0.2) * (tang === 3 ? 1.22 : 1), tang }); x += w; } }
    const thay = ds.filter(nn => nn.x + nn.w / 2 > 0 && nn.x + nn.w / 2 < 1280), bienDs = o.bienHieu || [], cua = [];
    ds.forEach((nn, j) => { const iThay = thay.indexOf(nn), bienHieu = nn.bienHieu !== undefined ? nn.bienHieu : (iThay >= 0 && bienDs[iThay] !== undefined ? bienDs[iThay] : '');
      const kq = nhaPhoViet(nn.x, chan, nn.w, nn.h, Object.assign({ gio, r: rng(hat * 31 + j) }, nn, { bienHieu })); if (iThay >= 0) cua.push([kq.cua[0], he - 6]); });
    // vỉa hè lát + mép vỉa + đường
    nenRect(M.he, K.X0, chan, K.X1, he); for (let xx = K.X0; xx < K.X1; xx += 64) line([[xx, chan + 3], [xx - 12, he - 2]], 1.2, M.heVach); line([[K.X0, chan], [K.X1, chan]], 2.4);
    nenRect(M.duong, K.X0, he, K.X1, K.Y1); nenRect(M.heVach, K.X0, he, K.X1, he + 7); line([[K.X0, he], [K.X1, he]], 2.6); line([[K.X0, he + 7], [K.X1, he + 7]], 1.6);
    for (let i = 0; i < 7; i++) { const sx = lerp(-100, 1380, r()), sy = lerp(he + 40, 760, r()); line([[sx, sy], [sx + 50 + r() * 50, sy - 2]], 2, M.duongVach); }
    if (dem) cua.forEach(([cx]) => { ctx.fillStyle = 'rgba(239,207,134,0.14)'; ctx.beginPath(); ctx.moveTo(cx - 60, chan); ctx.lineTo(cx + 60, chan); ctx.lineTo(cx + 120, he + 70); ctx.lineTo(cx - 120, he + 70); ctx.closePath(); ctx.fill(); });
    (o.den === undefined ? [360, 940] : o.den || []).forEach(dx => denGang(dx, he - 2, 210, dem, M));
    (o.cay === undefined ? [[-90, he + 236, 1.6], [1370, he + 226, 1.55]] : o.cay || []).forEach(([cx, cy, s]) => cayTo(cx, cy, s, M.cay));
    return { chan, he, cua: cua.map(([x, y]) => [nenX(lat, x), y]), diem: [nenX(lat, 640), he + 120] };
  });
}

// =====================================================================
// 3) PHÒNG GIÁM ĐỐC: tường be, cửa sổ ô khung gỗ, ghế lưng cao (S13 / S04 · khung AKrjI9 46.5)
//    + banCheo(): bàn gỗ xoay chéo, vẽ SAU người (người ngồi giữa ghế và bàn)
// =====================================================================
// o = { cuaSo: {x: -20, y: -40, w: 900, h: 420, cot: 3, hang: 2, ngoai: 'troi'|'pho'|'dem' | v1.3: 'pho-xua'|'dem-xua'|'cay'|'cay-dem'|'troi-dem', hat, thap, thapX, trang} | false,
//       thoi: 'nay' (mặc định, giữ hình cũ) | 'xua' (v1.3: đề lịch sử — 'pho' tự thành 'pho-xua', 'dem' thành 'dem-xua': phố cổ thấp tầng, không toà kính),
//       tranh: [x, y, w, h] | false (khung tranh phong cảnh), dongHo: [x, y, r] | false (kim chạy theo t), chau: [x, y, s] | false,
//       ghe: {x: 470, y: 600, rot: -0.08, mau} | false, mau: {...NEN_MAU.giamDoc}, lat, bien }
// Trả về { ghe: [x, y] (chân ghế — đặt người ngồi ở x ≈ ghe.x + 90, y ≈ ghe.y + 170 với s ≈ 1,1) }
function nenPhongGiamDoc(t = 0, o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.giamDoc, o.mau || {}), lat = !!o.lat;
  return nenLat(lat, () => {
    nenRect(M.tuong, K.X0, K.Y0, K.X1, K.Y1);
    const w0 = o.cuaSo === undefined ? {} : o.cuaSo;
    if (w0) { const w = Object.assign({ x: -20, y: -40, w: 900, h: 420, cot: 3, hang: 2, ngoai: 'troi' }, w0);
      // lưới ô tính theo khung gốc (giữ nhịp ô như khung mẫu); khung chạm mép trái / trên / phải thì kéo dài ra tới biên, ô ngoài cùng dài theo
      const extL = w.x <= 0, extT = w.y <= 0, extR = w.x + w.w >= 1280;
      const x0 = extL ? K.X0 - 10 : w.x, x1 = extR ? K.X1 + 10 : w.x + w.w, y0 = extT ? K.Y0 - 10 : w.y, ww = x1 - x0, hh = w.y + w.h - y0;
      rect(x0, y0, ww, hh, M.khung, 3.4);
      const pw = (w.w - 24 * (w.cot + 1)) / w.cot, ph = (w.h - 24 * (w.hang + 1)) / w.hang, nc = ngoaiCuaThoi(w.ngoai, o.thoi);   // v1.3: phố cổ / cây / trời đêm
      clipped(c => c.rect(x0, y0, ww, hh), () => {
        for (let i = 0; i < w.cot; i++) for (let j = 0; j < w.hang; j++) {
          let px = w.x + 24 + i * (pw + 24), py = w.y + 24 + j * (ph + 24), pr = px + pw, pb = py + ph;
          if (i === 0 && extL) px = x0 + 24; if (j === 0 && extT) py = y0 + 24; if (i === w.cot - 1 && extR) pr = x1 - 24;
          const pW = pr - px, pH = pb - py;
          clipped(c => c.rect(px, py, pW, pH), () => {
            if (nc) canhNgoaiCua(x0, y0, x0 + ww, y0 + hh, { kieu: nc[0], dem: nc[1], hat: w.hat, s: w.h / 420, thap: w.thap, thapX: w.thapX, trang: w.trang });
            else if (w.ngoai === 'pho' || w.ngoai === 'dem') { const dem = w.ngoai === 'dem';
              nenRect(dem ? '#2f3a4c' : '#c9d8e3', px, py, px + pW, py + pH);
              const rr = rng(17 + i * 5 + j); for (let k = 0; k < 4; k++) { const bx = px + rr() * pW - 40, bw = 70 + rr() * 80, by = py + 40 + rr() * pH * 0.6;
                if (dem) toaXa(bx, y0 + hh, bw, y0 + hh - by, '#47536a', '#3c465a', '#38435a', 20 + k + i * 7);
                else { ctx.fillStyle = k % 2 ? '#93a9bb' : '#a6bbcd'; ctx.fillRect(bx, by, bw, y0 + hh - by); ctx.fillStyle = 'rgba(255,255,255,0.22)'; for (let ry = by + 20; ry < y0 + hh - 20; ry += 34) for (let kx = bx + 14; kx < bx + bw - 14; kx += 26) ctx.fillRect(kx, ry, 12, 16); } } }
            else nenRect(M.kinh, px, py, px + pW, py + pH);
          });
          shp(c => c.rect(px, py, pW, pH), null, 2.6); }
      });
      poly([[x0, y0 + hh], [x0 + ww, y0 + hh], [x0 + ww + 16, y0 + hh + 18], [x0, y0 + hh + 18]], M.bauCua, 2.6);
    }
    if (o.tranh !== false) { const [fx, fy, fw, fh] = o.tranh || [1060, 160, 170, 130];
      frame(fx, fy, fw, fh, (w, h) => { ctx.fillStyle = '#c9d8c4'; ctx.fillRect(-w / 2, -h / 2, w, h); poly([[-w / 2, h / 2], [-10, -10], [20, 10], [w / 2, -20], [w / 2, h / 2]], '#8aa07e', 1.8); }); }
    if (o.dongHo) { const [cx, cy, cr] = o.dongHo; clock(cx, cy, cr, t); }
    if (o.chau !== false) { const [px, py, ps] = o.chau || [1180, 470, 1.1]; plant(px, py, ps); }
    const g = o.ghe === false ? null : Object.assign({ x: 470, y: 600, rot: -0.08, mau: M.ghe }, o.ghe || {});
    if (g) at(g.x, g.y, g.rot, 1, () => shp(c => rrect(c, -150, -440, 300, 440, 70), g.mau, 3.4));
    return { ghe: g ? [nenX(lat, g.x), g.y] : null };
  });
}
// bàn gỗ xoay chéo (S13 / S04): mặt trên hình thang phối cảnh, mép trước + hông phải. Vẽ SAU người ngồi.
// MẶC ĐỊNH ĐÃ CHO GÓC NHÌN BÀN ~20° (đúng luật sách "bàn chéo 15–25°"): KHÔNG cần chỉnh gì để có bàn chéo đúng luật.
// o = { x0: -260, x1: 1080 (2 đầu mép trước), y: 694 (mép trước tại x0),
//       doNghieng: 4.1 — ĐỘ DỐC MÉP TRƯỚC (mép trước lên dần về phải, tính bằng độ), KHÔNG phải góc nhìn bàn; giá trị hợp lý 3–6.
//                  (tên cũ `goc` vẫn nhận; nếu `goc` > 10 thì coi là đặt nhầm góc nhìn → bỏ qua, dùng 4,1 và báo ở console)
//       sau: 226 (bề sâu mặt bàn), xienTrai: 440, xienPhai: 70 (mép sau lệch phải so với mép trước → chính chỗ này tạo góc nhìn chéo ~20°),
//       day: 130 (bề dày mép trước), mau: 'toi'|'nau'|[mặt, trước, hông, vân], van: 3 (số vân gỗ), lat }
// Trả về { diem: (s, u) => [x, y] } — s dọc bàn 0..1 (trái → phải), u từ mép sau (0) ra mép trước (1): đặt lịch, biển tên, tiền lên bàn
function banCheo(o = {}) {
  const lat = !!o.lat, x0 = o.x0 === undefined ? -260 : o.x0, x1 = o.x1 === undefined ? 1080 : o.x1, y = o.y === undefined ? 694 : o.y;
  let dn = o.doNghieng !== undefined ? o.doNghieng : o.goc;
  if (o.doNghieng === undefined && o.goc !== undefined && Math.abs(o.goc) > 10) { console.log('banCheo: goc = ' + o.goc + ' là độ dốc mép trước (3–6), không phải góc nhìn bàn — bỏ qua, dùng 4.1. Bàn mặc định đã chéo ~20°.'); dn = undefined; }
  const g = (dn === undefined ? 4.1 : dn) * D2R, sau = o.sau || 226, day = o.day || 130;
  const mau = Array.isArray(o.mau) ? o.mau : NEN_MAU.ban[o.mau || 'toi'];
  const D = [x0, y], Cp = [x1, y - (x1 - x0) * Math.tan(g)], A = [x0 + (o.xienTrai === undefined ? 440 + (-60 - x0) * 0.39 : o.xienTrai), y - sau], B = [x1 + (o.xienPhai === undefined ? 70 : o.xienPhai), Cp[1] - sau * 0.814];
  const diem = (s, u) => { const p = [lerp(A[0], B[0], s), lerp(A[1], B[1], s)], q2 = [lerp(D[0], Cp[0], s), lerp(D[1], Cp[1], s)]; return [lerp(p[0], q2[0], u), lerp(p[1], q2[1], u)]; };
  nenLat(lat, () => {
    poly([D, Cp, [Cp[0], Cp[1] + day], [D[0], D[1] + day]], mau[1], 3);
    poly([B, Cp, [Cp[0], Cp[1] + day], [B[0], B[1] + day * 0.85]], mau[2], 3);
    poly([A, B, Cp, D], mau[0], 3);
    const n = o.van === undefined ? 3 : o.van; for (let i = 1; i <= n; i++) line([diem(0.04, i / (n + 1)), diem(0.96, i / (n + 1))], 1.6, mau[3]);
  });
  return { diem: (s, u) => { const p = diem(s, u); return [nenX(lat, p[0]), p[1]]; } };
}

// =====================================================================
// 4) VĂN PHÒNG ĐÊM: phòng tối, vũng sáng mép cứng trên tường, tranh mờ, ghế (S17 · khung PJ4QiF 373–375)
//    + banDem(): bàn 3 mặt + đèn bàn + nón sáng mép cứng, vẽ SAU người. Cảnh này nên đặt shot.vig = 0.3 (VIG_DEM của dự án)
// =====================================================================
// o = { san: 560 (mép sàn), vung: [x, y, rx, ry] | false (vũng sáng), tranh: true, cuaSo: [x, y, w, h] | false (cửa sổ phố đêm),
//       v1.3: thoi: 'nay' (mặc định, toà kính) | 'xua' (phố cổ đèn vàng + thanh ngang cửa) · ngoai: 'pho' | 'pho-xua' | 'cay' | 'troi' (trời sao + trăng) · hatCua, thap, thapX, trang,
//       ghe: {x: 650, y: 570, w: 300, h: 420} | false, mau: {...NEN_MAU.dem}, lat, bien }
// Trả về { ghe: [x, y] (đặt người ngồi ở x = ghe.x, y ≈ ghe.y + 165 với s ≈ 1,05) }
function nenVanPhongDem(t = 0, o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.dem, o.mau || {}), lat = !!o.lat, ys = o.san === undefined ? 560 : o.san;
  return nenLat(lat, () => {
    nenRect(M.tuong, K.X0, K.Y0, K.X1, K.Y1);
    nenRect(M.san, K.X0, ys, K.X1, K.Y1); line([[K.X0, ys], [K.X1, ys]], 2.6, M.sanVach);
    if (o.vung !== false) { const [vx, vy, rx, ry] = o.vung || [640, 330, 520, 330]; ell(vx, vy, rx, ry, M.vung, 0); }
    if (o.cuaSo) { const [wx, wy, ww, wh] = o.cuaSo, ng = o.ngoai || (o.thoi === 'xua' ? 'pho-xua' : 'pho'); rect(wx, wy, ww, wh, '#2f3a4c', 3);
      if (ng === 'pho') clipped(c => c.rect(wx, wy, ww, wh), () => { const rr = rng(23); for (let k = 0; k < 5; k++) { const bw = 60 + rr() * 70, bx = wx + k * ww / 5 - 10, bh = wh * (0.4 + rr() * 0.5); toaXa(bx, wy + wh, bw, bh, '#47536a', '#3c465a', '#38435a', 40 + k); } });
      else clipped(c => c.rect(wx, wy, ww, wh), () => canhNgoaiCua(wx, wy, wx + ww, wy + wh, { kieu: ({ 'dem-xua': 'pho-xua', 'dem-viet-xua': 'pho-viet-xua' })[ng] || ng, dem: true, hat: o.hatCua, s: wh / 420, thap: o.thap, thapX: o.thapX, trang: o.trang }));   // v1.3
      if (o.thoi === 'xua') rect(wx, wy + wh / 2 - 5, ww, 10, '#2a2c30', 2.2);   // v1.3: cửa xưa thêm thanh ngang (ô nhỏ hơn)
      [wx + ww / 3, wx + ww * 2 / 3].forEach(x => rect(x - 6, wy, 12, wh, '#2a2c30', 2.2)); }
    if (o.tranh !== false) {
      frame(1110, 190, 190, 150, (w, h) => { ctx.fillStyle = '#8e9a8a'; ctx.fillRect(-w / 2, -h / 2, w, h); poly([[-w / 2, h / 2], [-20, -10], [20, 20], [w / 2, -30], [w / 2, h / 2]], '#6f7d66', 2); }, 0.02);
      frame(150, 170, 150, 190, (w, h) => { ctx.fillStyle = '#e6ddc4'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 4; i++) line([[-w / 2 + 16, -40 + i * 26], [w / 2 - 16, -40 + i * 26]], 1.6, '#8a8272'); }, -0.02);
    }
    const g = o.ghe === false ? null : Object.assign({ x: 650, y: 570, w: 300, h: 420 }, o.ghe || {});
    if (g) { shp(c => rrect(c, g.x - g.w / 2, g.y - g.h, g.w, g.h, 80), M.ghe[0], 3); shp(c => rrect(c, g.x - g.w / 2 + 24, g.y - g.h + 26, 64, g.h - 60, 32), M.ghe[1], 0); }
    return { ghe: g ? [nenX(lat, g.x), g.y] : null };
  });
}
// bàn đêm 3 mặt + đèn bàn + nón sáng (S17). o = { dx: 0, dy: 0 (dời cả bàn), den: true, denX: 1020, coc: [x, y] | false, mau: [mặt, trước, hông, vân], nonSang: 0.13, lat }
function banDem(t = 0, o = {}) {
  const M = o.mau || NEN_MAU.dem.ban, dx = o.dx || 0, dy = o.dy || 0;
  nenLat(!!o.lat, () => at(dx, dy, 0, 1, () => {
    poly([[150, 500], [1000, 430], [1220, 520], [360, 640]], M[0], 3);
    poly([[360, 640], [1220, 520], [1220, 740], [360, 900]], M[1], 3);
    poly([[150, 500], [360, 640], [360, 900], [150, 740]], M[2], 3);
    line([[380, 660], [1200, 545]], 2, M[3]);
    if (o.den !== false) { const lx = (o.denX || 1020) - 1020;
      at(lx, 0, 0, 1, () => {
        cone(905, 300, 56, 300, 230, o.nonSang === undefined ? 0.13 : o.nonSang);
        poly([[970, 508], [1070, 508], [1058, 488], [982, 488]], '#6f7378', 3);
        line([[1020, 490], [990, 330], [940, 270]], 7, OL); line([[1020, 490], [990, 330], [940, 270]], 3.5, '#80858b');
        ell(990, 330, 9, 9, '#6f7378', 2.4);
        poly([[960, 236], [866, 272], [880, 304], [974, 268]], '#6f7378', 3);
        ell(905, 292, 26, 11, '#f1d27a', 2.4, -0.38);
      }); }
    if (o.coc !== false) { const [cx, cy] = o.coc || [250, 560]; mug(cx, cy, '#e9e6dd', 1.1); }
  }));
}

// =====================================================================
// 5) SÂN KHẤU: tường trầm, rèm 2 bên, màn màu có vòng logo chung, băng rôn, nón đèn ấm, sàn gỗ (S19 · khung 1GowFT 603.5)
//    + khanGia(): đám đông xám nhìn từ sau (có mảng tóc), tuỳ chọn 2 người tiền cảnh có mặt — vẽ SAU người trên sân khấu
//    + bucNoi(): bục phát biểu 3/4
// =====================================================================
// o = { man: [x, y, w, h] | false (màn xanh có vòng logo, mặc định [900, 110, 380, 330]), bangRon: {x: 272, y: 126, w: 288, chu: ['', '']} | false,
//       den: [x, 0.16] | false (nón đèn rọi người nói), rem: [[x0, x1], ...] | false, san: 540 (mép sân khấu), mau: {...NEN_MAU.sanKhau}, lat, bien }
// Trả về { san, den: x (chỗ đứng sáng nhất) }. Người nói: s ≈ 0,6, chân ở y ≈ san + 50 (chân khuất sau bục / mép sân khấu)
function nenSanKhau(t = 0, o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.sanKhau, o.mau || {}), lat = !!o.lat, ys = o.san === undefined ? 540 : o.san;
  return nenLat(lat, () => {
    nenRect(M.tuong, K.X0, K.Y0, K.X1, K.Y1);
    rect(K.X0 - 10, K.Y0 - 10, K.X1 - K.X0 + 20, 100 - K.Y0 + 10, M.diem, 3);
    if (o.man !== false) { const [mx, my, mw, mh] = o.man || [900, 110, 380, 330];
      rect(mx, my, mw, mh, M.man, 3); const lx = mx + 120, ly = my + mh - 90;
      ell(lx, ly, 56, 56, M.vang, 3); ell(lx, ly, 36, 36, M.man, 2.4); for (let k = 0; k < 3; k++) rect(lx + 80, ly - 30 + k * 30, 200 - k * 50, 14, '#e9e4d6', 0); }
    const dn = o.den === false ? null : (o.den || [700, 0.16]);
    if (dn) cone(dn[0], -40 + Math.min(0, K.Y0 + 40), 120, 420, 520 - Math.min(0, K.Y0 + 40), dn[1]);
    (o.rem === false ? [] : (o.rem || [[150, 272], [1270, K.X1 + 10]])).forEach(([x0, x1]) => { rect(x0, 96, x1 - x0, ys + 16 - 96, M.rem, 3); for (let x = x0 + 26; x < x1 - 10; x += 34) shp(c => { c.moveTo(x, 100); c.quadraticCurveTo(x + 8, 330, x - 2, ys + 12); }, null, 2, M.remNep); });
    if (o.bangRon !== false) { const b = Object.assign({ x: 272, y: 126, w: 288, chu: ['', ''] }, o.bangRon || {}), h = 110;
      [b.x + b.w * 0.17, b.x + b.w * 0.83].forEach(x => line([[x, K.Y0 - 10], [x, b.y + 2]], 2.4));
      shp(c => { c.moveTo(b.x, b.y); c.lineTo(b.x + b.w, b.y); c.lineTo(b.x + b.w, b.y + h); c.quadraticCurveTo(b.x + b.w / 2, b.y + h - 10, b.x, b.y + h); c.closePath(); }, M.bangRon, 3);
      rect(b.x, b.y, b.w, 16, M.soc1, 2.4); rect(b.x, b.y + 92, b.w, 10, M.soc2, 0);
      const ch = b.chu || [];
      [0, 1].forEach(i => { const yy = b.y + 36 + i * 44; if (ch[i]) label(ch[i], b.x + b.w / 2, yy, 40, '#2a2420', 'center', 1.0); else rect(b.x + b.w * (0.2 + i * 0.08), yy - 7, b.w * (0.6 - i * 0.16), 14, '#d6d1c4', 0); }); }   // chưa có chữ: vạch xám thay chữ (như màn)
    nenRect(M.san, K.X0, ys, K.X1, ys + 60); line([[K.X0, ys], [K.X1, ys]], 3);
    nenRect(M.bucTruoc, K.X0, ys + 60, K.X1, K.Y1); line([[K.X0, ys + 60], [K.X1, ys + 60]], 3);
    for (let x = K.X0 + 60; x < K.X1; x += 320) line([[x, ys + 8], [x + 40, ys + 52]], 1.6, M.sanVach);
    return { san: ys, den: dn ? nenX(lat, dn[0]) : 640 };
  });
}
// người xem nhìn từ sau (S19 · AKrjI9 39.0–42.5): vai trứng + đầu tròn có mảng tóc đậm, xám không mặt. k = số thứ tự (đổi tông)
function nguoiXemSau(x, y, s, k = 0) {
  const rr = rng(k * 31 + 7), body = ['#8a8a8a', '#9a9a9a', '#808080', '#939393'][k % 4], head = ['#b3b3b3', '#aaaaaa', '#bbbbbb'][k % 3], hair = ['#666666', '#707070', '#5e5e5e'][k % 3];
  const tilt = (rr() - 0.5) * 0.16, lw = 3.6 / Math.sqrt(s);
  at(x, y, 0, s, () => {
    shp(c => { c.moveTo(-104, 40); c.bezierCurveTo(-118, -150, -60, -232, 0, -232); c.bezierCurveTo(60, -232, 118, -150, 104, 40); c.closePath(); }, body, lw);
    shp(c => { c.moveTo(-22, -228); c.quadraticCurveTo(0, -214, 22, -228); }, null, lw * 0.7);
    at(0, -282, tilt, 1, () => {
      const r = 66;
      clipped(c => c.arc(0, 0, r, 0, 7), () => { ctx.fillStyle = head; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(-r - 4, 0.3 * r); ctx.bezierCurveTo(-0.5 * r, 0.42 * r, 0.5 * r, 0.42 * r, r + 4, 0.3 * r); ctx.lineTo(r + 4, -r - 4); ctx.lineTo(-r - 4, -r - 4); ctx.closePath(); ctx.fill(); });
      shp(c => c.arc(0, 0, r, 0, 7), null, lw);
      shp(c => { c.moveTo(-r * 0.98, 0.3 * r); c.bezierCurveTo(-0.5 * r, 0.42 * r, 0.5 * r, 0.42 * r, r * 0.98, 0.3 * r); }, null, lw * 0.7);
    });
  });
}
// đám khán giả: o = { hang: [[y, s], ...] (mặc định 2 hàng 720/0,71 và 802/0,93), buoc: 200 (khoảng cách người), chua: [x0, x1] (khoảng trống giữa, vd lối đi) | null,
//                     coMat: false (2 người tiền cảnh CÓ MẶT bị mép cắt, quay 3/4 nhìn lên), nhun: 0 (độ nhún đầu theo t), lat, bien }
function khanGia(t = 0, o = {}) {
  const K = nenKhung(o.bien), hang = o.hang || [[720, 0.71], [802, 0.93]], buoc = o.buoc || 200;
  nenLat(!!o.lat, () => {
    hang.forEach(([y, s], hi) => { let k = hi * 11;
      for (let x = K.X0 + 60 + (hi % 2) * buoc / 2; x < K.X1; x += buoc) { if (o.chua && x > o.chua[0] && x < o.chua[1]) { k++; continue; }
        const bob = o.nhun ? Math.sin(t * 2 + k) * o.nhun : 0; nguoiXemSau(x + ((k * 37) % 40) - 20, y + ((k * 13) % 8) + bob, s, k); k++; } });
    if (o.coMat) {
      drawChar({ x: 210, y: 1160, s: 1.5, facing: 1, look: 0.75, legs: false, shadow: false, skinC: SKIN.white, hair: '#262626', hairHi: '#363636', hairStyle: 'short', cloth: CLOTH.white, outfit: 'shirt', mouth: 'line', eyes: 'open', arms: [] });
      drawChar({ x: 1240, y: 1170, s: 1.55, facing: -1, look: 0.75, legs: false, shadow: false, skinC: SKIN.peach, hair: '#6b4a32', hairHi: '#7d5a40', hairStyle: 'part', cloth: CLOTH.black, outfit: 'suit', tie: '#3f5f9a', mouth: 'smile', eyes: 'open', arms: [] });
    }
  });
}
// bục phát biểu 3/4 (S19): gốc = giữa mép dưới mặt trước. mic: true thêm cần micro chĩa về người đứng sau (bên trái bục)
function bucNoi(x, y, s = 1, mic = true, mau = NEN_MAU.sanKhau.buc) {
  at(x, y, 0, s, () => {
    const PV = [38, -12], X = -742, Y = -600;
    at(X, Y, 0, 1, () => {
      if (mic) { shp(c => { c.moveTo(706, 432); c.quadraticCurveTo(700, 380, 716, 340); }, null, 3); ell(718, 336, 8, 10, '#2b2c30', 2.4, 0.3); }
      poly([[820, 446], [820 + PV[0], 446 + PV[1]], [806 + PV[0], 600 + PV[1]], [806, 600]], mau[1], 3);
      poly([[664, 446], [820, 446], [806, 600], [678, 600]], mau[0], 3);
      poly([[650, 436], [834, 436], [834 + PV[0], 436 + PV[1]], [650 + PV[0], 436 + PV[1]]], mau[2], 3);
      poly([[650, 436], [834, 436], [834, 448], [650, 448]], mau[3], 2.6);
      poly([[834, 436], [834 + PV[0], 436 + PV[1]], [834 + PV[0], 448 + PV[1]], [834, 448]], mau[4], 2.6);
    });
  });
}

// =====================================================================
// v1.2 — NGOÀI TRỜI DÀY: đồng cỏ / mùa đông tuyết / bến cảng (dày như tsZIyy 24.5: cây tán 2 tông, đồi nhiều lớp, mảng tối ở góc + tiền cảnh)
// =====================================================================
// --- đồ cảnh ngoài trời ---
// đường đỉnh đồi mềm qua các điểm (đi qua trung điểm bằng cong bậc 2)
function nenDuongDoi(c, pts) { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); const L = pts[pts.length - 1]; c.lineTo(L[0], L[1]); }
// 1 lớp đồi: tô từ đường đỉnh xuống tới y = day (mặc định đáy biên), lw > 0 thì viền đen đường đỉnh
function nenDoi(pts, mau, lw = 0, day = null) {
  const yb = day === null ? nenKhung().Y1 + 10 : day, a = pts[0], b = pts[pts.length - 1];
  ctx.fillStyle = mau; ctx.beginPath(); nenDuongDoi(ctx, pts); ctx.lineTo(b[0], yb); ctx.lineTo(a[0], yb); ctx.closePath(); ctx.fill();
  if (lw) shp(c => nenDuongDoi(c, pts), null, lw);
}
// điểm đồi lượn từ x0 tới x1 quanh y (biên độ a lên trên, bước ~buoc), r = rng
function nenSongDoi(x0, x1, y, a, buoc, r) { const pts = []; for (let x = x0 - buoc; x <= x1 + buoc * 2; x += buoc * (0.7 + r() * 0.6)) pts.push([x, y - r() * a]); return pts; }
// dãy núi răng cưa, tuỳ chọn sườn phải tối + mũ tuyết 2 tông. o = { cao, thap, rong, mau, toi, tuyet, tuyetToi, phan (0..1 phần mũ tuyết), moiDinh, lw }
function nenNui2(K, yDay, r, o) {
  const pts = [], peaks = []; let x = K.X0 - 80, prev = [x, yDay - o.thap * (0.4 + r() * 0.6)]; pts.push(prev);
  while (x < K.X1 + 80) { const w = o.rong * (0.7 + r() * 0.6), p = [x + w * (0.35 + r() * 0.3), yDay - o.cao * (0.6 + r() * 0.4)], v = [x + w, yDay - o.thap * (0.2 + r() * 0.8)];
    peaks.push([prev, p, v]); pts.push(p, v); prev = v; x += w; }
  poly([...pts, [x + 10, yDay + 6], [K.X0 - 90, yDay + 6]], o.mau, o.lw || 0);
  peaks.forEach(([a, p, b], i) => {
    if (o.toi) poly([p, b, [b[0], yDay + 6], [lerp(p[0], b[0], 0.3), yDay + 6]], o.toi, 0);
    if (!o.tuyet || !(o.moiDinh || i % 2 === 0 || p[1] < yDay - o.cao * 0.85)) return;
    const f = o.phan || 0.38, h = yDay - p[1], L = [lerp(p[0], a[0], f), lerp(p[1], a[1], f)], R = [lerp(p[0], b[0], f), lerp(p[1], b[1], f)], zz = [R];
    for (let k = 1; k <= 3; k++) { const u = k / 4; zz.push([lerp(R[0], L[0], u), lerp(R[1], L[1], u) + (k % 2 ? 0.14 : -0.05) * h]); }
    zz.push(L); poly([p, ...zz], o.tuyet, o.lwTuyet || 0);
    if (o.tuyetToi) poly([p, R, zz[1], [lerp(p[0], zz[2][0], 0.55), lerp(p[1], zz[2][1], 0.55)]], o.tuyetToi, 0);
  });
}
// cây thông 4 tầng hai tông (tối nửa phải), tuỳ chọn mũ tuyết kem. Gốc ở (x, y), cao ~330 khi s = 1
function cayThong(x, y, s = 1, mau = NEN_MAU.ngoaiTuyet.thong, tuyet = null) {
  at(x, y, 0, s, () => {
    rect(-12, -34, 24, 38, '#4e3a2a', 2.6);
    [[-20, 118, 130], [-95, 98, 120], [-165, 78, 110], [-225, 56, 100]].forEach(([by, hw, h]) => {
      const top = by - h, P = [[0, top], [hw * 0.62, top + h * 0.55], [hw * 0.42, top + h * 0.55], [hw, by], [hw * 0.35, by - 8], [0, by + 4], [-hw * 0.35, by - 8], [-hw, by], [-hw * 0.42, top + h * 0.55], [-hw * 0.62, top + h * 0.55]];
      const pth = c => { c.moveTo(P[0][0], P[0][1]); P.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); };
      shp(pth, mau[0], 0);
      clipped(pth, () => poly([[0, top], [hw * 1.4, by + 20], [hw * 0.08, by + 20]], mau[1], 0));
      shp(pth, null, 3);
      if (tuyet) { poly([[0, top], [hw * 0.36, top + h * 0.33], [hw * 0.18, top + h * 0.3], [hw * 0.04, top + h * 0.4], [-hw * 0.16, top + h * 0.3], [-hw * 0.34, top + h * 0.36]], tuyet, 2);
        poly([[-hw * 0.62, top + h * 0.55], [-hw * 0.42, top + h * 0.55], [-hw * 0.52, top + h * 0.63], [-hw * 0.78, top + h * 0.68]], tuyet, 1.8); }
    });
  });
}
// tảng đá 2 mặt (mặt phải tối), tuỳ chọn mũ tuyết. Gốc giữa chân đá
function tangDa(x, y, s = 1, mau = NEN_MAU.ngoaiCo.da, tuyet = null) {
  at(x, y, 0, s, () => {
    const P = [[-76, 0], [-66, -40], [-24, -66], [30, -58], [68, -24], [76, 0]];
    poly(P, mau[0], 3); poly([[30, -58], [68, -24], [76, 0], [16, 0], [8, -32]], mau[1], 0); poly(P, null, 3);
    if (tuyet) poly([[-62, -42], [-24, -68], [30, -60], [50, -44], [20, -46], [0, -38], [-30, -46], [-48, -34]], tuyet, 2.2);
  });
}
// nhà gỗ 3/4 (đầu hồi trước + tường hông lùi về phải), cửa sổ đèn vàng, ống khói có khói bay theo t.
// n = { den: true, khoi: true, tuyet: true (mái phủ tuyết), go: [3 màu] }. Gốc = giữa chân tường trước. Trả chân cửa [x, y]
function nhaGo(x, y, s = 1, t = 0, n = {}, M = NEN_MAU.ngoaiTuyet) {
  const go = n.go || M.go, tuyet = n.tuyet === false ? null : M.tuyet, den = n.den === false ? '#3b3a38' : M.den;
  at(x, y, 0, s, () => {
    soft(70, 6, 270, 24);
    if (n.den !== false) { ctx.fillStyle = 'rgba(242,207,106,0.22)'; [[-104, -52], [54, 106]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, 4); ctx.lineTo(b, 4); ctx.lineTo(b + 26, 64); ctx.lineTo(a - 22, 64); ctx.fill(); }); }
    poly([[130, 0], [130, -130], [290, -172], [290, -42]], go[1], 3);
    for (let i = 1; i < 6; i++) line([[130, -i * 22], [290, -42 - i * 22]], 1.8, go[2]);
    poly([[180, -62], [240, -78], [240, -120], [180, -104]], den, 2.4); line([[210, -70], [210, -112]], 2);
    poly([[-130, 0], [130, 0], [130, -130], [0, -222], [-130, -130]], go[0], 3);
    for (let i = 1; i < 10; i++) { const yy = -i * 22, hw = yy > -130 ? 130 : 130 * (222 + yy) / 92; if (hw > 8) line([[-hw + 3, yy], [hw - 3, yy]], 1.8, go[2]); }
    rect(-30, -96, 60, 96, '#5a3a2a', 2.6); ell(18, -48, 3, 3, OL);
    [[-104, -100], [54, -100]].forEach(([wx, wy]) => { rect(wx, wy, 52, 46, den, 2.6); line([[wx + 26, wy], [wx + 26, wy + 46]], 2); line([[wx, wy + 23], [wx + 52, wy + 23]], 2); });
    rect(-58, -170, 116, 22, go[1], 2.4);
    poly([[214, -206], [244, -214], [244, -264], [214, -256]], '#7d7068', 2.6);
    poly([[0, -232], [160, -274], [314, -160], [152, -118]], tuyet || M.mai, 3);
    if (tuyet) poly([[152, -118], [314, -160], [314, -148], [152, -106]], M.tuyetToi, 2.4);
    poly([[-156, -112], [0, -240], [0, -224], [-140, -114]], tuyet || go[2], 2.6);
    poly([[206, -258], [252, -270], [252, -280], [206, -268]], tuyet || '#6a5f58', 2.4);
    if (n.khoi !== false) for (let i = 0; i < 5; i++) { const ph = (t * 0.32 + i / 5) % 1, r0 = 12 + ph * 30;
      ctx.save(); ctx.globalAlpha = Math.min(1, 1.5 * (1 - ph)); ell(232 + ph * 70 + Math.sin(t * 1.4 + i) * 8, -286 - ph * 190, r0, r0 * 0.82, M.khoi, 0); ctx.restore(); }
  });
  return [x, y];
}
// cờ bay theo t trên cột (vật ấm làm điểm nhấn). Gốc cột ở (x, y)
function coBay(x, y, h = 160, t = 0, mau = '#c4423b') {
  line([[x, y], [x, y - h]], 4, '#4a3a2c'); ell(x, y - h - 5, 5, 5, '#d9b052', 2);
  const top = [], bot = []; for (let k = 0; k <= 6; k++) { const u = k / 6, w = Math.sin(t * 5 - u * 4) * 7 * u; top.push([x + u * 84, y - h + 6 + w]); bot.push([x + u * 84, y - h + 58 + w * 1.2]); }
  poly([...top, ...bot.reverse()], mau, 2.6);
}
// tuyết rơi theo t (bông tròn kem, không viền). n bông, hat = số gieo
function tuyetRoi(t, n = 70, hat = 5, mau = '#f6f1e6') {
  const K = nenKhung(), r = rng(hat); ctx.fillStyle = mau;
  for (let i = 0; i < n; i++) { const x0 = r(), ph = (r() + t * (0.06 + r() * 0.05)) % 1, rr = 1.8 + r() * 2.6;
    const x = lerp(K.X0, K.X1, x0) + Math.sin(t * 1.3 + i) * 12, y = lerp(K.Y0, K.Y1, ph); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill(); }
}
// tàu buồm nhìn ngang (bến cảng; trên bản đồ dùng cỡ nhỏ). dir = 1 mũi tàu bên phải. Gốc = giữa đáy thân (mặt nước)
function tauBuom(x, y, s = 1, dir = 1, t = 0, mau = NEN_MAU.benCang.tau) {
  at(x, y, Math.sin(t * 1.8) * 0.015, s, () => { ctx.save(); ctx.scale(dir, 1);
    line([[-50, -50], [-50, -262]], 5, '#4a3a2c'); line([[56, -50], [56, -232]], 5, '#4a3a2c');
    const buom = (cx, y0, y1, w) => shp(c => { c.moveTo(cx - w, y0); c.lineTo(cx + w, y0); c.quadraticCurveTo(cx + w + 12, (y0 + y1) / 2, cx + w - 4, y1); c.lineTo(cx - w + 4, y1); c.quadraticCurveTo(cx - w + 12, (y0 + y1) / 2, cx - w, y0); c.closePath(); }, mau[2], 2.6);
    shp(c => { c.moveTo(108, -214); c.lineTo(206, -66); c.lineTo(112, -70); c.closePath(); }, mau[2], 2.4);
    buom(-50, -250, -176, 52); buom(-50, -170, -84, 66); buom(56, -222, -156, 44); buom(56, -150, -80, 56);
    poly([[-50, -262], [-50, -248], [-20, -255]], '#c4423b', 1.8);
    shp(c => { c.moveTo(-200, -64); c.lineTo(214, -64); c.lineTo(176, 0); c.quadraticCurveTo(0, 12, -170, 0); c.closePath(); }, mau[0], 3);
    shp(c => { c.moveTo(-196, -48); c.lineTo(206, -48); c.lineTo(200, -38); c.lineTo(-192, -38); c.closePath(); }, mau[1], 2);
    for (let i = 0; i < 6; i++) ell(-130 + i * 52, -22, 6, 6, '#232a33', 1.6);
    ctx.restore(); });
}

// =====================================================================
// 6) NGOÀI TRỜI ĐỒNG CỎ / ĐỒI / RỪNG NGÀY (khung tsZIyy 24.5)
// =====================================================================
// o = { chan: 380 (chân núi xa), hat: số gieo, nui: true, may: true, mayTroi: 5 (px/giây), rung: true | [x0, x1] (dải rừng xa),
//       cay: [[x, y, s, 'to'|'tron'|'thong'], ...] (cây giữa cảnh), bui: [[x, y, s], ...], da: [[x, y, s], ...],
//       loi: 'dat' | false (lối đất từ xa ra), loiX: 640 (chỗ lối bắt đầu ở xa),
//       toiMep: true (cây to + bụi tối ở 2 mép và 2 góc dưới — viền tối hơn giữa), mau, lat, bien }
// Trả về { chan, diem: [x, y] (chỗ đứng giữa cảnh, chân người, s ≈ 0,5–0,7) }
function nenNgoaiTroiCo(t = 0, o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.ngoaiCo, o.mau || {}), C = o.chan === undefined ? 330 : o.chan, lat = !!o.lat, r = rng(o.hat || 11);
  return nenLat(lat, () => {
    nenRect(M.troi, K.X0, K.Y0, K.X1, C + 60);
    if (o.may !== false) { const sp = o.mayTroi === undefined ? 5 : o.mayTroi; for (let i = 0; i < 4; i++) mayTrang(lerp(K.X0 + 200, K.X1 - 200, (i + r() * 0.6) / 4) + sp * t, 30 + r() * 80, 0.9 + r() * 0.7, M.may); }
    if (o.nui !== false) { nenNui2(K, C - 6, r, { cao: 190, thap: 90, rong: 380, mau: M.nuiXa }); nenNui2(K, C + 12, r, { cao: 120, thap: 50, rong: 300, mau: M.nui }); }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 4, 44, 240, r), M.doiXa, 0);
    if (o.rung !== false) { const [a, b] = Array.isArray(o.rung) ? o.rung : [K.X0, K.X1], cs = []; for (let x = a; x < b; x += 50 + r() * 24) cs.push([x, C + 30 - r() * 30, 30 + r() * 22]); if (cs.length) cumLa(cs, M.rung[0], M.rung[1], 2); }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 60, 40, 300, r), M.coSang, 2.4);
    const doiGiua = nenSongDoi(K.X0, K.X1, C + 160, 70, 300, r);
    // bóng cây / bụi trên cỏ sáng (mảng tối mép cứng như khung nguồn)
    [[300, C + 96, 120], [1000, C + 92, 140]].forEach(([x, y, w]) => ell(x, y, w, 16, M.coGiua, 0));
    (o.bui || [[250, C + 76, 0.7], [1010, C + 70, 0.8], [560, C + 66, 0.5], [760, C + 72, 0.45]]).forEach(([x, y, s]) => bui(x, y, s, M.bui));
    (o.cay || [[1100, C + 90, 0.55, 'tron'], [380, C + 80, 0.45, 'tron'], [880, C + 70, 0.38, 'tron']]).forEach(([x, y, s, k]) => k === 'tron' ? cayTron(x, y, s, M.cay) : k === 'thong' ? cayThong(x, y, s, NEN_MAU.ngoaiTuyet.thong) : cayTo(x, y, s, M.cay));
    nenDoi(doiGiua, M.coGiua, 2.2);
    nenDoi(nenSongDoi(K.X0, K.X1, C + 290, 64, 340, r), M.coTruoc, 2.2);
    if (o.loi === 'dat') { const lx = o.loiX === undefined ? 640 : o.loiX, ly = C + 64, bot = K.Y1;
      shp(c => { c.moveTo(lx - 22, ly); c.bezierCurveTo(lx - 70, ly + 70, lx + 60, ly + 140, lx - 60, ly + 230); c.quadraticCurveTo(lx - 180, bot - 140, lx - 300, bot); c.lineTo(lx + 240, bot); c.quadraticCurveTo(lx + 120, bot - 180, lx + 140, ly + 210); c.bezierCurveTo(lx + 180, ly + 130, lx + 30, ly + 60, lx + 22, ly); c.closePath(); }, M.loi, 2.6);
      [[-10, 120], [70, 210], [-110, 290], [40, 330]].forEach(([ox, oy]) => line([[lx + ox, ly + oy], [lx + ox + 36, ly + oy - 6]], 2, M.loiVach)); }
    (o.da || [[930, C + 270, 0.6]]).forEach(([x, y, s]) => tangDa(x, y, s, M.da));
    for (let i = 0; i < 12; i++) { const x = lerp(K.X0 + 200, K.X1 - 200, r()), y = C + 100 + r() * (K.Y1 - C - 160); line([[x, y], [x - 4, y - 10]], 2, M.co); line([[x + 6, y], [x + 8, y - 12]], 2, M.co); }
    if (o.toiMep !== false) {
      ell(150, C + 352, 240, 30, M.toi[0], 0); ell(1180, C + 330, 230, 28, M.toi[0], 0);   // bóng cây to trên cỏ
      cayTo(50, C + 360, 1.55, M.cay); cayTo(1255, C + 340, 1.4, M.cay);
      cumLa([[K.X0 + 60, K.Y1 - 170, 190], [40, 700, 140], [210, 770, 120], [-80, 540, 140], [330, 820, 110]], M.toi[0], M.toi[1], 3);
      cumLa([[K.X1 - 60, K.Y1 - 160, 190], [1250, 680, 140], [1070, 780, 120], [1370, 540, 140], [950, 830, 110]], M.toi[0], M.toi[1], 3);
      bui(360, 770, 1.3, M.bui); bui(930, 780, 1.2, M.bui);
    }
    return { chan: C, diem: [nenX(lat, 640), C + 270] };
  });
}

// =====================================================================
// 7) NGOÀI TRỜI MÙA ĐÔNG TUYẾT (bố cục dày theo tsZIyy 24.5; tuyết kem hơi ấm, trời xanh nhạt, thông tối ở mép, vật ấm làm điểm nhấn)
// =====================================================================
// o = { chan: 390, hat, nui: true, may: true, rung: true | [x0, x1] (dải thông xa), thong: [[x, y, s], ...] (thông giữa cảnh),
//       nha: {x: 870, base: chan + 120, s: 0.72, den: true, khoi: true} | false (nhà gỗ đèn vàng + khói),
//       co: {x, y, h, mau} | false (cờ đỏ bay), da: [[x, y, s], ...], tuyetRoi: false | số bông,
//       rao: [x0, x1] | false (hàng rào gỗ giữa cảnh, mặc định [360, 700]), loi: true (vệt lối tuyết lún từ cửa nhà ra), toiMep: true (thông tối to + đá ở 2 mép), mau, lat, bien }
// Trả về { chan, diem: [x, y] (chỗ đứng, s ≈ 0,5–0,7), cua: [x, y] (chân cửa nhà gỗ) | null }. Cảnh tuyết nên đặt shot.vig = 0.2 (góc tối hơn, đỡ chói)
function nenNgoaiTroiTuyet(t = 0, o = {}) {
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.ngoaiTuyet, o.mau || {}), C = o.chan === undefined ? 360 : o.chan, lat = !!o.lat, r = rng(o.hat || 23);
  return nenLat(lat, () => {
    nenRect(M.troi, K.X0, K.Y0, K.X1, C + 60);
    if (o.may !== false) for (let i = 0; i < 3; i++) mayTrang(lerp(K.X0 + 240, K.X1 - 240, (i + r() * 0.6) / 3) + 4 * t, 30 + r() * 70, 0.9 + r() * 0.6, M.may);
    if (o.nui !== false) { nenNui2(K, C - 4, r, { cao: 240, thap: 110, rong: 420, mau: M.nuiXa, toi: M.nuiXaToi, tuyet: M.tuyetNui, tuyetToi: M.tuyetNuiToi, phan: 0.46, moiDinh: true });
      nenNui2(K, C + 16, r, { cao: 150, thap: 60, rong: 320, mau: M.nui, toi: M.nuiToi, tuyet: M.tuyetNui, tuyetToi: M.tuyetNuiToi, phan: 0.36 }); }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 16, 26, 260, r), M.tuyetXa, 0);
    if (o.rung !== false) { const [a, b] = Array.isArray(o.rung) ? o.rung : [K.X0, K.X1]; for (let x = a; x < b; x += 18 + r() * 22) cayThong(x, C + 44 + r() * 12, 0.22 + r() * 0.14, M.thongXa, null); }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 70, 34, 320, r), M.tuyet, 2.4);
    const thong = o.thong || [[290, C + 130, 0.55], [350, C + 146, 0.42], [210, C + 150, 0.4], [1110, C + 120, 0.5], [1170, C + 136, 0.38]];
    thong.forEach(([x, y, s]) => poly([[x - 30 * s, y], [x + 20 * s, y], [x + 260 * s, y + 46 * s], [x + 150 * s, y + 52 * s]], M.tuyetToi, 0));   // bóng thông đổ trên tuyết
    thong.forEach(([x, y, s]) => cayThong(x, y, s, M.thong, M.tuyet));
    let cua = null;
    if (o.nha !== false) { const n = Object.assign({ x: 860, base: C + 130, s: 0.72 }, o.nha || {}); cua = nhaGo(n.x, n.base, n.s, t, n, M);
      if (o.loi !== false) { const [dx, dy] = cua; shp(c => { c.moveTo(dx - 20, dy + 4); c.quadraticCurveTo(dx - 60, dy + 120, dx - 260, K.Y1); c.lineTo(dx - 120, K.Y1); c.quadraticCurveTo(dx + 10, dy + 140, dx + 22, dy + 4); c.closePath(); }, M.tuyetToi, 0);
        [[-40, 60], [-80, 140], [-150, 230], [-60, 110], [-120, 190]].forEach(([ox, oy], i) => ell(dx + ox + (i % 2) * 18, dy + oy, 7 + oy * 0.03, 4 + oy * 0.015, M.tuyetVach, 0)); } }
    if (o.rao !== false) { const [x0, x1] = o.rao || [360, 700], y0 = C + 176, go = M.go;
      line([[x0 - 10, y0 - 30], [x1 + 10, y0 - 34]], 7, OL); line([[x0 - 10, y0 - 30], [x1 + 10, y0 - 34]], 4, go[0]); line([[x0 - 10, y0 - 58], [x1 + 10, y0 - 62]], 7, OL); line([[x0 - 10, y0 - 58], [x1 + 10, y0 - 62]], 4, go[0]);
      for (let x = x0; x <= x1; x += 68) { const yy = y0 - (x - x0) * 4 / (x1 - x0); rect(x - 6, yy - 80, 12, 82, go[1], 2.2); ell(x, yy - 82, 9, 4, M.tuyet, 1.6); }
      poly([[x0 - 20, y0 + 2], [x1 + 20, y0 - 2], [x1 + 160, y0 + 22], [x0 + 120, y0 + 26]], M.tuyetToi, 0); }
    if (o.co) { const c0 = Object.assign({ x: cua ? cua[0] - 200 : 600, y: C + 140, h: 170 }, o.co); coBay(c0.x, c0.y, c0.h, t, c0.mau || M.co); }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 230, 50, 400, r), M.tuyetToi, 2.4);
    nenDoi(nenSongDoi(K.X0, K.X1, C + 318, 40, 420, r), M.tuyetSau, 2.2);
    if (o.toiMep !== false) poly([[1260, C + 262], [1300, C + 292], [560, C + 380], [470, C + 352]], M.tuyetSau, 0);   // bóng thông mép phải đổ chéo qua tiền cảnh
    for (let i = 0; i < 8; i++) { const x = lerp(K.X0 + 200, K.X1 - 200, r()), y = C + 110 + r() * (K.Y1 - C - 170); shp(c => { c.moveTo(x - 40, y); c.quadraticCurveTo(x, y - 8, x + 40, y); }, null, 1.8, M.tuyetVach); }
    (o.da || [[180, C + 300, 0.7], [1080, C + 296, 0.6]]).forEach(([x, y, s]) => tangDa(x, y, s, M.da, M.tuyet));
    if (o.toiMep !== false) {
      cayThong(-90, C + 320, 1.8, M.thong, M.tuyet); cayThong(15, C + 390, 2.1, M.thong, M.tuyet); cayThong(1380, C + 300, 1.7, M.thong, M.tuyet); cayThong(1270, C + 380, 2.05, M.thong, M.tuyet);
      tangDa(300, 760, 1.6, M.da, M.tuyet); tangDa(1010, 770, 1.5, M.da, M.tuyet);
    }
    if (o.tuyetRoi) tuyetRoi(t, o.tuyetRoi === true ? 70 : o.tuyetRoi, o.hat || 5);
    return { chan: C, diem: [nenX(lat, 560), C + 270], cua: cua ? [nenX(lat, cua[0]), cua[1]] : null };
  });
}

// =====================================================================
// 8) BẾN CẢNG: nước xanh ngọc dải sóng viền đen (1GowFT 374.0), bờ xa, cầu gỗ chéo ra nước, tàu buồm neo, thùng tối ở góc
// =====================================================================
// o = { chan: 270 (mép nước xa), hat, nui: true, may: true, tau: {x: 1050, y: chan + 160, s: 0.95, dir: -1} | false,
//       cau: true | false (cầu gỗ), phoXa: true (nhà nhỏ đèn vàng trên bờ xa), thung: true (thùng + cọc + đá + cột đèn tối ở 2 mép trước), laTreo: true (tán lá tối thò vào góc trên trái), mau, lat, bien }
// Trả về { chan, cau: [x, y] (chỗ đứng trên cầu, s ≈ 0,6–0,8), tau: [x, y] | null }
function nenBenCang(t = 0, o = {}) {
  if (o.thoi === 'chieu' || o.thoi === 'dem') return nenBenThoi(t, o);   // v1.4: bến / sông chiều tà hoặc đêm (không ghi thoi = hình cũ y nguyên)
  const K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.benCang, o.mau || {}), C = o.chan === undefined ? 270 : o.chan, lat = !!o.lat, r = rng(o.hat || 31);
  return nenLat(lat, () => {
    nenRect(M.troi, K.X0, K.Y0, K.X1, C + 20);
    if (o.may !== false) for (let i = 0; i < 4; i++) mayTrang(lerp(K.X0 + 200, K.X1 - 200, (i + r() * 0.6) / 4) + 5 * t, 40 + r() * 80, 0.9 + r() * 0.6);
    if (o.nui !== false) nenNui2(K, C - 6, r, { cao: 170, thap: 70, rong: 380, mau: M.nui });
    nenDoi(nenSongDoi(K.X0, K.X1, C - 4, 44, 260, r), M.doiXa, 2, C + 14);
    if (o.phoXa !== false) { const rr = rng(o.hat || 31); for (let i = 0; i < 9; i++) { const x = 120 + i * 120 + rr() * 50, w = 34 + rr() * 22, h = 22 + rr() * 16, y = C + 6;
      rect(x, y - h, w, h, ['#d8cdb6', '#c9b79a', '#b9a587'][i % 3], 1.8); poly([[x - 4, y - h], [x + w / 2, y - h - 16], [x + w + 4, y - h]], ['#a8503f', '#7d5a46', '#5f6470'][i % 3], 1.8); rect(x + w * 0.3, y - h * 0.6, 7, 8, '#f2cf6a', 1.2); } }
    nenDoi(nenSongDoi(K.X0, K.X1, C + 6, 20, 200, r), M.doiXaToi, 0, C + 14);
    nenRect(M.nuoc, K.X0, C + 12, K.X1, K.Y1); line([[K.X0, C + 12], [K.X1, C + 12]], 2.6);
    for (let i = 0; i < 6; i++) { const y = C + 44 + i * (i + 2) * 16, a = 3 + i * 1.4, wl = 120 + i * 50, ph = t * (i % 2 ? 0.7 : -0.7) + i;
      const pts = []; for (let x = K.X0; x <= K.X1 + wl; x += wl / 4) pts.push([x, y + Math.sin(x / wl * 6.283 + ph) * a]);
      nenDoi(pts, i >= 4 ? M.nuocSau : i % 2 ? M.nuoc : M.nuocToi, 0, y + 30 + i * 18);
      shp(c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, null, 2);
      for (let x = K.X0 + ((i * 97 + t * 14) % 260); x < K.X1; x += 260) line([[x, y + 10 + i * 2], [x + 60 + i * 8, y + 10 + i * 2]], 1.6, M.nuocSang); }
    let tau = null;
    if (o.tau !== false) { const T = Object.assign({ x: 1050, y: C + 160, s: 0.95, dir: -1 }, o.tau || {}); tauBuom(T.x, T.y + Math.sin(t * 1.6) * 2, T.s, T.dir, t, M.tau);
      nenDoi([[T.x - 260 * T.s, T.y - 4], [T.x - 80, T.y + 4], [T.x + 80, T.y - 4], [T.x + 260 * T.s, T.y + 2]], M.nuocToi, 2, T.y + 16); tau = [T.x, T.y]; }
    let cau = null;
    if (o.cau !== false) { const L0 = [-260, K.Y1 + 10], L1 = [790, C + 116], R0 = [700, K.Y1 + 10], R1 = [930, C + 124];
      const pL = u => [lerp(L0[0], L1[0], u), lerp(L0[1], L1[1], u)], pR = u => [lerp(R0[0], R1[0], u), lerp(R0[1], R1[1], u)];
      for (let k = 0; k < 7; k++) { const u = 1 - Math.pow(k / 7, 1.6), [x, y] = pR(u), w = lerp(26, 8, u); rect(x - w / 2, y, w, lerp(160, 40, u), M.go[2], 2.4); }
      poly([R0, R1, [R1[0], R1[1] + 22], [R0[0], R0[1] + 70]], M.go[1], 3);
      poly([L0, L1, R1, R0], M.go[0], 3);
      for (let k = 1; k < 16; k++) { const u = 1 - Math.pow(1 - k / 16, 1.7); line([pL(u), pR(u)], 1.8, M.go[2]); }
      [0.5, 0.78].forEach(u => { const [x, y] = pR(u), s = lerp(1.2, 0.5, u); at(x - 10 * s, y, 0, s, () => { shp(c => rrect(c, -14, -34, 28, 34, 8), '#3b3a38', 2.4); ell(0, -34, 14, 5, '#55534f', 2); }); });
      const m = pL(0.62), n = pR(0.62); cau = [nenX(lat, lerp(m[0], n[0], 0.55)), lerp(m[1], n[1], 0.55)]; }
    if (o.laTreo !== false) { cumLa([[K.X0 + 40, K.Y0 + 60, 200], [120, -40, 150], [260, 0, 110], [-60, 160, 150], [50, 130, 90]], M.la[0], M.la[1], 3); }
    if (o.thung !== false) {
      [[60, 720, 1.35], [210, 750, 1.15], [110, 600, 1.2]].forEach(([x, y, s]) => at(x, y, 0, s, () => { rect(-70, -110, 140, 110, M.thung[0], 3); poly([[70, -110], [100, -128], [100, -18], [70, 0]], M.thung[1], 3); poly([[-70, -110], [70, -110], [100, -128], [-40, -128]], M.thung[1], 3); line([[-70, -55], [70, -55]], 2.2, M.thung[1]); line([[-70, -110], [70, 0]], 2, M.thung[1]); }));
      [1150, 1230].forEach((x, i) => rect(x, 470 + i * 40, 44, 460, M.go[2], 3)); line([[1172, 520], [1252, 580]], 4, '#c9b48a');
      rect(1262, K.Y0 - 10, 30, K.Y1 - K.Y0, M.go[2], 3); line([[1262, 90], [1180, 90]], 7, M.go[2]); line([[1186, 90], [1186, 118]], 2.4); shp(c => rrect(c, 1170, 118, 32, 44, 6), '#f2cf6a', 2.6); poly([[1164, 118], [1208, 118], [1186, 104]], M.go[2], 2.4);
      [[1120, 760, 1.7], [1240, 720, 1.5]].forEach(([x, y, s]) => tangDa(x, y, s, M.da));
    }
    return { chan: C, cau, tau: tau ? [nenX(lat, tau[0]), tau[1]] : null };
  });
}

// =====================================================================
// 8b) v1.4 — BẾN / SÔNG CHIỀU TÀ HOẶC ĐÊM (eS1zZK 37.5–38.5): trời tím → hồng → cam, mây hồng có dải đáy, hàng cây bờ xa là KHỐI TÁN 2 tông liền nhau
//     (không phải chuỗi chấm tròn), nước có vệt phản chiếu mặt trời / trăng. Ít nét hơn bến ngày (2 đường sóng viền, ván cầu thưa) cho mật độ nét về dải.
//     Gọi qua nenBenCang(t, { thoi: 'chieu' | 'dem', ... }) — cùng tham số bến ngày + `mat` + `hangCay` + `caoCay`.
// =====================================================================
// hàng cây khối tán liền (bờ xa): mép trên lượn nhiều bướu to nhỏ, 1 nét viền ngoài, tông tối mảng dưới phải mép cứng, vài nét cung làm vân.
// Từ x0 tới x1, chân ở yDay. o = { cao: 70, mau: [sáng, tối], hat, van: true (nét cung), lw: 2.4 }
function hangCay(x0, x1, yDay, o = {}) {
  const r = rng(o.hat || 17), cao = o.cao || 70, mau = o.mau || NEN_MAU.benThoi.chieu.cay, lw = o.lw === undefined ? 2.4 : o.lw, bu = [];
  for (let x = x0 - cao; x < x1 + cao;) { const rr = cao * (0.42 + r() * 0.5); bu.push([x, yDay - cao + rr * (0.55 + r() * 0.5), rr]); x += rr * (0.95 + r() * 0.55); }
  const U_ = (c, dx = 0, dy = 0, k = 1, day = true) => { bu.forEach(([x, y, rr]) => { c.moveTo(x + dx * rr + rr * k, y + dy * rr); c.arc(x + dx * rr, y + dy * rr, rr * k, 0, 7); });
    if (day) c.rect(x0 - cao * 2, yDay - cao * 0.45, x1 - x0 + cao * 4, cao * 0.45 + 14); };
  if (lw) shp(c => U_(c), null, lw * 2);
  ctx.fillStyle = mau[0]; ctx.beginPath(); U_(ctx); ctx.fill();
  clipped(c => U_(c), () => { ctx.fillStyle = mau[1]; ctx.beginPath(); U_(ctx, 0.3, 0.55); ctx.fill(); ctx.fillStyle = mau[0]; ctx.beginPath(); U_(ctx, -0.16, -0.2, 0.84, false); ctx.fill(); });
  if (o.van !== false) bu.forEach(([x, y, rr], i) => { if (i % 4) return; shp(c => c.arc(x - rr * 0.1, y + rr * 0.12, rr * 0.4, Math.PI * 1.12, Math.PI * 1.7), null, 1.6, mau[1]); });
}
// mây chiều hồng (eS1zZK 38.5): đáy phẳng, bướu trên, dải tối mỏng ở đáy, 1 nét viền
function mayHong(x, y, s = 1, mau = NEN_MAU.benThoi.chieu.may, day = NEN_MAU.benThoi.chieu.mayDay) {
  at(x, y, 0, s, () => { const P = c => { c.moveTo(-96, 12); c.quadraticCurveTo(-94, -8, -62, -12); c.quadraticCurveTo(-48, -40, -12, -38); c.quadraticCurveTo(16, -52, 42, -30); c.quadraticCurveTo(78, -34, 84, -6); c.quadraticCurveTo(100, 0, 96, 12); c.closePath(); };
    shp(P, mau, 0); clipped(P, () => { ctx.fillStyle = day; ctx.beginPath(); ctx.ellipse(0, 16, 118, 10, 0, 0, 7); ctx.fill(); }); shp(P, null, 2.4); });
}
// o = như nenBenCang + { thoi: 'chieu'|'dem', mat: {x, y, r} | false (mặt trời lặn sau hàng cây / trăng tròn, kèm vệt phản chiếu trên nước),
//       hangCay: true (khối tán bờ xa), caoCay: 74, phoXa: true (5 nhà nhỏ đèn vàng trước hàng cây) }
function nenBenThoi(t = 0, o = {}) {
  const dem = o.thoi === 'dem', K = nenKhung(o.bien), M = Object.assign({}, NEN_MAU.benThoi[dem ? 'dem' : 'chieu'], o.mau || {}), C = o.chan === undefined ? 270 : o.chan, lat = !!o.lat, r = rng(o.hat || 31);
  return nenLat(lat, () => {
    // trời 4 dải chuyển (đỉnh khung → chân trời) + sao nhỏ
    const g = ctx.createLinearGradient(0, 0, 0, C); [0, 0.36, 0.72, 1].forEach((u, i) => g.addColorStop(u, M.troi[i])); ctx.fillStyle = g; ctx.fillRect(K.X0, K.Y0, K.X1 - K.X0, C + 20 - K.Y0);
    for (let i = 0; i < (dem ? 46 : 14); i++) ell(lerp(K.X0, K.X1, r()), lerp(K.Y0, C * (dem ? 0.7 : 0.4), r()), 1.5, 1.5, M.sao, 0);
    const mt = o.mat === false ? null : Object.assign({ x: dem ? 980 : 380, y: dem ? 104 : C - 46, r: dem ? 30 : 44 }, o.mat || {});
    if (mt) { const q = ctx.createRadialGradient(mt.x, mt.y, mt.r * 0.6, mt.x, mt.y, mt.r * 3); q.addColorStop(0, dem ? 'rgba(239,226,182,0.22)' : 'rgba(255,214,150,0.35)'); q.addColorStop(1, 'rgba(255,214,150,0)');
      ctx.fillStyle = q; ctx.fillRect(mt.x - mt.r * 3, mt.y - mt.r * 3, mt.r * 6, mt.r * 6); if (dem) ell(mt.x, mt.y, mt.r, mt.r, M.mat, 0); }
    if (o.may !== false) for (let i = 0; i < 3; i++) mayHong(lerp(K.X0 + 260, K.X1 - 260, (i + r() * 0.6) / 3) + 4 * t, 46 + r() * 90, 0.85 + r() * 0.5, M.may, M.mayDay);
    if (o.nui !== false) nenNui2(K, C - 24, r, { cao: 110, thap: 40, rong: 420, mau: M.nui });
    if (mt && !dem) ell(mt.x, mt.y, mt.r, mt.r, M.mat, 0);   // mặt trời lặn trước núi, sau hàng cây (trăng đêm vẽ trước mây)
    if (o.hangCay !== false) hangCay(K.X0, K.X1, C + 12, { cao: o.caoCay || 74, mau: M.cay, hat: (o.hat || 31) + 3 });
    if (o.phoXa !== false) { const rr = rng((o.hat || 31) + 1); for (let i = 0; i < 5; i++) { const x = 120 + i * 236 + rr() * 60, w = 40 + rr() * 22, h = 26 + rr() * 14, y = C + 12;
      rect(x, y - h, w, h, M.nha[i % 3], 1.8); poly([[x - 4, y - h], [x + w / 2, y - h - 16], [x + w + 4, y - h]], M.mai[i % 3], 1.8); rect(x + w * 0.32, y - h * 0.62, 8, 9, M.den, 1.2); } }
    // nước: nền + bóng bờ cây (dải tối mềm, không viền) + 4 dải sóng, chỉ 2 đường viền
    const gn = ctx.createLinearGradient(0, C + 12, 0, C + 150); gn.addColorStop(0, M.nuocXa); gn.addColorStop(1, M.nuoc); ctx.fillStyle = gn; ctx.fillRect(K.X0, C + 12, K.X1 - K.X0, K.Y1 - C - 12);   // nước sáng dần về chân trời (ánh trời)
    ctx.fillStyle = M.bong; ctx.beginPath(); ctx.moveTo(K.X0, C + 12); ctx.lineTo(K.X1, C + 12); for (let x = K.X1; x >= K.X0 - 40; x -= 40) ctx.lineTo(x, C + 30 + Math.sin(x / 57 + t * 0.8) * 4); ctx.closePath(); ctx.fill();
    line([[K.X0, C + 12], [K.X1, C + 12]], 2.4);
    for (let i = 0; i < 4; i++) { const y = C + 70 + i * (i + 2) * 24, a = 3 + i * 1.5, wl = 140 + i * 60, ph = t * (i % 2 ? 0.6 : -0.6) + i;
      const pts = []; for (let x = K.X0; x <= K.X1 + wl; x += wl / 4) pts.push([x, y + Math.sin(x / wl * 6.283 + ph) * a]);
      nenDoi(pts, i >= 3 ? M.nuocSau : i % 2 ? M.nuocToi : M.nuoc, 0, y + 40 + i * 20);
      if (i % 2) shp(c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, null, 1.8); }
    // vệt phản chiếu: cột vạch sáng ngắn dưới mặt trời / trăng, lắc theo t + vài vệt rời
    if (mt) for (let j = 0; j < 12; j++) { const y = C + 22 + j * (10 + j * 3.2), w = (dem ? 60 : 92) * (1 - j / 16) * (0.75 + 0.25 * Math.sin(t * 2.2 + j * 1.7)), dx = Math.sin(t * 1.3 + j) * 6;
      ctx.save(); ctx.globalAlpha = 0.85 - j * 0.04; line([[mt.x - w / 2 + dx, y], [mt.x + w / 2 + dx, y]], 3.2 - j * 0.12, M.nuocSang); ctx.restore(); }
    for (let k = 0; k < 4; k++) { const x = lerp(K.X0 + 120, K.X1 - 120, (k + 0.5) / 4) + ((k * 131 + t * 12) % 90), y = C + 50 + k * 70; ctx.save(); ctx.globalAlpha = 0.45; line([[x, y], [x + 46, y]], 1.8, M.nuocSang); ctx.restore(); }
    let tau = null;
    if (o.tau !== false) { const T = Object.assign({ x: 1050, y: C + 160, s: 0.95, dir: -1 }, o.tau || {}); tauBuom(T.x, T.y + Math.sin(t * 1.6) * 2, T.s, T.dir, t, M.tau);
      nenDoi([[T.x - 260 * T.s, T.y - 4], [T.x - 80, T.y + 4], [T.x + 80, T.y - 4], [T.x + 260 * T.s, T.y + 2]], M.nuocToi, 2, T.y + 16); tau = [T.x, T.y]; }
    let cau = null;
    if (o.cau !== false) { const L0 = [-260, K.Y1 + 10], L1 = [790, C + 116], R0 = [700, K.Y1 + 10], R1 = [930, C + 124];
      const pL = u => [lerp(L0[0], L1[0], u), lerp(L0[1], L1[1], u)], pR = u => [lerp(R0[0], R1[0], u), lerp(R0[1], R1[1], u)];
      for (let k = 0; k < 7; k++) { const u = 1 - Math.pow(k / 7, 1.6), [x, y] = pR(u), w = lerp(26, 8, u); rect(x - w / 2, y, w, lerp(160, 40, u), M.go[2], 2.4); }
      poly([R0, R1, [R1[0], R1[1] + 22], [R0[0], R0[1] + 70]], M.go[1], 3);
      poly([L0, L1, R1, R0], M.go[0], 3);
      for (let k = 1; k < 8; k++) { const u = 1 - Math.pow(1 - k / 8, 1.7); line([pL(u), pR(u)], 1.8, M.go[2]); }
      [0.5, 0.78].forEach(u => { const [x, y] = pR(u), s = lerp(1.2, 0.5, u); at(x - 10 * s, y, 0, s, () => { shp(c => rrect(c, -14, -34, 28, 34, 8), '#2f2e2d', 2.4); ell(0, -34, 14, 5, '#454340', 2); }); });
      const m = pL(0.62), n = pR(0.62); cau = [nenX(lat, lerp(m[0], n[0], 0.55)), lerp(m[1], n[1], 0.55)]; }
    if (o.laTreo !== false) cumLa([[K.X0 + 40, K.Y0 + 60, 200], [120, -40, 150], [260, 0, 110], [-60, 160, 150], [50, 130, 90]], M.la[0], M.la[1], 3);
    if (o.thung !== false) {
      [[60, 720, 1.35], [210, 750, 1.15], [110, 600, 1.2]].forEach(([x, y, s]) => at(x, y, 0, s, () => { rect(-70, -110, 140, 110, M.thung[0], 3); poly([[70, -110], [100, -128], [100, -18], [70, 0]], M.thung[1], 3); poly([[-70, -110], [70, -110], [100, -128], [-40, -128]], M.thung[1], 3); line([[-70, -55], [70, -55]], 2.2, M.thung[1]); }));
      [1150, 1230].forEach((x, i) => rect(x, 470 + i * 40, 44, 460, M.go[2], 3)); line([[1172, 520], [1252, 580]], 4, '#8f7e60');
      const q = ctx.createRadialGradient(1186, 140, 10, 1186, 140, 110); q.addColorStop(0, 'rgba(242,207,106,0.32)'); q.addColorStop(1, 'rgba(242,207,106,0)'); ctx.fillStyle = q; ctx.fillRect(1076, 30, 220, 220);
      rect(1262, K.Y0 - 10, 30, K.Y1 - K.Y0, M.go[2], 3); line([[1262, 90], [1180, 90]], 7, M.go[2]); line([[1186, 90], [1186, 118]], 2.4); shp(c => rrect(c, 1170, 118, 32, 44, 6), M.den, 2.6); poly([[1164, 118], [1208, 118], [1186, 104]], M.go[2], 2.4);
      [[1120, 760, 1.7], [1240, 720, 1.5]].forEach(([x, y, s]) => tangDa(x, y, s, M.da));
    }
    return { chan: C, cau, tau: tau ? [nenX(lat, tau[0]), tau[1]] : null };
  });
}

// =====================================================================
// 9) BẢN ĐỒ kiểu kênh mẫu (1GowFT 206.5–208.5): biển xanh ngọc đậm 3 tầng (nông quanh bờ), đất phẳng viền đen dày, KHÔNG chữ,
//    ghim đỏ bật theo thời gian, máy bay / tàu đi theo đường đứt. Đường bờ viết tay bằng kinh độ / vĩ độ (giản lược, đủ nhận ra).
// =====================================================================
// --- đường bờ (kinh độ, vĩ độ). Biên chung giữa 2 nước dùng chung mảng để khớp nét ---
// điểm có phần tử thứ 3 = 1: góc nhọn (chỗ biên gặp bờ) — đường mềm không uốn qua đó, 2 nước khớp nét
const BD_BIEN_AK_CA = [[-130.6, 54.75, 1], [-130.0, 55.9], [-131.0, 56.6], [-132.4, 57.5], [-133.4, 58.4], [-135.0, 59.5], [-136.5, 59.6], [-137.5, 59.0], [-139.0, 60.0], [-141.0, 60.3, 1], [-141, 69.6, 1]];
const BD_ALASKA = [[-143.5, 70.1], [-148, 70.3], [-152, 70.9], [-156.8, 71.3], [-160, 70.6], [-163, 70.0], [-166.2, 68.9], [-164.5, 67.6], [-162.0, 66.9], [-163.8, 66.1], [-166.0, 66.3], [-168.1, 65.6],
  [-166.4, 64.6], [-164.9, 64.4], [-162.8, 64.4], [-161.0, 64.4], [-160.8, 63.9], [-161.2, 63.5], [-163.0, 63.1], [-164.6, 63.0], [-165.8, 62.2], [-166.1, 61.5], [-165.3, 60.6], [-164.2, 59.9], [-162.3, 59.8],
  [-161.9, 58.6], [-160.0, 58.6], [-158.6, 58.8], [-157.0, 58.8], [-157.6, 57.6], [-158.9, 56.8], [-160.5, 55.9], [-162.0, 55.3], [-164.4, 54.6], [-162.5, 54.9], [-160.3, 55.3], [-158.3, 56.0], [-156.3, 57.0],
  [-154.2, 58.0], [-153.9, 59.1], [-152.6, 60.2], [-151.8, 60.9], [-150.3, 61.2], [-151.0, 60.6], [-151.4, 60.3], [-151.8, 59.2], [-150.0, 59.4], [-148.5, 60.0], [-147.5, 60.8], [-146.4, 61.0], [-145.5, 60.4],
  [-144.0, 60.0], [-141.4, 59.9], [-139.7, 59.5], [-137.9, 58.7], [-136.5, 58.2], [-135.6, 57.3], [-135.3, 56.8], [-134.7, 56.2], [-133.6, 55.3], [-132.0, 54.7], ...BD_BIEN_AK_CA];
const BD_BIEN_CA_US = [[-67.0, 44.8, 1], [-67.8, 47.1], [-69.2, 47.4], [-71.5, 45], [-74.9, 45], [-76.5, 44.2], [-79, 43.3], [-82.5, 42], [-83.5, 46.1], [-89.5, 48], [-95.2, 49], [-123.0, 49, 1]];
const BD_CANADA = [[-136, 69.4], [-133, 69.6], [-129, 70.1], [-124, 69.4], [-120, 69.5], [-115, 68.6], [-110, 68.3], [-106, 68.8], [-101, 67.8], [-97.5, 68.3], [-95.5, 68.0], [-94.0, 69.3],
  [-91.5, 69.8], [-90, 68.5], [-85.5, 69.7], [-83.5, 69.6], [-81.5, 67.5], [-84, 66.0], [-86.6, 64.5], [-89.5, 64.0], [-90.7, 63.0], [-93.8, 61.5], [-94.7, 59.0], [-92.5, 57.0], [-88, 56.5], [-85, 55.3],
  [-82.3, 55.1], [-82.2, 53.0], [-79.5, 51.5], [-78.8, 53.5], [-79.2, 54.6], [-77.0, 55.8], [-76.6, 57.5], [-77.8, 59.0], [-77.5, 60.5], [-78.2, 62.3], [-73.5, 62.3], [-70.5, 61.0], [-69.5, 59.0], [-67.5, 58.3],
  [-65.0, 60.0], [-64.5, 60.3], [-62, 57.5], [-60, 55.5], [-57.5, 54], [-55.7, 52.2], [-57.5, 51.4], [-60, 50.2], [-64.5, 50.2], [-66.5, 49.9], [-64.4, 48.9], [-65.5, 48.2], [-64.8, 47.3], [-64.7, 46.4],
  [-63.0, 45.8], [-61.3, 45.7], [-60.0, 46.2], [-59.8, 45.9], [-61.0, 45.2], [-63.5, 44.6], [-65.6, 43.5], [-66.2, 44.3], [-64.8, 45.4], [-65.9, 45.3], ...BD_BIEN_CA_US,
  [-123.3, 49.3], [-125, 50.0], [-127.5, 50.8], [-127.8, 52.2], [-129.2, 53.6], [-130.2, 54.2], ...BD_BIEN_AK_CA];
const BD_BIEN_US_MX = [[-117.1, 32.5, 1], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 25.9, 1]];
const BD_MY48 = [[-124.7, 48.4], [-124.0, 46.3], [-124.1, 43.0], [-124.2, 40.4], [-123.3, 38.8], [-122.4, 37.8], [-121.8, 36.3], [-120.6, 34.6], [-118.4, 33.9], ...BD_BIEN_US_MX,
  [-97.2, 27.8], [-94.8, 29.3], [-93.8, 29.7], [-91, 29.2], [-89.4, 29], [-89.6, 30.2], [-88, 30.4], [-85.5, 30], [-84, 30], [-82.8, 29], [-82.6, 27.5], [-81.8, 26], [-80.6, 25.2], [-80.1, 26.5], [-80.6, 28.4],
  [-81.4, 30.4], [-81.1, 32], [-79.2, 33.2], [-77.9, 34], [-75.5, 35.3], [-76.1, 37], [-75.1, 38.8], [-74.0, 40.5], [-72, 41], [-70.6, 41.6], [-70.8, 42.6], [-70.2, 43.7], ...BD_BIEN_CA_US];
const BD_MEXICO = [[-116.5, 31.5], [-115.8, 30.3], [-114.2, 27.5], [-112, 24.6], [-110.4, 22.8], [-109.9, 22.9], [-110.3, 24.2], [-112.2, 27.5], [-113.5, 29.5], [-114.8, 31.8], [-112.8, 30.5],
  [-111, 27.9], [-109.4, 25.6], [-105.7, 22.6], [-105.3, 20.5], [-104.3, 19.1], [-101.5, 17.9], [-98.0, 16.2], [-95.0, 15.9], [-92.2, 14.5], [-89.5, 13.4], [-87.5, 12.9], [-85.7, 10.0], [-84.3, 9.5],
  [-82.5, 8.2], [-80.4, 7.4], [-79.0, 8.9], [-77.9, 7.2], [-77.4, 8.6], [-79.5, 9.6], [-81.5, 9.0], [-83.6, 10.9], [-83.4, 12.4], [-83.2, 14.9], [-85.5, 15.9], [-88.2, 15.7], [-88.3, 18.4], [-87.5, 21.5],
  [-86.8, 21.5], [-88, 21.6], [-90.4, 21.0], [-90.5, 19.7], [-91.4, 18.6], [-94.5, 18.2], [-96.0, 19.0], [-97.2, 20.6], [-97.7, 22.5], [-97.7, 24.4], ...BD_BIEN_US_MX.slice().reverse()];
const BD_NGA = [[125, 71], [140, 72.5], [150, 71.5], [160, 69.6], [170, 70.1], [176, 69.6], [180, 68.9], [185, 67.5], [188, 67.0], [190.3, 66.1], [189, 65.5], [187.7, 64.4], [186.5, 64.3], [184.5, 65.0],
  [181.5, 65.5], [179, 64.5], [177.5, 64.7], [179, 63.0], [180.7, 62.4], [177, 62.4], [174, 61.7], [170.5, 60.2], [166, 60.1], [164, 59.9], [163.2, 59.0], [163.0, 57.8], [162.6, 56.6], [163.3, 56.1], [162.0, 55.9],
  [160.5, 54.6], [158.6, 52.9], [157.5, 51.5], [156.7, 50.9], [156.4, 52.5], [155.6, 55.0], [156.0, 57.0], [157.5, 57.8], [159.5, 59.0], [161.5, 60.0], [163.5, 62.3], [160.5, 61.6], [157, 61.6], [154, 59.4],
  [151, 59.2], [148, 59.4], [143, 59.4], [140.5, 58.2], [137.5, 56.5], [135.2, 54.7], [137, 54], [140.5, 53.3], [140.5, 50], [138.5, 47], [136.5, 45], [125, 43]];
const BD_GREENLAND = [[-73, 78.5], [-66, 81.5], [-40, 83.5], [-22, 82.5], [-18, 79], [-20, 75], [-22, 70.5], [-26, 68.5], [-33, 68.1], [-40, 65.0], [-43.5, 60.0], [-48.5, 61.0], [-51, 64], [-53.5, 67], [-54.5, 70.5], [-58, 75.5], [-66, 76.2]];
const BD_BAC_CUC = [   // đảo Bắc Cực Canada (giản lược)
  [[-90, 72], [-80.5, 73.7], [-72, 71.5], [-67.5, 69.6], [-62, 66.8], [-64.5, 64.0], [-65.3, 62.6], [-70.5, 63.0], [-73.5, 64.5], [-77.5, 64.5], [-81, 68.0], [-86, 70]],
  [[-125, 74.3], [-117, 75.8], [-108, 73.6], [-101, 73.0], [-101, 69.7], [-106, 68.9], [-114, 69.3], [-118, 70.8], [-123, 71.2], [-125.5, 72.5]],
  [[-120, 76.5], [-96, 76.2], [-80, 76.5], [-70, 79], [-62, 82], [-90, 82.5], [-110, 79]],
  [[-86.5, 64.5], [-83, 64.3], [-81, 63.6], [-83.5, 62.3], [-86.5, 63.5]],
];
const BD_CARIBE = [[[-84.9, 21.9], [-82, 23.1], [-80, 23.0], [-77.5, 21.8], [-75.6, 21.0], [-74.2, 20.2], [-77.5, 19.9], [-78.5, 21.5], [-81.5, 22.2], [-84.4, 21.8]],
  [[-74.4, 18.5], [-72.8, 19.9], [-70, 19.8], [-68.4, 18.6], [-71.0, 18.2], [-72.6, 18.1]]];
const BD_NEWFOUNDLAND = [[-59.4, 47.6], [-56, 49.5], [-55.6, 51.6], [-53.6, 49.0], [-52.7, 47.5], [-53.8, 46.7], [-55.9, 47.2], [-58.5, 47.6]];
const BD_KODIAK = [[-154.7, 57.2], [-153.3, 56.9], [-152.2, 57.6], [-152.6, 58.1], [-153.8, 58.0]];
const BD_SAKHALIN = [[142.2, 54.3], [143.0, 53.2], [143.2, 51.5], [143.4, 49.3], [144.6, 48.9], [143.6, 46.6], [142.2, 46.0], [142.0, 47.8], [142.2, 49.5], [141.8, 51.8], [141.6, 53.3]];
const BD_HOKKAIDO = [[140.0, 41.5], [139.9, 42.6], [140.4, 43.3], [141.4, 43.3], [141.7, 45.4], [142.6, 44.6], [144.4, 44.0], [145.6, 43.4], [145.0, 43.0], [143.3, 41.95], [141.2, 42.4], [141.1, 41.4]];
const BD_HO_LON = [[[-92, 46.8], [-89, 48.3], [-85, 47.6], [-84.6, 46.5], [-87.5, 46.5]], [[-87.9, 42.2], [-87.8, 45.5], [-85, 46], [-86.4, 43.5], [-86.6, 42.2]], [[-84, 46], [-81.5, 45.8], [-80.5, 44.8], [-82.5, 43.1], [-83.6, 44]],
  [[-83.2, 41.7], [-81, 42.3], [-79, 42.8], [-79.5, 42.4], [-82, 41.4]], [[-79.7, 43.3], [-76.4, 44.1], [-76.3, 43.5], [-79, 43.2]]];
// đảo nhỏ dạng elip: [kinh độ, vĩ độ, bán kính kinh độ, bán kính vĩ độ, id]
const BD_DAO_TBD = [[-170, 63.4, 1.8, 0.33, 'alaska'], [-166.3, 60.1, 0.7, 0.25, 'alaska'], [-170.2, 57.2, 0.25, 0.08, 'alaska'], [-166.5, 53.9, 0.9, 0.22, 'alaska'], [-168.8, 53.2, 0.8, 0.18, 'alaska'], [-171.5, 52.6, 0.7, 0.16, 'alaska'],
  [-174.3, 52.1, 0.8, 0.15, 'alaska'], [-176.8, 51.8, 0.7, 0.14, 'alaska'], [-178.6, 51.8, 0.5, 0.12, 'alaska'], [179, 51.9, 0.6, 0.13, 'alaska'], [177.4, 51.95, 0.5, 0.12, 'alaska'], [173.5, 52.8, 0.6, 0.13, 'alaska'],
  [166.0, 55.0, 0.5, 0.15, 'nga'], [167.8, 54.7, 0.4, 0.1, 'nga'], [146.5, 44.5, 0.6, 0.2, 'nga'], [148.6, 45.4, 0.7, 0.2, 'nga'], [150.6, 46.3, 0.4, 0.12, 'nga'], [152.3, 47.5, 0.3, 0.1, 'nga'], [154.0, 48.8, 0.3, 0.1, 'nga'], [155.6, 50.3, 0.4, 0.15, 'nga']];
// --- châu Âu ---
const BD_CHAU_AU = [[25, 71.1], [31, 70.3], [33, 69.4], [41, 67.7], [44, 66.5], [60, 69], [70, 70], [70, 36], [36.0, 36.8], [34.5, 36.8], [32.5, 36.1], [30.5, 36.8], [28, 36.7], [27.2, 37.9], [26.5, 39.4], [26.2, 40.2],
  [26, 40.8], [23.8, 40.5], [22.9, 40.6], [23.3, 39.2], [24, 38.2], [23, 37.4], [22.5, 36.5], [21.7, 36.8], [21.3, 37.7], [21.1, 38.5], [20.2, 39.6], [19.4, 40.4], [19.5, 41.8], [18.5, 42.4], [16.5, 43.5],
  [15.2, 44.3], [14.3, 45.3], [13.6, 45.7], [12.3, 45.4], [12.4, 44.3], [13.6, 43.5], [14.7, 42.1], [16, 41.4], [18.5, 40.2], [18.4, 39.9], [17, 40.5], [16.6, 39.5], [17.1, 39.0], [16, 38], [15.6, 38.0],
  [15.8, 38.9], [15.6, 40.0], [14.3, 40.8], [13, 41.3], [12.2, 41.8], [11, 42.5], [10.5, 43.3], [9.8, 44.1], [8.7, 44.4], [7.5, 43.8], [6.2, 43.1], [4.5, 43.4], [3.1, 43.1], [3.2, 41.9], [1.0, 41.0], [0, 40.0],
  [-0.3, 39.4], [0.2, 38.7], [-0.7, 37.6], [-2.1, 36.7], [-4.4, 36.7], [-5.6, 36.0], [-6.3, 36.6], [-7.4, 37.2], [-8.9, 37.0], [-8.8, 38.6], [-9.5, 38.8], [-8.9, 40.2], [-8.8, 41.8], [-9.2, 43.0], [-8.0, 43.7],
  [-5.8, 43.6], [-3.8, 43.4], [-1.8, 43.4], [-1.3, 44.6], [-1.2, 46.2], [-2.2, 47.1], [-4.5, 47.9], [-4.7, 48.4], [-3.0, 48.8], [-1.6, 48.7], [-1.3, 49.7], [-0.2, 49.3], [1.5, 50.2], [2.5, 51.1], [3.5, 51.4],
  [4.2, 52.0], [4.8, 53.0], [6.8, 53.4], [8.5, 53.6], [8.6, 54.9], [8.1, 55.5], [8.2, 56.8], [10.6, 57.7], [10.3, 56.5], [10.9, 56.3], [10.0, 55.0], [10.9, 54.4], [12.5, 54.4], [14.2, 53.9], [18.5, 54.8],
  [19.9, 54.4], [21.2, 55.2], [21.0, 56.8], [22.6, 57.7], [23.6, 57.0], [24.4, 58.4], [23.5, 59.2], [28, 59.5], [30.2, 59.9], [26, 60.4], [22.9, 59.9], [21.4, 60.7], [21.5, 61.9], [21.4, 63.0], [24.5, 64.9],
  [25.4, 65.3], [24.2, 65.8], [22.2, 65.6], [21.0, 64.2], [18.5, 63.0], [17.3, 61.6], [17.2, 60.6], [18.8, 59.8], [18.5, 59.3], [16.6, 57.7], [16.4, 56.2], [14.3, 55.4], [12.9, 55.6], [12.6, 56.6], [11.8, 58.0],
  [11.2, 59.1], [10.6, 59.9], [9.5, 59.0], [8.0, 58.1], [5.6, 58.8], [5.0, 60.3], [5.0, 62.0], [7.0, 62.9], [10.0, 64.0], [12.3, 65.8], [13.5, 67.8], [15.5, 68.6], [18.0, 69.7], [21.0, 70.2]];
const BD_CHAU_PHI_BAC = [[-9.8, 29.9], [-9.6, 31.5], [-8.5, 33.3], [-6.8, 34.0], [-5.9, 35.8], [-5.3, 35.9], [-2.2, 35.1], [1.0, 36.5], [3.0, 36.8], [6.5, 37.0], [9.8, 37.3], [11.0, 37.0], [10.4, 36.0], [11.1, 35.2],
  [10.1, 34.2], [11.2, 33.2], [13.0, 32.9], [15.3, 32.3], [15.6, 31.2], [19.0, 30.3], [20.1, 31.5], [20.1, 32.1], [21.8, 32.9], [23.2, 32.2], [25.1, 31.6], [29.0, 30.9], [31.0, 31.6], [32.3, 31.3], [34.2, 31.3],
  [34.9, 32.8], [35.5, 34.5], [35.9, 35.5], [36.0, 36.8], [70, 36], [70, 15], [-20, 15], [-17, 21], [-13, 27.5]];
const BD_ANH = [[-5.7, 50.1], [-3.5, 50.4], [-1.0, 50.7], [1.4, 51.2], [1.7, 52.6], [0.3, 53.4], [-0.1, 54.0], [-1.6, 55.6], [-2.1, 56.9], [-1.8, 57.6], [-4.0, 57.6], [-3.0, 58.6], [-5.0, 58.6], [-6.2, 56.8],
  [-5.6, 55.3], [-4.9, 54.8], [-3.2, 54.9], [-3.0, 53.9], [-3.1, 53.3], [-4.6, 53.3], [-4.3, 52.8], [-4.1, 52.3], [-5.2, 51.8], [-3.2, 51.4], [-4.2, 51.2]];
const BD_IRELAND = [[-6.3, 52.2], [-6.0, 53.3], [-6.2, 54.0], [-5.6, 54.6], [-6.2, 55.2], [-7.3, 55.3], [-8.5, 54.6], [-10.0, 54.2], [-9.9, 53.4], [-9.5, 52.6], [-10.4, 51.9], [-9.7, 51.5], [-8.2, 51.8]];
const BD_ICELAND = [[-22.0, 63.9], [-24.0, 64.9], [-22.5, 65.5], [-24, 65.6], [-22.0, 66.4], [-18.0, 66.2], [-14.6, 66.3], [-13.5, 65.1], [-14.9, 64.3], [-18.7, 63.4], [-21.5, 63.8]];
const BD_DAO_DTH = [[[12.4, 37.8], [13.3, 38.2], [15.6, 38.3], [15.1, 36.7], [14.0, 37.1]], [[8.4, 39.0], [8.2, 40.9], [9.2, 41.2], [9.8, 40.5], [9.6, 39.1]], [[8.6, 41.4], [8.6, 42.6], [9.4, 43.0], [9.5, 42.0], [9.2, 41.4]],
  [[23.5, 35.3], [24.8, 35.4], [26.3, 35.3], [25.0, 34.95], [23.6, 35.2]], [[32.3, 35.0], [33.0, 35.4], [34.6, 35.7], [34.0, 34.9], [32.6, 34.7]]];
const BD_BIEN_DEN = [[28.0, 41.6], [28.6, 43.4], [29.7, 45.2], [30.7, 46.5], [31.6, 46.6], [33.5, 46.0], [32.5, 45.4], [33.6, 44.4], [35.4, 45.1], [36.6, 45.3], [38.2, 44.4], [39.7, 43.5], [41.6, 41.6], [40.5, 41.0],
  [37, 41.1], [35, 42.0], [33.3, 42.0], [31.2, 41.1], [29.1, 41.2]];
const BD_CASPIAN = [[47.0, 44.9], [46.7, 44.5], [47.5, 43.0], [48.5, 41.8], [49.2, 40.4], [49.0, 38.4], [50.4, 37.2], [53.9, 37.0], [53.8, 39.2], [53.0, 40.5], [52.8, 41.7], [51.0, 44.5], [53.0, 45.3], [52.5, 46.7], [49.2, 46.5], [47.4, 45.8]];
// --- thế giới giản lược ---
const BD_NAM_MY = [[-77.4, 8.6], [-75.5, 10.6], [-71.6, 12.4], [-68, 10.5], [-62, 10.7], [-60, 8.5], [-57, 6], [-52, 4.8], [-50, 1.8], [-48, -1], [-44.5, -2.5], [-39, -4], [-35, -5.5], [-35.2, -9], [-38.8, -13],
  [-39.3, -17.8], [-41, -22], [-44.5, -23.3], [-48.5, -26.5], [-51, -31], [-53.5, -34], [-57, -35.3], [-58.5, -38.5], [-62, -39], [-65, -42], [-67.5, -46], [-66, -48], [-69, -51.5], [-68.5, -54.8], [-71.5, -53.8],
  [-74.5, -52], [-74.6, -46], [-73.5, -41.5], [-73.6, -37], [-71.6, -32], [-71.4, -27], [-70.3, -18.5], [-75, -15.5], [-76.3, -13.9], [-79.5, -7.5], [-81.2, -5.2], [-80, -2.5], [-80.5, 0.5], [-78.5, 2.5], [-77.5, 4], [-77.9, 7.2]];
const BD_AU_A = [[-9.5, 38.8], [-8.8, 41.8], [-9.2, 43], [-1.8, 43.4], [-1.2, 46.2], [-4.7, 48.4], [-1.6, 48.7], [1.5, 50.2], [4.2, 52], [8.5, 53.6], [8.1, 55.5], [10.6, 57.7], [10, 55], [12.5, 54.4], [14.2, 53.9],
  [18.5, 54.8], [21.2, 55.2], [21, 56.8], [23.5, 59.2], [30.2, 59.9], [26, 60.4], [21.4, 60.7], [21.4, 63], [25.4, 65.3], [22.2, 65.6], [18.5, 63], [17.2, 60.6], [18.5, 59.3], [16.4, 56.2], [12.9, 55.6],
  [11.2, 59.1], [8, 58.1], [5, 60.3], [7, 62.9], [12.3, 65.8], [15.5, 68.6], [21, 70.2], [25, 71.1], [33, 69.4], [41, 67.7], [44, 68.5], [53, 68.5], [60, 69.5], [68, 69], [73, 72.8], [80, 73.5], [87, 75],
  [100, 77], [104, 77.5], [113, 73.7], [128, 72.5], [140, 72.5], [150, 71.5], [160, 69.6], [170, 70.1], [180, 68.8], [188, 67], [190.3, 66.1], [187.7, 64.4], [181.5, 65.5], [180.7, 62.4], [170.5, 60.2],
  [163.2, 59], [162.6, 56.6], [158.6, 52.9], [156.7, 50.9], [156, 57], [161.5, 60], [159, 61.7], [152, 59.3], [143, 59.4], [140, 58], [135.2, 54.7], [140.5, 53.3], [140.5, 50], [138, 46], [135.5, 43.8],
  [131.5, 42.6], [129.5, 41], [129.4, 36], [126.5, 34.5], [126.1, 37], [125, 39.5], [121.5, 40.9], [117.7, 39], [119.3, 37.2], [122.5, 37], [120.3, 36], [119.5, 34.5], [121.9, 31.7], [121.5, 28], [119.5, 25.5],
  [116.5, 23], [113.5, 22.3], [110.5, 21], [108.5, 21.6], [106.7, 20.7], [105.7, 18.8], [108.8, 15.3], [109.2, 12.3], [106.8, 10.4], [104.8, 8.6], [105, 10], [102.3, 12.2], [100.2, 13.4], [99.2, 10.3],
  [100.5, 7], [103.4, 4], [104.2, 1.4], [103.5, 1.3], [101.3, 2.9], [100.3, 5.5], [98.4, 8], [98.6, 10], [97.6, 16.5], [94.5, 16], [94.2, 19], [92.3, 20.8], [91.8, 22.5], [90, 21.9], [88, 22], [86.8, 21.4],
  [85, 19.5], [82.3, 16.6], [80.3, 15.5], [80.2, 13], [79.8, 10.3], [77.5, 8.1], [76.3, 9.8], [74.8, 12.9], [73.4, 16], [72.8, 19], [72.6, 21.4], [70, 22.7], [68.6, 23.5], [66.6, 25.4], [61.5, 25.1],
  [59.8, 22.5], [57.8, 19], [55, 17], [52.2, 15.6], [48.7, 14], [45, 12.8], [43.4, 12.7], [42.7, 15.5], [39.2, 21.5], [36.6, 25.5], [34.9, 29.5], [34.2, 27.8], [32.6, 29.9], [34.2, 31.3], [35.5, 34.5], [36, 36.8],
  [32.5, 36.1], [30.5, 36.8], [27.2, 37.9], [26.2, 40.2], [26, 40.8], [22.9, 40.6], [23, 37.4], [21.7, 36.8], [21.1, 38.5], [19.4, 40.4], [19.5, 41.8], [16.5, 43.5], [13.6, 45.7], [12.3, 45.4], [13.6, 43.5],
  [16, 41.4], [18.5, 40], [16.6, 39.5], [15.6, 38], [15.8, 40], [12.2, 41.8], [10.5, 43.3], [8.7, 44.4], [6.2, 43.1], [3.1, 43.1], [3.2, 41.9], [0, 40], [-0.7, 37.6], [-2.1, 36.7], [-5.6, 36], [-7.4, 37.2], [-8.9, 37]];
const BD_CHAU_PHI = [[32.6, 29.9], [32.3, 31.3], [29, 30.9], [25.1, 31.6], [20.1, 32.1], [19, 30.3], [15.3, 32.3], [11.2, 33.2], [10.1, 34.2], [11.1, 35.2], [9.8, 37.3], [3, 36.8], [-2.2, 35.1], [-5.9, 35.8],
  [-6.8, 34], [-9.6, 31.5], [-9.8, 29.9], [-13, 27.5], [-16, 23.5], [-17, 21], [-16.5, 16], [-17.5, 14.7], [-16.7, 12.4], [-15, 11], [-13.2, 9], [-11.5, 6.9], [-7.5, 4.4], [-4, 5.2], [1, 6], [4.5, 6.3],
  [8.6, 4.5], [9.8, 2.5], [9.3, -0.5], [11.8, -4], [12.2, -6], [13.3, -8.6], [13.6, -12], [11.8, -17], [14.5, -22.5], [15.2, -27], [17, -29.5], [18.4, -34], [20, -34.8], [22.5, -34], [25.6, -34], [27.5, -33.2],
  [30.5, -30.6], [32.5, -28.5], [32.6, -26], [35.4, -24], [35.4, -21], [34.7, -19.8], [36.9, -17.8], [40.5, -15.1], [40.5, -10.5], [39.3, -7], [39.8, -4], [41, -2], [42.8, 0], [46, 2.3], [49, 6],
  [51.2, 10.4], [51.3, 11.8], [48, 11.2], [44, 10.5], [43.3, 11.9], [43.2, 12.7], [41.2, 14.7], [38.8, 17.7], [37.3, 21], [35.5, 23.8], [33.6, 27.3]];
const BD_UC = [[113.5, -22], [114, -26.5], [115, -34], [118, -35], [123.5, -33.9], [126, -32.3], [131, -31.5], [134, -32.8], [137.7, -35.6], [138.5, -34.8], [140.5, -38], [144, -38.3], [146.3, -39.1], [150, -37.5],
  [151.5, -33], [153.6, -28.2], [153.1, -25], [150.8, -22.5], [149.2, -21], [146.3, -19], [145.4, -15], [143.5, -12.5], [142.5, -10.7], [141.6, -12.6], [141.4, -16.5], [139.3, -17.5], [136.5, -15.9], [136.9, -12.3],
  [132.6, -11.5], [130, -13], [129.5, -15], [126, -14], [122.2, -17.5], [121, -19.5], [117, -20.6]];
const BD_DAO_TG = [   // đảo lớn thế giới (đa giác giản lược): [id, điểm]
  ['madagascar', [[49.3, -12], [50.4, -15.5], [49.6, -17.5], [47.1, -24.9], [45.2, -25.5], [43.7, -23.5], [44.4, -20], [44.2, -17], [46.5, -15.7], [48, -13.5]]],
  ['nhat', [[129.8, 33], [131, 34.2], [133, 35.5], [136, 36], [137.2, 37], [139.5, 38], [140, 40.6], [141.4, 41.4], [141.9, 39.5], [141.0, 37], [140.8, 35.6], [139.8, 35], [138.5, 34.6], [136.8, 34.3], [135.2, 33.6], [133, 33.5], [131.8, 31.4], [130.5, 31.2]]],
  ['indonesia', [[95.3, 5.6], [97.5, 5.2], [100.4, 2.1], [104.5, -1.8], [106, -3.2], [105.9, -5.8], [104, -5.7], [101, -2.5], [98.7, 1.8], [96, 4.2]]],
  ['indonesia', [[109, 1.5], [111, 1.7], [113, 3.1], [116, 6.9], [119, 5.2], [118, 1], [117.6, -0.5], [116, -3.9], [114.5, -3.6], [111, -3], [110, -1.2], [109, 0.5]]],
  ['indonesia', [[105.2, -6.8], [108, -6.2], [111, -6.5], [114.5, -7.7], [114.4, -8.7], [111, -8.3], [108, -7.8], [105.5, -7.2]]],
  ['new-guinea', [[131, -1.2], [134.2, -0.9], [137.5, -1.6], [141, -2.6], [145.8, -5], [147.6, -6.2], [150.2, -10.5], [147, -10.2], [144, -7.8], [141.5, -9], [138.6, -8.2], [137.8, -5.2], [134, -4], [132.2, -2.7]]],
  ['philippines', [[120.6, 18.5], [122.3, 18.4], [122, 16], [124, 12.6], [125.5, 9.8], [126.5, 7], [125.4, 6], [122, 7], [123, 10], [121.7, 12.2], [120, 15]]],
  ['new-zealand', [[172.7, -34.4], [174.5, -36], [178.5, -37.7], [177, -39.3], [175, -41.5], [174.6, -39.8], [173.8, -39.1], [174.3, -37.5]]],
  ['new-zealand', [[172.6, -40.5], [174.3, -41.7], [172.8, -43.7], [171.2, -44.4], [169, -46.6], [166.5, -46], [168.3, -44.2], [170.5, -43]]],
  ['nam-cuc', [...Array.from({ length: 37 }, (_, i) => { const lon = -169 + i * 9.997; return [lon, lon > -75 && lon < -50 ? -64 : -69 - Math.sin(i * 1.7) * 2]; }), [190.8, -90], [-169, -90]]],
];
const BD_DAO_TG_ELIP = [[121, 23.7, 0.7, 1.3, 'dai-loan'], [109.8, 19.2, 1.2, 0.8, 'hai-nam'], [80.7, 7.7, 0.9, 1.6, 'sri-lanka'], [146.6, -42, 1.5, 1.2, 'uc'], [17, 78.5, 4, 1.2, 'svalbard'], [-77.3, 18.1, 1.1, 0.3, 'caribe']];
const BD_HUDSON = [[-94.7, 59.0], [-92.5, 57.0], [-88, 56.5], [-85, 55.3], [-82.3, 55.1], [-82.2, 53.0], [-79.5, 51.5], [-78.8, 53.5], [-79.2, 54.6], [-77.0, 55.8], [-76.6, 57.5], [-77.8, 59.0], [-77.5, 60.5], [-78.2, 62.3], [-82, 62.9], [-86, 64.2], [-90.0, 63.5], [-93.8, 61.5]];
// --- v1.4 ĐÔNG NAM Á (vùng 'viet-nam'; gốc: vùng người thử bàn giao 4 tự viết, làm sạch + thêm nước láng giềng riêng). Biên chung dùng chung mảng, 2 đầu là góc nhọn ---
const BD_VN_TQ = [[102.14, 22.40, 1], [102.42, 22.70], [102.90, 22.55], [103.35, 22.78], [103.97, 22.50], [104.35, 22.72], [104.80, 22.85], [105.05, 23.15], [105.34, 23.37], [105.70, 23.05], [106.15, 22.95], [106.72, 22.86],
  [106.75, 22.50], [106.55, 22.30], [106.72, 21.97], [107.05, 21.75], [107.40, 21.60], [107.98, 21.52, 1]];   // A Pa Chải → Móng Cái
const BD_VN_BO = [[107.98, 21.52, 1], [107.65, 21.30], [107.35, 21.08], [107.05, 20.95], [106.80, 20.72], [106.60, 20.40], [106.30, 20.12], [106.05, 19.92], [105.90, 19.68], [105.80, 19.30], [105.72, 18.82], [106.05, 18.35],
  [106.40, 18.05], [106.62, 17.47], [107.10, 17.00], [107.62, 16.57], [108.10, 16.25], [108.30, 16.12], [108.25, 16.00], [108.38, 15.88], [108.65, 15.55], [108.82, 15.40], [108.97, 15.22], [109.05, 14.65], [109.25, 13.75],
  [109.25, 13.45], [109.32, 13.08], [109.46, 12.89], [109.20, 12.25], [109.20, 11.90], [109.05, 11.60], [109.02, 11.35], [108.30, 10.95], [108.10, 10.92], [107.75, 10.65], [107.08, 10.33], [106.95, 10.38], [106.78, 10.25],
  [106.60, 10.00], [106.50, 9.62], [106.20, 9.48], [105.95, 9.30], [105.72, 9.22], [105.42, 9.02], [105.10, 8.75], [104.73, 8.58, 1], [104.78, 8.95], [104.83, 9.50], [105.07, 10.00], [104.85, 10.20], [104.65, 10.25], [104.45, 10.42, 1]];   // bờ chữ S: vịnh Bắc Bộ → mũi Cà Mau (góc nhọn) → Hà Tiên
const BD_VN_CPC = [[104.45, 10.42, 1], [104.60, 10.50], [104.95, 10.65], [105.10, 10.92], [105.45, 10.95], [105.95, 10.90], [106.15, 11.10], [105.85, 11.55], [106.00, 11.75], [106.40, 11.95], [106.75, 11.95], [107.15, 12.20],
  [107.48, 12.60], [107.60, 13.20], [107.52, 13.90], [107.55, 14.70, 1]];   // Hà Tiên → ngã ba Đông Dương
const BD_VN_LAO = [[107.55, 14.70, 1], [107.65, 15.30], [107.20, 15.90], [106.85, 16.35], [106.60, 16.60], [106.25, 17.25], [105.80, 17.65], [105.40, 18.20], [105.00, 18.65], [104.50, 18.85], [103.95, 19.25], [104.20, 19.70],
  [104.65, 19.85], [104.30, 20.30], [103.75, 20.70], [103.20, 20.85], [102.90, 21.25], [102.85, 21.75], [102.45, 22.15], [102.14, 22.40, 1]];
const BD_TQ_LAO = [[102.14, 22.40, 1], [101.75, 22.48], [101.55, 22.20], [101.70, 21.75], [101.40, 21.30], [101.17, 21.14, 1]];
const BD_LAO_MM = [[101.17, 21.14, 1], [100.60, 20.85], [100.10, 20.35, 1]];
const BD_LAO_THAI = [[100.10, 20.35, 1], [100.55, 20.15], [100.55, 19.50], [101.25, 19.55], [101.05, 18.45], [101.20, 17.60], [101.65, 17.90], [102.10, 18.15], [102.75, 17.88], [103.40, 18.42], [104.00, 18.00], [104.75, 17.40],
  [104.75, 16.50], [105.40, 15.95], [105.55, 15.35], [105.45, 14.80], [105.21, 14.35, 1]];
const BD_LAO_CPC = [[105.21, 14.35, 1], [105.55, 14.15], [106.00, 13.95], [106.25, 14.40], [106.75, 14.45], [107.55, 14.70, 1]];
const BD_CPC_THAI = [[105.21, 14.35, 1], [104.60, 14.38], [103.90, 14.35], [103.20, 14.32], [102.75, 13.95], [102.35, 13.55], [102.55, 12.65], [102.75, 12.25], [102.92, 11.64, 1]];
const BD_CPC_BO = [[102.92, 11.64, 1], [103.00, 11.40], [103.25, 10.90], [103.48, 10.62], [103.65, 10.50], [104.15, 10.55], [104.30, 10.48], [104.45, 10.42, 1]];
const BD_THAI_BO = [[102.92, 11.64, 1], [102.60, 12.15], [102.10, 12.55], [101.70, 12.68], [101.15, 12.65], [100.90, 12.75], [100.95, 13.40], [100.55, 13.50], [100.00, 13.35], [99.95, 12.70], [99.80, 11.80], [99.50, 11.00],
  [99.15, 10.20], [99.25, 9.30], [99.85, 9.20], [100.00, 8.45], [100.35, 7.50], [100.60, 7.20], [101.30, 6.90], [101.80, 6.60], [102.10, 6.22, 1]];
const BD_THAI_MAL = [[102.10, 6.22, 1], [101.60, 5.80], [101.10, 5.70], [100.75, 6.15], [100.13, 6.43, 1]];
const BD_THAI_BO2 = [[100.13, 6.43, 1], [99.70, 6.90], [99.40, 7.50], [99.05, 7.95], [98.55, 8.30], [98.30, 8.90], [98.40, 9.40], [98.60, 9.95], [98.62, 10.05, 1]];
const BD_MM_THAI = [[98.62, 10.05, 1], [98.75, 10.40], [99.15, 10.95], [99.60, 11.75], [99.20, 12.35], [99.20, 13.25], [98.60, 13.85], [98.25, 14.70], [98.55, 15.20], [98.55, 16.05], [98.55, 16.70], [97.75, 17.90], [97.65, 18.50],
  [97.75, 19.25], [98.00, 19.75], [98.90, 19.80], [99.60, 20.15], [100.10, 20.35, 1]];
const BD_MM_BO = [[98.62, 10.05, 1], [98.50, 10.60], [98.65, 11.60], [98.60, 12.45], [98.55, 13.20], [98.20, 14.00], [97.85, 14.90], [97.65, 16.00], [97.63, 16.48], [97.30, 16.95], [96.90, 17.30], [96.60, 16.75], [96.30, 16.50],
  [95.80, 15.85], [95.30, 15.75], [94.70, 15.90], [94.25, 16.05], [94.45, 17.50], [94.25, 18.50], [93.60, 19.20], [92.90, 20.15], [92.60, 20.60], [92.25, 20.85, 1]];
const BD_MM_AD = [[92.25, 20.85, 1], [92.60, 21.40], [93.20, 22.30], [93.40, 23.60], [94.20, 23.90], [94.60, 25.30], [95.20, 26.60], [96.20, 27.30], [97.55, 28.30, 1]];
const BD_MM_TQ = [[97.55, 28.30, 1], [98.70, 27.50], [98.65, 25.90], [97.75, 25.60], [97.55, 24.75], [97.70, 23.90], [98.70, 24.10], [98.90, 23.20], [99.50, 22.90], [99.20, 22.10], [99.95, 21.70], [100.50, 21.45], [101.17, 21.14, 1]];
const BD_TQ_AD = [[97.55, 28.30, 1], [95.00, 29.20], [92.00, 27.90], [89.00, 28.00], [86.00, 27.90], [83.00, 28.80], [80.00, 30.50], [74.00, 34.00, 1]];
const BD_TQ_BO = [[107.98, 21.52, 1], [108.35, 21.60], [108.60, 21.65], [109.10, 21.45], [109.75, 21.45], [109.70, 20.90], [109.92, 20.45], [110.20, 20.25], [110.52, 20.45], [110.40, 21.10], [110.80, 21.35], [111.60, 21.50],
  [112.30, 21.70], [113.10, 22.00], [113.60, 22.20], [114.20, 22.25], [114.60, 22.50], [115.50, 22.75], [116.50, 23.00], [117.20, 23.70], [118.10, 24.50], [119.20, 25.20], [119.60, 26.00], [120.20, 26.70], [120.70, 27.60],
  [121.50, 28.60], [121.90, 30.00], [121.90, 31.00], [122.50, 32.50]];   // Móng Cái → bán đảo Lôi Châu → Quảng Đông → Phúc Kiến
const BD_NAM_A_BO = [[92.25, 20.85, 1], [91.98, 21.43], [91.80, 22.30], [91.40, 22.80], [90.60, 22.30], [89.60, 21.80], [88.30, 21.60], [86.95, 21.50], [86.65, 20.30], [85.80, 19.80], [84.80, 19.20], [83.30, 17.70], [82.30, 16.60],
  [80.30, 15.50], [80.20, 13.00], [79.80, 10.30], [77.50, 8.10]];
const BD_VN = [...BD_VN_BO, ...BD_VN_CPC.slice(1), ...BD_VN_LAO.slice(1), ...BD_VN_TQ.slice(1, -1)];
const BD_LAO = [...BD_TQ_LAO, ...BD_LAO_MM.slice(1), ...BD_LAO_THAI.slice(1), ...BD_LAO_CPC.slice(1), ...BD_VN_LAO.slice(1, -1)];
const BD_CPC = [...BD_CPC_THAI, ...BD_CPC_BO.slice(1), ...BD_VN_CPC.slice(1), ...[...BD_LAO_CPC].reverse().slice(1, -1)];
const BD_THAI = [...BD_THAI_BO, ...BD_THAI_MAL.slice(1), ...BD_THAI_BO2.slice(1), ...BD_MM_THAI.slice(1), ...BD_LAO_THAI.slice(1), ...BD_CPC_THAI.slice(1, -1)];
const BD_MM = [...BD_MM_BO, ...BD_MM_AD.slice(1), ...BD_MM_TQ.slice(1), ...BD_LAO_MM.slice(1), ...[...BD_MM_THAI].reverse().slice(1, -1)];
const BD_TQ = [...BD_TQ_BO, [125, 45], [70, 45], ...[...BD_TQ_AD].reverse(), ...BD_MM_TQ.slice(1), ...[...BD_TQ_LAO].reverse().slice(1), ...BD_VN_TQ.slice(1, -1)];
const BD_NAM_A = [...BD_NAM_A_BO, [70, 8], ...[...BD_TQ_AD].reverse(), ...[...BD_MM_AD].reverse().slice(1, -1)];
const BD_MAL = [[102.10, 6.22, 1], [102.35, 6.10], [103.10, 5.35], [103.40, 4.30], [103.35, 3.80], [103.45, 2.80], [103.85, 2.40], [104.28, 1.38], [103.95, 1.35], [103.50, 1.27], [102.90, 1.85], [102.20, 2.25], [101.40, 2.85],
  [101.30, 3.25], [100.75, 3.90], [100.60, 4.40], [100.35, 5.40], [100.35, 6.00], [100.13, 6.43, 1], ...[...BD_THAI_MAL].reverse().slice(1, -1)];
const BD_HAI_NAM = [[108.62, 19.15], [108.70, 18.50], [109.50, 18.20], [110.10, 18.45], [110.55, 18.85], [111.03, 19.65], [110.65, 20.08], [110.20, 20.05], [109.60, 19.95], [109.15, 19.75]];
const BD_DAI_LOAN = [[121.00, 25.15], [121.60, 25.30], [121.95, 25.00], [121.60, 24.00], [121.40, 23.20], [120.85, 21.90], [120.60, 22.35], [120.20, 22.75], [120.10, 23.50], [120.60, 24.40]];
const BD_PHU_QUOC = [[103.85, 10.42], [104.05, 10.45], [104.08, 10.20], [104.05, 10.00], [103.97, 10.02], [103.85, 10.25]];
const BD_BORNEO = [[109.65, 2.05], [110.35, 1.72], [111.20, 1.95], [111.40, 2.60], [113.05, 3.20], [114.00, 4.45], [114.65, 4.95], [115.30, 5.35], [116.05, 6.00], [116.85, 6.95], [117.20, 6.55], [117.70, 6.35], [118.15, 5.85],
  [119.25, 5.15], [118.40, 4.65], [117.85, 4.15], [117.95, 3.00], [118.00, 1.20], [117.60, 0.00], [116.90, -1.30], [116.50, -2.70], [116.00, -3.60], [114.50, -3.90], [113.00, -3.10], [111.70, -3.00], [110.20, -2.90],
  [110.00, -1.40], [109.00, 0.00], [108.95, 1.30]];
const BD_PHI = [   // Luzon, Mindoro, Palawan, Panay, Negros, Cebu, Leyte, Samar, Mindanao (giản lược)
  [[120.60, 18.55], [121.25, 18.62], [122.25, 18.50], [122.50, 17.10], [121.60, 15.75], [121.65, 14.60], [122.20, 14.15], [122.95, 14.10], [123.90, 13.80], [123.75, 13.10], [124.10, 12.60], [123.30, 12.95], [122.60, 13.50],
    [121.95, 13.85], [121.00, 13.75], [120.65, 14.20], [120.95, 14.55], [120.45, 14.45], [120.20, 14.85], [119.85, 15.50], [119.80, 16.30], [120.35, 16.10], [120.40, 16.60], [120.40, 17.55]],
  [[120.35, 13.50], [121.00, 13.55], [121.50, 13.15], [121.40, 12.35], [121.10, 12.25], [120.75, 12.60], [120.45, 13.05]],
  [[119.55, 11.40], [119.80, 10.60], [119.25, 10.05], [118.75, 9.75], [118.10, 9.15], [117.60, 8.65], [117.20, 8.35], [117.45, 8.75], [118.00, 9.25], [118.60, 9.95], [119.15, 10.60], [119.35, 11.20]],
  [[121.95, 11.90], [122.60, 11.60], [123.15, 11.45], [122.95, 11.00], [122.55, 10.70], [122.00, 10.45], [121.95, 11.00]],
  [[122.95, 10.95], [123.50, 10.85], [123.30, 9.30], [123.00, 9.05], [122.45, 9.90], [122.40, 10.40]],
  [[123.95, 11.25], [124.05, 10.40], [123.40, 9.45], [123.70, 10.40]],
  [[124.30, 11.35], [124.85, 11.30], [125.05, 10.70], [125.25, 10.25], [124.80, 10.05], [124.75, 10.60], [124.40, 10.95]],
  [[124.25, 12.55], [125.30, 12.50], [125.70, 11.10], [125.10, 11.15], [124.95, 11.45], [124.40, 11.75]],
  [[122.07, 6.90], [122.15, 7.60], [122.80, 8.15], [123.35, 8.60], [123.80, 8.60], [124.25, 8.20], [124.70, 8.50], [125.45, 9.00], [125.50, 9.80], [126.15, 9.10], [126.60, 7.30], [126.20, 6.30], [125.65, 7.20], [125.35, 5.65],
    [124.30, 6.20], [124.05, 7.15], [123.60, 7.75], [123.30, 7.45], [122.65, 7.25]]];
const BD_BIEN_HO = [[103.55, 13.30], [103.85, 13.40], [104.40, 12.85], [104.45, 12.60], [104.20, 12.65], [103.70, 13.05]];   // Biển Hồ (Tonlé Sap)
// --- v1.4 QUẦN ĐẢO HOÀNG SA + TRƯỜNG SA (sách 5.9.6): [kinh, vĩ, bán trục kinh °, bán trục vĩ °] — vị trí đảo chính, cỡ phóng to cho thấy được; máy vẽ cỡ tối thiểu theo khung ---
const BD_HOANG_SA = [[111.62, 16.52, 0.16, 0.12], [111.73, 16.44, 0.13, 0.10], [112.33, 16.83, 0.17, 0.12], [112.26, 16.98, 0.12, 0.09], [112.73, 16.67, 0.13, 0.10], [111.20, 15.78, 0.12, 0.09], [111.76, 16.05, 0.12, 0.09], [112.50, 16.04, 0.12, 0.09]];
const BD_TRUONG_SA = [[111.92, 8.64, 0.15, 0.11], [112.25, 8.85, 0.11, 0.08], [112.92, 7.89, 0.12, 0.09], [113.69, 8.97, 0.11, 0.08], [114.33, 11.43, 0.15, 0.11], [114.28, 11.05, 0.12, 0.09], [114.42, 10.70, 0.11, 0.08],
  [114.55, 10.40, 0.13, 0.10], [114.30, 9.88, 0.13, 0.10], [114.25, 10.20, 0.11, 0.08], [114.66, 8.86, 0.11, 0.08], [115.53, 9.90, 0.12, 0.09]];
const BD_QD_GON = { 'hoang-sa': [[-1, 0.2], [0.15, -0.55], [0.95, 0.35]], 'truong-sa': [[-1, -0.5], [0.2, -0.9], [-0.35, 0.6], [0.95, 0.35]] };   // khung nhỏ (thế giới): gom mỗi quần đảo thành cụm 3 / 4 chấm
const BD_BIEN_DONG = [105, 121, 5, 22];   // kinh 105–121°E, vĩ 5–22°N: khung nhìn chạm vùng này thì PHẢI có đủ 2 quần đảo (máy chặn LOI_BAN_DO)
// --- v1.5 HAI QUẦN ĐẢO CÂN NHAU (sách 5.9.6): mỗi quần đảo 12 đảo, CÙNG cách vẽ, cùng cỡ chấm, cùng cỡ nhãn, cùng số chấm gom ở mọi cỡ bản đồ.
//     [kinh, vĩ, cấp (1 đảo lớn · 0 đảo nhỏ), mức (2 = còn ở tầng 'nho' (thế giới) · 1 = còn ở tầng 'gom' · 0 = chỉ ở tầng 'day'), tên]
//     Vị trí GIẢN LƯỢC, giãn ra cho thấy từng đảo nhưng giữ thế thật: Hoàng Sa = cụm Lưỡi Liềm (tây nam, vòng 5 đảo) + cụm An Vĩnh (đông bắc) + đảo lẻ Tri Tôn, Linh Côn, Bạch Quy.
//     (BD_HOANG_SA / BD_TRUONG_SA / BD_QD_GON ở trên là dữ liệu v1.4, chỉ còn dùng cho mô phỏng `bd_cu=v14`.)
const BD_HS = [[111.47, 16.71, 1, 2, 'Hoàng Sa'], [111.29, 16.40, 0, 0, 'Hữu Nhật'], [111.47, 16.09, 0, 1, 'Quang Ảnh'], [111.83, 16.09, 0, 0, 'Quang Hòa'], [112.01, 16.40, 0, 1, 'Duy Mộng'],   // cụm Lưỡi Liềm
  [112.45, 16.92, 1, 2, 'Phú Lâm'], [112.12, 17.18, 0, 1, 'Cây'], [112.42, 17.42, 0, 1, 'Bắc'], [112.72, 17.20, 0, 0, 'Nam'],   // cụm An Vĩnh
  [110.95, 15.55, 1, 2, 'Tri Tôn'], [113.05, 16.62, 1, 2, 'Linh Côn'], [111.85, 15.65, 0, 0, 'Bạch Quy']];   // đảo lẻ
const BD_TS = [[111.92, 8.64, 1, 2, 'Trường Sa'], [112.25, 8.85, 0, 0, 'Đá Tây'], [112.92, 7.89, 0, 2, 'An Bang'], [113.69, 8.97, 0, 1, 'Phan Vinh'], [114.33, 11.43, 1, 2, 'Song Tử Tây'], [114.28, 11.05, 0, 1, 'Đá Thị'],
  [114.42, 10.70, 0, 0, 'Loại Ta'], [114.58, 10.38, 1, 1, 'Sơn Ca'], [114.30, 9.88, 1, 1, 'Sinh Tồn'], [114.18, 10.22, 0, 0, 'Nam Yết'], [114.66, 8.86, 0, 0, ''], [115.53, 9.90, 0, 2, 'Vành Khăn']];
// tầng vẽ chọn theo độ phóng k (điểm ảnh / độ vĩ) — CHUNG cho cả 2 quần đảo: r = [chấm đảo lớn, đảo nhỏ] tối thiểu (px khung 1280), rk = phần của k, rong = bề rộng cụm tối thiểu,
// quang = [quầng vừa, quầng nông] (null = theo k), nhan = cỡ nhãn, pad = khe nhãn – cụm, dep = tỉ lệ dẹt của chấm (ry / rx)
const BD_QD_TANG = { day: { k: 30, muc: 0, r: [6.5, 5.2], rk: [0.17, 0.12], rong: 0, lw: 2, quang: null, nhan: 26, pad: 10, dep: 0.8 },
  gom: { k: 8, muc: 1, r: [5.2, 4.4], rk: [0, 0], rong: 44, lw: 1.8, quang: [16, 6], nhan: 22, pad: 8, dep: 0.85 },
  nho: { k: 0, muc: 2, r: [4, 4], rk: [0, 0], rong: 22, lw: 1.5, quang: [16, 6], nhan: 16, pad: 6, dep: 1 } };
// tầng 'nho' (thế giới, 2 quần đảo cách nhau chỉ ~26 px): 4 + 4 chấm theo mẫu cố định (px), cụm rộng ~30, cao ≤ 22 cho khỏi chạm nhau.
// Hoàng Sa: Lưỡi Liềm · An Vĩnh · Tri Tôn · Linh Côn — Trường Sa: Trường Sa · An Bang · Song Tử Tây · Vành Khăn
const BD_QD_NHO = { 'hoang-sa': [[-4, 1], [7, -4], [-13, 6], [9, 6]], 'truong-sa': [[-9, -1], [-3, 7], [5, -7], [10, 3]] };
// hộp tìm đảo do trang TỰ VẼ trong `dao` / `dat` của vùng tự thêm (không có quanDao): [kinh từ, kinh tới, vĩ từ, vĩ tới]
const BD_HOP_QD = { 'hoang-sa': [110.0, 113.8, 15.0, 17.9], 'truong-sa': [111.0, 116.6, 6.0, 12.2] };
// mô phỏng bản v1.4 (Hoàng Sa gom 3 chấm khi cụm hẹp, nhãn 16 / 26): thêm `bd_cu=v14` vào đường dẫn trang — CHỈ để thử máy soát bắt lệch (soat_mep.py --mo-phong v14)
const BD_CU_V14 = typeof location !== 'undefined' && /[?&]bd_cu=v14\b/.test(location.search), BD_SOAT = typeof location !== 'undefined' && /[?&]soat_mep=1\b/.test(location.search);

// --- các vùng: tam [kinh, vĩ] = điểm đặt giữa khung, ty = điểm ảnh / độ vĩ, dat: [{id, pts}], dao: elip, ho: nước trong đất, diem: địa danh (đặt ghim / đường theo tên) ---
const BAN_DO_VUNG = {
  'bac-thai-binh-duong': { tam: [-167, 61], ty: 30, noiBat: ['alaska'],
    dat: [{ id: 'nga', pts: BD_NGA }, { id: 'nga', pts: BD_SAKHALIN }, { id: 'nhat', pts: BD_HOKKAIDO }, { id: 'canada', pts: BD_CANADA }, { id: 'my', pts: BD_MY48 }, { id: 'alaska', pts: BD_ALASKA }, { id: 'alaska', pts: BD_KODIAK }],
    dao: BD_DAO_TBD, ho: [],
    diem: { sitka: [-135.3, 57.05], juneau: [-134.4, 58.3], anchorage: [-149.9, 61.2], nome: [-165.4, 64.5], kodiak: [-152.4, 57.8], 'eo-bering': [-169, 65.8], 'bien-bering': [-178, 58], petropavlovsk: [158.65, 53.0], anadyr: [177.5, 64.7], okhotsk: [143.2, 59.4], seattle: [-122.3, 47.6], vancouver: [-123.1, 49.3] } },
  'bac-my': { tam: [-105, 48], ty: 14, noiBat: ['my', 'alaska'],
    dat: [{ id: 'nga', pts: BD_NGA }, { id: 'greenland', pts: BD_GREENLAND }, ...BD_BAC_CUC.map(p => ({ id: 'canada', pts: p })), { id: 'canada', pts: BD_CANADA }, { id: 'canada', pts: BD_NEWFOUNDLAND }, { id: 'my', pts: BD_MY48 },
      { id: 'mexico', pts: BD_MEXICO }, ...BD_CARIBE.map(p => ({ id: 'caribe', pts: p })), { id: 'alaska', pts: BD_ALASKA }, { id: 'alaska', pts: BD_KODIAK }],
    dao: BD_DAO_TBD.filter(d => d[2] > 0.45), ho: BD_HO_LON,
    diem: { washington: [-77.0, 38.9], 'new-york': [-74.0, 40.7], boston: [-71.1, 42.4], chicago: [-87.6, 41.9], dallas: [-96.8, 32.8], houston: [-95.4, 29.8], miami: [-80.2, 25.8], 'los-angeles': [-118.2, 34.05], 'san-francisco': [-122.4, 37.8],
      seattle: [-122.3, 47.6], denver: [-105, 39.7], 'mexico-city': [-99.1, 19.4], ottawa: [-75.7, 45.4], toronto: [-79.4, 43.7], vancouver: [-123.1, 49.3], anchorage: [-149.9, 61.2], sitka: [-135.3, 57.05], juneau: [-134.4, 58.3] } },
  'chau-au': { tam: [12, 50], ty: 26, noiBat: [],
    dat: [{ id: 'chau-phi', pts: BD_CHAU_PHI_BAC }, { id: 'chau-au', pts: BD_CHAU_AU }, { id: 'anh', pts: BD_ANH }, { id: 'ireland', pts: BD_IRELAND }, { id: 'iceland', pts: BD_ICELAND }, ...BD_DAO_DTH.map(p => ({ id: 'dao', pts: p }))],
    dao: [], ho: [BD_BIEN_DEN, BD_CASPIAN],
    diem: { london: [-0.1, 51.5], paris: [2.35, 48.85], berlin: [13.4, 52.5], rome: [12.5, 41.9], madrid: [-3.7, 40.4], lisbon: [-9.1, 38.7], amsterdam: [4.9, 52.4], brussels: [4.35, 50.85], vienna: [16.4, 48.2],
      stockholm: [18.1, 59.3], oslo: [10.75, 59.9], warsaw: [21.0, 52.2], athens: [23.7, 38.0], istanbul: [29.0, 41.0], 'st-petersburg': [30.3, 59.9], moscow: [37.6, 55.75], kyiv: [30.5, 50.45], geneva: [6.15, 46.2] } },
  'the-gioi': { tam: [11, 15], ty: 3.9, cosPhang: true, noiBat: [],
    dat: [{ id: 'bac-my', pts: BD_CANADA }, { id: 'bac-my', pts: BD_MY48 }, { id: 'bac-my', pts: BD_MEXICO }, { id: 'bac-my', pts: BD_ALASKA }, ...BD_BAC_CUC.map(p => ({ id: 'bac-my', pts: p })), { id: 'greenland', pts: BD_GREENLAND },
      ...BD_CARIBE.map(p => ({ id: 'caribe', pts: p })), { id: 'nam-my', pts: BD_NAM_MY }, { id: 'au-a', pts: BD_AU_A }, { id: 'chau-phi', pts: BD_CHAU_PHI }, { id: 'uc', pts: BD_UC }, { id: 'anh', pts: BD_ANH }, { id: 'ireland', pts: BD_IRELAND },
      { id: 'iceland', pts: BD_ICELAND }, { id: 'nhat', pts: BD_HOKKAIDO }, { id: 'nga', pts: BD_SAKHALIN }, ...BD_DAO_TG.map(([id, pts]) => ({ id, pts })),
      { id: 'viet-nam', pts: BD_VN, an: true }],   // v1.4: Việt Nam riêng, chỉ vẽ khi noiBat có 'viet-nam' (an = ẩn khi không nổi bật)
    dao: BD_DAO_TG_ELIP, ho: [BD_HUDSON, BD_BIEN_DEN, BD_CASPIAN],
    quanDao: { thuoc: ['viet-nam', 'au-a'], nhan: false },   // v1.4: 2 quần đảo tô màu đất Việt Nam (khối Âu-Á khi VN không nổi bật), nhãn tắt mặc định
    diem: { washington: [-77.0, 38.9], 'new-york': [-74.0, 40.7], 'san-francisco': [-122.4, 37.8], london: [-0.1, 51.5], paris: [2.35, 48.85], moscow: [37.6, 55.75], beijing: [116.4, 39.9], tokyo: [139.7, 35.7],
      'ha-noi': [105.85, 21.0], 'tp-hcm': [106.7, 10.8], singapore: [103.8, 1.35], sydney: [151.2, -33.9], dubai: [55.3, 25.2], cairo: [31.2, 30.0], 'sao-paulo': [-46.6, -23.5], 'cape-town': [18.4, -33.9], mumbai: [72.9, 19.1], anchorage: [-149.9, 61.2],
      'hoang-sa': [112.0, 16.45], 'truong-sa': [113.7, 9.7] } },
  // v1.4 — Việt Nam + láng giềng (Lào, Campuchia, Thái Lan, Myanmar, nam Trung Quốc, Hải Nam, Đài Loan, Philippines, Malaysia, Borneo) + Biển Đông đủ Hoàng Sa, Trường Sa (nhãn bật mặc định)
  'viet-nam': { tam: [109, 15.3], ty: 36, noiBat: ['viet-nam'],
    tong: { 'trung-quoc': 'langGieng', 'thai-lan': 'langGieng', 'dai-loan': 'langGieng', philippines: 'langGieng', indonesia: 'langGieng', lao: 'langGieng2', malaysia: 'langGieng2', 'nam-a': 'langGieng2', borneo: 'langGieng2', campuchia: 'langGieng3', myanmar: 'langGieng3' },
    dat: [{ id: 'nam-a', pts: BD_NAM_A }, { id: 'trung-quoc', pts: BD_TQ }, { id: 'trung-quoc', pts: BD_HAI_NAM }, { id: 'myanmar', pts: BD_MM }, { id: 'thai-lan', pts: BD_THAI }, { id: 'lao', pts: BD_LAO },
      { id: 'campuchia', pts: BD_CPC }, { id: 'malaysia', pts: BD_MAL }, { id: 'indonesia', pts: BD_DAO_TG[2][1] }, { id: 'borneo', pts: BD_BORNEO }, { id: 'dai-loan', pts: BD_DAI_LOAN }, ...BD_PHI.map(p => ({ id: 'philippines', pts: p })),
      { id: 'viet-nam', pts: BD_VN }, { id: 'viet-nam', pts: BD_PHU_QUOC }],
    dao: [[106.6, 8.68, 0.2, 0.13, 'viet-nam'], [124.2, 9.85, 0.38, 0.25, 'philippines']], ho: [BD_BIEN_HO],
    quanDao: { thuoc: ['viet-nam'], nhan: true },
    ten: { 'viet-nam': ['Việt Nam', 105.4, 22.05], lao: ['Lào', 102.5, 19.6], campuchia: ['Campuchia', 104.5, 12.1], 'thai-lan': ['Thái Lan', 101.0, 15.6], 'trung-quoc': ['Trung Quốc', 110.5, 24.0],
      myanmar: ['Myanmar', 96.6, 21.4], philippines: ['Philippines', 122.4, 16.2], malaysia: ['Malaysia', 102.1, 4.3], 'bien-dong': ['Biển Đông', 113.2, 13.6] },
    diem: { 'ha-noi': [105.85, 21.03], 'hai-phong': [106.68, 20.86], 'nam-dinh': [106.17, 20.42], vinh: [105.68, 18.68], hue: [107.58, 16.46], 'da-nang': [108.2, 16.05], 'quy-nhon': [109.22, 13.77], 'nha-trang': [109.19, 12.24],
      'tp-hcm': [106.7, 10.78], 'sai-gon': [106.7, 10.78], 'can-tho': [105.78, 10.03], 'ca-mau': [105.15, 9.18], 'phu-quoc': [103.96, 10.23], 'hoang-sa': [112.0, 16.45], 'truong-sa': [113.7, 9.7],
      vientiane: [102.6, 17.97], 'phnom-penh': [104.92, 11.56], bangkok: [100.5, 13.75], yangon: [96.16, 16.8], 'hong-kong': [114.17, 22.3], 'quang-chau': [113.26, 23.13], manila: [120.98, 14.6], 'kuala-lumpur': [101.7, 3.14] } },
};
// ghim đỏ (gốc = mũi ghim chạm đất)
function ghimDo(x, y, s = 1, mau = NEN_MAU.banDo.ghim) {
  at(x, y, 0, s, () => { ell(0, 2, 11, 4, 'rgba(10,30,30,0.3)', 0);
    shp(c => { c.moveTo(0, 0); c.bezierCurveTo(-8, -14, -19, -24, -19, -36); c.arc(0, -36, 19, Math.PI, 0); c.bezierCurveTo(19, -24, 8, -14, 0, 0); c.closePath(); }, mau, 2.6); ell(0, -36, 8, 8, '#f6f4ef', 2); });
}
// máy bay chở khách nhìn ngang, mũi hướng +x; goc = hướng bay (radian). Bay sang trái thì tự lật để không lộn ngược
function mayBayNgang(x, y, s = 1, goc = 0) {
  const trai = Math.cos(goc) < 0;
  at(x, y, trai ? goc - Math.PI : goc, s, () => { ctx.save(); ctx.scale(trai ? 1 : -1, 1);
    poly([[30, -8], [62, -50], [80, -50], [66, -6]], '#f4f4f2', 2.2);
    shp(c => { c.moveTo(-110, 0); c.quadraticCurveTo(-110, -16, -86, -18); c.lineTo(70, -12); c.quadraticCurveTo(90, -8, 92, 0); c.quadraticCurveTo(80, 10, 60, 12); c.lineTo(-86, 14); c.quadraticCurveTo(-110, 12, -110, 0); c.closePath(); }, '#f4f4f2', 2.4);
    poly([[-30, 2], [30, 4], [-6, 40], [-26, 40]], '#c9cbcd', 2.2); shp(c => rrect(c, -38, 10, 34, 14, 7), '#d9dadb', 2);
    for (let i = 0; i < 9; i++) ell(-70 + i * 14, -4, 2.6, 3, '#3b3d40', 0);
    shp(c => { c.moveTo(-104, -4); c.quadraticCurveTo(-98, -12, -88, -12); c.lineTo(-90, -3); c.closePath(); }, '#3b3d40', 0);
    ctx.restore(); });
}
// v1.4 — khung thế giới đang nhìn thấy qua máy quay hiện tại (le = lề an toàn, phần của khung mỗi phía): [x0, y0, x1, y1]
function bdKhungNhin(le = 0) { const T = ctx.getTransform().inverse(), a = T.transformPoint(new DOMPoint(W * le, H * le)), b = T.transformPoint(new DOMPoint(W * (1 - le), H * (1 - le)));
  return [Math.min(a.x, b.x), Math.min(a.y, b.y), Math.max(a.x, b.x), Math.max(a.y, b.y)]; }
// v1.4 — nhãn chữ nổi trên bản đồ (trắng viền đen; chữ có dấu Việt luôn Sriracha). (x, y) = điểm neo; ke: 'giua' (neo = tâm chữ) | 'phai' | 'trai' | 'tren' | 'duoi' (chữ nằm phía đó của neo).
// Tự dời vào trong vùng an toàn 5 % mép khung đang nhìn → máy đẩy / lia không cắt chữ. them = [[x, y, ke], ...] chỗ đặt dự phòng: chọn chỗ phải dời ít nhất
// (chỗ đầu được ưu tiên 12 px) → khi máy đẩy sát, nhãn nhảy sang phía còn chỗ thay vì trượt đè lên vật. toiDa: phải dời xa hơn thì KHÔNG vẽ (tên nước: khỏi trượt sang nước khác).
// Trả [x, y] tâm chữ, hoặc null khi không vẽ
function bdNhan(txt, x, y, co, ke = 'giua', them = [], toiDa = Infinity) {
  txt = chuNFC(txt); ctx.save(); ctx.font = `${co}px ${/[^\u0000-\u00ff]/.test(txt) ? 'Sriracha' : phongNoi()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const hw = ctx.measureText(txt).width / 2 + co * 0.25, hh = co * 0.7, R = bdKhungNhin(0.05);
  let tot = null;
  [[x, y, ke], ...them].forEach(([cx, cy, k], i) => { cx += k === 'phai' ? hw : k === 'trai' ? -hw : 0; cy += k === 'tren' ? -hh : k === 'duoi' ? hh : 0;
    const X = R[2] - R[0] > 2 * hw ? Math.min(Math.max(cx, R[0] + hw), R[2] - hw) : (R[0] + R[2]) / 2, Y = R[3] - R[1] > 2 * hh ? Math.min(Math.max(cy, R[1] + hh), R[3] - hh) : (R[1] + R[3]) / 2;
    const d = Math.hypot(X - cx, Y - cy) + (i ? 12 : 0); if (!tot || d < tot[2]) tot = [X, Y, d]; });
  if (tot[2] > toiDa) { ctx.restore(); return null; }
  veChuNoi(txt, tot[0], tot[1], co * 0.13, typeof viManh === 'function' ? co * viManh() : 0); ctx.restore(); return [tot[0], tot[1]];
}
// v1.4 — khung nhìn (hoặc tâm bản đồ) có chạm Biển Đông (BD_BIEN_DONG) không: tâm trong vùng · tâm / 4 góc khung nhìn trong vùng · lưới điểm của vùng hiện trên khung (kể cả bản lặp ±360°)
function bdCoBienDong(tam, ll, kx, k, lap) {
  const [l0, l1, b0, b1] = BD_BIEN_DONG, trong = (lon, la) => (((lon - l0) % 360) + 360) % 360 <= l1 - l0 && la >= b0 && la <= b1;
  if (trong(tam[0], tam[1])) return true;
  const T = ctx.getTransform(), Ti = T.inverse();
  for (const [sx, sy] of [[W / 2, H / 2], [0, 0], [W, 0], [0, H], [W, H]]) { const p = Ti.transformPoint(new DOMPoint(sx, sy)); if (trong(tam[0] + (p.x - 640) / kx, tam[1] - (p.y - 360) / k)) return true; }
  for (let lon = l0; lon <= l1; lon += 2) for (let la = b0; la <= b1; la += 1.7) { const [x, y] = ll(lon, la);
    for (const s of lap ? [0, -360, 360] : [0]) { const X = x + s * kx, sx = T.a * X + T.c * y + T.e, sy = T.b * X + T.d * y + T.f; if (sx >= 0 && sx <= W && sy >= 0 && sy <= H) return true; } }
  return false;
}
// o = { vung: 'bac-thai-binh-duong'|'bac-my'|'chau-au'|'the-gioi'|'viet-nam' (v1.4), noiBat: [id, ...] (đất xanh non; [] = mọi đất xanh non; mặc định theo vùng),
//       tam: [kinh, vĩ] (dời tâm, v1.3: dời tự do, đã sửa gấp ±180), lap (v1.3: lặp ngang ±360°, mặc định bật khi tam khác tâm vùng), ty: 1 (nhân độ phóng của vùng), nong: true (dải nước nông quanh bờ),
//       ghim: [[x, y, giây], ...] hoặc [['tên', giây], ...]  — x, y trong 0..1 = toạ độ thường hoá của khung 1280×720; ngoài 0..1 = [kinh độ, vĩ độ]; chuỗi = địa danh trong BAN_DO_VUNG[vung].diem
//       coGhim: 1, duong: {kieu: 'may_bay'|'tau'|null, diem: [điểm, ...] (cùng 3 cách viết như ghim, không có giây), tu, den (giây bắt đầu / tới nơi), cong: true, co: cỡ xe, an: false (ẩn xe khi tới)} hoặc mảng nhiều đường,
//       mau, bien,
//       v1.4: nhanDao: true|false|{co, hs: 'chữ', ts: 'chữ'} (nhãn "Hoàng Sa" / "Trường Sa"; mặc định bật ở 'viet-nam', tắt ở 'the-gioi'),
//             tenNuoc: true | [mã, ...] | {mã: 'chữ' | ['chữ', kinh, vĩ]} (tên nước + "Biển Đông"; mặc định tắt), coTen,
//             quanDao / hoangSa / truongSa: false → TẮT đảo (chỉ để thử máy chặn: khung có Biển Đông mà thiếu đảo thì báo LOI_BAN_DO) }
// Trả về { xy: điểm => [x, y] (đổi kinh/vĩ / tên / thường hoá ra toạ độ thế giới), diem: {tên: [x, y]}, quanDao: {'hoang-sa': [x, y], 'truong-sa': [x, y]} (v1.4) }
function banDo(t = 0, o = {}) {
  const V = BAN_DO_VUNG[o.vung || 'bac-my'] || BAN_DO_VUNG['bac-my'], M = Object.assign({}, NEN_MAU.banDo, o.mau || {}), K = nenKhung(o.bien);
  const tam = o.tam || V.tam, k = V.ty * (o.ty || 1), kx = k * (V.cosPhang ? 1 : Math.cos(tam[1] * D2R));
  const ll = (lon, la) => { const d = ((lon - tam[0] + 540) % 360) - 180; return [640 + d * kx, 360 - (la - tam[1]) * k]; };
  const xy = p => { if (typeof p === 'string') { const d = V.diem[p]; if (!d) { console.log('banDo: vùng ' + (o.vung || 'bac-my') + ' không có địa danh "' + p + '"'); return [640, 360]; } return ll(d[0], d[1]); }
    if (p[0] >= 0 && p[0] <= 1 && p[1] >= 0 && p[1] <= 1) return [p[0] * 1280, p[1] * 720]; return ll(p[0], p[1]); };
  const nb = o.noiBat || V.noiBat || [], mauDat = id => (!nb.length || nb.indexOf(id) >= 0) ? M.dat : ((V.tong && M[V.tong[id]]) || M.langGieng);   // v1.4: V.tong = tông ô liu riêng từng nước láng giềng
  // v1.3 — `tam` dời tự do (sửa gấp ±180): mỗi điểm vẫn dời kinh độ về [tâm − 180, tâm + 180) như cũ. Đa giác nào VẮT qua đường cắt (kinh tuyến tâm ± 180,
  // có cạnh nhảy > 180°) thì trải liền kinh độ (không gấp), rồi vẽ bản gốc + bản dời ±360° kẹp trong dải [tâm − 180, tâm + 180]. Đa giác ôm cực (Nam Cực) khép qua cực.
  // o.lap (lặp ngang; mặc định BẬT khi `tam` khác tâm vùng): mọi đất vẽ thêm bản dời ±360° nếu chạm khung + biên, không kẹp → máy quay lùi cũng không thấy vết cắt thẳng.
  // Đa giác không vắt giữ đúng điểm cũ, tâm mặc định không lặp → tâm mặc định ra trùng điểm ảnh bản v1.2.
  const lonD = lon => ((lon - tam[0] + 540) % 360) - 180, xD = d => 640 + d * kx, yLa = la => 360 - (la - tam[1]) * k, lech = a => ((a + 540) % 360) - 180;
  const traiLien = pts => {
    const n = pts.length, ds = pts.map(p => lonD(p[0]));
    let vat = false;
    for (let i = 0; i < n && !vat; i++) { const j = (i + 1) % n; if (Math.abs(ds[j] - ds[i]) > 180 && !(Math.abs(pts[i][1]) >= 89.9 && Math.abs(pts[j][1]) >= 89.9)) vat = true; }   // cạnh dọc cực không tính
    if (!vat) return { Q: pts.map((p, i) => [xD(ds[i]), yLa(p[1]), p[2]]), cat: null, lo: Math.min(...ds), hi: Math.max(...ds) };
    const du = [ds[0]]; for (let i = 1; i < n; i++) du.push(du[i - 1] + lech(pts[i][0] - pts[i - 1][0]));
    const vong = du[n - 1] + lech(pts[0][0] - pts[n - 1][0]) - du[0];
    if (Math.abs(vong) > 180) {   // ôm cực (Nam Cực): chép đường bờ 5 vòng liền rồi khép qua cực ở rất xa ngoài khung → không có cạnh dọc giả, không cần bản dời
      const cuc = pts.reduce((s, p) => s + p[1], 0) / n < 0 ? -90 : 90, T = Math.sign(vong) * 360, bo = pts.map((p, i) => [du[i], p[1], p[2]]).filter(q => Math.abs(q[1]) < 89.9), Qc = [];
      for (let m = -2; m <= 2; m++) bo.forEach(q => Qc.push([xD(q[0] + m * T), yLa(q[1]), q[2]]));
      Qc.push([Qc[Qc.length - 1][0], yLa(cuc)], [Qc[0][0], yLa(cuc)]);
      return { Q: Qc, cat: null, cuc: true, lo: -1e9, hi: 1e9 };
    }
    const Q = pts.map((p, i) => [xD(du[i]), yLa(p[1]), p[2]]);
    const lo = Math.min(...du), hi = Math.max(...du);
    return { Q, cat: [0, -360, 360].filter(s => hi + s > -180 && lo + s < 180), lo, hi };
  };
  const xCat0 = xD(-180), xCat1 = xD(180);
  const lap = o.lap !== undefined ? !!o.lap : !!(o.tam && o.tam[0] !== V.tam[0]), le = 340 / kx, dK0 = (K.X0 - 640) / kx - le, dK1 = (K.X1 - 640) / kx + le;
  const ve = (p, fn) => { if (p.cuc) return fn();
    if (lap) { [0, -360, 360].forEach(s => { if (p.hi + s < dK0 || p.lo + s > dK1) return; if (!s) return fn(); ctx.save(); ctx.translate(s * kx, 0); fn(); ctx.restore(); }); return; }
    if (!p.cat) return fn();
    p.cat.forEach(s => { ctx.save(); ctx.beginPath(); ctx.rect(xCat0, K.Y0 - 4000, xCat1 - xCat0, K.Y1 - K.Y0 + 8000); ctx.clip(); ctx.translate(s * kx, 0); fn(); ctx.restore(); }); };
  // đường bờ mềm: cong Catmull-Rom đi QUA từng điểm (địa danh vẫn đúng chỗ so với bờ); o.muot = false → gấp khúc
  const path = pts => { const P = [], T = traiLien(pts);
    T.Q.forEach(p => { const L = P[P.length - 1]; if (!L || Math.hypot(p[0] - L[0], p[1] - L[1]) > 0.5) P.push(p); });
    while (P.length > 3 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) <= 0.5) P.pop();
    const n = P.length;
    return Object.assign(c => { c.moveTo(P[0][0], P[0][1]);
      for (let i = 0; i < n; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
        if (o.muot === false) { c.lineTo(p2[0], p2[1]); continue; }
        const a = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], b = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        c.bezierCurveTo(a[0], a[1], b[0], b[1], p2[0], p2[1]); }
      c.closePath(); }, { cat: T.cat, lo: T.lo, hi: T.hi, cuc: T.cuc }); };
  const elip = d => Object.assign(c => { const [x, y] = ll(d[0], d[1]); c.moveTo(x + d[2] * kx, y); c.ellipse(x, y, d[2] * kx, d[3] * k, 0, 0, 7); }, { lo: lonD(d[0]) - d[2], hi: lonD(d[0]) + d[2] });
  const hinh = [...V.dat.filter(d => !d.an || nb.indexOf(d.id) >= 0).map(d => ({ id: d.id, p: path(d.pts) })), ...(V.dao || []).map(d => ({ id: d[4], p: elip(d), e: d }))];
  // v1.4 — QUẦN ĐẢO HOÀNG SA + TRƯỜNG SA (sách 5.9.6): tô cùng màu đất Việt Nam, đảo cỡ tối thiểu 7 px (khung 1280); cụm hẹp hơn 60 px (vùng thế giới) gom thành 3 / 4 chấm
  const QD = V.quanDao, coHS = !!QD && o.quanDao !== false && o.hoangSa !== false, coTS = !!QD && o.quanDao !== false && o.truongSa !== false;
  const idVN = QD ? (QD.thuoc.find(id => hinh.some(h => h.id === id)) || QD.thuoc[QD.thuoc.length - 1]) : null, quanDao = [];
  // v1.5 — HAI QUẦN ĐẢO CÂN NHAU: một cách vẽ chung, TẦNG chọn theo k và dùng chung cho cả 2 (BD_QD_TANG):
  //   'day' (k ≥ 30, vd viet-nam ty ≥ 0,83): đủ 12 + 12 đảo, chấm theo cấp, giãn vừa đủ cho 2 đảo gần nhất không dính
  //   'gom' (8 ≤ k < 30, vd viet-nam ty < 0,83, the-gioi ty ≥ 2): 8 + 8 chấm (Hoàng Sa vẫn có Lưỡi Liềm, An Vĩnh, Tri Tôn, Linh Côn), mỗi cụm rộng ≥ 44 px
  //   'nho' (k < 8, thế giới cỡ thường): 4 + 4 chấm tròn cùng cỡ theo mẫu BD_QD_NHO (vùng tự đưa danh sách đảo: lấy đảo mức 2, cụm rộng 22 px)
  //   Vùng tự thêm có thể đưa danh sách đảo riêng: quanDao: { thuoc, nhan, hs: [[kinh, vĩ, cấp, mức], ...], ts: [...] } (thiếu `mức` = hiện ở mọi tầng)
  const tang = k >= BD_QD_TANG.day.k ? 'day' : k >= BD_QD_TANG.gom.k ? 'gom' : 'nho', TG = BD_QD_TANG[tang];
  if (BD_CU_V14) [['hoang-sa', BD_HOANG_SA, coHS], ['truong-sa', BD_TRUONG_SA, coTS]].forEach(([ma, ds, co]) => { if (!co) return;   // mô phỏng v1.4 (chỉ để thử máy soát), y cách vẽ cũ
    const lo = Math.min(...ds.map(d => d[0] - d[2])), hi = Math.max(...ds.map(d => d[0] + d[2])), bo = Math.min(...ds.map(d => d[1] - d[3])), ba = Math.max(...ds.map(d => d[1] + d[3]));
    const cl = (lo + hi) / 2, gon = (hi - lo) * kx < 60, [cx, cy] = ll(cl, (bo + ba) / 2), r0 = gon ? 4 : 7;
    const dots = gon ? BD_QD_GON[ma].map(([a, b]) => [cx + a * r0 * 2.4, cy + b * r0 * 2.4, r0, r0]) : ds.map(d => { const [x, y] = ll(d[0], d[1]); return [x, y, Math.max(d[2] * kx, r0), Math.max(d[3] * k, r0 * 0.8)]; });
    const hop = [Math.min(...dots.map(d => d[0] - d[2])), Math.min(...dots.map(d => d[1] - d[3])), Math.max(...dots.map(d => d[0] + d[2])), Math.max(...dots.map(d => d[1] + d[3]))];
    quanDao.push({ ma, dots, hop, tam: [cx, cy], p: { lo: lonD(cl) + (hop[0] - cx) / kx - 1, hi: lonD(cl) + (hop[2] - cx) / kx + 1 },
      quang: gon ? [16, 6] : [clamp(k * 1.1, 14, 40), clamp(k * 0.4, 6, 16)], lw: gon ? 1.5 : 2, co: gon ? 16 : 26, pad: gon ? 6 : 10 });
  });
  else [['hoang-sa', (QD && QD.hs) || BD_HS, coHS], ['truong-sa', (QD && QD.ts) || BD_TS, coTS]].forEach(([ma, ds0, co]) => { if (!co || !ds0.length) return;
    const ds = ds0.filter(d => (d[3] === undefined ? 2 : d[3]) >= TG.muc);
    const lo = Math.min(...ds0.map(d => d[0])), hi = Math.max(...ds0.map(d => d[0])), bo = Math.min(...ds0.map(d => d[1])), ba = Math.max(...ds0.map(d => d[1]));
    const cl = (lo + hi) / 2, cb = (bo + ba) / 2, [cx, cy] = ll(cl, cb), off = ds.map(d => [lech(d[0] - cl) * kx, -(d[1] - cb) * k]);
    const rL = Math.max(TG.rk[0] * k, TG.r[0]), rN = Math.max(TG.rk[1] * k, TG.r[1]);
    let g = 1;
    if (tang === 'day') { let dm = Infinity; for (let i = 0; i < off.length; i++) for (let j = i + 1; j < off.length; j++) dm = Math.min(dm, Math.hypot(off[i][0] - off[j][0], off[i][1] - off[j][1]));
      if (dm > 0 && dm < Infinity) g = Math.max(1, (2 * rN + 2) / dm); }   // 2 đảo gần nhất cách nhau ≥ 2 chấm nhỏ + 2 px
    else { const xs = off.map(p => p[0]), ys = off.map(p => p[1]), sp = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); if (sp > 0) g = Math.max(1, TG.rong / sp); }
    const dots = tang === 'nho' && ds0 === (ma === 'hoang-sa' ? BD_HS : BD_TS) ? BD_QD_NHO[ma].map(([a, b]) => [cx + a, cy + b, rL, rL * TG.dep])
      : ds.map((d, i) => { const r = d[2] ? rL : rN; return [cx + off[i][0] * g, cy + off[i][1] * g, r, r * TG.dep]; });
    const hop = [Math.min(...dots.map(d => d[0] - d[2])), Math.min(...dots.map(d => d[1] - d[3])), Math.max(...dots.map(d => d[0] + d[2])), Math.max(...dots.map(d => d[1] + d[3]))];
    quanDao.push({ ma, dots, hop, tam: [cx, cy], p: { lo: lonD(cl) + (hop[0] - cx) / kx - 1, hi: lonD(cl) + (hop[2] - cx) / kx + 1 },
      quang: TG.quang || [clamp(k * 1.1, 14, 40), clamp(k * 0.4, 6, 16)], lw: TG.lw, co: TG.nhan, pad: TG.pad });
  });
  nenRect(M.sau, K.X0, K.Y0, K.X1, K.Y1);
  if (o.nong !== false) { const w1 = clamp(k * 10, 60, 320), w2 = w1 * 0.32;
    [[M.vua, w1], [M.nong, w2]].forEach(([col, w]) => { ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w;
      hinh.forEach(h => { ctx.beginPath(); if (h.e) ve(h.p, () => { const [x, y] = ll(h.e[0], h.e[1]); ctx.beginPath(); ctx.ellipse(x, y, h.e[2] * kx + w / 2, h.e[3] * k + w / 2, 0, 0, 7); ctx.fill(); }); else ve(h.p, () => { ctx.beginPath(); h.p(ctx); ctx.stroke(); }); });   // đảo elip: tô elip nở rộng (nét rộng quanh elip nhỏ bị vỡ vòng)
      quanDao.forEach(q => { const wq = col === M.vua ? q.quang[0] : q.quang[1]; ve(q.p,() => q.dots.forEach(([x, y, rx, ry]) => { ctx.beginPath(); ctx.ellipse(x, y, rx + wq / 2, ry + wq / 2, 0, 0, 7); ctx.fill(); })); });   // v1.4: quầng nước nông quanh đảo, hẹp hơn quầng bờ
      ctx.restore(); }); }
  hinh.forEach(h => ve(h.p, () => shp(h.p, mauDat(h.id), 3.4)));
  quanDao.forEach(q => ve(q.p, () => q.dots.forEach(([x, y, rx, ry]) => ell(x, y, rx, ry, mauDat(idVN), q.lw))));
  (V.ho || []).forEach(pts => { const p = path(pts); ve(p, () => shp(p, M.nong, 3)); });
  // đường đứt + xe
  const ds = !o.duong ? [] : Array.isArray(o.duong) ? o.duong : [o.duong], xe = [];
  ds.forEach(d => {
    const P0 = d.diem.map(xy); let P = P0;
    if (d.cong !== false && P0.length > 2) { P = []; for (let i = 0; i < P0.length - 1; i++) { const a = P0[Math.max(0, i - 1)], b = P0[i], c2 = P0[i + 1], e = P0[Math.min(P0.length - 1, i + 2)];
      for (let j = 0; j < 12; j++) { const u = j / 12, u2 = u * u, u3 = u2 * u; P.push([0, 1].map(m => 0.5 * (2 * b[m] + (-a[m] + c2[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c2[m] - e[m]) * u2 + (-a[m] + 3 * b[m] - 3 * c2[m] + e[m]) * u3))); } } P.push(P0[P0.length - 1]); }
    const Ls = [0]; for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const u = d.tu === undefined ? 1 : E.inOut(seg(t, d.tu, d.den === undefined ? d.tu + 2 : d.den)), Lh = u * Ls[Ls.length - 1];
    let i = 1; while (i < P.length - 1 && Ls[i] < Lh) i++;
    const f = (Lh - Ls[i - 1]) / Math.max(1e-6, Ls[i] - Ls[i - 1]), head = [lerp(P[i - 1][0], P[i][0], clamp(f)), lerp(P[i - 1][1], P[i][1], clamp(f))], goc = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]);
    if (Lh > 0.5) { ctx.save(); ctx.setLineDash([16, 13]); line([...P.slice(0, i), head], 4, d.mau || M.duong); ctx.restore(); }
    if (d.kieu && !(d.an && u >= 1)) xe.push([d, head, goc]);
  });
  // v1.4 — nhãn quần đảo (Hoàng Sa bên phải cụm, Trường Sa trên cụm) + tên nước; chữ nổi, tự dời vào vùng an toàn 5 % mép khung đang nhìn (máy đẩy không cắt chữ)
  // v1.5 — 2 nhãn cùng cỡ (theo tầng, `nhanDao.co` đặt chung cho cả 2); bỏ chỗ đặt nhãn đè lên cụm đảo kia (bản đồ nhỏ: nhãn Trường Sa không chen vào Hoàng Sa); `nhanDao.hs: false` = bỏ nhãn Hoàng Sa (chỉ để thử máy soát)
  const thay = (x0, y0, x1, y1) => { const R = bdKhungNhin(); for (const s of lap ? [0, -360, 360] : [0]) { const d = s * kx; if (x1 + d > R[0] && x0 + d < R[2] && y1 > R[1] && y0 < R[3]) return d; } return null; };
  const nhanQD = o.nhanDao !== undefined ? o.nhanDao : !!(QD && QD.nhan), daNhan = {}, hopNhan = [];   // hopNhan: hộp nhãn quần đảo đã vẽ (tên nước tránh đè)
  const doChu = (chu, co) => { const s = chuNFC(chu); ctx.save(); ctx.font = `${co}px ${[...s].some(ch => ch.charCodeAt(0) > 255) ? 'Sriracha' : phongNoi()}`; const hw = ctx.measureText(s).width / 2 + co * 0.25; ctx.restore(); return [hw, co * 0.7]; };   // nửa rộng / nửa cao như bdNhan
  if (nhanQD) { const on = typeof nhanQD === 'object' ? nhanQD : {};
    quanDao.forEach(qd => { const d = thay(...qd.hop); if (d === null) return; const hs = qd.ma === 'hoang-sa', chu0 = on[hs ? 'hs' : 'ts']; if (chu0 === false) return;
      const co = on.co || qd.co, pad = qd.pad, chu = chu0 || (hs ? 'Hoàng Sa' : 'Trường Sa');
      const [x0, y0, x1, y1] = qd.hop.map((v, i) => i % 2 ? v : v + d), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, P = { phai: [x1 + pad, cy, 'phai'], tren: [cx, y0 - pad, 'tren'], duoi: [cx, y1 + pad, 'duoi'], trai: [x0 - pad, cy, 'trai'] };
      let thu = hs ? ['phai', 'tren', 'duoi', 'trai'] : ['tren', 'duoi', 'phai', 'trai'];
      const khac = BD_CU_V14 ? null : quanDao.find(o2 => o2 !== qd);
      const [hw, hh] = doChu(chu, co);
      if (khac) { const [a0, b0, a1, b1] = khac.hop.map((v, i) => i % 2 ? v : v + d);
        const de = kk => { const [ax, ay] = P[kk], X = ax + (kk === 'phai' ? hw : kk === 'trai' ? -hw : 0), Y = ay + (kk === 'tren' ? -hh : kk === 'duoi' ? hh : 0); return X + hw > a0 - 2 && X - hw < a1 + 2 && Y + hh > b0 - 2 && Y - hh < b1 + 2; };
        const t2 = thu.filter(kk => !de(kk)); if (t2.length) thu = t2; }
      const [ax, ay, ak] = P[thu[0]], c = bdNhan(chu, ax, ay, co, ak, thu.slice(1).map(kk => P[kk])); if (c) { daNhan[qd.ma] = co; if (!BD_CU_V14) hopNhan.push([c[0] - hw, c[1] - hh, c[0] + hw, c[1] + hh]); } }); }
  if (o.tenNuoc) { const tn = o.tenNuoc, VT = V.ten || {}, ds2 = Array.isArray(tn) ? tn : Object.keys(typeof tn === 'object' ? tn : VT), co = o.coTen || clamp(k * 0.75, 15, 28);
    ds2.forEach(id => { let v = (typeof tn === 'object' && !Array.isArray(tn) && tn[id]) || VT[id]; if (!v) return; if (typeof v === 'string') { if (!VT[id]) return; v = [v, VT[id][1], VT[id][2]]; }
      const [x, y] = ll(v[1], v[2]), d = thay(x, y, x, y); if (d === null) return;
      const [hw, hh] = doChu(v[0], co), dy = [0, -2.2 * hh, 2.2 * hh].find(e => !hopNhan.some(b => x + d + hw > b[0] && x + d - hw < b[2] && y + e + hh > b[1] && y + e - hh < b[3]));   // v1.5: đè nhãn quần đảo thì dời lên / xuống, hết chỗ thì bỏ
      if (dy !== undefined) bdNhan(v[0], x + d, y + dy, co, 'giua', [], co * 2); }); }   // tên nước dời quá 2 cỡ chữ thì bỏ
  // v1.4 + v1.5 — MÁY CHẶN (sách 5.9.6). Mỗi lần vẽ ghi lại: số đảo từng quần đảo, cỡ chấm, cỡ nhãn, có trong khung nhìn không (window.BAN_DO_GHI; soat_mep=1 thì in dòng BAN_DO_GHI cho máy soát).
  //   Khung nhìn / tâm chạm Biển Đông mà: thiếu 1 quần đảo · HOẶC lệch (bên ít < 1/2 số đảo bên nhiều · chỉ 1 quần đảo có nhãn khi cả 2 trong khung · cỡ nhãn chênh > 25 %)
  //   → console.error('LOI_BAN_DO: …') + window.LOI_BAN_DO (render.js đẩy ra stderr, soat_mep.py in TRƯỢT).
  //   Vùng tự thêm không có quanDao: đếm đảo trang tự vẽ trong `dao` (elip) / `dat` (đa giác nhỏ) nằm ở chỗ 2 quần đảo (BD_HOP_QD); nhãn những vùng này vẽ ngoài banDo nên không đo được (ghi null).
  const gs = typeof GT === 'number' ? GT : t, vung = o.vung || 'bac-my', coBD = bdCoBienDong(tam, ll, kx, k, lap);
  const ghiQD = ma => { const qd = quanDao.find(x => x.ma === ma);
    if (qd) return { dao: qd.dots.length, r: +(qd.dots.reduce((s, d) => s + d[2], 0) / qd.dots.length).toFixed(1), nhan: daNhan[ma] || 0, thay: thay(...qd.hop) !== null };
    if (QD) return { dao: 0, r: 0, nhan: 0, thay: false };
    const [a, b, c, e] = BD_HOP_QD[ma], trong = (lon, la) => ((((lon - a) % 360) + 360) % 360) <= b - a && la >= c && la <= e, rs = [], hop = [Infinity, Infinity, -Infinity, -Infinity];
    const them = (lon, la, rr) => { const [x, y] = ll(lon, la); rs.push(rr * kx); hop[0] = Math.min(hop[0], x - rr * kx); hop[1] = Math.min(hop[1], y - rr * k); hop[2] = Math.max(hop[2], x + rr * kx); hop[3] = Math.max(hop[3], y + rr * k); };
    (V.dao || []).forEach(e2 => { if (e2[2] < 0.8 && trong(e2[0], e2[1])) them(e2[0], e2[1], e2[2]); });
    V.dat.forEach(d2 => { if (d2.an && nb.indexOf(d2.id) < 0) return; const xs = d2.pts.map(p => p[0]), ys = d2.pts.map(p => p[1]), l0 = Math.min(...xs), l1 = Math.max(...xs), v0 = Math.min(...ys), v1 = Math.max(...ys);
      if (l1 - l0 < 1.2 && v1 - v0 < 1.2 && trong((l0 + l1) / 2, (v0 + v1) / 2)) them((l0 + l1) / 2, (v0 + v1) / 2, (l1 - l0) / 2); });
    return { dao: rs.length, r: rs.length ? +(rs.reduce((s, v) => s + v, 0) / rs.length).toFixed(1) : 0, nhan: null, thay: rs.length ? thay(...hop) !== null : false }; };
  const ghi = { giay: +gs.toFixed(2), vung, bienDong: coBD, tang: BD_CU_V14 ? 'v14' : tang, nguon: QD ? 'quanDao' : 'dao', hs: ghiQD('hoang-sa'), ts: ghiQD('truong-sa') };
  if (typeof window !== 'undefined') { const W2 = window.BAN_DO_GHI = window.BAN_DO_GHI || []; W2.push(ghi); if (W2.length > 200) W2.splice(0, W2.length - 200); }
  if (BD_SOAT && coBD) console.log('BAN_DO_GHI ' + JSON.stringify(ghi));
  if (coBD) { const loi = [], a = ghi.hs, b = ghi.ts;
    if (!a.dao || !b.dao) { const thieu = [!a.dao && 'Hoàng Sa', !b.dao && 'Trường Sa'].filter(Boolean).join(' + ');
      const ly = !QD ? 'vùng không có dữ liệu 2 quần đảo' : 'đã tắt bằng ' + (o.quanDao === false ? 'quanDao: false' : [o.hoangSa === false && 'hoangSa: false', o.truongSa === false && 'truongSa: false'].filter(Boolean).join(', '));
      loi.push(`thiếu ${thieu} — vùng '${vung}' (${ly}), khung nhìn có Biển Đông (kinh 105–121°E, vĩ 5–22°N)`); }
    else { if (Math.min(a.dao, b.dao) < Math.max(a.dao, b.dao) * 0.75) loi.push(`lệch số đảo: Hoàng Sa ${a.dao}, Trường Sa ${b.dao} (bên ít dưới 3/4 bên nhiều; bộ vẽ cùng số đảo 12/12 · 8/8 · 4/4) — vùng '${vung}'`);   // v1.5: siết 1/2 → 3/4 để bắt cả vùng tự vẽ 6/10
      if (a.thay && b.thay && a.nhan !== null && b.nhan !== null) {
        if (!a.nhan !== !b.nhan) loi.push(`lệch nhãn: chỉ ${a.nhan ? 'Hoàng Sa' : 'Trường Sa'} có nhãn, cả 2 quần đảo đều trong khung — vùng '${vung}'`);
        else if (a.nhan && Math.abs(a.nhan - b.nhan) / Math.max(a.nhan, b.nhan) > 0.25) loi.push(`lệch cỡ nhãn: Hoàng Sa ${a.nhan}, Trường Sa ${b.nhan} (chênh ${Math.round(Math.abs(a.nhan - b.nhan) / Math.max(a.nhan, b.nhan) * 100)} % > 25 %) — vùng '${vung}'`); } }
    loi.forEach(s => console.error(`LOI_BAN_DO: ${s} · giây ${gs.toFixed(2)}`));
    if (loi.length && typeof window !== 'undefined') (window.LOI_BAN_DO = window.LOI_BAN_DO || []).push({ vung, giay: +gs.toFixed(2), loi }); }
  // ghim (thấp vẽ sau, đè ghim cao). v1.5: cú pháp đúng [kinh, vĩ, giây] · [x, y, giây] (0..1) · ['tên', giây]; viết lồng [[kinh, vĩ], giây] hoặc thiếu số → LOI_BAN_DO: ghim sai cú pháp (vẫn vẽ nếu đoán được chỗ)
  const ghimDs = [];
  (o.ghim || []).forEach(g0 => { let p = null, gi, sai = '';
    if (!Array.isArray(g0)) sai = 'không phải mảng';
    else if (typeof g0[0] === 'string') { p = xy(g0[0]); gi = g0[1]; if (typeof gi !== 'number') sai = 'thiếu giây — đúng là [\'tên\', giây]'; }
    else if (Array.isArray(g0[0])) { sai = 'viết lồng [[kinh, vĩ], giây] — đúng là [kinh, vĩ, giây]'; if (typeof g0[0][0] === 'number' && typeof g0[0][1] === 'number') { p = xy([g0[0][0], g0[0][1]]); gi = g0[1]; } }
    else if (g0.length < 3 || ![g0[0], g0[1], g0[2]].every(v => typeof v === 'number' && isFinite(v))) { sai = 'thiếu số — đúng là [kinh, vĩ, giây], [x, y, giây] (0..1) hoặc [\'tên\', giây]'; if (typeof g0[0] === 'number' && typeof g0[1] === 'number') { p = xy([g0[0], g0[1]]); gi = g0[2]; } }
    else { p = xy([g0[0], g0[1]]); gi = g0[2]; }
    if (sai) console.error(`LOI_BAN_DO: ghim sai cú pháp ${JSON.stringify(g0)}: ${sai} · giây ${gs.toFixed(2)}`);
    if (p) ghimDs.push([p, typeof gi === 'number' && isFinite(gi) ? gi : 0]); });
  ghimDs.sort((a, b) => a[0][1] - b[0][1]).forEach(([p, g]) => {
    const dt = q(t) - g; if (dt < 0) return; ghimDo(p[0], p[1], (o.coGhim || 1) * key(dt, [[0, 0.3], [0.1, 1.18], [0.2, 1]], E.out)); });
  xe.forEach(([d, h, goc]) => d.kieu === 'tau' ? tauBuom(h[0], h[1] + 6, d.co || 0.3, Math.cos(goc) < 0 ? -1 : 1, t) : mayBayNgang(h[0], h[1], d.co || 0.8, goc));
  const diem = {}; Object.keys(V.diem).forEach(n => { diem[n] = xy(n); });
  return { xy, diem, quanDao: Object.fromEntries(quanDao.map(q => [q.ma, q.tam])) };
}

// Last updated: 2026-12-12 by em con v1.5 bản đồ — v1.5: Hoàng Sa cân Trường Sa (BD_HS / BD_TS 12 + 12 đảo, tầng day / gom / nho chung cho 2 quần đảo theo BD_QD_TANG, BD_QD_NHO, cùng cỡ chấm + nhãn, nhãn tránh cụm kia, tên nước tránh nhãn quần đảo), máy chặn "đủ + cân" (BAN_DO_GHI, lệch số đảo / nhãn / cỡ nhãn, đếm đảo trong `dao` của vùng tự thêm qua BD_HOP_QD, mô phỏng `bd_cu=v14`), ghim sai cú pháp → LOI_BAN_DO cảnh báo; phố Việt xưa nhaPhoViet + nenPhoVietXua + denGang + NEN_MAU.phoViet, canhNgoaiCua kieu 'pho-viet-xua', ngoai 'pho-viet-xua' | 'dem-viet-xua' — cảnh không có Biển Đông ra trùng điểm ảnh v1.4. Trước đó v1.4: vùng banDo 'viet-nam' (Đông Nam Á, biên chung, 3 tông ô liu V.tong), Hoàng Sa + Trường Sa (BD_HOANG_SA / BD_TRUONG_SA) ở 'viet-nam' + 'the-gioi', nhãn bdNhan tự dời vào vùng an toàn, tenNuoc, máy chặn LOI_BAN_DO (bdCoBienDong); nenBenCang thoi 'chieu'|'dem' (nenBenThoi, hangCay, mayHong, NEN_MAU.benThoi) — không ghi thoi / vùng không có Biển Đông ra trùng điểm ảnh v1.3. Trước đó v1.3: banDo sửa gấp ±180 (đa giác vắt đường cắt trải liền + bản dời ±360°, Nam Cực khép qua cực, `lap` lặp ngang khi dời tâm; tâm mặc định trùng điểm ảnh); cửa sổ theo thời: canhNgoaiCua + nhaXua + thapChuong, nenPhongGiamDoc / nenVanPhongDem tham số `thoi: 'xua'` + `ngoai: 'pho-xua'|'dem-xua'|'cay'|'cay-dem'|'troi-dem'|'troi'` (mặc định giữ hình cũ); NEN_MAU.kemLanh (eS1zZK 308.0), xamXanh (H5GYXh 72.0), ngoaiCua. Trước đó v1.2: thêm 3 nền ngoài trời dày (nenNgoaiTroiCo, nenNgoaiTroiTuyet, nenBenCang) + đồ cảnh (cayThong, tangDa, nhaGo, coBay, tuyetRoi, tauBuom) + bản đồ banDo 4 vùng (ghim, đường đứt, máy bay / tàu); banCheo: tham số doNghieng (vẫn nhận goc). Trước đó 2026-12-12 tạo (v1.1): 5 nền + nenPhu + banCheo / banDem / khanGia / bucNoi
