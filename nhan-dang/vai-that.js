// ============================================================================
// SỔ VAI NGƯỜI THẬT — mỗi người một dòng, dùng lại cho mọi video của kênh.
// Nạp sau net-mat.js. Thêm người mới: chép một khối, đổi nét. Luật: LUAT-NHAN-DANG.md
// Mỗi vai PHẢI ghi: nguồn ảnh tham chiếu + 3 dấu nhận ra đã chọn.
// ============================================================================

const DA_LEATHER = ['#26272a', '#1a1b1d', '#34353a'];

// --- Jensen Huang (NVIDIA) ------------------------------------------------
// 3 dấu: áo khoác da đen · tóc bạc vuốt ngược trán cao · kính gọng vuông dày
// tham chiếu: ảnh báo chí GTC (hình dáng chung, không chép khung của kênh nào)
const JENSEN = {
  skinC: SKIN.peach, cloth: DA_LEATHER, outfit: 'suit', tie: false, shirt: '#1a1b1d',
  hairStyle: 'none', glasses: false,
  quan: '#2c2e32', giay: '#17181a',           // quần sáng hơn giày một bậc, không thì hai thứ dính làm một
  hair: '#b6b1a8', hairHi: '#c8c3ba',        // BẮT BUỘC: cảnh quay lưng dùng tóc sau đầu của bộ, phải cùng màu với nét tóc tự vẽ
  after: ND(
    tocVuotNguoc({ mau: '#b6b1a8', hoi: 0.26, phong: 1.04 }),
    nhanTran(3, { y0: -0.37, buoc: 0.125, w: 0.29 }),
    chanChim(2), ranhMuiMa({ dam: 2.1 }),
    kinhDay('vuong', { rong: 0.42, cao: 0.27, bo: 7 }),
    aoKhoacDa()
  ),
};

// --- Alice Huang (Megaspeed) ----------------------------------------------
// 3 dấu: tóc đen dài buộc đuôi · áo vest xanh rêu cổ lọ · không kính
// GHI CHÚ NGUỒN (N6): KHÔNG tìm được ảnh tham chiếu đã kiểm chứng cho người này.
// Đây là TẠO HÌNH PHÂN BIỆT trung tính (để người xem tách khỏi các vai khác), KHÔNG phải chân dung.
// Vẽ ở trạng thái bình thường, không nét chế giễu (N4) — bà chưa bị truy tố ở thời điểm video.
const ALICE = {
  skinC: SKIN.peach, cloth: CLOTH.green, outfit: 'suit', tie: false, shirt: '#e8e4da',
  hairStyle: 'none', glasses: false,
  quan: '#3a4038', giay: '#20231f',
  hair: '#2b2722', hairHi: '#3d382f',        // bẫy 1: cảnh quay lưng lấy màu này
  after: ND(
    duoiNgua({ mau: '#2b2722' }),
    chanChim(1),
    coLo({ mau: '#4a5a46' })
  ),
};

// --- Kimberly Powell (Nvidia, PCT mảng y tế) ------------------------------
// 3 dấu: tóc nâu sáng ngang vai · vest đỏ mận · dây thẻ nhân viên đeo cổ
// GHI CHÚ NGUỒN (N6): không có ảnh tham chiếu đã kiểm chứng — tạo hình phân biệt trung tính, không phải chân dung.
const POWELL = {
  skinC: SKIN.peach, cloth: CLOTH.maroon, outfit: 'suit', tie: false, shirt: '#f0ece1',
  hairStyle: 'none', glasses: false,
  quan: '#4a3036', giay: '#241a1c',
  hair: '#6b4a32', hairHi: '#8a6442',
  after: ND(
    tocBuXu({ mau: '#6b4a32', phong: 1.02 }),
    chanChim(1), ranhMuiMa({ dam: 1.4 }),
    theDeoCo({ day: '#2f3a44', the: '#d9d2bc' })
  ),
};

// --- Colette Kress (Nvidia, giám đốc tài chính) ---------------------------
// 3 dấu: tóc vàng tro cắt ngắn · vest xanh than · nếp nhăn trán rõ
// GHI CHÚ NGUỒN (N6): không có ảnh tham chiếu đã kiểm chứng — tạo hình phân biệt trung tính, không phải chân dung.
const KRESS = {
  skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', tie: false, shirt: '#f0ece1',
  hairStyle: 'none', glasses: false,
  quan: '#2b3344', giay: '#191d26',
  hair: '#b9a989', hairHi: '#cdbfa3',
  after: ND(
    tocBuXu({ mau: '#b9a989', phong: 0.94 }),
    nhanTran(2, { y0: -0.36, buoc: 0.12, w: 0.26 }),
    tuiMat({ dam: 1.2 }), chanChim(2)
  ),
};

// --- Wally Liaw (đồng sáng lập Super Micro) -------------------------------
// 3 dấu: hói trán cao tóc muối tiêu · kính tròn mỏng · áo sơ mi xanh nhạt không cà vạt
// GHI CHÚ NGUỒN (N6): không có ảnh tham chiếu đã kiểm chứng — tạo hình phân biệt trung tính, không phải chân dung.
// Ông đang bị truy tố; cáo buộc CHƯA phải bản án — không vẽ nét tội lỗi hay chế giễu (N4).
const LIAW = {
  skinC: SKIN.tan, cloth: CLOTH.sky, outfit: 'shirt', tie: false, shirt: '#b9c9d6',
  hairStyle: 'none', glasses: false,
  quan: '#48505a', giay: '#272b31',
  hair: '#8e8880', hairHi: '#a39d94',
  after: ND(
    tocVuotNguoc({ mau: '#8e8880', hoi: 0.62, phong: 0.96 }),
    nhanTran(3, { y0: -0.35, buoc: 0.12, w: 0.27 }),
    tuiMat({ dam: 1.6 }), hamVuong({ do: 0.8 }),
    kinhDay('tron', { rong: 0.36, cao: 0.26, bo: 4 })
  ),
};

// --- KHUÔN CHÉP cho người mới ---------------------------------------------
// const TEN_AI_DO = {
//   skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', hairStyle: 'none', glasses: false,
//   after: ND( tocBuXu({ mau: '#3b3732' }), mayRam(), hamVuong(), rauCam() ),
// };
