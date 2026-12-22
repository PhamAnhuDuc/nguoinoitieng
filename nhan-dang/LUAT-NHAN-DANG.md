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

## BƯỚC 0 — Tra ảnh tư liệu TRƯỚC khi viết vai (bắt buộc)

**Không viết một dòng vai nào trước khi đã nhìn ảnh người thật.** Đoán từ trí nhớ là vẽ sai:
đã vấp đủ cả ba kiểu — bỏ sót đặc điểm lớn nhất (Lutnick có **râu quai nón bạc đầy** mà bản đầu
không có râu), thêm thứ không có (Himes và Letitia James bị cho **đeo kính**, đời thật không đeo),
và sai kiểu tóc (Stefanik, Kress, James đều để **tóc dài xoã**, bản đầu vẽ tóc ngắn / đuôi ngựa).

**Claude đọc được chữ trên mạng nhưng KHÔNG xem được ảnh trong kết quả tìm kiếm.** Phải tải ảnh
về đĩa rồi mở bằng công cụ đọc tệp thì mới nhìn được. Công cụ làm sẵn việc đó:

```bash
python -I nhan-dang/tim_anh.py _lam/<tên> "Tên Một" "Tên Hai" ...
python -I nhan-dang/tim_anh.py _lam/<tên> --tu-loi      # tự nhặt tên trong loi.md
```

Ra `<dự án>/anh-tu-lieu/TO-ANH.jpg` (tờ ghép, **mở ra nhìn**) + `NGUON.md` (ai lấy ở đâu,
ai không có). Chỉ lấy ảnh Wikipedia / Wikimedia Commons.

**Công cụ có thể trả NHẦM NGƯỜI.** Trang "Kimberly Powell" trả về ảnh Jensen Huang đang điều trần.
Nên **luôn mở tờ ảnh ra soi**, thấy sai thì xoá tệp đó và coi như không có ảnh.

**Không tìm được ảnh thì KHÔNG đoán mặt** (luật N6). Để tạo hình trung tính, ghi thẳng trong mã
`// GHI CHÚ NGUỒN (N6): không có ảnh tham chiếu đã kiểm chứng — không phải chân dung`,
và **nói thật với chủ kênh** là người nào chỉ là tạo hình phân biệt.

### Nhìn ảnh thì ghi ra 5 ô này, rồi mới dịch sang hàm vẽ

| Ô | Hỏi gì | Dịch sang |
|---|---|---|
| Tóc | dài hay ngắn? xoã, buộc hay vuốt ngược? hói tới đâu? màu gì? | `hairStyle: 'long' / 'short' / 'bu'` hoặc `tocVuotNguoc` / `tocBuXu` (+ `duoiNgua` nếu buộc) |
| Mặt | râu? kính (kiểu gì)? nếp nhăn, túi mắt, hàm | `rauQuaiNon` `rauCam` `kinhDay(...)` `nhanTran` `tuiMat` `hamVuong` |
| Đồ | vest màu gì, cà vạt màu gì, có áo khoác riêng không | `cloth` `tie` `shirt` `aoKhoacDa` `coLo` `theDeoCo` |
| Da | sáng, rám hay sẫm | `skinC: SKIN.peach / tan / brown` |
| Dáng | gầy hay đậm người | `hamVuong({ do })`, `camChe` |

### Không có ảnh thì vẽ ĐƠN GIẢN và DỄ NHÌN — đừng đắp nét già

Nét già (`nhanTran`, `ranhMuiMa`, `chanChim`, `tuiMat`, `hamVuong`) chỉ dùng khi **ảnh thật có**.
Không có ảnh mà vẫn đắp vào thì vừa **bịa mặt người thật**, vừa làm nhân vật xấu đi không vì lý do gì
— chủ kênh sẽ trả lại. Người không có ảnh thì chỉ cần **3 dấu rẻ tiền mà rõ**:

1. **kiểu tóc + màu tóc** (dùng `hairStyle` của bộ máy cho chắc: `'long'`, `'short'`, `'bu'`)
2. **màu áo** khác hẳn các vai còn lại
3. **một món đồ**: `theDeoCo` (thẻ đeo cổ), `coLo` (cổ lọ), `kinhDay`, `aoKhoacDa`

