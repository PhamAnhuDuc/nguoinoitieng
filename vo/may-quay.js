// ===== LỚP VỎ KÊNH MẪU · may-quay.js — kiểu máy quay + nhịp diễn của kênh mẫu =====
// LUẬT MẶC ĐỊNH (v1.1): mỗi cảnh mặc định CAM.zoom chậm 1–1,8 %/s; chỉ CAM.hold khi khung kênh mẫu cùng loại đứng yên. Đoạn GIỮ của CAM.ease,
// CAM.hold, thẻ đen, thẻ chương đều bị do_nhip.py tính là 'yên' (đích yên 3–26 % thời gian, cả đoạn 60 s).
// Kênh mẫu đời mới: ~1/4 thời gian máy YÊN, ~60 % cảnh có phóng (chậm tuyến tính 0,6–1,8 %/s hoặc bật nhanh rồi dừng), có lia/đẩy êm có giữ.
function blink(t, tb) { const f = Math.round(t * FPS) - Math.round(tb * FPS); return ['half', 'closed', 'closed', 'half'][f] || null; }
// ---- máy quay đời mới: YÊN (23 % thời gian), phóng chậm tuyến tính, bật nhanh rồi dừng, lia êm có giữ ----
const CAM = {
  hold: (z = 1, cx = 640, cy = 360) => camera(z, cx, cy),
  zoom: (t, z0, rate, cx = 640, cy = 360) => camera(z0 * (1 + rate * t), cx, cy),               // rate = %/s (0.01 = 1 %/s)
  ease: (t, ks) => { // ks: [[t, z, cx, cy], ...] lia/phóng êm giữa các điểm giữ
    let a = ks[0], b = ks[0];
    for (let i = 1; i < ks.length; i++) if (t >= ks[i - 1][0]) { a = ks[i - 1]; b = ks[i]; }
    if (t >= ks[ks.length - 1][0]) { a = b = ks[ks.length - 1]; }
    const u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
    camera(lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u));
  },
};
