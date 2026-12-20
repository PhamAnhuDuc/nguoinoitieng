# HÀM VẼ SẴN · lớp vỏ kênh mẫu + hàm cơ bản lớp máy (bộ v1.6)

> Một chỗ tra mọi hàm có sẵn khi viết cảnh. Đọc bảng của tệp mình cần, chép dòng ví dụ rồi đổi số.
> Toạ độ thế giới luôn là khung **1280×720** (canvas thật 1920×1080, máy tự nhân 1,5). Gốc (0,0) góc trên trái. **v1.5:** toạ độ thế giới khung nhìn là 1280×720; vẽ ngoài khung (vd y > 720) chỉ hiện khi máy lùi, không giúp hạ sáng.
> Dấu **v1.2** / **v1.3** / **v1.4** / **v1.5** / **v1.6** cạnh một mục = mục đó thêm ở bản nào (mỗi bản chỉ thêm, không đổi cái nhìn của cảnh cũ). Mọi mục trong tệp đều dùng được ở bộ hiện tại.
> Nạp: trang dựng chỉ cần `vo/kieu.js` (tự nạp `nhan-vat/nv2.js`, `may-quay.js`, `chu.js`, `do-vat.js`, `nen.js`, `vai.js`). Đồ riêng đề ở `vi-du-de/` **không** nạp mặc định.

## Thứ tự vẽ một cảnh (mẫu)

```js
const S07 = { t0: 17.7, t1: 20.0, draw(t) {
  CAM.zoom(t, 1.0, 0.012, 640, 360);           // 1. máy quay
  const n = nenPhongGiamDoc(t, { cuaSo: { ngoai: 'pho' } });   // 2. nền (phủ kín + biên 20 %)
  drawChar(P(BOSS, { x: n.ghe[0] + 90, y: n.ghe[1] + 170, s: 1.1, legs: false }));   // 3. người
  const b = banCheo({ mau: 'toi' });           // 4. đồ tiền cảnh
  const [x, y] = b.diem(0.6, 0.3); paperStack(x, y, 3);
  sayText(['Một câu.'], 760, 140);             // 5. chữ màn (toạ độ màn, không theo máy quay)
} };
```

Cảnh tự vẽ nền thì dòng đầu sau máy quay là `nenPhu('#mã màu')` để không bao giờ hở mép trắng khi máy lùi.

---

## 1. `kieu.js` — chỗ nạp + hằng số cái nhìn

| Tên | Làm gì | Ví dụ |
|---|---|---|
| `KIEU.lwk` | hệ số nét nền / đồ (1,4). Từng cảnh đổi được qua `shot.lwk` | `const S03 = { ..., lwk: 1.2, draw(t) {...} }` |
| `KIEU.tone` | hậu kỳ chung `{ mul, vig, vigR, vigMax }`: nhân màu + tối góc. Cảnh đêm đặt `shot.vig` (VIG_DEM trong timeline.js). **v1.3:** `vigMax` 0,30 = trần tối góc (kể cả `shot.vig`), quá trần thì máy dùng trần và báo ở console | `const VIG_DEM = { S17: 0.3 };` |
| `KIEU.phong` | phông phải tải xong trước khi chụp (Kaushan, Kalam, Patrick; **v1.3** thêm Sriracha; **v1.4** thêm Merienda, Dancing) | — |
| `KIEU.ngonNgu` **v1.3** | `'en'` (mặc định) · `'vi'` | ngôn ngữ chữ trên màn. `'vi'` → mọi chữ nổi (`sayText`, `sayNguoi`, `typeOn`, `nameTag`, `blackCard`, `theChuong`, `caption`, `titleText`/`typeTitle`) đổi sang **Sriracha** đủ dấu (sách 10.1.2; **v1.4** chọn phông khác bằng `KIEU.phongVi`), nghiêng thêm ~4° (**v1.4:** `KIEU.nghiengVi`, Sriracha 9°), làm mảnh bằng viền màu nền 2,2 % cỡ chữ, tự nới khoảng dòng cho dấu chữ hoa (Ế, Ỗ), chuẩn hoá NFC. Chữ trên vật (`label`, `propText`): **v1.5** đổi sang `KIEU.phongVatVi` (mặc định Merienda nét 500), vì Patrick Hand đủ glyph mà râu ư / ơ thấp, ở 26 px "Phương" đọc ra "Phuong". `'en'` ra trùng điểm ảnh v1.2. **Đặt ở một chỗ:** dòng ngay sau dòng nạp `kieu.js` trong `index.html` của dự án | `<script>KIEU.ngonNgu = 'vi';</script>` |
| `KIEU.phongVi` **v1.4** | `'sriracha'` (mặc định) · `'merienda'` (Merienda Bold) · `'dancing'` (Dancing Script Bold) | phông chữ nổi khi `ngonNgu = 'vi'` (cả 3 OFL, đủ dấu 11/11 + 146 nguyên âm, nằm ở `vo/phong/`). Merienda tự thu cỡ 87 % (`size-adjust`) cho bằng cỡ Kaushan. So dáng 3 phông trên thẻ đen + nền sáng: `vo/phong/SO-PHONG-VIET.png`. Tiếng Anh không đổi | `<script>KIEU.ngonNgu = 'vi'; KIEU.phongVi = 'merienda';</script>` |
| `KIEU.phongVatVi` **v1.5** | `'merienda'` (mặc định) · `'sriracha'` · `'dancing'` · `'patrick'` (tắt) | phông **chữ trên vật** (`label`, `propText`) khi `ngonNgu = 'vi'`. `merienda` = họ `MeriendaVat` (cùng tệp Merienda, nét 500, `size-adjust` 78 % → đầu chữ thường / chữ hoa cao bằng Patrick, biển cũ vẫn vừa), xiên thêm 0,09 (phông tự nghiêng ~6,5° → tổng ~11° như Patrick + 0,2). Đo ở 26 px (`doc_chu_nho.py`): Merienda 21/21 cặp ĐẠT (râu ư nhô lên khỏi đầu chữ 3 px) · Sriracha 21/21 ĐẠT nhờ râu đậm, nhưng nét đậm hơn chữ trên vật cũ · Patrick 17/21 TRƯỢT ư ơ Ư Ơ · Dancing TRƯỢT. Tiếng Anh: Patrick y như cũ, trùng điểm ảnh | `<script>KIEU.ngonNgu = 'vi'; KIEU.phongVatVi = 'sriracha';</script>` |
| `KIEU.nghiengVi` **v1.4** | độ (bỏ trống = số của phông: Sriracha 9°, Merienda 9°, Dancing 0°) | góc nghiêng thêm của chữ nổi Việt. v1.3 là 4°; v1.4 Sriracha 9° cho gần độ nghiêng Kaushan kênh mẫu. Dancing đã nghiêng sẵn nên không thêm | `KIEU.nghiengVi = 6;` |
| `KIEU.manhVi` **v1.4** | tỉ lệ cỡ chữ (bỏ trống = số của phông: Sriracha 0,022, Merienda 0,018, Dancing 0) | độ làm mảnh (viền màu nền vẽ đè lên chữ) | `KIEU.manhVi = 0.035;` |

## 2. `nhan-vat/nv2.js` — con rối

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `drawChar(ch)` | `ch` = đối tượng trường (bảng dưới) | vẽ 1 người, chân ở `(ch.x, ch.y)`, cao ~620 khi `s = 1` | `drawChar(P(F1, { x: 640, y: 700, s: 0.9, mouth: 'smile' }))` |
| `crowdMan(x, y, s, col, sign, bob)` | màu xám, `bob` nhún đầu | người lạ xám không mặt (thân trứng + đầu tròn) | `crowdMan(300, 640, 0.6, '#9a9a9a')` |
| `damDong(t, o)` **v1.3** | `x0, x1` (phủ −300…1580 = khung + biên máy lùi 0,8) · `y` (chân hàng đầu, 870) · `s` (0,9) · `hang` (3) · `giam` (0,95) · `dy` (46) · `buoc` (0,74) · `buocTruoc` (1,5) · `rong` (1,12) · `loi: [x, rộng]` · `vay` (3 hoặc mảng chỉ số) · `giay: 'cuon'\|'to'\|false` · `nhun` (3) · `chan` · `toc` (0,3) · `mat` · `xam`, `ao`, `da`, `mieng`, `mat2`, `seed` | đám đông mặt hướng về máy: người xám chồng lớp, thân trứng chồng nhau, **hàng sau giấu chân** (thân kéo xuống sau lưng hàng trước), hàng đầu to có mặt + tóc + thân bị mép dưới cắt, tông xám lệch nhẹ, vài người giơ tay que vẫy giấy, nhún theo t. `chan: true` = hàng đầu có chân + bóng (đám đông xa). AKrjI9 41.0. Trả `{ nguoi, loi }`. **Không vẽ đám đông bằng vòng lặp `drawChar`** (lộ hàng chân) | `damDong(t, { loi: [640, 300], vay: 4 }); drawChar(P(F1, { x: 640, y: 720, s: 0.62 }))` |
| `tayOmDau(k, ch)` **v1.3** | `k` 0..1 (0 tay buông → 1 ôm đầu) | trả `arms` ôm đầu để tự ghép / đổi dáng qua vài khung (`nvKep(v)` kẹp 0..1) | `arms: tayOmDau(nvKep((t - 1.2) / 0.25), ch)` |
| `SKIN` | `peach · tan · white · brown · grey` (mỗi cái [sáng, tối]) | bảng màu da | `skinC: SKIN.tan` |
| `CLOTH` | `navy · charcoal · black · sky · white · grey · blue · green · maroon · tan · brown · red · olive · purple · mustard` | bảng màu áo [nền, tối, sáng] | `cloth: CLOTH.maroon` |
| `SH_L`, `SH_R` | `[-66, -350]`, `[66, -350]` | gốc tay trái / phải (toạ độ người). **v1.6:** tay vươn tối đa ≈ 1 thân tính từ đây (vòng bán kính 258 đv quanh vai, sách 5.1.8) | `arms: [{ from: SH_R, a: 80, L: 190 }]` |
| `queChi(x0, y0, x1, y1, lw, mau)` **v1.6** | chỗ cầm → đầu que (toạ độ đang vẽ) · `lw` nét tay · `mau` lõi gỗ (mặc định `QUE_MAU` `#5e3f26` gỗ sẫm) | que chỉ: thanh gỗ sẫm mảnh viền đen (cùng cây bút với tay que), 10 % cuối đen (đầu que), nắm đen nhỏ ở chỗ cầm. Trong nhân vật dùng `arm.que` cho gọn; hàm này cho que ngoài nhân vật (dựng cạnh bảng, nằm trên bàn) | `queChi(500, 300, 820, 180, 4.4 * LWK)` |
| `NV_THAN`, `NV_TAY_TOI_DA` **v1.6** | 246 · 1,05 | chiều cao thân (đv người) · ngưỡng tay dài × thân (= 258 đv). Đo khoảng với tới khi đặt người cạnh vật: vật cách vai > 258 · `s` px thì cho người bước lại gần hoặc dùng que | `Math.hypot(vx - (ch.x + SH_L[0] * ch.s), vy - (ch.y + SH_L[1] * ch.s)) / ch.s` |
| `NV_R`, `NV_HY` | 118, −496 | bán kính đầu, tâm đầu (toạ độ người, trước khi nhân `s`) | dùng trong hook `after` |
| `pend2(t, per, ph)` | chu kỳ giây | sin −1..1 để lắc nhẹ vật treo | `rot: 0.05 * pend2(t)` |