Mặt để trơn. Người xem nhận ra nhân vật bằng **tóc + màu áo**, không bằng nếp nhăn.

> Bài Nvidia 2026: Alice Huang, Kimberly Powell, Wally Liaw đều không có ảnh tự do. Bản đầu đắp
> `chanChim` + `ranhMuiMa` + `tuiMat` + `hamVuong` → ba người trông già và nặng nề, chủ kênh bắt vẽ lại.
> Bản sau chỉ giữ tóc dài + màu áo + thẻ đeo cổ, nhìn sạch hẳn.

### Vai phải khớp KỊCH BẢN, không chỉ khớp ảnh

Một người có thể mặc khác nhau ở các đoạn khác nhau của bài. Lời đọc nói gì thì vẽ nấy:
làm **thêm một biến thể vai**, giữ nguyên mặt – tóc – kính, chỉ đổi quần áo.

> Ví dụ bài Nvidia 2026: `JENSEN` mặc áo khoác da (dấu nhận ra của ông), nhưng lời đọc nói
> *"phải mặc vest nghiêm chỉnh bước vào phiên điều trần"* — nên có thêm `JENSEN_VEST`
> (vest xanh than, cà vạt xanh) dùng riêng cho 4 cảnh điều trần, đúng như ảnh phiên Thượng viện.

Cách soát: với mỗi người, liệt kê các cảnh họ xuất hiện, đọc câu lời đọc đi kèm, hỏi
"câu này có tả họ đang ở đâu, mặc gì, làm gì không?" — có thì vai phải theo.

## Bảy cái bẫy đã gặp (đọc trước khi dựng)

1. **Quay lưng (`back: true`) không dùng nét tóc tự vẽ** — bộ gốc có hình tóc sau đầu riêng và **bỏ qua `hairStyle: 'none'`**, lấy màu ở `ch.hair` (mặc định đen `#2f302f`). Vai nào có tóc tự vẽ thì **bắt buộc** đặt thêm `hair` + `hairHi` đúng màu, nếu không quay lưng sẽ thành tóc đen. `ND` tự tắt mọi nét mặt khi `back: true`.
2. **Ngồi gục (`dang: 'ngoiGuc'`) đổi khung toạ độ** — `ND` tự tắt các nét vẽ trên thân (`aoKhoacDa`, `coLo`, `theDeoCo`); nét mặt và tóc vẫn chạy. Cảnh ngồi thì nhân vật mất dấu áo, nên đừng đặt cảnh nhận diện đầu tiên ở tư thế ngồi.
3. **Kính của bộ và kính của lớp này chồng nhau** — dùng `kinhDay` thì phải `glasses: false`. Đổi lại, cảnh quay lưng sẽ mất mép kính ở rìa mặt; cần thì truyền `glasses: true` riêng cho đúng cảnh đó.
4. **Nét mặt đè lên tóc của bộ** — `nhanTran` vẽ sau khi đầu đã xong, nên nếu vai dùng `hairStyle: 'short'` (mái phủ thấp) thì nếp nhăn sẽ nằm trên tóc. Dùng `nhanTran` với tóc tự vẽ, `'bald'`, hoặc hạ `y0`.

