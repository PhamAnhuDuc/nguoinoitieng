# LUẬT NHẬN DẠNG NGƯỜI THẬT — lớp riêng của kênh

> **Tờ này GHI ĐÈ luật 5.8.1 của `dung/SACH-KIEU.md`** ("Không vẽ giống mặt. Giữ khuôn chung, chỉ thêm 1–2 dấu nhận ra").
> Mọi luật khác của sách kiểu giữ nguyên. Lớp này **không sửa một dòng nào** trong `vo/`, `may/`, `dung/`, `tieng/` — mọi nét gắn qua hook `after` có sẵn của `drawChar`.

## Luật mới (thay 5.8.1)

| # | Luật | Vì sao |
|---|---|---|
| N1 | **Người thật có tên PHẢI có tạo hình riêng**, không dùng khuôn chung. Tối thiểu **3 dấu nhận ra**, trong đó ít nhất 1 dấu là **tóc hoặc đồ đặc trưng** (thứ nhìn thấy từ xa) | Người xem nhận ra ngay ở trung cảnh, không phải chờ nhãn tên |
| N2 | Mỗi vai phải có **nét mặt theo tuổi**: nếp nhăn trán, rãnh mũi–má, chân chim, bọng mắt — chọn theo tuổi thật của người đó ở thời điểm câu chuyện | Khuôn mặt trơn làm ai cũng như ai; nét tuổi là thứ phân biệt mạnh thứ hai sau tóc |
| N3 | **Giữ ngôn ngữ hình của bộ**: nét đen đều, mặt phẳng không tô bóng mặt, mắt vẫn là chấm, miệng vẫn một nét. Nét nhận dạng là **nét bút thêm vào**, không phải vẽ chân dung | Một khuôn mặt tả thực giữa 20 người que sẽ vỡ cả phim |
| N4 | **Không bóp méo để chế giễu**: không phóng to mũi, tai, cằm, răng; không kéo mắt xếch; không bụng phệ hoá. Nét nhận dạng phải là nét *có thật*, vẽ công bằng | Biếm hoạ ác ý là rủi ro thật với người còn sống, và làm người xem quay sang bênh nhân vật |
| N5 | Nhãn tên (`nameTag`) vẫn **bắt buộc** ở lần xuất hiện đầu, kể cả khi tạo hình đã rất giống (luật 5.8.2 giữ nguyên) | Tạo hình giúp nhớ, nhãn tên giúp biết |
| N6 | Mỗi vai trong `vai-that.js` phải ghi **nguồn tham chiếu** + **3 dấu đã chọn** ở dòng chú thích trên khối | Để người sau sửa được, và để soát lại khi nhân vật đổi diện mạo theo thời gian |
| N7 | Nhân vật đổi diện mạo theo thời gian thì **tách thành 2 vai** (`X_TRE`, `X_GIA`), không dùng một vai cho cả đời người | Râu tóc là mốc thời gian rẻ nhất trong phim tài liệu |

## Giới hạn không vượt (giữ nguyên từ sách kiểu, lớp này không nới)

- **Người châu Á (5.9.1–5.9.2):** da be như mọi vai có tên, **không tô da vàng**; mắt chấm tròn hoặc dẹt nhẹ, **không mắt xếch / một gạch**. Nhận ra bằng tóc, kính, đồ — không bằng nét chủng tộc.
- **Không châm biếm chính trị đương thời (5.9.7).** Lãnh tụ, nguyên thủ, nhân vật lịch sử được tôn kính: không dùng lớp này. Đề tiền thì vẽ cái tiền, không vẽ người.
- **Số liệu và lời nói phải thật (luật cứng 4).** Tạo hình giống không cho phép đặt vào miệng người ta câu họ chưa từng nói.
- **Người còn sống:** chỉ kể việc đã công bố, có nguồn. Nét mặt vẽ ở trạng thái bình thường, không vẽ họ đang khóc / say / hoảng loạn nếu không có tư liệu.

## Cách làm một vai mới

1. Tìm 3–5 ảnh tham chiếu (báo chí, ảnh chính thức). Ghi nguồn.
2. Nhìn ảnh, **viết ra 3 dấu** mà người lạ nhận ra đầu tiên. Thường là: tóc · kính hoặc râu · một món đồ mặc.
3. Chép khối khuôn mẫu cuối `vai-that.js`, đổi nét, ghi chú thích N6.
4. Dựng thử **4 khung**: cận · trung cảnh · quay lưng · ngồi. Soi cả bốn trước khi dùng vào cảnh thật.
5. Chạy lại máy soát của bộ như thường: `soat_tay.js`, `soat_chu_hinh.py`, `soat_mep.py`, `do_sang.py`, `do_bao_hoa.py`.

