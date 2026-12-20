# NHÂN VẬT · con rối kiểu kênh mẫu đời mới (`nv2.js`)

> Thuộc **lớp vỏ kênh mẫu** (`vo\`). Đây là tệp dùng thật: `vo\kieu.js` nạp `nhan-vat\nv2.js`. Cách nạp và lớp máy: xem [`../../README.md`](../../README.md).
> Hệ nhân vật 66 ô cũ (bản 87 điểm) đã chuyển vào [`../../_cu/nhan-vat/`](../../_cu/nhan-vat/) và không dùng nữa.
> Đo từ khung kênh mẫu đời mới: 1GowFT 14.0 / 24.5 / 108.5 / 203.5–214.0 / 226.5, AKrjI9 46.5.

## Luật cứng

| Luật | Cụ thể |
|---|---|
| **Tay que một nét** | Tay là 1 nét đen cong mềm, **không khuỷu gãy, không tay áo, không bàn tay tròn**. Cầm vật thì vật nằm ngay đầu que (`hold`). Chỉ tay: `point: true`, vẽ nắm đen + ngón trỏ. Đổi dáng tay qua vài khung, không có khung tay chĩa ngang giữa 2 dáng |
| **Mặt theo cỡ đầu** | Mắt, kính, miệng tính theo bán kính đầu nên tự to theo cỡ: 2 mắt cách ~29 % bề ngang đầu, kính ~50 %, mắt nằm dưới tâm đầu, miệng ở nửa dưới. Không vá riêng từng cảnh |
| **Đầu + thân** | Đầu tròn, cỡ ~40 % chiều cao người, đè lên đỉnh thân, không cổ. Thân hình trứng, có 1 dải sáng nhạt ngang vai và 1 dải tối nhẹ ở mép xa. Bóng nhẹ, mép cứng, **không viền sáng** |
| **Nét** | Nét người ~7 px @1080 ở trung/toàn cảnh, cận thì dày lên theo cỡ đầu (11–13 px khi đầu to như 1GowFT 227.0). Người tí hon có trần để nét không thành cục đen. Tự tính trong `drawChar`, không tự vá |
| **Màu** | Da, áo, mặt trắng giữ đúng màu gốc của vai. Không phủ xám lên người. Xám chỉ dành cho người phụ và đám đông |

## Gọi

```js
drawChar(P(F1, { x, y, s, facing: 1, look: 0.6, eyes: 'open', mouth: lip('16', 'line'), brows: null,
  arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, to: [120, -250], b: -0.2, front: true, hold: () => phongBi(0, 0, 70) }] }));