5. **`duoiNgua` CHỈ là cái đuôi, không có khối tóc trên đầu** — gọi một mình thì nhân vật thành **trọc đầu đeo đuôi sam**. Luôn ghép một khối tóc nền trước nó: `ND(tocBuXu({ mau }), duoiNgua({ mau }), ...)`, cùng màu. (Gặp ở Alice Huang và Stefanik, bài Nvidia 2026.)
6. **Tóc sát màu da thì biến mất** — tóc vàng tro `#b9a989` trên da `SKIN.peach` cho ra một cái đầu trọc, hai mép răng cưa của `tocBuXu` trông như hai cái tai. Tóc sáng phải **đậm hơn da ít nhất 3–4 bậc** (`#8a7446` trở xuống trên da peach). Cùng lý do: `tocVuotNguoc` với `hoi` ≥ 0,6 đọc ra là hói hẳn, không phải "trán cao" — muốn thấy vành tóc thì để `hoi` ≤ 0,5.
7. **`tocBuXu` nuốt mặt trên nền da sẫm** — khối tóc của nó phủ xuống tận gò má; với `SKIN.brown` thì tóc đen + da sẫm dính thành một mảng tối, mất sạch nét mặt, và trông như biếm hoạ. Với da sẫm hãy dùng `hairStyle` có sẵn của bộ (`'short'`, `'long'`, `'bu'`) và để `after` lo phần nét mặt; kính thì chọn `kinhDay('khongVien')` cho khỏi che mắt. (Gặp ở Letitia James, bài Nvidia 2026.)

**Cách bắt ba bẫy này:** dựng thử **một khung cho mỗi người có tên** rồi mở ảnh ra nhìn, trước khi dựng cả bài.
```bash
# lấy khung giữa của cảnh đầu tiên mỗi vai, ghép thành một tờ để soi một lượt
HTML=index.html node ../../../may/render.js preview <danh sách khung> ../xem
python -I may/cong-cu/luoi.py _lam/<tên>/xem
```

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
- [ ] **Đã chạy `tim_anh.py` và MỞ `TO-ANH.jpg` ra nhìn trước khi viết vai** (bước 0)
- [ ] Người không có ảnh tư liệu: mã có ghi chú N6, và đã nói thật với chủ kênh
- [ ] Người không có ảnh: **mặt để trơn**, không đắp nếp nhăn / túi mắt / hàm bạnh
- [ ] Vai khớp lời đọc, không chỉ khớp ảnh (cảnh điều trần thì mặc vest…)
- [ ] **Dựng thử 1 khung cho MỖI người có tên, mở ảnh ra nhìn** — tóc có hiện không, mặt có đọc được không (bẫy 5, 6, 7)
- [ ] Người thật có tên không được vẽ bằng người que chung + nhãn tên: nhãn tên phải trỏ vào một nhân vật CÓ nét riêng
- [ ] Không có nét nào bóp méo để chế giễu (N4)
- [ ] Nhãn tên vẫn có ở lần xuất hiện đầu (N5)
- [ ] Hai người khác nhau trong cùng video không đội cùng một bộ nét
- [ ] Dùng tay dày: mọi nhân vật gọi qua `NGUOI(...)`, `soat_tay.js` báo số "lượt vẽ tay" > 0
- [ ] Nếu video dùng dàn nhân vật thương hiệu kênh (`DUC`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`): nạp `nhan-dang/vai-mat-dien.js` và giữ đồng nhất cả hình lẫn giọng đọc theo `nhan-dang/BO-NHAN-VAT-KENH.md`

Last updated: 2026-12-22 — lớp nhận dạng v1.5: chốt bộ 5 nhân vật thương hiệu kênh (`vai-mat-dien.js`, `BO-NHAN-VAT-KENH.md`) kèm giọng phân vai cố định trong `doc_giong.py`, gộp `chan-tay.js` v2.2 (IK 2 đốt + 7 `tuThe` + bàn tay 6 dáng sắc nét sạch viền đen) · v1.4: thêm luật "không có ảnh thì vẽ đơn giản, mặt để trơn, không đắp nét già" · v1.3: thêm BƯỚC 0 tra ảnh tư liệu bắt buộc + công cụ `tim_anh.py` + bảng 5 ô đọc ảnh + luật vai phải khớp kịch bản (biến thể trang phục) · v1.2: thêm bẫy 5, 6, 7 (duôi ngựa thiếu khối tóc · tóc sát màu da · tocBuXu nuốt mặt da sẫm) + bước dựng thử một khung mỗi người, rút từ bài Nvidia 2026 · v1.1: thêm chân tay dày (`chan-tay.js`, `NGUOI()`), dựng và soi trên 6 khung thử (`_lam/thu-nhan-vat/`) · v1.0: nét mặt + tóc + đồ (`net-mat.js`, `vai-that.js`)