## Bảng nét có sẵn (`net-mat.js`)

| Nhóm | Hàm | Ghi chú |
|---|---|---|
| Tóc | `tocVuotNguoc({ mau, hoi, phong, dai })` · `tocBuXu({ mau, phong })` · `duoiNgua({ mau })` | Đặt `hairStyle: 'none'` ở vai. `hoi` 0..1 = trán cao dần |
| Nét mặt | `nhanTran(n, { y0, buoc, w })` · `ranhMuiMa({ dam })` · `chanChim(n, { ra })` · `tuiMat({ dam })` · `mayRam({ dam, mau })` · `hamVuong({ do })` · `camChe()` | Mọi nét tự xén trong vòng đầu |
| Râu | `rauQuaiNon({ mau, dam })` · `rauCam({ mau })` | Gọi **sau** các nét mặt |
| Kính | `kinhDay('vuong' \| 'tron' \| 'khongVien' \| 'phiCong', { rong, cao, bo, mau, kinh })` | Đặt `glasses: false` ở vai, nếu không sẽ chồng 2 cặp kính |
| Trên người | `aoKhoacDa({ mau, sang, trong })` · `coLo({ mau })` · `theDeoCo({ day, the })` | Đặt `outfit: 'suit'`, `tie: false` |

Gộp lại bằng `ND(...)`, gán vào `after` của vai. Thứ tự trong `ND` là thứ tự vẽ đè.

## Bốn cái bẫy đã gặp (đọc trước khi dựng)

1. **Quay lưng (`back: true`) không dùng nét tóc tự vẽ** — bộ gốc có hình tóc sau đầu riêng và **bỏ qua `hairStyle: 'none'`**, lấy màu ở `ch.hair` (mặc định đen `#2f302f`). Vai nào có tóc tự vẽ thì **bắt buộc** đặt thêm `hair` + `hairHi` đúng màu, nếu không quay lưng sẽ thành tóc đen. `ND` tự tắt mọi nét mặt khi `back: true`.
2. **Ngồi gục (`dang: 'ngoiGuc'`) đổi khung toạ độ** — `ND` tự tắt các nét vẽ trên thân (`aoKhoacDa`, `coLo`, `theDeoCo`); nét mặt và tóc vẫn chạy. Cảnh ngồi thì nhân vật mất dấu áo, nên đừng đặt cảnh nhận diện đầu tiên ở tư thế ngồi.
3. **Kính của bộ và kính của lớp này chồng nhau** — dùng `kinhDay` thì phải `glasses: false`. Đổi lại, cảnh quay lưng sẽ mất mép kính ở rìa mặt; cần thì truyền `glasses: true` riêng cho đúng cảnh đó.
4. **Nét mặt đè lên tóc của bộ** — `nhanTran` vẽ sau khi đầu đã xong, nên nếu vai dùng `hairStyle: 'short'` (mái phủ thấp) thì nếp nhăn sẽ nằm trên tóc. Dùng `nhanTran` với tóc tự vẽ, `'bald'`, hoặc hạ `y0`.

## Chân tay dày (`chan-tay.js`) — thay tay que 1 nét của bộ

Bộ gốc vẽ tay và chân bằng **một nét mảnh**. Lớp này thay bằng **ống áo thon + bàn tay** và
**ống quần + giày**, giữ nguyên cú pháp tư thế cũ.

```js
// trước:  drawChar(P(JENSEN, { x, y, s, arms: [...] }))
// sau:    drawChar(NGUOI(JENSEN, { x, y, s, arms: [...] }))
```

`NGUOI(vai, o)` thay cho `P(vai, o)`: chuyển `arms` sang tay dày, tắt tay que + chân que + bóng của
bộ, rồi gắn nét chân tay vào đầu chuỗi `after`. **Mọi tham số tư thế cũ giữ nguyên** (`from`, `a`,
`L`, `b`, `to`, `c1`/`c2`, `hold`, `que`, `walk`).

