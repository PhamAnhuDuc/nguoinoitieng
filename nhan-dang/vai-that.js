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
// 4 dấu: tóc đen dài thẳng qua vai · vest xanh rêu cổ lọ · thẻ đeo cổ · không kính.
// GHI CHÚ NGUỒN (N6): KHÔNG tìm được ảnh tham chiếu đã kiểm chứng cho người này
// (2026-12-21: Wikipedia có trang nhưng không ảnh; Wikimedia Commons không có tệp nào).
// Đây là TẠO HÌNH PHÂN BIỆT trung tính, KHÔNG phải chân dung.
// Vẽ gọn, dễ nhìn, KHÔNG nét già hay nét chế giễu (N4) — bà chưa bị truy tố ở thời điểm video.
// Sửa 2026-12-21: bản trước dùng tocBuXu + duoiNgua → khối tóc đen NUỐT SẠCH MẶT (bẫy 7).
// Dùng hairStyle 'long' của bộ máy; bỏ chanChim / ranhMuiMa / mayRam vì không có ảnh nào
// để làm căn cứ cho nét già, mà nét già lại làm nhân vật xấu đi không vì lý do gì.
const ALICE = {
  skinC: SKIN.peach, cloth: CLOTH.green, outfit: 'suit', tie: false, shirt: '#e8e4da',
  hairStyle: 'long', glasses: false,
  quan: '#3a4038', giay: '#20231f',
  hair: '#241f1b', hairHi: '#443a30',        // bẫy 1: cảnh quay lưng lấy màu này
  after: ND(
    coLo({ mau: '#4a5a46' }),
    theDeoCo({ day: '#3a4038', the: '#cdc6b0' })
  ),
};

// --- Kimberly Powell (Nvidia, PCT mảng y tế) ------------------------------
// 3 dấu: tóc nâu hạt dẻ dài qua vai · vest đỏ mận · dây thẻ nhân viên đeo cổ.
// GHI CHÚ NGUỒN (N6): KHÔNG có ảnh tham chiếu đã kiểm chứng (2026-12-21: không có trang
// Wikipedia riêng — trang cùng tên trả về ảnh Jensen Huang điều trần, NHẦM NGƯỜI, đã bỏ;
// Wikimedia Commons không có tệp nào). Tạo hình phân biệt trung tính, KHÔNG phải chân dung.
// Sửa 2026-12-21: bỏ tocBuXu (tóc bù xù nặng mặt) + bỏ nét già vô căn cứ, cho dễ nhìn.
const POWELL = {
  skinC: SKIN.peach, cloth: CLOTH.maroon, outfit: 'suit', tie: false, shirt: '#f0ece1',
  hairStyle: 'long', glasses: false,
  quan: '#4a3036', giay: '#241a1c',
  hair: '#6b4028', hairHi: '#96643c',
  after: ND(
    theDeoCo({ day: '#2f3a44', the: '#d9d2bc' })
  ),
};

// --- Colette Kress (Nvidia, giám đốc tài chính) ---------------------------
// 3 dấu: TÓC VÀNG DÀI QUA VAI · áo cổ cao sẫm (gài khuy vàng) · da sáng, mặt thon.
// NGUỒN: đã đối chiếu ảnh "Colette Kress (1)" (Wikimedia Commons) ngày 2026-12-21.
// Sửa 2026-12-21: bản đầu vẽ tóc ngắn bù xù màu vàng tro — SAI, và còn trùng màu da.
const KRESS = {
  skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', tie: false, shirt: '#f0ece1',
  hairStyle: 'long', glasses: false,
  quan: '#2b3344', giay: '#191d26',
  hair: '#c2a05e', hairHi: '#d9bd7e',
  after: ND(
    chanChim(2), coLo({ mau: '#2b3344' })
  ),
};

// --- Wally Liaw (đồng sáng lập Super Micro) -------------------------------
// 3 dấu: tóc muối tiêu chải gọn · kính tròn gọng mảnh · sơ mi xanh nhạt, không cà vạt.
// GHI CHÚ NGUỒN (N6): KHÔNG có ảnh tham chiếu đã kiểm chứng cho ông này (2026-12-21: không có
// trang Wikipedia, Wikimedia Commons không có tệp nào — ảnh duy nhất tìm thấy là Charles Liang,
// TỔNG GIÁM ĐỐC Super Micro, một người KHÁC, nên không dùng).
// Tạo hình phân biệt trung tính, KHÔNG phải chân dung.
// Ông đang bị truy tố; cáo buộc CHƯA phải bản án — không vẽ nét tội lỗi hay chế giễu (N4).
// Sửa 2026-12-21: hạ hói, bỏ nếp nhăn + túi mắt + hàm bạnh (nét già vô căn cứ, nhìn nặng nề).
const LIAW = {
  skinC: SKIN.tan, cloth: CLOTH.sky, outfit: 'shirt', tie: false, shirt: '#b9c9d6',
  hairStyle: 'none', glasses: false,
  quan: '#48505a', giay: '#272b31',
  hair: '#6e6760', hairHi: '#8a837a',
  after: ND(
    tocVuotNguoc({ mau: '#6e6760', hoi: 0.22, phong: 1.04 }),
    kinhDay('tron', { rong: 0.36, cao: 0.26, bo: 4 })
  ),
};

