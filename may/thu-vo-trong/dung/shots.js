// 1 cảnh thử với VỎ TRỐNG: chỉ dùng hàm của lớp máy (camera, line, ell, key, on…) + 2 hàm của vỏ trống
const T01 = { t0: 0, t1: 2.0, draw(t) {
  camera(1 + 0.02 * t, 640, 360);                      // máy: phóng chậm
  ctx.fillStyle = '#9a9a9a'; ctx.fillRect(-100, -100, 1500, 900);
  line([[-100, 560], [1400, 560]], 3);
  nguoiQue(lerp(300, 640, E.inOut(seg(t, 0, 1.2))), 560, 1.2, on(t, 1.2) ? 1 : 0);
  if (on(t, 0.6)) chuTrong('vỏ trống · lớp máy chạy được', 640, 120);
} };