**Trường của `ch`:**

| Nhóm | Trường |
|---|---|
| Vị trí | `x, y` (chân) · `s` (cỡ) · `rot` (nghiêng cả người) · `facing` (1 phải / −1 trái) · `look` (0..1 quay 3/4) · `back` (3/4 sau) |
| Đầu / mặt | `headK` (cỡ đầu) · `headDy` · `headRot` · `eyes`: `open wide half closed happy squeeze side` · `mouth`: `line smile smirk frown o seed D grit press` (hoặc `lip('16', 'line')`) · `brows`: `angry worried raised sly` · `glasses` · `blush` · `sweat` |
| Tóc | `hairStyle`: `short curly part bald bun long none` · `hair`, `hairHi` (màu) · `stache`, `stacheCol` · `bald` |
| Áo | `skinC` · `cloth` · `outfit`: `suit shirt polo sweater hoodie dress` · `shirt` (màu sơ mi trong vest) · `tie` (màu, `false` = không) · `shirtCol` (cổ áo len) · `badge` (thẻ trên polo) |
| Đồ đầu | `cap` (màu lưỡi trai) · `crown`. **v1.2:** vương miện / mũ hiện cả khi `back: true` (người quay 3/4 sau) |
| Đồ Việt xưa **v1.4** | `mu: 'khanXep'` (khăn xếp: 4 vòng quấn chồng nếp, mép vòng phồng ở viền, mỗi vòng 2 tông, trước trán 2 lớp chéo chữ nhân; lưng có đuôi khăn giắt chéo) · `mu: 'nonLa'` (nón chóp vành rộng, 3 vòng nan, 2 tông, quai ôm má, bóng vành trên trán) · `mu: 'muCat'` (mũ thực dân trắng ngà: vòm tròn, vành hẹp có bề dày, dải băng, núm đỉnh) · `muCol: [3 màu]` đổi màu (mặc định ở `NV_MU`). `outfit: 'aoThe'`: áo the dài quá gối, cổ đứng + mép áo lót trắng, vạt chéo sang nách phía sau, nẹp viền sáng, khuy tết, nếp vạt dưới, 2 tông (màu mặc định `AO_THE`, đổi qua `cloth`); `gauAo` = gấu áo (−64, gối ≈ −76); không ghi `arms` thì tay buông chếch ra cho lọt khỏi vạt (`TAY_AO_THE`). Chạy cả `back: true`, mọi `look`, `dang: 'omDau' / 'ngoiGuc'` (ngồi thì gấu về đáy thân). Không cần hook `after`. Sách 5.9.3–5.9.4. Ví dụ: `drawChar(P(F1, { x: 640, y: 690, s: 0.9, outfit: 'aoThe', mu: 'khanXep', look: 0.5 }))` |
| Tay | `arms: [{ from, a (độ) \| to: [x, y], L, b (độ cong), front, point, hold: () => {...} }]` — `hold` vẽ vật ở đầu que. **v1.2:** không truyền `arms` thì người có sẵn 2 tay buông tự nhiên; muốn không tay thì `arms: []` **v1.6 — tay tối đa ≈ 1 thân (258 đv, sách 5.1.8):** vật xa thì cho người bước lại gần, hoặc `que: [x, y]` (que chỉ tới đúng điểm, toạ độ người như `to`; từ toạ độ thế giới: `[(wx − ch.x) / ch.s, (wy − ch.y) / ch.s]`) / `que: số` (que dài `<số>` đv nối hướng đầu tay, `queGoc` độ để đổi hướng), `queMau` đổi màu. Cố ý dài (bàn tay vô hình, tay khuất sau bàn): `dai: true`. Tay dài mà không `dai` thì hình **vẫn giữ nguyên** (v1.6 không kẹp), chỉ in 1 dòng `[tay dài]` lúc chụp; máy chặn: `node may/cong-cu/soat_tay.js --du-an <du-an>` |
| Điểm đầu | `diemDau(ch)` **v1.2** → `{ mieng: [x, y], dinh: [x, y], r }` toạ độ thế giới của miệng, đỉnh đầu (đã tính vương miện 1,55 r, mũ 1,32 r) và bán kính đầu. `sayNguoi` dùng sẵn; tự đặt chữ / vật trên đầu thì gọi hàm này |
| Chân / bóng | `legs: false` (khuất) · `walk: t` (đang đi) · `shadow: false` · `shadowCol` · `lwMul` (nhân nét) |
| Dáng **v1.3** | `dang: 'omDau'` (2 tay que vòng lên ôm 2 bên đầu, tay vẽ đè lên đầu ở đoạn chạm; `dangK` 0..1 đổi dáng từ tay buông) · `dang: 'ngoiGuc'` (ngồi bệt, thân cúi, đầu gục; `y` = mặt sàn; `tay: 'buong'\|'omGoi'`, `cui` rad 0,14, `guc` 0..1). Tay que cong 2 điểm uốn: `arms: [{ from, to, c1, c2, sauDau }]` (`sauDau` = vẽ sau đầu) |
| Hook | `after: (alw) => {...}` — gọi SAU khi vẽ xong đầu, trong khung toạ độ người (chân ở 0,0, đã nhân `s`, `LWK` đã theo cỡ người). Tâm đầu `(0, NV_HY + (ch.headDy‖0))`, bán kính `NV_R * (ch.headK‖1)`. `alw` = nét tay que |

**Gắn mũ qua `after`** (đã chạy thử ở `may/thu-nen/`):

```js
const muQuaDua = (col = '#3a3b3e') => (alw) => { const r = NV_R, y = NV_HY;
  shp(c => c.ellipse(0, y - r * 0.55, r * 1.3, r * 0.2, 0, 0, 7), col, 4.7);                     // vành
  shp(c => { c.moveTo(-r * 0.78, y - r * 0.6); c.bezierCurveTo(-r * 0.8, y - r * 1.5, r * 0.8, y - r * 1.5, r * 0.78, y - r * 0.6); c.closePath(); }, col, 4.7); };   // chóp
drawChar(P(F2, { x: 620, y: 860, s: 1.3, after: muQuaDua() }));
```

**Que chỉ (v1.6):** người kể đứng cạnh bảng, tay ngắn tự nhiên, que tới đỉnh đồ thị ở xa (dựng thử 13/12, `soat_tay.js` mã 0):

```js
const X = 1000, Y = 690, S = 0.75, DINH = [505, 196];          // người kể · đỉnh đồ thị (toạ độ thế giới)
drawChar(P(EXEC, { x: X, y: Y, s: S, facing: -1, look: 0.7,
  arms: [{ from: SH_L, to: [-200, -392], b: -0.12, front: true, que: [(DINH[0] - X) / S, (DINH[1] - Y) / S] },
         { from: SH_R, a: 80, L: 190, b: 0.2 }] }));
// que dài 300 đv theo hướng tay:   { from: SH_R, a: -20, L: 200, front: true, que: 300 }
// bàn tay vô hình thò từ mép khung: { from: SH_R, to: [900, -300], front: true, dai: true }
```

## 3. `vai.js` — vai mẫu của đề ví dụ

| Tên | Làm gì | Ví dụ |
|---|---|---|
| `F1 F2 BOSS EXEC CLERK GUEST SPEAK` | bộ trường dựng sẵn (tóc, da, áo). Đề mới tự tạo vai mới cùng kiểu | `drawChar(P(CLERK, { x: 900, y: 700, s: 0.8 }))` |
| `P(base, o)` | chép vai + ghi đè trường | `P(BOSS, { mouth: 'D', eyes: 'happy' })` |

## 4. `may-quay.js` — máy quay + nhịp diễn

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `CAM.hold(z, cx, cy)` | phóng, tâm | máy YÊN | `CAM.hold(1.0)` |
| `CAM.zoom(t, z0, rate, cx, cy)` | `rate` = phần/giây (0,01 = 1 %/s) | phóng chậm tuyến tính | `CAM.zoom(t, 1.0, 0.012, 640, 360)` |
| `CAM.ease(t, ks)` | `ks = [[t, z, cx, cy], ...]` | lia / đẩy êm giữa các điểm giữ | `CAM.ease(t, [[0, 1, 640, 360], [1.2, 1, 640, 360], [1.4, 1.15, 780, 330]])` |
| `blink(t, tb)` | giây chớp | trả `'half' / 'closed' / null` trong 4 khung | `eyes: blink(t, 0.8) \|\| 'open'` |

## 5. `chu.js` — chữ trên màn

Chữ màn dùng **toạ độ màn 1280×720**, không theo máy quay (hàm tự gọi `screen()`).

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `sayText(lines, x, y, align, tick, size)` | `tick = [x1, y1, x2, y2]` vạch chỉ miệng | phụ đề lời nói cạnh đầu người nói (Kaushan trắng viền đen) | `if (said('16')) sayText(['Success is a', 'lousy teacher.'], 730, 130, 'left', [740, 220, 700, 300])` |
| `typeOn(txt, x, y, t0, size, cps, align, outline)` | `t0` giây giọng | chữ gõ ra từng ký tự (địa danh, năm) | `typeOn('2010', 40, 670, 50.06)` |
| `blackCard(words, x, y, size, align, opt)` | xem dưới | thẻ đen chữ trắng hiện theo lời | `blackCard([['But', 12.9], ['he', 13.1]], 640, 380)` |
| `theChuong(ten, x, y, size)` **v1.2** | `ten` tên chương | thẻ chương: nền đen, tên chương Kaushan trắng giữa khung, **hiện trọn một lần** (không gõ từng chữ). Cảnh đặt `noTone: true` | `theChuong('The Late Fee', 640, 384, 82)` |
| `sayNguoi(lines, ch, opt)` **v1.2** | `ch` = đúng đối tượng đã truyền cho `drawChar` | phụ đề lời nói **tự lấy toạ độ miệng từ nhân vật** (khỏi đo tay), tự né mũ / vương miện; `opt` chỉnh phía, cỡ chữ (xem chú thích trong `chu.js`) | `const A = P(F1, { x: 400, y: 700 }); drawChar(A); if (said('16')) sayNguoi(['Seven million?'], A)` |
| `sayNguoi` · `opt.phia` **v1.3** | `phia: 1 \| -1` = phía **muốn** đặt chữ | (vấp 13) ghi `phia` **không còn tắt** việc tự đổi phía: chữ sẽ tràn mép khung thì vẫn sang bên kia nếu bên kia đủ chỗ; hai bên đều thiếu thì đặt phía rộng hơn, thu cỡ chữ (≥ 75 %) và dồn vào trong khung. Không tràn thì vẽ y như cũ. `lines` là chuỗi thì tự ngắt dòng cân (`opt.rong` 520, `opt.giu`) | `sayNguoi('Mười năm sau, gã khổng lồ phá sản.', A, { phia: 1, giu: ['phá sản'] })` |
| `ngatDong(txt, rong, font, giu)` **v1.3** | `rong` px màn · `font` vd. `'58px ' + phongNoi()` (bỏ trống = phông đang đặt) · `giu` cụm không tách | ngắt dòng theo **khoảng trắng** (không cắt giữa tiếng), đo bằng `ctx.measureText` phông thật, rồi chia các dòng cho cân. Trả mảng dòng. `sayText` / `sayNguoi` nhận chuỗi thì tự gọi | `sayText(ngatDong('Mười năm sau, gã khổng lồ phá sản.', 520, '58px Sriracha'), 700, 140)` |
| `chiaCan(ws, n, giu)` **v1.3** | `ws` mảng chữ hoặc `[chữ, giây]` | chia n dòng cân (dòng dài nhất ngắn nhất), ưu tiên cắt sau dấu câu, không tách cụm trong `giu` (tiếng Việt: máy không tự biết "phá sản" là một từ) | `chiaCan([['Mười', 13.1], ['năm', 13.3], …], 2, ['phá sản'])` |
| `phongNoi()` · `laViet()` · `chuNFC(s)` · `khoangDong(lines, coSo, size)` **v1.3** | — | tên phông chữ nổi theo `KIEU.ngonNgu` · đang là đề Việt? · chuẩn hoá NFC · khoảng dòng đủ cho dấu (đo bằng phông đang đặt) — dùng khi tự vẽ chữ màn ngoài các hàm trên | `ctx.font = '50px ' + phongNoi()` |
| `nameTag(txt, x, y, t0, ax0, ay0, ax1, ay1, size)` | điểm đầu / cuối mũi tên | nhãn tên + mũi tên cong trắng chỉ vào người | `nameTag('Bill Gates', 90, 300, 56.7, 330, 288, 600, 300)` |
| `label(txt, x, y, size, col, align, heavy)` | — | chữ trên vật (Patrick Hand nghiêng), toạ độ thế giới. **v1.5** đề Việt: phông theo `KIEU.phongVatVi` (mặc định Merienda 500) | `label('CEO', 0, -19, 26)` |
| `propText(txt, x, y, size, col, align, heavy)` | — | như `label`, nét đậm mặc định 0 | `propText('$', 6, -9, 15, '#2e6b2e')` |
| `caption(lines, x, y, align, tick)` | — | phụ đề kiểu đời cũ (cỡ cố định 58) | ít dùng, ưu tiên `sayText` |
| `titleText(txt, x, y, size, bg, align, thin, sx)` | `bg` màu nền để làm mảnh nét | chữ tiêu đề Kalam nghiêng (đời cũ) | — |
| `typeTitle(rows, tStart, bg, opt)` | `rows = [{txt, y, x}]` | thẻ tiêu đề gõ ra nhiều dòng (đời cũ) | — |

