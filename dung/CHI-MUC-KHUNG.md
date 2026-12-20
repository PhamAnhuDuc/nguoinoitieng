# CHỈ MỤC KHUNG THEO LOẠI CẢNH · kiểu kênh mẫu

> Tra loại cảnh, lấy 2–4 khung kênh mẫu (mã video + giây), rồi ghi vào `canh.json` ở 2 trường: `mau` (đặt cạnh khi vẽ) và `so` (đo bão hoà).
> Khung trong bảng là khung **đã mở xem tận mắt** khi dựng đoạn ví dụ Blockbuster (giám khảo 8/10); cột "dùng ở" chỉ cảnh đã đạt của ví dụ đầy đủ `vo\vi-du-day-du\`.
> Tệp ảnh khung: `<khung_kenh_mau>\<mã video đầy đủ>\khung\fNNNNN.jpg`, với NNNNN = giây × 2 + 1. Thư mục `khung_kenh_mau` khai trong `may\cau-hinh\duong-dan.local.json`.
> Mã ngắn → mã đầy đủ ở `ma_video` của `canh.json`. Video đời mới (ưu tiên): 1GowFT, AKrjI9, H5GYXh, rkJ9v-, tsZIyy, eS1zZK, PJ4QiF.
> Bảng này đủ để dựng; bộ chạy được mà không cần thư mục tư liệu học nội bộ. Ảnh khung là tư liệu của bạn, trỏ qua khoá `khung_kenh_mau`.
> **Không có khung kênh mẫu trên máy** (thành viên thường không có): để trống khoá `khung_kenh_mau` (`""`). `khung_mau.py`, `do_bao_hoa.py`, `dat_canh.py` vẫn chạy, chỉ báo "bỏ qua phần so khung". Khi đó dùng cột **"Nhìn thấy gì"** làm chỉ dẫn bằng chữ lúc vẽ, và cột "Dùng ở ví dụ" để mở cảnh tương ứng trong `vo\vi-du-day-du\` làm mẫu nhìn.
> **Nội bộ:** khung kênh mẫu chỉ dùng để so khi dựng. Không đưa vào video, thumbnail hay tài liệu phát hành (sách 2.4).

| Loại cảnh | Khung (mã · giây) | Nhìn thấy gì | Dùng ở ví dụ |
|---|---|---|---|
| Phố lập / cảnh lập ngày | tsZIyy 23.0 · tsZIyy 24.5 · tsZIyy 25.5 | Nhà lớn giữa, cây nhiều cụm 2 tông, trụ cổng đá, đồi nhiều lớp, lối đất cong; chữ địa danh gõ ở góc dưới trái | S18 |
| Cảnh lập chiều / đêm | eS1zZK 37.5 · eS1zZK 38.5 · eS1zZK 25.0 | Toà nhà phối cảnh, bãi xe, xe chạy, trời chiều tím–cam; tường thành đêm, chữ địa danh trên trái | S01 (bản thử, **không dùng bố cục này ở bản công khai**, sách 16.3) |
| Mặt tiền / đi bộ ngoài trời | AKrjI9 54.0 · AKrjI9 54.5 · 1GowFT 53.5 | 2 người cắt ngang gối, đầu sát mép trên; đường nhựa + cỏ ô liu; cổng trường | S02, S14 |
| Sau bàn (văn phòng) | AKrjI9 46.0 · AKrjI9 46.5 · 1GowFT 227.0 | Người sau bàn chéo, cửa sổ ô, lịch + biển tên trên bàn; người tiền cảnh bị mép phải cắt; cận ngang ngực, mép bàn ở đáy | S04, S13, S20 |
| Đối thoại cận 2 người | 1GowFT 108.5 · 1GowFT 226.5 | 2 đầu to quay 3/4 vào nhau, cắt ngang ngực, tường đỏ gạch / kem, phụ đề Kaushan cạnh đầu | S06 |
| Qua vai (3/4 sau) | 1GowFT 203.5 · 1GowFT 214.0 · 1GowFT 502.0 · 1GowFT 234.0 | Đầu tiền cảnh 3/4 sau (tóc + má 2 tông + mép kính), nhìn về người / màn hình phía xa; bàn họp chéo | S03, S15 |
| Màn hình CRT / văn phòng | 1GowFT 202.0 · 1GowFT 181.0 | Bàn gỗ chéo, CRT be lệch trái, điện thoại bàn; màn hắt sáng lên mặt (đời mới có, bản ví dụ không làm) | S15 |
| Đám đông | AKrjI9 39.0 · AKrjI9 41.0 · AKrjI9 42.5 · 1GowFT 336.0 | Người xám chồng lớp, có tóc + thân, hàng đầu to bị mép cắt; hàng đầu có mặt; hàng sau giấu chân | S12 · hàm `damDong` (v1.3) |
| Quầy / cửa hàng | 1GowFT 170.0 · AKrjI9 6.5 | Kệ hàng chạy sâu phối cảnh, biển treo; cận vật to choán khung, tay que thò từ mép | S09, S12 |
| Sân khấu / diễn thuyết | 1GowFT 603.5 · H5GYXh 18.0 | Băng rôn trọn chữ, bục, màn màu, khán giả xám tiền cảnh, 2 người tiền cảnh có mặt bị cắt | S19 |
| Thẻ đen | eS1zZK 22.5 | Nền đen, chữ Kaushan trắng không viền hiện theo lời, dòng cố định | S05 |
| Thẻ chương | tsZIyy 21.0 · 1GowFT 28.0 | Nền đen, tên chương Kaushan trắng giữa khung, hiện trọn | S10 |
| Bản đồ | 1GowFT 206.5 · 1GowFT 207.5 · 1GowFT 208.5 | Biển xanh ngọc đậm, đất xanh lá phẳng, viền đen, không chữ, ghim đỏ, máy bay | S11 · hàm `banDo(t, { vung })`: `bac-my`, `chau-au`, `bac-thai-binh-duong`, `the-gioi` |
| Biểu đồ / số liệu | 1GowFT 24.5 · 1GowFT 25.5 · H5GYXh 9.5 | Người đứng giữa vòng sáng phẳng, đường giá trị xanh vọt lên; bảng xếp hạng | S07 |
| Báo / tin | H5GYXh 1047.0 | Người ngồi đọc tờ báo to, tiêu đề viết tay đọc được | S17 |
| Cảnh đêm có nón đèn | PJ4QiF 350.0 · PJ4QiF 351.0 · PJ4QiF 374.0 · 1GowFT 380.0 | Nón đèn đường / đèn bàn / đèn treo trong suốt mép cứng, ngoài nón tối hơn | S16, S17 |
| **Đống của cải có người** (ẩn dụ) | AKrjI9 202.0 · PJ4QiF 0.0 · PJ4QiF 1.0 | Người ngồi ghế trên đống tiền **một màu**, mặt cười gian; nhãn tên + mũi tên chỉ vào người. **Ẩn dụ luôn có người phản ứng** (danh sách kiểm K12): đống tiền / đồ vật đứng một mình là sai | S08 |
| Phòng họp trống | 1GowFT 553.0 · 1GowFT 14.0 | Bàn dài, ghế trống, vệt nắng chéo; người đứng trình bày trước bảng | S21 |
| Ngoài trời khác (công viên, bãi biển ẩn dụ) | 1GowFT 272.0 · 1GowFT 374.0 | Công viên có ghế đá + cây; **1GowFT 374.0 là bãi biển ẩn dụ** (người nằm ghế, ly cocktail), **không phải bến** | — |
| **Bến / cầu tàu / sông** (v1.4) | HawmGu 31.5 · y51Jjc 55.5 · y51Jjc 288.5 · y51Jjc 98.5 | HawmGu 31.5: cầu tàu gỗ có lan can, nước xanh sóng viền đen, trời xanh (rõ nhất) · y51Jjc 55.5: bến tàu buồm, nhà sàn mái lá, thuyền gỗ, bãi cát (có phụ đề đè) · y51Jjc 288.5: cầu cảng xi măng, tàu xám, cọc neo · y51Jjc 98.5: đám đông ở bến, thuyền gỗ phía sau. Chiều tà / đêm: lấy trời theo eS1zZK 37.5–38.5 | hàm `nenBenCang(t, { thoi: 'chieu' \| 'dem' })` · màu `ben_cang` |
| Ngoài trời dày (đồng cỏ, đồi, rừng) | tsZIyy 24.5 · tsZIyy 23.0 | Cây nhiều cụm 2 tông ở hai mép (khối tối tiền cảnh), đồi nhiều lớp, núi xa nhạt, lối đất cong, trời xanh nhạt có mây | hàm `nenNgoaiTroiCo` · màu `ngoai_troi_co` |
| Ngoài trời tuyết (mùa đông) | độ dày theo tsZIyy 24.5 (chưa có khung tuyết đã kiểm) | Tuyết màu kem **hơi ấm** (không trắng xanh), trời xanh nhạt, thông tối ở hai mép, nhà gỗ / cờ / cửa sổ vàng làm điểm ấm. Hạ sáng bằng khối tối ở mép và tiền cảnh, không phủ xám cả khung | hàm `nenNgoaiTroiTuyet` · màu `ngoai_troi_tuyet` |

Last updated: 2026-12-12 by thợ dựng L-25 via Claude Code — v1.4: hàng Bến thật (HawmGu 31.5, y51Jjc), 1GowFT 374.0 ghi rõ là bãi biển · 2026-12-12 by thợ dựng L-25 via Claude Code — v1.3: hàm damDong ở hàng Đám đông · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.2: nhãn "đống của cải có người" (K12), hàng ngoài trời dày / tuyết / bến, hàm bản đồ theo vùng · trước đó bản đi theo kho (chép từ tư liệu nội bộ, bộ v1.1)
