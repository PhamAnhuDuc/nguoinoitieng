// ví dụ 1 cảnh (chép S06 của vo/vi-du-day-du) — mẫu cách viết 1 cảnh cho bộ dựng chính
// envelope() là đồ riêng đề: nằm ở vo/vi-du-de/blockbuster.js, index.html nạp thêm tệp đó sau vo/kieu.js
// ---------- S06 (15.15–17.70): 2 nhà sáng lập cận ngang ngực, quay 3/4 vào nhau, tờ NETFLIX dán tường + nhãn tên (chép 1GowFT 108.5 / 226.5 + PJ4QiF 1.0) ----------
const S06 = { t0: 15.15, t1: 17.7, draw(t) {
  CAM.zoom(t, 1.0, 0.006, 640, 360);                          // phóng rất chậm
  ctx.fillStyle = '#a54e47'; ctx.fillRect(-60, -60, 1400, 840);   // tường đỏ gạch (mẫu máy từ 1GowFT 108.5)
  poly([[1000, -60], [1340, -60], [1340, 800], [1000, 800]], '#e8d5ba', 2.6); // cột tường kem
  [[60, 300], [380, 360]].forEach(([x, y]) => shp(c => rrect(c, x, y, 170, 70, 3), null, 2.4, '#8f413b'));
  poly([[-60, 500], [1000, 462], [1000, 800], [-60, 800]], '#88343e', 2.6);  // ván ốp chân tường đỏ sẫm, chạy chéo
  poly([[-60, 492], [1000, 454], [1000, 470], [-60, 508]], '#c4555f', 2.4);
  for (let k = 0; k < 12; k++) line([[k * 90 - 40, 506 - k * 3.2], [k * 90 - 52, 800]], 2, '#6f2a31');
  // cửa sổ góc phải bị mép cắt
  poly([[1080, -40], [1340, -40], [1340, 330], [1080, 340]], '#f2efe6', 3); poly([[1100, -20], [1340, -20], [1340, 314], [1100, 322]], '#bcd6e2', 2.6); line([[1100, 150], [1340, 146]], 9, '#f2efe6');
  // tờ giấy viết tay NETFLIX dán băng keo
  at(560, 82, -0.04, 1, () => { poly([[-120, -46], [120, -50], [124, 46], [-116, 50]], '#fbfaf5', 2.8); envelope(-40, 2, 92, -0.08, ''); label('→', 34, 2, 40, '#2a2420'); ell(84, 0, 26, 26, '#2a2420', 2.4); poly([[76, -12], [76, 12], [96, 0]], '#f4efe6', 0); [[-112, -44], [112, -48]].forEach(([x, y]) => poly([[x - 16, y - 9], [x + 16, y - 9], [x + 16, y + 9], [x - 16, y + 9]], 'rgba(232,222,170,0.9)', 0)); });
  // thùng các-tông chồng sau lưng (vật kể chuyện: đĩa chờ gửi)
  [[1180, 520, 220, 150], [1210, 380, 170, 130]].forEach(([x, y, w, h]) => { poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], '#c79a6a', 2.8); line([[x - w / 2, y - h + 26], [x + w / 2, y - h + 26]], 2.2, '#9a7346'); line([[x, y - h], [x, y - h + 26]], 2.2, '#9a7346'); });
  label('DVDs', 1180, 470, 34);
  const tt = q(t), up = on(t, 0.35), yay = GT >= 16.92;
  // F2 trái, quay 3/4 sang phải, mép dưới cắt ngang ngực
  drawChar(P(F2, { x: 330, y: 1160, s: 1.7, facing: 1, look: 0.8, legs: false, shadow: false,
    mouth: yay ? 'D' : (tt >= 0.9 ? 'o' : 'line'), eyes: yay ? 'happy' : (blink(t, 0.6) || 'open'), brows: tt >= 0.9 && !yay ? 'raised' : null,
    arms: [{ from: SH_R, a: 70, L: 200, b: 0.2 }] }));
  // F1 phải, quay 3/4 sang trái, giơ phong bì đỏ lên giữa 2 người
  drawChar(P(F1, { x: 920, y: 1130, s: 1.8, facing: -1, look: 0.8, legs: false, shadow: false,
    mouth: yay ? 'D' : 'smile', eyes: yay ? 'happy' : 'open',
    arms: [{ from: SH_L, to: up ? [-150, -390] : [-110, -200], b: up ? -0.25 : 0.1, front: true, hold: () => envelope(-6, -4, 74, -0.18, 'NETFLIX') }] }));
  // nhãn tên chỉ vào NGƯỜI (tsZIyy 26.0): 2 mũi tên tới 2 nhà sáng lập
  nameTag('Netflix', 548, 196, 16.92, 590, 206, 500, 250);
  nameTag('', 548, 196, 16.92, 690, 182, 735, 140);
} };