**`blackCard(words, x, y, size = 62, align = 'center', opt)`** — thẻ đen chữ trắng hiện theo lời:

- `words` một dòng: mảng `[chữ, giây]` → `[['Easy', 20.1], ['money.', 20.5]]`.
- `words` nhiều dòng: mảng các dòng, mỗi dòng là một mảng `[chữ, giây]` → `[[['Easy', 20.1], ['money.', 20.5]], [['There', 21.0], ['was', 21.2], ['just', 21.4], ['one', 21.6], ['problem.', 21.9]]]`.
- Bố cục tính cho **cả câu** từ đầu: chữ hiện dần tại chỗ của nó, dòng neo theo cả câu, **không trôi** khi thêm chữ (sách 10.2.3). `x, y` là tâm (hoặc mép, theo `align`) của khối chữ. `opt`: tuỳ chọn thêm, xem chú thích đầu hàm trong `chu.js`.
- Cảnh thẻ đen đặt `noTone: true` (không tối góc).
- **v1.3** `opt.tuChia` (mặc định bật khi `KIEU.ngonNgu = 'vi'`, tắt với tiếng Anh): câu 1 dòng rộng hơn `opt.rong` (960 = 75 % khung) → tự chia **2 dòng cân** ở khoảng trắng, vẫn hiện theo từng chữ của lời, dòng không trôi; còn quá rộng thì thu cỡ chữ (không dưới `opt.coNho` 32, sách 10.2.2). `opt.giu: ['phá sản']` = cụm không được tách dòng. Đề Việt tự nới khoảng dòng cho dấu chữ hoa.
- **Soát dấu bằng mắt (v1.3, công cụ lớp máy):** `python -I may/cong-cu/soat_chu_hinh.py <dự án> [--ra <tệp .jpg>] [--khung 25,55]` chụp khung thẻ đen / thẻ chương / câu `noi` / mốc `chu_man` trong `canh.json` (+ dò cuối mọi cảnh), tìm vùng chữ, phóng ×2,5, ghép 1 tờ `out\soat-chu-hinh.jpg`. Bắt cả chữ đen trên giấy / biển trắng.
- **v1.4 soát chữ nhỏ:** `soat_chu_hinh.py` bắt thêm **chữ nhỏ trên vật / bản đồ** (tên tàu, biển hiệu, nhãn "Hoàng Sa", "Trường Sa"; nhãn mảnh ghi "chữ nhỏ", phóng to hơn), bỏ khối tròn đều (mặt đồng hồ, dãy cửa sổ tàu). `--giay 33.5,34` thêm khung bất kỳ theo giây. `--anh <thư mục png> --ra <jpg>` soát ảnh có sẵn. Muốn không ghi gì vào dự án thì luôn đưa `--ra`. Chữ màu đậm trên nền màu (vàng trên xanh) và chữ cao dưới ~9 px ở khung 1080 vẫn có thể lọt.
- **v1.5 kiểm chữ trên vật đọc được ở 26 px:** `python -I -X utf8 may/cong-cu/doc_chu_nho.py [merienda sriracha patrick …] [--co 20,26,32] [--du-an <dự án>] [--chi-truot]` dựng 21 cặp (ư↔u, ơ↔o, ă / â↔a, ê↔e, ô↔o, đ↔d, 7 cặp chữ hoa, 5 dấu thanh trên a, ả↔ã, à↔á) bằng đúng tệp / nét / `size-adjust` / độ xiên của trang dựng, in ĐẠT / TRƯỢT từng cặp. Dấu ĐẠT khi mực khác ≥ 4 điểm ảnh (cỡ 26, theo cỡ²); râu ư / ơ còn phải nhô lên khỏi đầu chữ gốc ≥ 1,8 px hoặc đậm (mực ≥ 11). Có glyph (`vo/phong/kiem_dau.py` ĐỦ) chưa chắc đọc được. `soat_chu_hinh.py` in thêm dòng **"phông chữ trên vật đọc được ở 26 px: ĐẠT / TRƯỢT"** theo `KIEU.ngonNgu` / `KIEU.phongVatVi` của dự án (`--phong-vat <khoá>` ghi đè; đề tiếng Anh bỏ qua).
- **v1.5 dấu chạm mép khung:** `soat_chu_hinh.py` in **"dấu chạm mép khung: ĐẠT / TRƯỢT"**: khối chữ đã dò cách mép khung < 0,35 chiều cao chữ hoa (≈ 1 chiều cao dấu) là SÁT, chạm hẳn mép (≤ 1 px) là CẮT; in khung, toạ độ, mép, cách / cần bao nhiêu px; mảnh trên tờ ghi "MÉP CẮT TRÊN" / "SÁT MÉP …". Bắt được biển "TIỆM CẦM ĐỒ" bài thử bàn giao 5 (S11, chạm mép trên). Máy dò chữ có thể bắt nhầm vật nhiều nét (chồng hộp băng) → nhìn mảnh rồi bỏ qua nếu không phải chữ.
- **v1.4 chữ gõ xong muộn:** `typeOn` / `nameTag` / `typeTitle` tự ghi vào `window.CANH_BAO_CHU` (+ một dòng console khi chụp) nếu chữ hiện trọn < 0,8 s trước khi cắt cảnh. Soát cả đoạn (~4 s, không ghi tệp): `python -I may/cong-cu/soat_chu_go.py <dự án>` → in cảnh · chữ · giây gõ xong · giây cắt · cách sửa (tăng cps hoặc dời t0).

## 6. `do-vat.js` — đồ vật dùng chung

**Đời mới (dùng mặc định):**

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `soft(x, y, rx, ry, a)` | `a` độ đậm | bóng mềm dưới vật | `soft(640, 700, 200, 18)` |
| `rect(x, y, w, h, fill, lw)` | — | chữ nhật có viền | `rect(100, 100, 200, 80, '#d9b052')` |
| `cone(x, y, wTop, wBot, h, a)` | — | nón đèn trong suốt mép cứng | `cone(700, -40, 120, 420, 520, 0.16)` |
| `plant(x, y, s)` | — | chậu cây lá dài | `plant(1180, 470, 1.1)` |
| `frame(x, y, w, h, inner, rot)` | `inner(w, h)` vẽ trong khung | khung tranh gỗ | `frame(1060, 160, 170, 130, (w, h) => { ctx.fillStyle = '#c9d8c4'; ctx.fillRect(-w / 2, -h / 2, w, h); })` |
| `clock(x, y, r, t)` | — | đồng hồ tường, kim chạy theo t | `clock(1180, 110, 44, t)` |
| `mug(x, y, col, s)` | — | cốc | `mug(250, 560, '#e9e6dd', 1.1)` |
| `paperStack(x, y, n, s)` | `n` tờ | xấp giấy | `paperStack(500, 600, 4)` |
| `phongBi(x, y, w, rot, txt, col, flap, txtCol)` | `txt` mặc định rỗng | phong bì thân màu + nắp sẫm | `phongBi(0, 0, 80, -0.1, 'PAID')` |
| `deskBox(x0, y0, x1, y1, depth, front, opt)` | `opt = {top, side, edge}` | bàn gỗ nhìn chéo (mặt + mép trước) | `deskBox(100, 520, 1180, 600, 80, 120)` |
| `chairBack(x, y, w, h, col)` | — | lưng ghế văn phòng sau người | `chairBack(790, 470, 170, 250)` |
| `wallPanels(col, dk, x0, x1, y0, y1, n)` | — | tường ốp ván | `wallPanels('#bead97', '#a89880', -260, 1540, -150, 560)` |
| `floorPlank(col, ln, x0, x1, y0, y1)` | — | sàn ván | `floorPlank('#8f6a4c', '#7a5a40', -260, 1540, 560, 870)` |

**Đời cũ (nét dày kiểu bản đầu, vẫn dùng được; chữ là tham số, mặc định rỗng):**

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `groundShadow(x, y, rx, ry, col)` | — | bóng đất xám đặc | `groundShadow(640, 700, 120, 16)` |
| `barrel(x, y, w, h, label, rot)` | `label` 'DÒNG 1\|DÒNG 2' | thùng gỗ / thùng dầu | `barrel(300, 650, 90, 120, 'OIL')` |
| `billStack(x, y, n, rot)` | `n` xấp | chồng tiền giấy xanh | `billStack(600, 620, 5)` |
| `coinStack(x, y, n)` | — | chồng xu vàng | `coinStack(700, 620, 6)` |
| `moneyBag(x, y, s, opt)` | **v1.4** `opt.dau`: `'$'` (mặc định, y hình cũ) · `false` (trơn) · `'chu'` (chữ "TIỀN") · `'dong'` (đồng lỗ vuông) · chuỗi bất kỳ · `opt.mau` (màu túi; đề Việt xưa hợp `'#cdb68a'`) | túi tiền | `moneyBag(800, 640, 1, { dau: 'dong', mau: '#cdb68a' })` |
| `certificate(rot, txt)` | `txt` 'DÒNG 1\|DÒNG 2' | tờ giấy chứng nhận cầm tay (vẽ ở gốc 0,0 → dùng trong `hold` hoặc `at`) | `hold: () => certificate(0.1, 'ACME\|CO.')` |
| `cloud(x, y, s)` | — | mây trắng phẳng | `cloud(300, 110, 1.4)` |
| `derrick(x, y, h, lw)` | — | giàn khoan dầu | `derrick(1000, 450, 200)` |