// --- Jensen Huang MẶC VEST (cảnh điều trần trước Quốc hội) ----------------
// Cùng mặt, cùng tóc, cùng kính với JENSEN — CHỈ bỏ áo khoác da, thay bằng vest xanh than
// + cà vạt xanh. Lời đọc nói "phải mặc vest nghiêm chỉnh bước vào phiên điều trần", và ảnh
// phiên điều trần Thượng viện 3/12/2026 (Wikimedia Commons) cũng là vest xanh than, cà vạt xanh.
// Dùng ở S001, S109, S112, S129. Mọi cảnh khác dùng JENSEN (áo khoác da).
const JENSEN_VEST = {
  skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', tie: '#44607e', shirt: '#eef1f4',
  hairStyle: 'none', glasses: false,
  quan: '#2b3344', giay: '#1b1f27',
  hair: '#b6b1a8', hairHi: '#c8c3ba',
  after: ND(tocVuotNguoc({ mau: '#b6b1a8', hoi: 0.26, phong: 1.04 }),
            nhanTran(3, { y0: -0.37, buoc: 0.125, w: 0.29 }),
            chanChim(2), ranhMuiMa({ dam: 2.1 }),
            kinhDay('vuong', { rong: 0.42, cao: 0.27, bo: 7 })),
};

// --- Donald Trump (Tổng thống Mỹ) ----------------------------------------
// 5 dấu: tóc vàng chải hất sang một bên, trán cao · cà vạt ĐỎ dài quá thắt lưng · vest xanh than
//        · da rám hồng · miệng mím nhỏ + hàm bạnh, má chảy.
// Nguồn (N6): ngoại hình công khai, quá quen thuộc — vẽ theo đặc điểm ai cũng nhận ra, không chế giễu (N4).
const TRUMP = {
  skinC: SKIN.tan, cloth: CLOTH.navy, outfit: 'suit', tie: '#b43a35', shirt: '#f4f1e8',
  hairStyle: 'none', glasses: false,
  quan: '#2b3344', giay: '#1b1f27',
  hair: '#dcc07a', hairHi: '#eed79b',
  after: ND(
    tocVuotNguoc({ mau: '#dcc07a', hoi: 0.40, phong: 1.18, dai: 1.10 }),
    nhanTran(2, { y0: -0.36, buoc: 0.12, w: 0.25 }),
    tuiMat({ dam: 1.3 }), hamVuong({ do: 1.25 }), camChe({ do: 0.9 })
  ),
};

// --- Hạ nghị sĩ Elise Stefanik -------------------------------------------
// 4 dấu: TÓC NÂU SẪM DÀI XÕA QUA VAI · áo đỏ mận (bà hay mặc màu tươi) · huy hiệu nghị sĩ · không đeo kính.
// NGUỒN: đã đối chiếu ảnh Wikimedia Commons "Elise Stefanik by Gage Skidmore (cropped)" ngày 2026-12-21.
const STEFANIK = {
  skinC: SKIN.peach, cloth: CLOTH.maroon, outfit: 'suit', tie: false, shirt: '#f0ece1',
  hairStyle: 'long', glasses: false,
  quan: '#4a3036', giay: '#241a1c',
  hair: '#4a3328', hairHi: '#6b4a36',
  after: ND(
    mayRam({ do: 0.8 }),
    theDeoCo({ day: '#4a3036', the: '#d9d2bc' })
  ),
};

