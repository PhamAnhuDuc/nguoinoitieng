// ===== LỚP VỎ KÊNH MẪU · vi-du-de/blockbuster.js — ĐỒ RIÊNG của đề ví dụ "hãng thuê băng" (đoạn 60 giây mẫu) =====
// KHÔNG nạp mặc định (kieu.js không gọi tệp này). Đề nào cần thì thêm 1 dòng vào index.html của dự án, SAU dòng vo/kieu.js:
//   <script src="../../../vo/vi-du-de/blockbuster.js"></script>
// Đề mới: chép tệp này thành vi-du-de/<đề>.js rồi đổi chữ / màu, hoặc gọi thẳng đồ chung (phongBi trong do-vat.js).
// Chữ viết tay, không chép logo thật.

// phong bì đỏ gửi đĩa — bản đề ví dụ của phongBi(), chữ mặc định NETFLIX (truyền '' để bỏ chữ)
function envelope(x, y, w, rot = 0, txt = 'NETFLIX') { phongBi(x, y, w, rot, txt, '#c4423b', '#7c2622', '#f4efe6'); }
// hộp băng VHS (gáy + nhãn)
function vhs(x, y, w, rot = 0, col = '#2f5e9e', lab = '#f0c84a') { at(x, y, rot, 1, () => { const h = w * 0.56; rect(-w / 2, -h / 2, w, h, col, 2.6); rect(-w * 0.36, -h * 0.3, w * 0.72, h * 0.34, lab, 2); line([[-w * 0.28, -h * 0.13], [w * 0.2, -h * 0.13]], 2, '#6a5a2a'); ell(-w * 0.2, h * 0.24, w * 0.08, w * 0.08, '#262626', 1.8); ell(w * 0.2, h * 0.24, w * 0.08, w * 0.08, '#262626', 1.8); }); }
// biển cửa hàng thuê băng xanh-vàng (dáng chữ nhật, không vé xé). lit = đèn sáng
function storeSign(x, y, w, lit = true, txt = 'BLOCKBUSTER') {
  const h = w * 0.24;
  rect(x - w / 2, y - h / 2, w, h, lit ? '#2f5f9f' : '#2b3646', 3);
  label(txt, x, y + 2, h * 0.52, lit ? '#f2c94c' : '#6b6a5a', 'center', 1.2);
  if (lit) { ctx.fillStyle = 'rgba(255,240,180,0.10)'; ctx.fillRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28); }
}

// Last updated: 2026-12-12 — tách khỏi do-vat.js (nền chung v1.1)
