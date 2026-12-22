// ===== bo-phu-de.js — v2.4 (22/12/2026, chủ kênh quyết) =====
// BỎ HẲN phụ đề thoại chữ trắng nghiêng đặt cạnh đầu người nói (sayNguoi / sayText).
// Lý do: khối chữ trắng chiếm tới nửa khung, che mặt và che nền; kênh đã có giọng đọc rõ.
// Nạp SAU vo/kieu.js và dien-anh.js trong index.html của dự án.

(function () {
  const khong = function () { };
  if (typeof sayNguoi === 'function') { window.sayNguoi = khong; }
  if (typeof sayText === 'function') { window.sayText = khong; }
  window.PHU_DE_TAT = true;
})();
