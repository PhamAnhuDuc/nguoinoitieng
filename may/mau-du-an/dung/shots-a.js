// MẪU 1 CẢNH. Tên toàn cục khác (hàm, hằng) phải có tiền tố riêng của tệp (vd a_) — mọi tệp chung một phạm vi.
// Trước khi vẽ: mở mau/S01.jpg (khung kênh mẫu cùng loại, sinh bằng may/cong-cu/khung_mau.py) và vẽ theo nó.
const S01 = { t0: 0, t1: 3.0, draw(t) {
  CAM.zoom(t, 1.0, 0.012, 640, 360);                      // MẶC ĐỊNH phóng chậm 1,2 %/s. Chỉ CAM.hold khi khung mẫu đứng yên (thẻ, cận vật). CAM.ease: đoạn giữ tính là yên
  nenPhu('#bead97');                                       // phủ kín khung + biên 20 % (sách 7.18). Màu lấy từ bảng mau_nen_mac_dinh / do_bao_hoa.py --mau. Nền dày: dùng hàm trong vo/nen.js
  poly([[-300, 610], [1580, 530], [1580, 1000], [-300, 1000]], '#5a3f33', 3);   // sàn phủ cả biên
  drawChar(P(F1, { x: 640, y: 700, s: 0.9,   // không truyền arms thì có tay buông mặc định
 facing: 1, look: 0.3, mouth: on(t, 1.5) ? 'smile' : 'line', eyes: blink(t, 0.8) || 'open',
    arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: on(t, 1.0) ? -30 : 80, L: 190, b: 0.2, point: on(t, 1.0) }] }));
  typeOn('Dallas, 2000', 40, 670, 0.3);                   // địa danh: mặc định góc DƯỚI trái, chân chữ x 40, y 670 (sách 10.3.4; ví dụ đầy đủ S16, S18). Trên trái (34, 70) chỉ khi đáy khung bận (ví dụ S01). Đề Việt: KIEU.ngonNgu = 'vi' → tự dùng Sriracha
} };
