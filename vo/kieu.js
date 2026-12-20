// ===== LỚP VỎ KÊNH MẪU · kieu.js — CHỖ NẠP DUY NHẤT của vỏ (trang dựng chỉ cần 1 dòng <script src=".../vo/kieu.js">) =====
// Nạp sau may.js + sync.js. Tệp này: (1) đặt hằng số cái nhìn vào KIEU của máy, (2) khai phông, (3) nạp các tệp vỏ còn lại.
// Kiểu khác: chép lớp máy (may/), làm thư mục vỏ mới có kieu.js cùng cách nạp. Vỏ tối giản để thử: may/vo-trong/kieu.js.
(function () {
  const BASE = document.currentScript.src.replace(/[^\/]*$/, '');
  // ---- MỘT CHỖ ĐỔI độ sáng / tối góc / nét nền cho cả đoạn ----
  KIEU.ten = 'kenh-mau-doi-moi';
  KIEU.lwk = 1.4;                                            // nét nền/đồ vật: toàn cảnh >= ~7 px @1080 (người tự tính nét theo cỡ đầu trong nv2.js)
  KIEU.tone = { mul: '#ffffff', vig: 0.10, vigR: 0.45, vigMax: 0.30 };     // mul trắng = KHÔNG phủ xám; tối góc nhẹ. Cảnh đêm: VIG_DEM trong timeline.js của dự án. vigMax 0,30 = trần (v1.3): đặt VIG_DEM cao hơn cũng chỉ ra 0,30, vì tối góc mạnh hơn kéo viền/giữa xuống dưới dải kênh mẫu
  KIEU.phong = ['60px Kaushan', '60px Kalam', '30px Patrick', '60px Sriracha', '700 60px Merienda', '700 60px Dancing', '30px MeriendaVat'];
  // ---- v1.3 NGÔN NGỮ CHỮ TRÊN MÀN: 'en' (mặc định, Kaushan) · 'vi' (Sriracha đủ dấu, sách 10.1.2) ----
  // Đề tiếng Việt: thêm MỘT dòng ngay sau dòng nạp kieu.js trong index.html của dự án:  <script>KIEU.ngonNgu = 'vi';</script>
  // (chu.js đọc KIEU.ngonNgu lúc vẽ, nên đặt ở đâu trước khi chụp cũng được; giữ một chỗ là index.html cho dễ soát.)
  if (!KIEU.ngonNgu) KIEU.ngonNgu = 'en';
  // ---- v1.4 ĐỀ VIỆT: phông + góc nghiêng (chỉ có tác dụng khi KIEU.ngonNgu = 'vi'; tiếng Anh không đổi điểm ảnh nào) ----
  // KIEU.phongVi = 'sriracha' (mặc định) | 'merienda' (Merienda Bold) | 'dancing' (Dancing Script Bold) — so dáng: vo/phong/SO-PHONG-VIET.png
  // KIEU.nghiengVi = độ nghiêng thêm của chữ nổi Việt, độ. Bỏ trống = số riêng của phông (chu.js PHONG_VI): Sriracha 9° (gần độ
  //   nghiêng Kaushan kênh mẫu; v1.3 là 4°) · Merienda 9° · Dancing 0° (phông đã nghiêng sẵn, thêm 9° thành nghiêng quá)
  // KIEU.manhVi (tuỳ chọn) = độ làm mảnh (viền màu nền, tỉ lệ cỡ chữ) ghi đè số riêng của từng phông trong chu.js (PHONG_VI)
  // Đặt cùng chỗ với ngonNgu, ví dụ: <script>KIEU.ngonNgu = 'vi'; KIEU.phongVi = 'merienda';</script>
  if (!KIEU.phongVi) KIEU.phongVi = 'sriracha';
  // ---- v1.5 ĐỀ VIỆT: phông CHỮ TRÊN VẬT (label / propText) — chỉ có tác dụng khi KIEU.ngonNgu = 'vi' ----
  // KIEU.phongVatVi = 'merienda' (mặc định: Merienda nét 500, cỡ khớp Patrick, râu ư / ơ rõ ở 26 px) | 'sriracha' | 'dancing'
  //   | 'patrick' (tắt: giữ Patrick Hand như tiếng Anh; râu ư / ơ thấp, "Phương" ở 26 px đọc ra "Phuong"). Đo: may/cong-cu/doc_chu_nho.py
  if (!KIEU.phongVatVi) KIEU.phongVatVi = 'merienda';
  // ---- phông (OFL): Kaushan = phụ đề / thẻ / địa danh / nhãn tên · Patrick Hand = chữ trên vật (đủ dấu Việt) · Kalam = chữ đời cũ
  //      · Sriracha / Merienda / Dancing (vo/phong/) = thay Kaushan + Kalam khi KIEU.ngonNgu = 'vi' ----
  //      Merienda, Dancing là phông biến thiên (trục wght): mặt phông khai cố định 700 → gọi '60px Merienda' cũng ra Bold
  const st = document.createElement('style');
  st.textContent = [['Kaushan', 'fonts/KaushanScript-Regular.ttf'], ['Kalam', 'fonts/Kalam-Bold.ttf'], ['Patrick', 'fonts/PatrickHand-Regular.ttf'], ['Sriracha', 'phong/Sriracha-Regular.ttf'],
    ['Merienda', 'phong/merienda/Merienda-wght.ttf', 700, '87%'], ['Dancing', 'phong/dancing/DancingScript-wght.ttf', 700],   // Merienda mặt chữ to hơn ~15 % → size-adjust 87 % cho bằng cỡ Kaushan / Sriracha
    ['MeriendaVat', 'phong/merienda/Merienda-wght.ttf', 500, '78%']]   // v1.5 chữ trên vật đề Việt: cùng tệp Merienda, nét 500, 78 % → đầu chữ thường 467 / chữ hoa 661 như Patrick
    .map(([n, f, w, sa]) => `@font-face { font-family: '${n}'; src: url('${BASE}${f}');${w ? ` font-weight: ${w};` : ''}${sa ? ` size-adjust: ${sa};` : ''} }`).join('\n');
  document.head.appendChild(st);
  // ---- các tệp vỏ: nhân vật · máy quay + nhịp diễn · chữ · đồ vật/nền · vai mẫu ----
  ['nhan-vat/nv2.js', 'may-quay.js', 'chu.js', 'do-vat.js', 'nen.js', 'vai.js'].forEach(f => document.write(`<script src="${BASE}${f}"><\/script>`));
})();