```

- `x, y`: vị trí chân. `s = 1` thì người cao ~620 (86 % khung 720). Trung cảnh 2 người dùng s ≈ 0,7–0,9; cận ngang ngực s ≈ 1,3–2.
- `facing`: 1 nhìn phải, −1 nhìn trái. `look`: 0..1, mức quay 3/4.
- `back: true`: nhìn 3/4 từ sau (tóc phủ đỉnh + nửa sau, da 2 tông chia bằng đường cong, mép kính + mắt + khoé miệng ở rìa trước).
- `legs: false`: chân khuất (sau bàn, mép khung cắt). `walk: t`: đang đi. `shadow: false`: không vẽ bóng đất.
- Phụ kiện: `crown`, `sweat`, `blush`, `glasses`, `stache`, `cap`.
- Mũ / phụ kiện khác: hook `after: (alw) => { ... }`, vẽ trong khung toạ độ người (chân ở 0,0, đã nhân `s`), tâm đầu `(0, NV_HY)`, bán kính đầu `NV_R`. Ví dụ mũ ở [`../HAM.md`](../HAM.md). Mọi hàm vẽ sẵn của vỏ: [`../HAM.md`](../HAM.md).
- Tay buông mặc định: `{from: SH_L, a: 100, L: 190, b: -0.2}`, `{from: SH_R, a: 80, L: 190, b: 0.2}`. **Từ v1.2** đây là mặc định thật: không ghi `arms` thì nv2 tự vẽ 2 tay này; muốn không tay thì `arms: []`.
- **v1.2:** `crown`, `cap` hiện cả khi `back: true`. Thoại cạnh đầu: `sayNguoi(lines, ch)` (tự lấy miệng, tránh mũ); toạ độ miệng / đỉnh đầu: `diemDau(ch)`.
- Tay vòng ra sau lưng (như 1GowFT 24.5): `to: [-50, -215], b: 1.05` (tay phải đổi dấu).
- Đám đông xám: `crowdMan(x, y, s, màu)`, hoặc `drawChar({..., back: true, skinC: [xám], cloth: [xám]})` khi cần có tóc + thân (như AKrjI9 39.0–42.5).
- **v1.3 · Đám đông mặt hướng về máy: `damDong(t, o)`** (AKrjI9 41.0, cũng 39.0, 42.5, 1GowFT 336.0). Một lệnh vẽ cả đám: người xám chồng lớp, thân trứng chồng lên nhau, **hàng sau giấu chân** (thân kéo xuống sau lưng hàng trước), hàng đầu to có mặt + tóc + thân, bị mép dưới cắt, tông xám lệch nhẹ, vài người giơ tay que vẫy giấy, cả đám nhún theo `t`. Mặc định phủ x −300…1580 (đủ khi máy lùi 0,8). **Đừng vẽ đám đông bằng vòng lặp `drawChar`**: lộ nguyên một hàng chân que.
  ```js
  damDong(t);                                                     // đám đông kín khung, hàng đầu bị mép dưới cắt
  damDong(t, { loi: [640, 300], vay: 4 });                        // chừa lối giữa cho người chính đứng
  damDong(t, { y: 640, s: 0.55, dy: 40, chan: true, giay: 'to' }); // đám đông xa, hàng đầu có chân + bóng
  ```
  Tham số: `x0, x1` · `y` (chân hàng đầu, 870) · `s` (0,9) · `hang` (3) · `giam` (0,95) · `dy` (46) · `buoc` (0,74) · `buocTruoc` (1,5) · `rong` (1,12) · `loi: [x, rộng]` hoặc nhiều lối · `vay` (số người vẫy hoặc mảng chỉ số) · `giay: 'cuon' | 'to' | false` · `nhun` (3) · `chan` · `toc` (0,3) · `mat` (false = hàng đầu cũng không mặt) · `xam`, `ao`, `da`, `mieng`, `mat2`, `seed`. Trả `{ nguoi: [{ x, y, s, hang }], loi }`.
- **v1.3 · Dáng ôm đầu: `dang: 'omDau'`** (1GowFT 199.0 f00399, GSkySD 233.0 f00467, sMH8Wc 167 f00335). 2 tay que vòng từ mép thân ra ngoài rồi lên, đầu que chạm 2 bên đầu; tay vẽ **sau** đầu nên đoạn chạm nằm trên đầu, không bị đầu che. Đổi dáng qua vài khung: `dangK: nvKep((t - 1.2) / 0.25)` (0 = tay buông, 1 = ôm đầu). Tự ghép tay: `arms: tayOmDau(k, ch)`. Mặt hợp: `eyes: 'squeeze'`, `mouth: 'grit'` hoặc `'o'` + `brows: 'worried'`.
  ```js
  drawChar(P(F1, { x: 430, y: 1060, s: 1.45, eyes: 'squeeze', mouth: 'grit', dang: 'omDau' }));
  ```
- **v1.3 · Dáng ngồi gục: `dang: 'ngoiGuc'`** (sMH8Wc 900 f01801, H5GYXh 1043 f02087). `y` = mặt sàn chỗ ngồi. Thân trứng ngồi bệt nghiêng tới (`cui`, rad, 0,14), đầu gục + chúi tới (`guc` 0..1, 1), 2 chân que gối nhọn dựng trước thân. `tay: 'buong'` (mặc định, vắt qua gối thõng xuống) hoặc `'omGoi'` (vòng ôm trước ống chân). Mặt hợp: `eyes: 'closed'` / `'half'`, `mouth: 'line'` / `'frown'`. Dùng cho người phản ứng ở cảnh kết.
  ```js
  drawChar(P(GUEST, { x: 880, y: 650, s: 0.95, facing: -1, look: 0.35, dang: 'ngoiGuc', eyes: 'closed', mouth: 'line' }));
  ```
- **v1.4 · Trang phục Việt xưa** (đề Việt đầu thế kỷ 20, sách 5.9.3). Vẽ ngay trong nv2, **không cần hook `after`**, chạy cả khi `back: true`, mọi `look` / `facing` / `headK` / `headRot`, và cả dáng `omDau` / `ngoiGuc`. Nét theo cỡ đầu như nét người. Có mũ thì tóc chỉ lộ dưới vành.
  - `mu: 'khanXep'`: 4 vòng quấn chồng nếp, mép vòng phồng ra ở viền, mỗi vòng 2 tông (lưng sáng, khe tối), trước trán 2 lớp chéo nhau thành chữ nhân; quay lưng thấy vòng ngang + đuôi khăn giắt chéo. Không đọc ra mũ len.
  - `mu: 'nonLa'`: nón chóp vành rộng (~1,8 bán kính đầu), 2 tông, 3 vòng nan, quai ôm má xuống cằm, bóng vành trên trán. Chỉ dùng đúng cảnh (bến, chợ, đồng; 5.9.4).
  - `mu: 'muCat'`: mũ thực dân trắng ngà: vòm tròn cao, vành hẹp có bề dày, dải băng sẫm, núm đỉnh.
  - `muCol: [3 màu]` đổi màu mũ (mặc định trong `NV_MU`).
  - `outfit: 'aoThe'`: áo the dài quá gối, cổ đứng + mép áo lót trắng, vạt chéo từ cổ sang nách phía sau rồi dọc sườn, nẹp viền sáng, khuy tết, vạt trong tối hơn một bậc, nếp ở vạt dưới, viền gấu. Màu mặc định `AO_THE` (đen ánh chàm 2 tông, không đen đặc), đổi qua `cloth: [nền, tối, sáng]`. `gauAo` = độ cao gấu (mặc định −64; gối ≈ −76). Không ghi `arms` thì tay buông chếch ra một chút (`TAY_AO_THE`) để đầu que lọt khỏi vạt áo dài.
  ```js
  drawChar(P(F1, { x: 640, y: 690, s: 0.9, outfit: 'aoThe', mu: 'khanXep', look: 0.5 }));   // ông chủ áo the khăn xếp
  drawChar(P(CLERK, { x: 300, y: 690, s: 0.8, mu: 'nonLa' }));                             // người ở bến
  drawChar(P(BOSS, { x: 980, y: 690, s: 0.8, mu: 'muCat', back: true }));                  // ông chủ người Pháp quay lưng
  ```
  Đồ Việt đi kèm (`vo/do-vat.js`): `tienDong`, `xauTien`, `tauHoiNuoc`, `banTho`, `moneyBag(..., { dau: false | 'chu' | 'dong' })`, xem [`../HAM.md`](../HAM.md) mục 6.
- **v1.3 · Tay cong 2 điểm uốn:** `arms: [{ from, to, c1: [x, y], c2: [x, y], sauDau: true }]`. Vẫn là 1 nét mềm không khuỷu; `sauDau` vẽ tay sau đầu (đè lên đầu).

## Vai, dáng, nét mặt có sẵn

| Nhóm | Giá trị |
|---|---|
| Vai mẫu (`vai.js`) | F1 (tóc xoăn, sơ mi xanh) · F2 (kính, áo len xám) · BOSS (hói, ria, vest xanh than) · EXEC (sếp phụ) · CLERK (nhân viên quầy, tóc búi) · GUEST (khách, áo nỉ) · SPEAK (diễn giả, kính). Vai nằm ở `vo\vai.js`. Đề mới thì tự tạo vai theo chủ đề, không giống người thật, không dùng linh vật của kênh mẫu |
| Tóc `hairStyle` | `short` · `curly` · `part` · `bald` · `bun` · `long` · `none` |
| Da `skinC` | `SKIN.peach` · `tan` · `white` · `brown` · `grey` |
| Áo `cloth` + `outfit` | `CLOTH.navy/charcoal/black/sky/white/grey/blue/green/maroon/tan/brown/red/olive/purple/mustard` · `outfit`: `suit` · `shirt` · `polo` · `sweater` · `hoodie` · `dress` · **v1.4** `aoThe` |
| Mũ Việt `mu` **v1.4** | `khanXep` · `nonLa` · `muCat` (+ `muCol`) |
| Mắt `eyes` | `open` · `wide` · `half` · `closed` · `happy` · `squeeze` · `side` |
| Miệng `mouth` | `line` · `smile` · `smirk` · `frown` · `o` · `seed` (đang nói) · `D` (cười lớn) · `grit` · `press` (mím nhịn cười) |
| Lông mày `brows` | null (mặc định) · `angry` · `worried` · `raised` · `sly`. Chỉ vẽ khi cảnh cần cảm xúc |
| Dáng đã dựng | đứng · đi (`walk`) · ngồi sau bàn (`legs: false`, bàn vẽ sau đè lên) · ngả ghế + 2 tay sau gáy · chỉ tay · cầm / giơ vật · 2 tay sau lưng · quay 3/4 · 3/4 sau · qua vai (tiền cảnh bị mép cắt) · **v1.3:** ôm đầu (`dang: 'omDau'`) · ngồi gục (`dang: 'ngoiGuc'`, tay buông / ôm gối) · đám đông mặt hướng máy (`damDong`) |

Khớp miệng: `mouth: lip('<mã câu>', 'line')`. Chỉ câu có trong `giong.js` của dự án mới mấp máy (sinh bằng `may/cong-cu/tao_giong.py`). Lời dẫn thì không ai mấp máy miệng.

Last updated: 2026-12-12 by em con v1.4 đồ Việt via Claude Code — v1.4: trang phục Việt xưa (`mu: 'khanXep' | 'nonLa' | 'muCat'`, `outfit: 'aoThe'`, `gauAo`, `muCol`), chạy cả khi quay lưng · trước đó 2026-12-12 by em con v1.3 nhân vật via Claude Code — v1.3: `damDong` (đám đông mặt hướng máy, hàng sau giấu chân), dáng `omDau` / `ngoiGuc`, `tayOmDau`, tay cong 2 điểm uốn · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.2: tay buông mặc định, mũ / vương miện khi quay lưng, `sayNguoi`, `diemDau` · trước đó 2026-12-12 by thợ nền chung via Claude Code — ví dụ cầm vật đổi sang phongBi (envelope chuyển ra vi-du-de), thêm dòng hook after · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — điểm dừng 5: bỏ tên kênh khỏi bộ, gọi "kênh mẫu" · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — chuyển vào lớp vỏ vo/nhan-vat, giong.js thay vo.js · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — tạo khi gom bộ về bản y chang (nv2 thay hệ 66 ô cũ)