**Đồ Việt xưa v1.4 (vẽ kỹ hơn người, sách 5.9.3 · 7.5):**

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `tienDong(x, y, r, opt)` **v1.4** | `r` (18) · `opt.nghieng` 0..0,85 (dẹt: đồng nằm trên bàn) · `rot` · `mau` [nền, tối, sáng] · `chu: false` (mặt trơn) | đồng tiền lỗ vuông: vành nổi, lỗ thủng thấy nền, gờ quanh lỗ, 4 dấu chữ giản lược (không viết chữ Hán thật), bóng + vệt sáng | `tienDong(980, 556, 22, { nghieng: 0.6 })` |
| `xauTien(x, y, s, opt)` **v1.4** | gốc = giữa xâu · `n` (14) · `dai` (240) · `vong` (võng, 24; 0 = thẳng) · `rot` · `tua: false` · `mau` · `seed` | xâu tiền: dây luồn lỗ, đồng nghiêng chồng nhau, nút 2 đầu, tua đỏ | `xauTien(860, 548, 0.9)` |
| `tauHoiNuoc(x, y, s, dir, t, opt)` **v1.4** | gốc = giữa đáy thân ở mặt nước, dài ~560 · `dir` 1 mũi phải · `opt.ten` (tên tàu, vẽ bằng `label`, không lật khi `dir = -1`) · `khoi: true\|false\|'xam'` · `co` (màu cờ) · `than`, `soc`, `cabin`, `ong` · `cu` (tàu cũ: vá, gỉ, khói xám) · `song` · `lac` | tàu hơi nước đường sông đầu thế kỷ 20: mạn đen + đáy đỏ, chỉ kem, cửa sổ tròn viền đồng, neo, lan can, ca bin 2 tầng, mái bạt, buồng lái, phao, ống khói đỏ chóp đen + còi, khói 2 tông bay theo t, cột cờ + dây néo, bọt sóng mũi. Thay `tauBuom` cho đề Việt 1900–1930 | `tauHoiNuoc(760, 470, 1, 1, t, { ten: 'BÌNH CHUẨN' })` |
| `banTho(x, y, s, t, opt)` **v1.4** | gốc = giữa chân bàn trên sàn, cao ~480 · `opt.anh((w, h) => {})` (tự vẽ ảnh; mặc định chân dung xám người đã khuất) · `bangDen` + `tAnh` (băng tang góc ảnh hiện từ giây) · `nhang` (3) · `khoi` · `nen` · `qua` · `chen` · `mau` [sơn, bóng, vàng] | bàn thờ: hương án sơn son đầu cuốn, diềm chạm ô nẹp vàng, chân quỳ; ảnh thờ trên giá; bát hương men lam + nhang khói theo t; đôi chân nến đồng lửa lay; đĩa quả; khay 3 chén nước | `banTho(330, 700, 1.15, t, { bangDen: true, tAnh: 1.2 })` |

**Lấp lánh + gánh hàng v1.5 (cú bật của cải, đề Việt xưa · sách 5.9.3 · 7.5):**

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `lapLanh(t, o)` **v1.5** | vùng: `tam: [x, y]` (640, 360) · `rong` (360) · `cao` (260) → sao rải quanh vành elip; hoặc `diem: [[x, y, r?], …]` · `n` (5) · `co` (22, nửa sải cánh) · `canh` (4 \| 5 \| 6 \| 8 \| mảng xoay vòng) · `t0` (giây sao đầu) · `cach` (0,12 s) · `nhip` (9) · `bien` (0,22) · `mau` · `lw` · `seed` · **`tranh: [A, B, { x, y, r }]`** · `le` (8) · `doi: false` | 4–6 sao vàng viền đen, lõi sáng, hiện lần lượt (bật 0 → 1,3 → 1 trong 0,26 s) rồi phập phồng theo t. **Vùng không vẽ:** đưa đúng đối tượng đã truyền cho `drawChar` → tự lấy đầu + mũ / nón lá / vương miện qua `diemDau`, cộng lề; sao rơi vào thì dời ra ngoài vành vùng (tính cả cỡ lớn nhất khi nảy), dời không được hoặc chồng sao khác thì bỏ. Trả `[{ x, y, r, canh, thu }]` để soát. Vẽ SAU người | `drawChar(A); lapLanh(t, { tam: [640, 300], rong: 360, cao: 300, tranh: [A], t0: 1.5 })` |
| `saoLapLanh(x, y, r, canh, rot, mau, lw)` **v1.5** | — | 1 ngôi sao lẻ (tự đặt, không né) | `saoLapLanh(900, 200, 24, 8)` |
| `thung(x, y, s, o)` **v1.5** | gốc = giữa đáy, miệng ~138, cao ~67 · `o.do`: `'doCu'` (mâm, ô, ấm, đồng hồ) · `'rau'` · `'tien'` (đống tiền đồng + xâu tiền) · tên 1 món · mảng `[tên \| [tên, dx, dy, s, rot]]` (dx, dy tính từ tâm miệng) · hàm `(R) => {}` (gốc = tâm miệng) · `o.bong` · `o.rot` · `o.R` (64) · `o.H` (60) · `o.mau` (đè `THUNG_MAU`) | thúng tre đan: vành cuộn 2 tông (mặt trên sáng, cạnh tối có lạt buộc), thân phình đáy thu, ô đan so le, nan dọc, mảng tối phía phải, đáy tối, vệt sáng; đồ chất trong miệng, chân đồ khuất sau thành thúng | `thung(640, 650, 1.6, { do: 'rau' })` · `thung(300, 650, 1.4, { do: [['binh', -24, 4], ['am', 20, 4]] })` |
| `doCu(kieu, x, y, s, rot)` **v1.5** | `kieu` (`DO_CU_KIEU`): `'am'` ấm đồng quai xách · `'den'` đèn dầu bóng thuỷ tinh · `'dongho'` đồng hồ quả lắc để bàn · `'binh'` bình men lam · `'o'` ô gập cán cong · `'ghe'` ghế đẩu · `'mam'` mâm đồng dựng | đồ cũ / đồ đồng nát, gốc = giữa đáy, cao ~50–64, 2 tông (mảng tối mép cứng phía phải) + vệt sáng. Dùng trong thúng, trên kệ, trên tay (`hold`) | `doCu('dongho', 0, 20, 1.2)` |
| `donGanh(x, y, s, trai, phai, lac, o)` **v1.5** | `(x, y)` = điểm tựa vai (giữa đòn) · `trai` / `phai` = đồ trong 2 thúng (cách viết như `thung` `o.do`; `null` = rỗng) · `lac` px bập bênh (vd. `6 * Math.sin(t * 7)`) · `o.dai` (nửa đòn 240) · `o.cong` (võng 2 đầu 16) · `o.treo` (móc → đáy thúng 250) · `o.coThung` (1,25) · `o.thung` · `o.tre` | đòn tre thon 2 đầu, cong theo tải, mảng tối dưới, đốt tre, mấu chặn; 2 quang dây (vòng quàng đòn, nút gom, 4 dây xuống vành, dây ôm bụng thúng); 2 thúng đưa nhẹ theo `lac`. Trả `{ vai, moc }` | `donGanh(640, 560, 0.9, 'doCu', ['den', 'binh', 'ghe'], 0, { treo: 150 })` |
| `diemGanh(ch)` **v1.5** | `ch` = đối tượng đưa cho `drawChar` | điểm tựa vai `[ch.x, ch.y − 366·s]`: đòn nằm ngang sau gáy, dưới cằm, trên vai | xem dưới |

**Người gánh (v1.5):** gọi `donGanh` **TRƯỚC** `drawChar` (đòn khuất sau gáy và thân, 2 đầu thò ra) và cho 2 tay que `front: true` vươn tới đòn. Đòn ở toạ độ người y ≈ −366 (vai `SH_L` / `SH_R` ở y −350, đáy đầu −378); tay chạm đòn ở `to: [±172, −374]` (đòn võng thêm `cong · (x / dai)²`, mặc định ~8 ở x 172). Cùng `s` với người. Đã thử ở `s` 0,82 đang đi (`walk: t`):

```js
const A = P(TRE, { x: 640, y: 690, s: 0.82, look: 0.35, walk: t,
  arms: [{ from: SH_L, to: [-172, -374], b: -0.35, front: true }, { from: SH_R, to: [172, -374], b: 0.35, front: true }] });
const [vx, vy] = diemGanh(A);
donGanh(vx, vy, A.s, 'doCu', ['den', ['binh', 0, 4], ['ghe', 26, 6, 0.9]], 6 * Math.sin(t * 7));
drawChar(A);
```

## 7. `nen.js` — nền chung (mới v1.1)

Mọi nền **phủ kín khung + biên 20 % mỗi phía** (`o.bien`, mặc định `NEN_BIEN = 0.2`): máy lùi tới 0,8 hay lia lệch tâm ±80 vẫn không hở mép (đã thử, 0 điểm hở). `o.lat = true` lật ngang cả nền. Mỗi hàm trả về điểm neo để đặt người. Màu mặc định ở `NEN_MAU` (ghi khung kênh mẫu nguồn; v1.2 thêm `ngoaiCo`, `ngoaiTuyet`, `benCang`, `banDo`; **v1.3** thêm `kemLanh`, `xamXanh`, `ngoaiCua`; **v1.4** thêm `benThoi.chieu` / `benThoi.dem`, `banDo.langGieng2` / `langGieng3`). Cảnh ngoài trời v1.2 nên đặt `shot.vig = 0.2` (góc tối như khung nguồn, kéo sáng về dải ĐẠT). **Đừng dùng nguyên bố cục mặc định cho mọi cảnh** (sách 16.3): đổi vị trí nhà / cây / cửa / đèn qua tham số.

