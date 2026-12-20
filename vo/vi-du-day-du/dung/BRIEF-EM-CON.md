# BRIEF MẪU CHO EM CON — chia cảnh dựng song song (bộ kiểu kênh mẫu v1.1)

> Mẫu brief đã dùng khi dựng ví dụ này (đoạn 60 giây Blockbuster): 3 em con, mỗi em một nhóm cảnh, một tệp `shots-x.js`. Đề mới thì chép tệp này vào `_lam\<tên>\dung\`, thay phần "Nhóm của bạn" (mã cảnh, t0–t1, mốc chữ, khung mẫu).
> Mọi đường dẫn tính từ thư mục gốc kho.

## LUẬT (bắt buộc)
- **Chép y chang kênh mẫu**: nét vẽ, tỉ lệ người trong khung, tay, mặt, tóc, màu, nền, máy quay, hiệu ứng, nhịp. Không đổi gì "cho có bản sắc". Theo **danh sách kiểm** ở đầu `dung\SACH-KIEU.md`.
- **Tay que một nét đen**, cong mềm, KHÔNG khuỷu gãy, KHÔNG tay áo, KHÔNG bàn tay tròn. Cầm vật: vật nằm ngay đầu que (`hold`). Chỉ tay: `point: true` (nắm đen + ngón trỏ).
- **Màu nền lấy mẫu từ khung cùng loại** (`may\cong-cu\do_bao_hoa.py --mau`, bảng `mau_nen_mac_dinh` trong `vo\SO-DICH.json`). Phẳng, bóng nhẹ mép cứng; KHÔNG viền sáng quanh người, KHÔNG phủ xám lên nền. Xám chỉ cho người phụ / đám đông. Nón đèn trong suốt mép cứng thì được, tối đa 1 cái mỗi cảnh.
- **Khung chặt:** đầu chiếm 25–45 % chiều cao khung, cắt ngang gối / ngực; bàn chéo 15–25°, máy lệch trục; người tiền cảnh bị mép khung cắt. Không nhồi đồ.
- **Máy quay mặc định `CAM.zoom` chậm 1–1,8 %/s**; chỉ `CAM.hold` khi khung mẫu đứng yên; có cảnh lia / đẩy êm (`CAM.ease`). Thời gian máy yên cả đoạn ≤ 26 %.
- Cắt cứng, không mờ chồng. Mỗi ~1 s có một cái mới (đồ hiện, đổi dáng, cử chỉ tay); dáng / miệng / mắt ĐỔI CỨNG; tay đi êm 0,5–0,7 s giữa các lần giữ.
- **Nền phủ kín khung**: dùng `vo\nen.js` hoặc gọi `nenPhu(màu)` đầu cảnh.
- Người theo chủ đề, không giống người thật. Không vẽ linh vật / nhân vật riêng của kênh mẫu. Không tên kênh mẫu, không logo thật của hãng nào (chỉ chữ viết tay trên biển / phong bì).

## TRƯỚC KHI VẼ MỖI CẢNH: mở khung mẫu của cảnh đó và vẽ theo nó
- Khung mẫu từng cảnh: `_lam\<tên>\mau\Sxx.jpg` (sinh bằng `python -I may/cong-cu/khung_mau.py _lam/<tên>`; cần khoá `khung_kenh_mau` trong `may\cau-hinh\duong-dan.local.json` trỏ tới thư mục khung kênh mẫu của bạn).
- Thêm khung cùng loại: `dung\CHI-MUC-KHUNG.md` (loại cảnh → mã video + giây).
- Vẽ xong mỗi cảnh: chụp PNG, đặt cạnh khung mẫu, so cỡ người, độ dày nét, màu, độ dày đồ, chỗ đặt chữ. Sửa rồi mới sang cảnh sau. Ghi vào báo cáo cảnh nào theo khung nào.

## MÁY (đọc trước, KHÔNG sửa)
- Hàm có sẵn: `vo\HAM.md` (nhân vật `drawChar` + vai, nền `vo\nen.js`, đồ `vo\do-vat.js`, chữ `vo\chu.js`, máy quay `vo\may-quay.js`, hình cơ bản `may\may.js`).
- Khớp miệng: `lip('16', 'line')` (chỉ câu có trong `dung\giong.js`); phụ đề `sayText(...)` khi `said('16')`. Lời dẫn: không ai mấp máy miệng, không phụ đề.

## HỢP ĐỒNG CẢNH
- Cảnh = hằng toàn cục `const Sxx = { t0, t1, draw(t, f) {...} }`, t0/t1 = giây tuyệt đối đúng như giao, t = giây tính từ t0. Gọi máy quay trước, rồi nền, người, chữ.
- Mọi tên toàn cục khác (hàm, hằng) phải có tiền tố riêng (vd `b_cuaHang`, `C_MAU`): cả phim dùng chung một phạm vi, trùng tên là hỏng cả phim.
- Hiện đồ theo khung nguyên: `if (on(t, 1.2)) ...`.
- Mốc chữ (giây tuyệt đối, đã +0,3 s bù máy nghe sớm): xem bảng của nhóm.

## CHỤP THỬ
Trang thử của nhóm = `index.html` của dự án chỉ nạp tệp cảnh của nhóm. Từ `_lam\<tên>\dung\`:
`HTML=test-<nhóm>.html node ../../../may/render.js preview 0,45,90 ../xem/<nhóm>` (khung tính từ t0 cảnh đầu của nhóm), rồi `python -I may/cong-cu/luoi.py _lam/<tên>/xem/<nhóm>` và mở ảnh xem.

## GIỚI HẠN
- Chỉ ghi tệp `dung\shots-<nhóm>.js` của bạn và ảnh trong `xem\<nhóm>\`. Không sửa `may\`, `vo\`, trang html chung, tệp em khác. Không lệnh git, không render cả phim, không cài gì.
- Thời gian ~25 phút. Đơn giản mà đúng kiểu hơn cầu kỳ mà lệch.

## BÁO VỀ (ngắn)
Tệp đã viết; bảng cảnh: mã, t0–t1, nội dung 1 dòng, khung mẫu đã theo, máy quay kiểu gì; đã soi gì; chỗ còn kém khung mẫu.
