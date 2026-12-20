// bài thử nền v1.4 (vo/nen.js): bản đồ Việt Nam đủ Hoàng Sa + Trường Sa (vùng 'viet-nam', nhãn tự dời vào vùng an toàn) + bến chiều / đêm (nenBenCang thoi).
// Nạp SAU shots-v13.js (dùng chung camThu, QS, V2, KIEM).
// N23 vùng viet-nam mặc định (nhãn 2 quần đảo, ghim) · N24 viet-nam + tên nước, máy đẩy mạnh về phía Hoàng Sa (thử nhãn không bị mép cắt)
// N25 vùng the-gioi phóng vào Đông Nam Á (cụm đảo gom chấm + nhãn, Việt Nam nổi bật) · N26 bến chiều tà · N27 bến đêm · N28 sông chiều không cầu (cảnh lập). Mỗi cảnh 1,5 s.
// Thử MÁY CHẶN: &loi=tat (N23 tắt cả 2 quần đảo, N25 tắt Hoàng Sa) · &loi=vung (N23 vẽ vùng 'chau-au' dời tâm vào Biển Đông: vùng không có dữ liệu đảo) → soat_mep.py phải in TRƯỢT ở đúng cảnh.

const LOI = QS.get('loi') || '';
const N23 = { t0: 33.0, t1: 34.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  if (LOI === 'vung') return banDo(t, { vung: 'chau-au', tam: [110, 14], lap: false });
  banDo(t, { vung: 'viet-nam', quanDao: LOI === 'tat' ? false : undefined, noiBat: V2 ? [] : undefined, ghim: [['ha-noi', 0.15], ['tp-hcm', 0.5]],
    duong: { kieu: 'tau', diem: ['hai-phong', [108.6, 18.5], 'da-nang'], tu: 0.3, den: 1.4, co: 0.22 } });
} };
const N24 = { t0: 34.5, t1: 36.0, draw(t) {
  camThu(() => CAM.ease(t, [[0, 1.0, 640, 360], [0.2, 1.0, 640, 360], [1.4, 1.55, 880, 300]]));
  banDo(t, { vung: 'viet-nam', tenNuoc: true, ghim: [['hoang-sa', 0.4]] });
} };
const N25 = { t0: 36.0, t1: 37.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.015, 640, 360));
  banDo(t, { vung: 'the-gioi', tam: [112, 14], ty: 2.6, lap: false, noiBat: ['viet-nam'], nhanDao: true, hoangSa: LOI === 'tat' ? false : undefined, ghim: [['ha-noi', 0.2]] });
} };
// N26 — bến chiều tà: trời tím → cam, mây hồng, hàng cây khối tán, vệt nắng trên nước; 1 người đứng trên cầu
const N26 = { t0: 37.5, t1: 39.0, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenBenCang(t, V2 ? { thoi: 'chieu', lat: true, tau: { x: 1100, s: 0.8 }, mat: { x: 520 } } : { thoi: 'chieu' });
  drawChar(P(GUEST, { x: n.cau[0], y: n.cau[1], s: 0.62, facing: 1, look: 0.45, mouth: 'line' }));
} };
// N27 — bến đêm: trời xanh đen, trăng + vệt trăng, đèn cột sáng
const N27 = { t0: 39.0, t1: 40.5, vig: 0.3, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenBenCang(t, { thoi: 'dem', tau: { x: 1080, s: 0.8 } });
  drawChar(P(F2, { x: n.cau[0], y: n.cau[1], s: 0.6, facing: -1, look: 0.4, mouth: 'line', arms: [] }));
} };
// N28 — sông chiều không cầu (cảnh lập không người): tàu buồm giữa sông, bờ cây khối tán, lật bố cục
const N28 = { t0: 40.5, t1: 42.0, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  nenBenCang(t, { thoi: 'chieu', lat: true, cau: false, chan: 300, tau: { x: 760, y: 520, s: 0.85, dir: 1 }, mat: { x: 380 }, hat: 9 });
} };