| Tên | Tham số chính | Làm gì · khung nguồn | Ví dụ |
|---|---|---|---|
| `nenPhu(mau, bien)` | — | đổ 1 màu cả khung + biên. Cảnh tự vẽ gọi đầu tiên | `nenPhu('#bead97')` |
| `nenCanhLap(t, o)` | `gio: 'ngay'\|'chieu'`, `chan`, `hat`, `nui`, `doi`, `phoXa`, `may`, `mayTroi`, `nha: [{kieu: 'cuaHang'\|'vanPhong', x, base, w, h, ben, cuaSo, bienHieu}]`, `cay: [[x, y, s, 'to'\|'tron']]`, `bui`, `loi: 'dat'\|'bai'\|'thang'\|false`, `xe`, `xeChay: {y, x0, x1, mau}` + `dai`, `tuong`, `den`, `lat` | cảnh lập phố / nhà: trời, núi, đồi, nhà, cây 2 tông, lối đi / bãi xe. S18 + S01 · tsZIyy 24.5, eS1zZK 38.5. Trả `{ chan, cua: [x, y] }` | `const n = nenCanhLap(t, { nha: [{ kieu: 'cuaHang', x: 520, w: 480, ben: -1 }] }); drawChar(P(GUEST, { x: n.cua[0], y: n.cua[1] + 150, s: 0.32 }))` |
| `nenMatTienGach(o)` | `yTrai`, `yPhai` (chân tường 2 đầu → vỉa hè chéo), `cuaVom: {x}\|false`, `bienCua: {chu, mau}\|false`, `cuaSo: [[x, y]]`, `den`, `chau: [x, y\|null, s]\|false`, `mau`, `lat` | tường gạch + cửa vòm gỗ + đèn tường + dải cỏ + vỉa hè chéo. S02 · AKrjI9 54.0. Trả `{ he: x => y, cua }` | `nenMatTienGach({ cuaVom: { x: 260 }, cuaSo: [[560, 40], [860, 30]] })` |
| `nenPhongGiamDoc(t, o)` | `cuaSo: {x, y, w, h, cot, hang, ngoai: 'troi'\|'pho'\|'dem'}\|false`, `tranh: [x, y, w, h]\|false`, `dongHo: [x, y, r]`, `chau`, `ghe: {x, y, rot, mau}\|false`, `lat` · **v1.3:** `thoi: 'nay'\|'xua'`, `ngoai: 'pho-xua'\|'dem-xua'\|'cay'\|'cay-dem'\|'troi-dem'`, `cuaSo.hat / thapX / thap / trang` | tường be, cửa sổ ô khung gỗ (chạm mép thì tự kéo dài ra biên), tranh, ghế lưng cao. S13 / S04 · AKrjI9 46.5. Trả `{ ghe }`. **`'pho'` / `'dem'` là toà cao tầng kính (đời nay)**; đề lịch sử đặt `thoi: 'xua'` → tự thành phố cổ thấp tầng (mái dốc, ống khói, cửa sổ ô nhỏ, tháp chuông xa), đêm cửa sổ vàng ấm. Mặc định `'nay'` giữ y hình cũ | `const n = nenPhongGiamDoc(t, { thoi: 'xua', cuaSo: { ngoai: 'pho', cot: 4, hang: 3 } })` |
| `banCheo(o)` | `x0, x1, y`, `doNghieng` (**v1.2**, tên cũ `goc` vẫn nhận), `sau`, `xienTrai`, `xienPhai`, `day`, `mau: 'toi'\|'nau'\|[4 màu]`, `van`, `lat` | bàn gỗ xoay chéo (mặt + mép trước + hông), vẽ SAU người. **Mặc định đã cho góc nhìn bàn ~20° (đúng luật 15–25°); không cần chỉnh.** `doNghieng` là độ dốc mép trước (mép trước lên dần về phải), KHÔNG phải góc nhìn bàn; giá trị hợp lý 3–6 (mặc định 4,1). Đặt `goc` > 10 thì bộ bỏ qua, dùng 4,1 và báo ở console. Trả `{ diem: (s, u) => [x, y] }` để đặt đồ lên bàn | `const b = banCheo({ mau: 'nau' }); const [x, y] = b.diem(0.6, 0.28)` |
| `nenVanPhongDem(t, o)` | `san` (mép sàn 560), `vung: [x, y, rx, ry]\|false`, `tranh`, `cuaSo: [x, y, w, h]` (phố đêm), `ghe: {x, y, w, h}\|false`, `lat` · **v1.3:** `thoi: 'nay'\|'xua'`, `ngoai: 'pho'\|'pho-xua'\|'cay'\|'troi'`, `hatCua`, `thapX`, `trang` | phòng tối + vũng sáng mép cứng + tranh mờ + ghế. S17 · PJ4QiF 373–375. Đặt `shot.vig = 0.3`. Trả `{ ghe }`. Cửa sổ mặc định là toà kính đời nay; `thoi: 'xua'` → phố cổ đèn vàng + thêm thanh ngang cửa; `ngoai: 'troi'` = trời sao + trăng | `const n = nenVanPhongDem(t); drawChar(P(EXEC, { x: n.ghe[0], y: n.ghe[1] + 165, s: 1.05, legs: false }))` |
| `banDem(t, o)` | `dx, dy`, `den`, `denX`, `coc: [x, y]\|false`, `nonSang`, `mau`, `lat` | bàn 3 mặt + đèn bàn + nón sáng, vẽ SAU người | `banDem(t, { coc: false })` |
| `nenSanKhau(t, o)` | `man: [x, y, w, h]\|false`, `bangRon: {x, y, w, chu: ['', '']}\|false` (chưa có chữ → vạch xám), `den: [x, độ đậm]\|false`, `rem: [[x0, x1]]\|false`, `san` (540), `lat` | sân khấu: tường trầm, rèm, màn xanh có vòng logo chung, băng rôn, nón đèn ấm, sàn gỗ. S19 · 1GowFT 603.5. Trả `{ san, den }` | `const n = nenSanKhau(t, { bangRon: { chu: ['TECH', 'FORUM'] } })` |
| `khanGia(t, o)` | `hang: [[y, s]]`, `buoc`, `chua: [x0, x1]` (chừa lối), `coMat` (2 người tiền cảnh có mặt), `nhun`, `lat` | đám khán giả xám nhìn từ sau, có mảng tóc, trải hết bề ngang + biên | `khanGia(t, { coMat: true })` |
| `bucNoi(x, y, s, mic, mau)` | gốc = giữa mép dưới mặt trước | bục phát biểu 3/4 + cần micro | `bucNoi(742, n.san + 60, 1)` |
| `nenNgoaiTroiCo(t, o)` **v1.2** | `chan` (330, chân núi xa), `hat`, `nui`, `may`, `mayTroi`, `rung: true\|[x0, x1]` (dải rừng xa), `cay: [[x, y, s, 'to'\|'tron'\|'thong']]`, `bui: [[x, y, s]]`, `da: [[x, y, s]]`, `loi: 'dat'\|false`, `loiX`, `toiMep` (cây to + bụi tối ở 2 mép / 2 góc dưới), `mau`, `lat` | đồng cỏ / đồi / rừng ngày, dày: trời, 2 lớp núi, đồi xa, rừng xa, 3 lớp cỏ sáng → tối, bụi, cây, bóng cây, góc tối. tsZIyy 24.5. Trả `{ chan, diem: [x, y] }` (chỗ đứng, s ≈ 0,5–0,7) | `const n = nenNgoaiTroiCo(t, { loi: 'dat' }); drawChar(P(F1, { x: n.diem[0], y: n.diem[1], s: 0.55 }))` |
| `nenNgoaiTroiTuyet(t, o)` **v1.2** | `chan` (360), `hat`, `nui`, `may`, `rung` (dải thông xa), `thong: [[x, y, s]]`, `nha: {x, base, s, den, khoi}\|false` (nhà gỗ đèn vàng + khói), `co: {x, y, h, mau}\|false` (cờ đỏ bay), `rao: [x0, x1]\|false` (hàng rào gỗ), `loi` (vệt lối lún từ cửa), `da`, `tuyetRoi: false\|số bông`, `toiMep`, `mau`, `lat` | mùa đông: tuyết **kem hơi ấm** (không trắng tinh, không xám xanh), trời xanh nhạt, núi mũ tuyết 2 tông, thông tối ở mép + bóng thông trên tuyết, vật ấm làm điểm nhấn. Nên đặt `shot.vig = 0.2`. Trả `{ chan, diem, cua }` | `const n = nenNgoaiTroiTuyet(t, { co: {}, tuyetRoi: 60 })` |
| `nenBenCang(t, o)` **v1.2** | `chan` (270, mép nước xa), `hat`, `nui`, `may`, `phoXa` (nhà nhỏ đèn vàng bờ xa), `tau: {x, y, s, dir}\|false`, `cau` (cầu gỗ chéo), `thung` (thùng, cọc, đá, cột đèn tối ở 2 mép), `laTreo` (tán lá tối góc trên trái), `mau`, `lat` | bến cảng: nước xanh ngọc dải sóng viền đen (1GowFT 374.0), bờ xa, cầu gỗ chéo ra nước, tàu buồm neo bập bềnh theo t. Nên đặt `shot.vig = 0.2`. Trả `{ chan, cau: [x, y] (chỗ đứng trên cầu), tau }` | `const n = nenBenCang(t); drawChar(P(GUEST, { x: n.cau[0], y: n.cau[1], s: 0.62 }))` |
| `nenBenCang(t, { thoi })` **v1.4** | `thoi: 'chieu'\|'dem'` + mọi tham số bến ngày + `mat: {x, y, r}\|false` (mặt trời lặn trước núi sau hàng cây / trăng tròn, kèm cột vệt phản chiếu trên nước), `hangCay` (khối tán bờ xa, mặc định bật), `caoCay` (74), `phoXa` (5 nhà đèn vàng trước hàng cây) | bến / sông chiều tà hoặc đêm theo eS1zZK 37.5–38.5: trời 4 dải tím → hồng → cam (đêm xanh đen + sao), mây hồng có dải đáy, **hàng cây bờ xa là khối tán 2 tông liền nhau** (không phải chuỗi chấm tròn), nước sáng dần về chân trời + vệt phản chiếu, đèn cột sáng quầng. Ít nét hơn bến ngày (2 đường sóng viền, 7 ván cầu): đo khung thử nét 8,9 % (chiều, có người + tàu) · 7,3 % (đêm) · 6,8 % (sông không cầu), bến ngày 11,1 %. Không ghi `thoi` = hình cũ y nguyên. Nên đặt `shot.vig` 0,2 (chiều) / 0,3 (đêm) | `nenBenCang(t, { thoi: 'chieu', tau: { x: 1100, s: 0.8 } })` · sông không cầu: `nenBenCang(t, { thoi: 'chieu', cau: false, lat: true })` |
| `hangCay(x0, x1, yDay, o)` · `mayHong(x, y, s)` **v1.4** | `cao` (70), `mau: [sáng, tối]`, `hat`, `van` (nét cung), `lw` | hàng cây khối tán liền 2 tông, 1 viền ngoài (dùng cho bờ xa, hàng rào cây) · mây chiều hồng đáy phẳng có dải tối | `hangCay(-256, 1536, 300, { mau: NEN_MAU.benThoi.chieu.cay })` |
| `nenPhoVietXua(t, o)` **v1.5** | `gio: 'ngay'\|'chieu'\|'dem'`, `chan` (500, chân nhà = mép trong vỉa hè), `cao` (300), `hat` (đổi dãy nhà), `bienHieu: ['TẠP HÓA', '', …]` (chữ biển các nhà **thấy trong khung**, trái → phải; mặc định biển trơn), `nha: [{x, w, h, …}]` (tự đặt từng nhà), `xa`, `may`, `den: [x…]\|false` (cột đèn gang), `cay: [[x, y, s]]\|false`, `trang`, `mau`, `lat` | phố Việt xưa thời Pháp (Sài Gòn / Hà Nội 1900–1940): trời, dãy mái xa phẳng, hàng nhà phố liền nhau (`nhaPhoViet`), vỉa hè lát + mép vỉa, đường đất, cột đèn gang, cây to 2 mép (khối tối). Đêm: cửa sổ + cửa hàng sáng vàng, vệt sáng trên vỉa hè, trăng. Gốc `t5_nhaPho` bài thử bàn giao 5. Trả `{ chan, he, cua: [[x, y]…] (trước cửa từng nhà trong khung), diem }`. Nên `shot.vig` 0,2 (chiều) / 0,3 (đêm) | `const n = nenPhoVietXua(t, { bienHieu: ['TẠP HÓA', 'VẢI'] }); drawChar(P(F1, { x: 450, y: n.he + 150, s: 0.5, outfit: 'aoThe', mu: 'khanXep' }))` |
| `nhaPhoViet(x, yb, w, h, o)` **v1.5** | `gio`, `tang: 2\|3`, `cuaSo` (số cửa một tầng), `mo` (0,5 = phần cửa chớp mở), `vom`, `banCong`, `bienHieu: 'chữ'\|''\|false`, `hien: [màu, sọc]\|false`, `tuong`, `mai`, `chop`, `hang: (x, y, w, h) => {}`, `r` / `hat`, `mau` | 1 căn nhà phố để tự ghép: mái ngói đỏ (hàng ngói + bờ nóc), gờ chỉ kem, cột trụ, tường vàng đất có vệt ố, cửa chớp xanh mở / đóng có nan, vòm cửa, ban công lan can sắt (song, hoa sắt, con sơn), cửa hàng tầng trệt (cửa xếp gỗ, kệ hàng), biển hàng (chữ qua `label`), mái hiên vải sọc mép lượn. Màu `NEN_MAU.phoViet.ngay\|chieu\|dem`. Trả `{ cua, mai }` | `nhaPhoViet(300, 500, 220, 300, { bienHieu: 'GẠO', tang: 3 })` |
| `ngoai: 'pho-viet-xua'` / `'dem-viet-xua'` **v1.5** | cho `nenPhongGiamDoc` (`cuaSo.ngoai`) và `nenVanPhongDem` (`ngoai`); `canhNgoaiCua({ kieu: 'pho-viet-xua' })` | cửa sổ nhìn ra dãy nhà phố Việt (không tháp chuông châu Âu); đêm đèn vàng. Không ghi = hình cũ y nguyên | `nenPhongGiamDoc(t, { thoi: 'xua', cuaSo: { ngoai: 'pho-viet-xua', cot: 4, hang: 3 } })` · `nenVanPhongDem(t, { thoi: 'xua', cuaSo: [780, 70, 400, 300], ngoai: 'pho-viet-xua' })` |