| Thêm vào mỗi tay | Nghĩa |
|---|---|
| `ban: 'buong'` (mặc định) · `'nam'` · `'xoe'` · `'chi'` · `'like'` · `'hi'` · `false` | kiểu bàn tay (6 dáng sắc nét, tự lật chiều ngón cái đúng giải phẫu). `point: true` của bộ tự thành `'chi'` |
| `banCo: 1.2` · `lat: 1 \| -1` · `holdTruoc: true` | phóng to bàn tay · ghi đè chiều ngón cái · vẽ vật cầm trước bàn tay (mặc định `'nam'` vẽ bàn tay nắm đè lên cán vật) |

| Thêm vào nhân vật / vai | Nghĩa |
|---|---|
| `quan`, `giay` | màu ống quần, màu giày. **Đặt lệch nhau ít nhất một bậc**, nếu không hai thứ dính làm một khối đen |
| `bo: '#e8e4da'` | màu măng sét (cổ tay áo). Bỏ trống = không có măng sét |
| `chiDay: { dayTay, dayCo, dayDui, dayCoChan, tay, quan, giay }` | chỉnh bề dày / màu cho riêng một vai |
| `chan: false` | không vẽ chân (ngồi sau bàn) |

**Vì sao phải đi qua `NGUOI()` chứ không tự đặt `arms: []`:** máy soát `soat_tay.js` của bộ bọc hàm
`nvArm` để đo độ dài tay (luật cứng K14). Tay dày vẽ bằng đường riêng, không đi qua `nvArm` thì máy
soát **báo sạch dù tay dài quá** — luật mất hiệu lực mà không ai biết. `chanTayDay` vì thế vẫn gọi
`nvArm` một lượt (nét mảnh, bị ống áo phủ kín ngay sau) để máy soát đếm được. Đã kiểm: 146 lượt vẽ
tay trên 73 khung, `soat_tay.js` kết luận ĐẠT.

**Giới hạn:**
- Tư thế `dang: 'ngoiGuc'` và `dang: 'omDau'` vẫn dùng tay que của bộ (lớp này tự tắt, vì hai dáng đó đổi khung toạ độ).
- Đám đông `damDong` không đổi — vẫn là người xám tay que, và nên thế: đám đông mà tay dày thì rối khung.
- Tay dày che nhiều hơn tay que, nên tư thế tay vắt trước bụng dễ thành một khối. Cho tay chếch ra ngoài 10–15° so với lúc dùng tay que.

## Danh sách kiểm trước khi báo xong (thêm vào 15 luật của sách)

- [ ] Mỗi người thật có tên đều có khối riêng trong `vai-that.js`, có chú thích nguồn + 3 dấu
- [ ] Soi khung cận: nét mặt có đúng tuổi nhân vật ở thời điểm truyện không
- [ ] Soi khung quay lưng: tóc đúng màu (bẫy 1)
- [ ] Không có nét nào bóp méo để chế giễu (N4)
- [ ] Nhãn tên vẫn có ở lần xuất hiện đầu (N5)
- [ ] Hai người khác nhau trong cùng video không đội cùng một bộ nét
- [ ] Dùng tay dày: mọi nhân vật gọi qua `NGUOI(...)`, `soat_tay.js` báo số "lượt vẽ tay" > 0, và độ cong `b` đúng chiều tự nhiên (buông trái `b > 0`, buông phải `b < 0`)
- [ ] Nếu video dùng dàn nhân vật thương hiệu kênh (`MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG`): nạp `nhan-dang/vai-mat-dien.js` và giữ nguyên tạo hình đã chốt trong `nhan-dang/BO-NHAN-VAT-KENH.md`

Last updated: 2026-12-22 — lớp nhận dạng v1.2: chốt bộ 5 nhân vật thương hiệu kênh (`vai-mat-dien.js`, `BO-NHAN-VAT-KENH.md`), thêm kiểu tóc Việt hiện đại (`tocUndercut`, `tocKhaBanh`, `tocTreTrau`, `tocSidePart`, `tocNuHienDai`), bảng da `DA_VIET`, sửa độ cong tay tự nhiên `TAY_TU_NHIEN` và bàn tay 6 dáng sắc nét không vón đen trong `chan-tay.js` · v1.1: thêm chân tay dày (`chan-tay.js`, `NGUOI()`) · v1.0: nét mặt + tóc + đồ (`net-mat.js`, `vai-that.js`)
