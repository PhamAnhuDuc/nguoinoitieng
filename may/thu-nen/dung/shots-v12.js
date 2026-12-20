// bài thử nền v1.2 (vo/nen.js): 3 nền ngoài trời dày + bản đồ 4 vùng (ghim bật + đường đứt chạy theo t). Nạp SAU shots-thu.js (dùng chung camThu, QS, V2, KIEM).
// N6 đồng cỏ · N7 mùa đông tuyết · N8 bến cảng · N9 bản đồ bắc Thái Bình Dương · N10 bắc Mỹ · N11 châu Âu · N12 thế giới. Mỗi cảnh 1,5 s.

// N6 — đồng cỏ / đồi / rừng ngày (nenNgoaiTroiCo) + 2 người đi trên lối đất
const N6 = { t0: 7.5, t1: 9.0, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 370));
  const n = V2 ? nenNgoaiTroiCo(t, { lat: true, hat: 4, loi: false, rung: [-200, 700], cay: [[980, 470, 0.7, 'to']] }) : nenNgoaiTroiCo(t, { loi: 'dat' });
  drawChar(P(F1, { x: n.diem[0] - 90, y: n.diem[1], s: 0.55, facing: 1, look: 0.5, walk: t, mouth: 'smile' }));
  drawChar(P(F2, { x: n.diem[0] + 80, y: n.diem[1] + 6, s: 0.56, facing: -1, look: 0.5, walk: t, mouth: 'line' }));
} };

// N7 — mùa đông tuyết (nenNgoaiTroiTuyet): nhà gỗ đèn vàng + khói, cờ đỏ, tuyết rơi; 1 người áo đỏ đứng giữa
const N7 = { t0: 9.0, t1: 10.5, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = V2 ? nenNgoaiTroiTuyet(t, { lat: true, hat: 8, co: false, tuyetRoi: false, nha: { x: 760, s: 0.6 } }) : nenNgoaiTroiTuyet(t, { co: {}, tuyetRoi: 60 });
  drawChar(P(F2, { x: n.diem[0], y: n.diem[1], s: 0.6, facing: 1, look: 0.4, cloth: CLOTH.maroon, outfit: 'hoodie', mouth: 'line', arms: [] }));
} };

// N8 — bến cảng (nenBenCang): cầu gỗ chéo, tàu buồm neo, nước dải sóng; 1 người đứng trên cầu
const N8 = { t0: 10.5, t1: 12.0, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenBenCang(t, V2 ? { lat: true, tau: { x: 1080, s: 0.8 } } : {});
  drawChar(P(GUEST, { x: n.cau[0], y: n.cau[1], s: 0.62, facing: 1, look: 0.45, mouth: 'smile' }));
} };

// N9 — bản đồ bắc Thái Bình Dương (Alaska + Nga + biển Bering): tàu đi đường đứt Petropavlovsk → Sitka, ghim bật dần
const N9 = { t0: 12.0, t1: 13.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.02, 640, 360));
  banDo(t, { vung: 'bac-thai-binh-duong', ghim: [['sitka', 0.15], ['anchorage', 0.45], ['nome', 0.75], [-162, 66.6, 1.0]],
    duong: { kieu: 'tau', diem: ['petropavlovsk', 'bien-bering', [-158, 55.4], 'sitka'], tu: 0.1, den: 1.35 } });
} };

// N10 — bắc Mỹ: máy bay Washington → Anchorage, ghim các thành phố
const N10 = { t0: 13.5, t1: 15.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.05, -0.02, 640, 360));
  banDo(t, { vung: 'bac-my', ghim: [['washington', 0.1], ['chicago', 0.3], ['denver', 0.5], ['seattle', 0.7], ['anchorage', 1.2]],
    duong: { kieu: 'may_bay', diem: ['washington', [-100, 50], 'anchorage'], tu: 0.1, den: 1.3, co: 0.6 } });
} };

// N11 — châu Âu: máy bay London → St Petersburg, ghim. v=2: chỉ nước Anh nổi bật
const N11 = { t0: 15.0, t1: 16.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.015, 640, 360));
  banDo(t, { vung: 'chau-au', noiBat: V2 ? ['anh'] : [], ghim: [['london', 0.1], ['paris', 0.3], ['berlin', 0.5], ['st-petersburg', 1.2]],
    duong: { kieu: 'may_bay', diem: ['london', 'berlin', 'st-petersburg'], tu: 0.1, den: 1.3, co: 0.55 } });
} };

// N12 — thế giới giản lược: máy bay San Francisco → Tokyo qua Thái Bình Dương (đi về phía trái), ghim
const N12 = { t0: 16.5, t1: 18.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360));
  banDo(t, { vung: 'the-gioi', noiBat: ['bac-my'], ghim: [['new-york', 0.1], ['london', 0.3], ['tokyo', 0.6], ['ha-noi', 0.8], ['sydney', 1.0]],
    duong: { kieu: 'may_bay', diem: ['london', 'dubai', 'ha-noi'], tu: 0.1, den: 1.3, co: 0.35 } });
} };