**Đồ cảnh trong `nen.js` (dùng riêng được):**

| Tên | Làm gì | Ví dụ |
|---|---|---|
| `cumLa(cs, fill, dark, lw)` | khối lá nhiều vòng tròn, 1 viền, mảng tối mép cứng | `cumLa([[0, -40, 50], [50, -30, 40]], '#71874f', '#61763f')` |
| `cayTo(x, y, s, mau)` | cây to tán nhiều cụm hai tông (cao ~480) | `cayTo(110, 560, 1.2)` |
| `cayTron(x, y, s, mau)` | cây tròn nhỏ (cao ~190) | `cayTron(1080, 470, 0.8)` |
| `cayThong(x, y, s, mau, tuyet)` **v1.2** | thông 4 tầng hai tông (cao ~330), `tuyet` = màu mũ tuyết hoặc `null` | `cayThong(80, 750, 2, NEN_MAU.ngoaiTuyet.thong, NEN_MAU.ngoaiTuyet.tuyet)` |
| `tangDa(x, y, s, mau, tuyet)` **v1.2** | tảng đá 2 mặt, tuỳ mũ tuyết | `tangDa(300, 760, 1.6)` |
| `nhaGo(x, y, s, t, n, M)` **v1.2** | nhà gỗ 3/4, cửa sổ đèn vàng + vệt sáng trên đất, ống khói có khói bay theo t; `n = {den, khoi, tuyet}`; trả chân cửa | `nhaGo(860, 490, 0.72, t)` |
| `coBay(x, y, h, t, mau)` **v1.2** | cờ bay theo t trên cột (điểm nhấn ấm) | `coBay(660, 500, 170, t)` |
| `tuyetRoi(t, n, hat, mau)` **v1.2** | tuyết rơi theo t (gọi sau cùng của nền) | `tuyetRoi(t, 60)` |
| `tauBuom(x, y, s, dir, t, mau)` **v1.2** | tàu buồm nhìn ngang, gốc = giữa đáy thân (mặt nước), `dir` 1 mũi phải | `tauBuom(1050, 450, 0.95, -1, t)` |
| `nenDoi(pts, mau, lw, day)` · `nenSongDoi(x0, x1, y, a, buoc, r)` · `nenNui2(K, yDay, r, o)` **v1.2** | lớp đồi mềm · sinh điểm đồi lượn · dãy núi (sườn tối, mũ tuyết) — để tự dựng nền ngoài trời khác | `nenDoi(nenSongDoi(K.X0, K.X1, 500, 40, 300, rng(3)), '#6d7949', 2.4)` |
| `bui(x, y, s, mau)` | bụi cây | `bui(300, 450, 0.9)` |
| `mayTrang(x, y, s)` · `mayChieu(x, y, s)` | mây trắng không viền / mây chiều có viền | `mayTrang(300, 110, 1.4)` |
| `xeCon(x, y, s, col, dir)` | xe con nhìn ngang | `xeCon(lerp(230, 330, t / 1.5), 640, 1.05, '#4f6b52')` |
| `truCong(x, top, w, side, bot)` | trụ cổng đá có quả cầu | `truCong(180, 510, 150, 1)` |
| `denDuong(x, y, h)` | đèn đường | `denDuong(470, 500)` |
| `toaXa(x, yb, w, h, col, sh, win, k, lit)` | toà cao tầng xa có lưới cửa | `toaXa(680, 420, 120, 260, '#47536a', '#3c465a', '#38435a')` |
| `nhaCuaHang(n)` · `nhaVanPhong(n)` | nhà cửa hàng 3/4 · toà văn phòng kính; trả chân cửa `[x, y]` | `nhaCuaHang({ x: 380, base: 484, w: 540, bienHieu: { chu: 'BAKERY' } })` |
| `nguoiXemSau(x, y, s, k)` | 1 khán giả xám nhìn từ sau | `nguoiXemSau(500, 720, 0.7, 3)` |
| `nenKhung(b)` · `nenRect(col, x0, y0, x1, y1)` · `nenLat(lat, fn)` | hộp biên `{X0, Y0, X1, Y1}` · đổ chữ nhật · lật ngang | `const K = nenKhung(); nenRect('#55544c', K.X0, 560, K.X1, K.Y1)` |
| `canhNgoaiCua(x0, y0, x1, y1, o)` **v1.3** | cảnh liền ngoài một cửa sổ tự vẽ (gọi trong vùng kẹp): `kieu: 'pho-xua'\|'cay'\|'troi'`, `dem`, `hat`, `s` (1 = cửa cao 420), `thap`, `thapX`, `trang`. Cùng `hat` → vẽ lại trong từng ô kính vẫn liền | `clipped(c => c.rect(80, 40, 380, 300), () => canhNgoaiCua(80, 40, 460, 340, { kieu: 'pho-xua', dem: true, s: 0.7 }))` |
| `nhaXua(x, yb, w, h, mh, M, r, s, dem)` · `thapChuong(x, yb, top, w, M, s)` **v1.3** | 1 căn phố cổ (mái hồi / mái dốc, ống khói, cửa ô nhỏ chữ thập) · tháp chuông xa; màu `NEN_MAU.ngoaiCua.ngay\|dem`, `r = rng(số)` | `nhaXua(300, 500, 100, 130, 48, NEN_MAU.ngoaiCua.ngay, rng(3))` |
| `NEN_MAU.kemLanh` · `NEN_MAU.xamXanh` **v1.3** | 2 tông nền mát lấy mẫu máy: tường kem ngả xám xanh `#bec7c2` (mép tối `#a1aaa5`, sàn tối `#3c454a`, eS1zZK 308.0) · tường xám xanh nhạt `#9ca3ab` (sàn sáng `#d7d9d6`, cột `#666a6d`, H5GYXh 72.0). Dùng kèm vật ấm (gỗ, sofa, cây) cho khỏi LẠNH | `nenPhu(NEN_MAU.kemLanh.tuong)` |

### 7b. Bản đồ — `banDo(t, o)` **v1.2** (cũng trong `nen.js`) · **v1.4**: vùng `viet-nam`, Hoàng Sa + Trường Sa ở mọi vùng có Biển Đông, máy chặn

Kiểu bản đồ kênh mẫu 1GowFT 206.5–208.5: biển xanh ngọc đậm 3 tầng (dải nông quanh bờ), đất phẳng viền đen dày, **không chữ**, đất nổi bật xanh non, láng giềng ô liu, ghim đỏ bật theo thời gian, máy bay / tàu đi theo **đường đứt**. Đường bờ viết tay bằng kinh / vĩ độ (giản lược, đủ nhận ra), uốn mềm đi qua từng điểm. Tự phủ kín khung + biên 20 %.

