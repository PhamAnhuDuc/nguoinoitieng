// bài thử nền v1.3 (vo/nen.js): bản đồ dời tâm tự do (sửa gấp ±180) + cửa sổ theo thời (phố cổ) + 2 tông nền mát. Nạp SAU shots-v12.js (dùng chung camThu, QS, V2, KIEM).
// N13–N17 bản đồ thế giới tâm −42 / −100 / 150 / 180 / −170 (thêm &bd=bac-my | chau-au | bac-thai-binh-duong để thử vùng khác, vĩ độ tâm giữ của vùng)
// N18 phòng giám đốc thoi 'xua' ngày (v=2: ngoai 'cay') · N19 văn phòng đêm thoi 'xua' (v=2: ngoai 'troi') · N20 phòng giám đốc đêm xưa ('dem-xua', có trăng)
// N21 tường kem lạnh (NEN_MAU.kemLanh, eS1zZK 308.0) · N22 tường xám xanh nhạt (NEN_MAU.xamXanh, H5GYXh 72.0). Mỗi cảnh 1,5 s.

const BD_THU = QS.get('bd') || 'the-gioi';
const BD_VI = { 'the-gioi': null, 'bac-my': 48, 'chau-au': 50, 'bac-thai-binh-duong': 61 };
const banDoThu = (t, kinh, vi) => banDo(t, BD_THU === 'the-gioi'
  ? { vung: 'the-gioi', tam: [kinh, vi], ghim: [['london', 0.2], ['tokyo', 0.5], ['sydney', 0.8]] }
  : { vung: BD_THU, tam: [kinh, BD_VI[BD_THU]] });
const N13 = { t0: 18.0, t1: 19.5, draw(t) { camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360)); banDoThu(t, -42, 36); } };     // đúng ca vấp 9 (cận Đại Tây Dương)
const N14 = { t0: 19.5, t1: 21.0, draw(t) { camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360)); banDoThu(t, -100, 15); } };
const N15 = { t0: 21.0, t1: 22.5, draw(t) { camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360)); banDoThu(t, 150, 10); } };
const N16 = { t0: 22.5, t1: 24.0, draw(t) { camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360)); banDoThu(t, 180, 0); } };
const N17 = { t0: 24.0, t1: 25.5, draw(t) { camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360)); banDoThu(t, -170, 20); } };

// N18 — phòng giám đốc năm 1719: cửa sổ nhìn ra phố cổ thấp tầng (mái dốc, ống khói, cửa ô nhỏ, tháp chuông xa); v=2: cây ngoài cửa
const N18 = { t0: 25.5, t1: 27.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenPhongGiamDoc(t, V2 ? { thoi: 'xua', lat: true, cuaSo: { ngoai: 'cay', cot: 4, hang: 3 }, tranh: false, dongHo: [1010, 120, 44] }
    : { thoi: 'xua', cuaSo: { ngoai: 'pho', cot: 4, hang: 3, thapX: 0.3 }, dongHo: [1180, 110, 44] });
  drawChar(P(BOSS, { x: n.ghe[0] + (V2 ? -90 : 90), y: n.ghe[1] + 170, s: 1.1, legs: false, facing: V2 ? -1 : 1, look: 0.35, mouth: 'line', arms: [] }));
  const b = banCheo({ lat: V2, mau: 'nau' });
  const [px, py] = b.diem(0.4, 0.6); paperStack(px, py, 3, 0.9);
} };

// N19 — văn phòng đêm thời xưa: cửa sổ phố cổ đèn vàng ấm, thanh ngang cửa; v=2: trời sao + trăng
const N19 = { t0: 27.0, t1: 28.5, vig: 0.3, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.016, 610, 390));
  const n = nenVanPhongDem(t, { thoi: 'xua', ngoai: V2 ? 'troi' : undefined, cuaSo: [80, 40, 380, 300], tranh: false, vung: [760, 320, 480, 300] });
  drawChar(P(EXEC, { x: n.ghe[0], y: n.ghe[1] + 165, s: 1.05, facing: -1, look: 0.22, legs: false, shadow: false, arms: [], brows: 'worried', mouth: 'frown' }));
  banDem(t, {});
} };

// N20 — phòng giám đốc đêm thời xưa ('dem' + thoi 'xua' = 'dem-xua'), trăng
const N20 = { t0: 28.5, t1: 30.0, vig: 0.3, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenPhongGiamDoc(t, { thoi: 'xua', mau: { tuong: '#7d7262' }, cuaSo: { ngoai: 'dem', cot: 4, hang: 3, trang: true, hat: 5 }, tranh: false, chau: false, dongHo: [1150, 120, 44] });
  drawChar(P(BOSS, { x: n.ghe[0] + 90, y: n.ghe[1] + 170, s: 1.1, legs: false, facing: 1, look: 0.35, mouth: 'frown', arms: [] }));
  banCheo({ mau: 'toi' });
} };

// N21 — tường kem lạnh (eS1zZK 308.0): tường kem ngả xám xanh + dải chân tường tối, khung tranh gỗ + chậu cây ấm, 2 người
const N21 = { t0: 30.0, t1: 31.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 380));
  const M = NEN_MAU.kemLanh, K = nenKhung();
  nenPhu(M.tuong); nenRect(M.tuongToi, 1080, K.Y0, K.X1, 520); line([[1080, K.Y0], [1080, 520]], 2.4);
  nenRect(M.san, K.X0, 520, K.X1, K.Y1); line([[K.X0, 520], [K.X1, 520]], 3);
  frame(300, 220, 220, 160, (w, h) => { ctx.fillStyle = '#c9d8c4'; ctx.fillRect(-w / 2, -h / 2, w, h); poly([[-w / 2, h / 2], [-20, -6], [20, 14], [w / 2, -24], [w / 2, h / 2]], '#8aa07e', 1.8); });
  plant(1180, 540, 1.2);
  drawChar(P(F1, { x: 520, y: 760, s: 0.9, facing: 1, look: 0.4, legs: false, shadow: false, mouth: 'smile', arms: [] }));
  drawChar(P(F2, { x: 820, y: 770, s: 0.92, facing: -1, look: 0.4, legs: false, shadow: false, mouth: 'line', arms: [] }));
} };

// N22 — tường xám xanh nhạt (H5GYXh 72.0): tường + cột tối + sàn sáng, ghế sofa ấm, 1 người
const N22 = { t0: 31.5, t1: 33.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 370));
  const M = NEN_MAU.xamXanh, K = nenKhung();
  nenPhu(M.tuong); rect(860, K.Y0 - 10, 56, 520 - K.Y0 + 10, M.cot, 2.6);
  nenRect(M.san, K.X0, 520, K.X1, K.Y1); line([[K.X0, 520], [K.X1, 520]], 3);
  shp(c => rrect(c, 640, 70, 220, 60, 6), '#e2bf6e', 2.6);
  plant(200, 560, 1.3);
  shp(c => rrect(c, 380, 330, 560, 230, 30), '#5f7a72', 3); shp(c => rrect(c, 340, 420, 640, 200, 30), '#6b867e', 3); soft(660, 640, 330, 22);
  drawChar(P(GUEST, { x: 640, y: 690, s: 0.75, facing: 1, look: 0.4, legs: false, shadow: false, mouth: 'line', arms: [] }));
} };
