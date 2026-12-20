// ===== VỎ TRỐNG · kieu.js — vỏ tối giản để chứng minh lớp máy không phụ thuộc vỏ kênh mẫu =====
// Không phông riêng, không nhân vật kênh mẫu: nền xám + người que đơn giản. Dùng làm khung khi làm vỏ cho kiểu mới.
(function () {
  KIEU.ten = 'trong';
  KIEU.lwk = 1;
  KIEU.tone = { mul: '#ffffff', vig: 0, vigR: 0.45 };
  KIEU.phong = [];
})();
// người que tối giản: đầu tròn + thân 1 nét + tay chân que
function nguoiQue(x, y, s = 1, giơTay = 0) {
  at(x, y, 0, s, () => {
    line([[0, -60], [0, -200]], 6); ell(0, -240, 40, 40, '#ffffff', 6);
    line([[0, -60], [-30, 0]], 6); line([[0, -60], [30, 0]], 6);
    line([[0, -170], [-50, -120]], 6); line([[0, -170], [50, -170 - 60 * giơTay]], 6);
  });
}
// chữ hệ thống, không viền
function chuTrong(txt, x, y, size = 40) { screen(); ctx.font = `${size}px sans-serif`; ctx.fillStyle = '#222'; ctx.textAlign = 'center'; ctx.fillText(txt, x, y); }