| Tham số | Nghĩa |
|---|---|
| `vung` | `'bac-thai-binh-duong'` (Alaska + Nga + biển Bering + Aleut) · `'bac-my'` · `'chau-au'` · `'the-gioi'` (giản lược; **v1.4** có Hoàng Sa + Trường Sa tô màu đất Việt Nam, cỡ nhỏ thì gom thành cụm 4 / 4 chấm — **v1.5**, v1.4 là 3 / 4) · **`'viet-nam'` v1.4** (Việt Nam bờ chữ S, vịnh Bắc Bộ, mũi Cà Mau, Phú Quốc, Côn Đảo + Lào, Campuchia, Thái Lan, Myanmar, nam Trung Quốc, Hải Nam, Đài Loan, Philippines, Malaysia, Borneo, Biển Hồ; **đủ Hoàng Sa + Trường Sa** (**v1.5:** 12 + 12 đảo, cân nhau ở mọi cỡ — xem "Hai quần đảo cân nhau" dưới bảng), nhãn bật sẵn; Lào / Campuchia / Myanmar khác tông Trung Quốc) |
| `noiBat` | mảng mã đất tô xanh non, còn lại ô liu. `[]` = mọi đất xanh non. Mặc định: bắc TBD `['alaska']`, bắc Mỹ `['my', 'alaska']`, 2 vùng kia `[]`. Mã: `alaska my canada mexico nga nhat greenland caribe` · châu Âu: `chau-au anh ireland iceland chau-phi dao` · thế giới: `bac-my nam-my au-a chau-phi uc greenland nhat anh madagascar indonesia new-guinea philippines new-zealand nam-cuc` (**v1.4** thêm `viet-nam`: có trong `noiBat` thì vẽ riêng Việt Nam nổi bật, 2 quần đảo theo màu đó) · **viet-nam** (mặc định `['viet-nam']`): `viet-nam trung-quoc lao campuchia thai-lan myanmar malaysia borneo indonesia dai-loan philippines nam-a`. Láng giềng tô 3 tông ô liu (`V.tong`: `langGieng` / `langGieng2` / `langGieng3`) để 2 nước sát nhau không cùng màu |
| `ghim` | `[[x, y, giây], ...]` hoặc `[['tên', giây], ...]`. x, y trong 0..1 = toạ độ thường hoá khung 1280×720; ngoài 0..1 = `[kinh độ, vĩ độ]`; chuỗi = địa danh của vùng (`sitka juneau anchorage nome kodiak eo-bering bien-bering petropavlovsk anadyr okhotsk seattle vancouver` · `washington new-york boston chicago dallas houston miami los-angeles san-francisco seattle denver mexico-city ottawa toronto` … · `london paris berlin rome madrid lisbon amsterdam brussels vienna stockholm oslo warsaw athens istanbul st-petersburg moscow kyiv geneva` · thế giới: `tokyo beijing ha-noi tp-hcm singapore sydney dubai cairo sao-paulo cape-town mumbai` …). Ghim bật nảy trong 0,2 s tại giây đó |
| `ghim` · cú pháp **v1.5** | mỗi ghim là **một mảng phẳng**: `[kinh, vĩ, giây]` · `[x, y, giây]` (0..1) · `['tên', giây]`. Ví dụ ghim Sài Gòn bằng kinh / vĩ lúc 0,9 s: `ghim: [[106.7, 10.78, 0.9]]`. Viết lồng `[[106.7, 10.78], 0.9]` hoặc thiếu số → `console.error('LOI_BAN_DO: ghim sai cú pháp …')` (bộ vẫn vẽ nếu đoán được chỗ); `soat_mep.py` in thành **cảnh báo cú pháp**, không tính TRƯỢT. Tàu / máy bay đi tới điểm cuối sẽ **đè lên ghim** ở điểm đó: đặt `duong.an: true` (ẩn xe khi tới) |
| `coGhim` | cỡ ghim (1) |
| `duong` | `{ kieu: 'may_bay'\|'tau'\|null, diem: [điểm, ...] (3 cách viết như ghim, không giây), tu, den (giây bắt đầu / tới nơi), cong: true, co: cỡ xe, an: false (ẩn xe khi tới), mau }` hoặc mảng nhiều đường. Đường đứt vẽ dần từ `tu` tới `den`, xe ở đầu đường, máy bay tự xoay theo hướng (bay sang trái tự lật cho khỏi lộn ngược) |
| `tam`, `ty` | dời tâm `[kinh, vĩ]` · nhân độ phóng của vùng (muốn cận như khung nguồn thì `ty: 1.6` hoặc đẩy máy quay). **v1.3: `tam` dời tự do, đã sửa gấp ±180** (trước đó đổi kinh độ tâm ra dải đất ngang chạy suốt khung). Đã thử tâm −42, −100, 150, 180, −170 ở cả 4 vùng; tâm mặc định ra trùng điểm ảnh v1.2 |
| `lap` **v1.3** | lặp ngang ±360°: đất vẽ thêm bên kia đường cắt, máy quay lùi cũng không thấy vết cắt thẳng. Mặc định **bật khi `tam` khác tâm vùng**, tắt khi giữ tâm mặc định. Đường bay / ghim không lặp: đường nối 2 điểm hai bên đường cắt sẽ đi ngang qua bản đồ, nên dời tâm sao cho đường nằm gọn một phía |
| `nong`, `muot` | `false` tắt dải nước nông · `false` để bờ gấp khúc |
| `nhanDao` **v1.4** | nhãn "Hoàng Sa" (bên phải cụm) / "Trường Sa" (trên cụm): `true` · `false` · `{ co, hs: 'chữ', ts: 'chữ' }`. Mặc định **bật ở `viet-nam`, tắt ở `the-gioi`**. Chữ nổi trắng viền đen, chữ có dấu luôn Sriracha. **Tự dời vào vùng an toàn 5 % mép khung đang nhìn**; máy đẩy sát hết chỗ thì nhảy sang phía còn chỗ (trên / dưới / trái), không đè lên đảo; cụm ra hẳn ngoài khung thì không vẽ nhãn |
| `tenNuoc`, `coTen` **v1.4** | tên nước + "Biển Đông" (chỉ vùng có bảng `ten`, hiện là `viet-nam`): `true` (mọi tên) · `['viet-nam', 'lao']` · `{ 'viet-nam': 'Vietnam', lao: ['Laos', 102.5, 19.6] }`. Mặc định tắt. Cũng tự dời vào vùng an toàn |
| `quanDao`, `hoangSa`, `truongSa` **v1.4** | `false` = tắt đảo. **Chỉ để thử máy chặn**: khung có Biển Đông mà tắt là báo `LOI_BAN_DO` |

Trả `{ xy: điểm => [x, y], diem: {tên: [x, y]}, quanDao: {'hoang-sa': [x, y], 'truong-sa': [x, y]} }` — đổi kinh/vĩ, tên, toạ độ thường hoá ra toạ độ thế giới (để đặt nhãn, mũi tên, vật lên bản đồ). Địa danh `viet-nam` (v1.4): `ha-noi hai-phong nam-dinh vinh hue da-nang quy-nhon nha-trang tp-hcm sai-gon can-tho ca-mau phu-quoc hoang-sa truong-sa vientiane phnom-penh bangkok yangon hong-kong quang-chau manila kuala-lumpur`; `the-gioi` thêm `hoang-sa truong-sa`.

```js
banDo(t, { vung: 'bac-thai-binh-duong', ghim: [['sitka', 0.15], ['anchorage', 0.45]], duong: { kieu: 'tau', diem: ['petropavlovsk', 'bien-bering', 'sitka'], tu: 0.1, den: 1.35 } });
```

Hàm lẻ dùng riêng: `ghimDo(x, y, s)` (ghim đỏ, gốc = mũi ghim) · `mayBayNgang(x, y, s, goc)` (máy bay nhìn ngang, `goc` radian). Thêm vùng: thêm 1 mục vào `BAN_DO_VUNG` (`tam`, `ty`, `dat: [{id, pts}]`, `dao`, `ho`, `diem`; **v1.4**: `tong` (tông ô liu riêng từng mã), `quanDao: { thuoc: [mã đất Việt Nam, ...], nhan }`, `ten`, đất `an: true` = chỉ vẽ khi nổi bật). **Vùng mới nào có Biển Đông thì PHẢI có `quanDao`**, không thì máy chặn. Màu: `NEN_MAU.banDo`.
| `quanDao` của vùng **v1.5** | `BAN_DO_VUNG[vùng].quanDao = { thuoc: [mã đất Việt Nam], nhan, hs: [[kinh, vĩ, cấp, mức], …], ts: […] }` — `hs` / `ts` bỏ trống = 12 + 12 đảo của bộ (`BD_HS`, `BD_TS`). `cấp` 1 đảo lớn / 0 nhỏ; `mức` 2 = còn ở tầng thế giới, 1 = còn ở tầng gom, 0 = chỉ tầng đầy (thiếu `mức` = hiện mọi tầng) |

**Hai quần đảo CÂN NHAU (v1.5, sách 5.9.6):** Hoàng Sa và Trường Sa vẽ chung một cách, chọn **tầng** theo độ phóng `k` (điểm ảnh / độ vĩ = `ty` của vùng × `o.ty`), dùng chung cho cả 2 nên luôn cùng số chấm, cùng cỡ chấm, cùng cỡ nhãn:

| Tầng | Khi nào | Số đảo HS / TS | Chấm | Nhãn |
|---|---|---|---|---|
| `day` | k ≥ 30 (`viet-nam` `ty` ≥ 0,83; `the-gioi` `ty` ≥ 7,7) | 12 / 12 — Hoàng Sa: cụm **Lưỡi Liềm** (Hoàng Sa, Hữu Nhật, Quang Ảnh, Quang Hòa, Duy Mộng), cụm **An Vĩnh** (Phú Lâm, Cây, Bắc, Nam), đảo lẻ **Tri Tôn, Linh Côn, Bạch Quy** | đảo lớn ≥ 6,5 px, nhỏ ≥ 5,2 px (to theo k); giãn vừa đủ cho 2 đảo gần nhất không dính | 26 |
| `gom` | 8 ≤ k < 30 (`viet-nam` `ty` 0,22–0,83; `the-gioi` `ty` 2–7,7) | 8 / 8 (Hoàng Sa vẫn còn Lưỡi Liềm, An Vĩnh, Tri Tôn, Linh Côn) | 5,2 / 4,4 px, cụm rộng ≥ 44 px | 22 |
| `nho` | k < 8 (`the-gioi` cỡ thường) | 4 / 4 chấm tròn theo mẫu cố định (`BD_QD_NHO`) | 4 px | 16 |

Vị trí đảo là **giản lược, giãn ra** cho thấy từng đảo nhưng giữ thế thật. Nhãn không đặt đè lên cụm đảo kia (bản đồ nhỏ: nhãn Trường Sa tự xuống dưới cụm); tên nước / "Biển Đông" đè nhãn quần đảo thì tự dời lên / xuống. `nhanDao.co` đặt cỡ chung cho cả 2 nhãn (không có cỡ riêng từng quần đảo). Thử: `may/thu-nen` N29–N33 (`viet-nam` đầy khung + máy đẩy, `ty` 0,5 + máy lùi 0,86, `ty` 1,8 dời tâm, `the-gioi` cỡ thường, `the-gioi` `ty` 2,2 dời tâm + máy lùi).

**Máy soát "đủ + cân" (v1.5):** mỗi lần vẽ, `banDo` ghi vào `window.BAN_DO_GHI` (và in dòng `BAN_DO_GHI {…}` khi chạy dưới `soat_mep.py`): vùng, tầng, có Biển Đông không, và cho từng quần đảo **số đảo, cỡ chấm, cỡ nhãn (0 = không nhãn), có trong khung nhìn không**. Khung có Biển Đông mà **thiếu** 1 quần đảo, hoặc **lệch** — bên ít < 3/4 số đảo bên nhiều (bộ luôn vẽ bằng nhau; 3/4 để bắt cả vùng tự vẽ kiểu 6/10) · chỉ 1 quần đảo có nhãn khi cả 2 đều trong khung · cỡ nhãn chênh > 25 % — thì `LOI_BAN_DO` và `soat_mep.py` in **TRƯỢT** kèm cảnh + giây; mỗi cảnh có bản đồ còn in 1 dòng tóm tắt (số đảo, cỡ chấm, cỡ nhãn, số khung cả 2 trong khung). Vùng tự thêm **không có `quanDao`** (vd bài thử 4 tự vẽ đảo trong `dao`): máy đếm đảo trong `dao` (elip) / `dat` (đa giác nhỏ < 1,2°) nằm ở hộp 2 quần đảo (`BD_HOP_QD`), còn nhãn vẽ ngoài `banDo` thì ghi "không đo được". `python -I may/cong-cu/soat_mep.py <du-an> --mo-phong v14` vẽ lại 2 quần đảo kiểu bộ v1.4 (thêm `bd_cu=v14` vào đường dẫn) để xem máy có bắt lệch ở bản cũ. **Giới hạn:** quần đảo / nhãn / cả bản đồ vẽ **ngoài `banDo`** (tự `ell`, `propText`, ảnh) thì máy không đếm được — phải soát bằng mắt; máy không xét "cụm có trông cân không" ngoài 3 luật trên (bài thử 4: 6 đảo Hoàng Sa gọn một góc / 10 đảo Trường Sa trải rộng vẫn ĐẠT luật 1/2).