// --- Hạ nghị sĩ Jim Himes ------------------------------------------------
// 4 dấu: tóc bạc ngắn rẽ ngôi · KHÔNG đeo kính · cà vạt xanh kẻ sọc · rãnh mũi má sâu, hàm vuông.
// NGUỒN: đã đối chiếu ảnh chân dung chính thức Hạ viện khoá 117 (Wikimedia Commons) ngày 2026-12-21.
// Sửa 2026-12-21: bản đầu cho đeo kính vuông — ảnh thật KHÔNG đeo kính.
const HIMES = {
  skinC: SKIN.peach, cloth: CLOTH.charcoal, outfit: 'suit', tie: '#4a5f6b', shirt: '#f0ece1',
  hairStyle: 'none', glasses: false,
  quan: '#33363b', giay: '#1d1f22',
  hair: '#b4afa6', hairHi: '#c8c3ba',
  after: ND(
    tocVuotNguoc({ mau: '#b4afa6', hoi: 0.26, phong: 0.94 }),
    nhanTran(2, { y0: -0.36, buoc: 0.12, w: 0.26 }),
    ranhMuiMa({ dam: 1.9 }), chanChim(2), hamVuong({ do: 0.7 })
  ),
};

// --- Bộ trưởng Thương mại Howard Lutnick ---------------------------------
// 4 dấu: RÂU QUAI NÓN BẠC ĐẦY (dấu nhận ra số 1) · tóc bạc thưa trán cao · vest than · cà vạt sáng.
// NGUỒN: đã đối chiếu ảnh "Howard Lutnick 2025" (Wikimedia Commons) ngày 2026-12-21.
// Sửa 2026-12-21: bản đầu BỎ SÓT HẲN BỘ RÂU và vẽ hói quá mức.
const LUTNICK = {
  skinC: SKIN.peach, cloth: CLOTH.black, outfit: 'suit', tie: '#2f4257', shirt: '#f0ece1',
  hairStyle: 'none', glasses: false,
  quan: '#232528', giay: '#16171a',
  hair: '#9a938a', hairHi: '#b0a9a0',
  after: ND(
    tocVuotNguoc({ mau: '#9a938a', hoi: 0.52, phong: 0.96 }),
    nhanTran(2, { y0: -0.35, buoc: 0.12, w: 0.26 }),
    tuiMat({ dam: 1.5 }), chanChim(2),
    rauQuaiNon({ mau: '#a9a29a', dam: 1.25 }), rauCam({ mau: '#a9a29a' })
  ),
};

// --- Bộ trưởng Tư pháp Todd Blanche --------------------------------------
// 4 dấu: tóc nâu vuốt ngược, thưa hai bên thái dương · cà vạt đỏ hồng · mặt tròn, hàm bạnh · hay cười.
// NGUỒN: đã đối chiếu ảnh chân dung chính thức Bộ Tư pháp (Wikimedia Commons) ngày 2026-12-21.
const BLANCHE = {
  skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', tie: '#7a3b38', shirt: '#f0ece1',
  hairStyle: 'none', glasses: false,
  quan: '#2b3344', giay: '#1b1f27',
  hair: '#4a4038', hairHi: '#5e5246',
  after: ND(
    tocVuotNguoc({ mau: '#4a4038', hoi: 0.34, phong: 1.00 }),
    mayRam({ do: 1.1 }), ranhMuiMa({ dam: 1.4 }), chanChim(1), hamVuong({ do: 1.15 })
  ),
};

// --- Tổng chưởng lý New York Letitia James -------------------------------
// 4 dấu: TÓC DÀI THẲNG QUA VAI, nâu sẫm · không đeo kính · áo sẫm có hạt đính · lông mày đậm.
// NGUỒN: đã đối chiếu ảnh Wikimedia Commons (lễ tuyên thệ Congressional Black Caucus khoá 119) ngày 2026-12-21.
// Sửa 2026-12-21: bản đầu vẽ tóc ngắn + kính tròn, cả hai đều SAI so với ảnh thật.
// Dùng khối tóc ngắn của bộ máy (hairStyle) thay tocBuXu: tocBuXu phủ xuống quá thấp,
// nuốt mất nét mặt trên nền da sẫm. Xem "Bẫy 5" trong LUAT-NHAN-DANG.md.
const JAMES = {
  skinC: SKIN.brown, cloth: CLOTH.purple, outfit: 'suit', tie: false, shirt: '#efe9db',
  hairStyle: 'long', glasses: false,
  quan: '#3a3346', giay: '#201d28',
  hair: '#3a2b22', hairHi: '#5a4432',
  after: ND(
    chanChim(1), ranhMuiMa({ dam: 1.2 }), mayRam({ do: 1.0 }),
    theDeoCo({ day: '#3a3346', the: '#e0d8c2' })
  ),
};

// --- KHUÔN CHÉP cho người mới ---------------------------------------------
// const TEN_AI_DO = {
//   skinC: SKIN.peach, cloth: CLOTH.navy, outfit: 'suit', hairStyle: 'none', glasses: false,
//   after: ND( tocBuXu({ mau: '#3b3732' }), mayRam(), hamVuong(), rauCam() ),
// };