**Máy chặn bản đồ (v1.4, sách 5.9.6):** mỗi khung, `banDo` xét tâm, tâm + 4 góc khung nhìn và lưới điểm vùng kinh 105–121°E, vĩ 5–22°N (`BD_BIEN_DONG`, kể cả bản lặp ±360°). Chạm Biển Đông mà thiếu Hoàng Sa hoặc Trường Sa (vùng không có dữ liệu đảo, hoặc đã tắt) → `console.error('LOI_BAN_DO: thiếu … · giây …')` + ghi `window.LOI_BAN_DO`. `may/render.js` đẩy lời đó ra stderr; `python -I may/cong-cu/soat_mep.py <du-an>` in **TRƯỢT** kèm cảnh + giây (dòng "soát bản đồ Việt Nam"). Thử trên bài thử nền: mặc định / `bd=bac-my|chau-au|bac-thai-binh-duong` ĐẠT; `--trang "index.html?loi=tat"` TRƯỢT N23 (viet-nam tắt đảo) + N25 (the-gioi tắt Hoàng Sa); `?loi=vung` TRƯỢT N23 (vùng chau-au dời tâm vào Biển Đông). Bản đồ tự vẽ không qua `banDo` thì máy không thấy: soát bằng mắt.

## 8. `vi-du-de/blockbuster.js` — đồ riêng đề ví dụ (KHÔNG nạp mặc định)

Thêm `<script src="../../../vo/vi-du-de/blockbuster.js"></script>` sau dòng `vo/kieu.js` khi cần. Đề mới: chép thành `vi-du-de/<đề>.js`.

| Tên | Làm gì | Ví dụ |
|---|---|---|
| `envelope(x, y, w, rot, txt)` | phong bì đỏ, chữ mặc định NETFLIX (= `phongBi` có chữ) | `envelope(-6, -4, 74, -0.18, 'NETFLIX')` |
| `vhs(x, y, w, rot, col, lab)` | hộp băng VHS | `vhs(0, 0, 70, -0.1)` |
| `storeSign(x, y, w, lit, txt)` | biển cửa hàng thuê băng xanh-vàng | `storeSign(650, 290, 360, true)` |

## 9. Lớp máy `may/may.js` + `may/sync.js` — hàm cơ bản

| Tên | Tham số | Làm gì | Ví dụ |
|---|---|---|---|
| `W, H, U, FPS, OL, D2R` | 1920, 1080, 1,5, 30, '#0a0a0a', π/180 | hằng số | — |
| `LWK` | — | hệ số nét hiện tại của `shp/line` | — |
| `shp(path, fill, lw, stroke)` | `path(c)` vẽ đường | tô + viền (nét × LWK) | `shp(c => c.arc(0, 0, 40, 0, 7), '#e3b84a', 3)` |
| `line(pts, lw, col)` | `pts = [[x, y], ...]` | đường gấp khúc | `line([[0, 0], [100, 20]], 3)` |
| `poly(pts, fill, lw, stroke)` | — | đa giác kín | `poly([[0, 0], [100, 0], [50, -80]], '#c4423b', 2.6)` |
| `ell(x, y, rx, ry, fill, lw, rot)` | — | elip | `ell(640, 360, 30, 20, '#fff', 2.4)` |
| `rrect(c, x, y, w, h, r)` | trong `path` | chữ nhật bo góc | `shp(c => rrect(c, 0, 0, 200, 80, 12), '#2f5f9f', 3)` |
| `clipped(path, fn)` | — | vẽ `fn` chỉ trong vùng `path` | `clipped(c => c.rect(0, 0, 400, 300), () => {...})` |
| `at(x, y, rot, s, fn)` | — | dời / xoay / phóng rồi vẽ `fn` | `at(560, 82, -0.04, 1, () => {...})` |
| `camera(zoom, cx, cy)` | — | đặt máy quay thế giới (điểm cx, cy về giữa khung) | `camera(1.3, 720, 380)` |
| `screen()` | — | về toạ độ màn 1280×720 (cho chữ màn) | `screen(); ctx.fillRect(0, 0, 1280, 720)` |
| `clamp(x, a, b)` · `lerp(a, b, t)` · `seg(t, a, b)` | — | kẹp · nội suy · tỉ lệ 0..1 của t trong [a, b] | `lerp(230, 330, seg(t, 0, 1.5))` |
| `E.lin / inOut / inOutS / out / outExpo` | — | hàm êm | `E.out(seg(q(t), 1.45, 1.75))` |
| `key(t, ks, ease)` | `ks = [[t, v], ...]` | nội suy theo điểm khoá | `key(t, [[0, 0], [1, 100]])` |
| `step(t, ks)` | — | đổi cứng theo điểm khoá | `step(t, [[0, 'open'], [1.2, 'wide']])` |
| `rng(seed)` | — | số ngẫu nhiên lặp lại được (0..1) | `const r = rng(44); r()` |
| `q(t)` · `on(t, ts)` | — | lượng tử về khung nguyên · đã tới mốc chưa (đồ hiện không để bóng mờ) | `if (on(t, 1.45)) paperStack(...)` |
| `gest(t, ks)` | — | di chuyển êm giữa các điểm giữ | `a: gest(t, [[0.2, 80], [0.6, 200]])` |
| `SHOTS`, `GT`, `GF` | — | danh sách cảnh · giây giọng / khung tuyệt đối của khung đang vẽ | `if (GT >= 16.92) ...` |
| cảnh `{ t0, t1, draw(t, f), blur(t), noTone, mul, vig, lwk }` | — | 1 cảnh: `t` = giây trong cảnh. `blur(t)` trả số khung con mờ chuyển động | `const S05 = { t0: 12.6, t1: 15.15, noTone: true, draw(t) {...} }` |
| `totalFrames()` · `renderFrame(f)` · `mayReady()` | — | số khung · vẽ 1 khung · chờ phông (index.html) | — |
| `said(id)` (sync.js) | mã câu trong giong.js | đang đọc câu đó không (hiện phụ đề) | `if (said('16')) sayText(...)` |
| `lip(id, rest, opts)` (sync.js) | `opts = {lo, hi}` | dáng miệng theo độ to giọng | `mouth: lip('16', 'line')` |

---

Last updated: 2026-12-13 by thợ bộ style (em con Tab B L-28) via Claude Code — v1.6: `arm.que` / `queGoc` / `queMau`, `arm.dai`, `queChi`, `NV_THAN`, `NV_TAY_TOI_DA`, ví dụ que chỉ, tầm tay quanh `SH_L` / `SH_R` (chỉ thêm, không đổi hình) · 2026-12-12 by thợ dựng L-25 via Claude Code — v1.5: tiêu đề bộ v1.5, ngưỡng cân quần đảo 3/4 · 2026-12-12 by em con v1.5 bản đồ via Claude Code — v1.5: Hoàng Sa cân Trường Sa (12 + 12 đảo, tầng `day` / `gom` / `nho` chung cho 2 quần đảo, cùng cỡ chấm + nhãn, nhãn tránh cụm kia, tên nước tránh nhãn quần đảo), máy soát "đủ + cân" (`BAN_DO_GHI`, luật lệch 1/2 · chỉ 1 nhãn · cỡ nhãn > 25 %, đếm đảo trong `dao` của vùng tự thêm, `soat_mep.py --mo-phong v14`), ghim sai cú pháp → cảnh báo, ví dụ ghim kinh / vĩ + `duong.an`, phố Việt xưa `nenPhoVietXua` / `nhaPhoViet` + cửa sổ `ngoai: 'pho-viet-xua'`, câu toạ độ khung nhìn 1280×720 · trước đó 2026-12-12 by em con v1.5 đồ via Claude Code — v1.5: `lapLanh` (sao lấp lánh hiện lần lượt, né đầu qua `tranh: [nhân vật | { x, y, r }]`), `saoLapLanh`, `thung` (thúng tre đan, đồ cũ / rau / tiền), `doCu` (7 món đồ cũ), `donGanh` + `diemGanh` (đòn gánh sau gáy, 2 quang, cách đặt tay que) · trước đó 2026-12-12 by em con v1.5 chữ via Claude Code — v1.5: chữ trên vật đề Việt `KIEU.phongVatVi` (mặc định Merienda 500, họ `MeriendaVat`), kiểm chữ nhỏ đọc được ở 26 px `doc_chu_nho.py`, `soat_chu_hinh.py` thêm dòng "phông chữ trên vật đọc được ở 26 px" + "dấu chạm mép khung" (`--phong-vat`) · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.4: tiêu đề ghi bộ hiện tại, giải thích dấu phiên bản · 2026-12-12 by em con v1.4 bản đồ via Claude Code — v1.4: `banDo` vùng `viet-nam` (Việt Nam + láng giềng 3 tông ô liu, đủ Hoàng Sa + Trường Sa, nhãn tự dời vào vùng an toàn, `tenNuoc`), `the-gioi` thêm 2 quần đảo, máy chặn `LOI_BAN_DO` (render.js → stderr, soat_mep.py in TRƯỢT, `--trang`), `nenBenCang` `thoi: 'chieu' | 'dem'` + `hangCay` + `mayHong` · trước đó 2026-12-12 by em con v1.4 đồ Việt via Claude Code — v1.4: trang phục Việt xưa trong nv2 (`mu: 'khanXep' | 'nonLa' | 'muCat'`, `outfit: 'aoThe'`, `gauAo`, chạy cả khi quay lưng), đồ `tienDong`, `xauTien`, `tauHoiNuoc`, `banTho`, `moneyBag` thêm `opt.dau` / `opt.mau` (mặc định giữ `$`) · trước đó 2026-12-12 by em con v1.4 phông via Claude Code — v1.4: `KIEU.phongVi` (Sriracha / Merienda Bold / Dancing Script Bold), `KIEU.nghiengVi` (Sriracha 9°), `KIEU.manhVi`, `soat_chu_hinh.py` bắt chữ nhỏ trên vật / bản đồ + `--giay` + `--anh`, `soat_chu_go.py` (chữ gõ xong muộn) · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.3: `KIEU.tone.vigMax` · 2026-12-12 by em con v1.3 tiếng Việt via Claude Code — v1.3: `KIEU.ngonNgu = 'vi'` (Sriracha cho mọi chữ nổi, NFC, khoảng dòng cho dấu), `ngatDong` / `chiaCan` (ngắt dòng theo khoảng trắng, chia cân, `giu`), `blackCard` tự chia 2 dòng đề Việt, `sayNguoi opt.phia` vẫn đổi phía khi tràn, công cụ `soat_chu_hinh.py` · trước đó 2026-12-12 by em con v1.3 nền via Claude Code — v1.3: `banDo` `tam` dời tự do (sửa gấp ±180) + `lap`, cửa sổ theo thời (`thoi: 'xua'`, `ngoai: 'pho-xua'`…, `canhNgoaiCua`, `nhaXua`, `thapChuong`), 2 tông nền mát `kemLanh` / `xamXanh` · trước đó 2026-12-12 by em con v1.3 nhân vật via Claude Code — v1.3: `damDong` (đám đông mặt hướng máy, hàng sau giấu chân), dáng `omDau` / `ngoiGuc`, `tayOmDau` · trước đó 2026-12-12 by thợ nền chung via Claude Code — v1.2: 3 nền ngoài trời (đồng cỏ, tuyết, bến cảng) + đồ cảnh, bản đồ `banDo` 4 vùng, `banCheo` tham số `doNghieng`, `blackCard` xong, ghi `theChuong` / `sayNguoi` / tay mặc định / mũ khi quay sau · trước đó tạo (v1.1): bảng mọi hàm lớp vỏ + hàm cơ bản lớp máy, thêm nen.js, đồ riêng đề tách ra vi-du-de/
