---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN (lịch sử tiền tệ, kinh tế, đời thường, sinh tồn, hành động, truyện kể) ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + 44 tiếng động SFX thực tế sinh bằng Python (`nang-cap/sfx_nang_cao.py`, −18 LUFS), giọng đọc đa nhân vật phân vai bằng VieNeu-TTS chạy trên máy (mặc định Hải Đăng — BỎ Giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa + 3 tiêu đề. Tích hợp sẵn BỘ 6 NHÂN VẬT THƯƠNG HIỆU KÊNH đồng nhất cả TẠO HÌNH (`matToc`) lẫn GIỌNG ĐỌC (`DUC`/`CHU_KENH`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`), CHẾ ĐỘ PHIM NGƯỜI VIỆT v2.8 (`nhan-dang/phim-que.js`: mặt người Việt `netViet`, đủ 2 tay 3/4, gối gập `-f`, chớp mắt tự động, khóa bước `quangDuong`, chuyển tư thế mềm `tuTheTruoc`/`tChuyen`, đòn đánh 4 pha thực tế `theVo`, hook `afterDau` gắn mũ/phụ kiện đầu, 4 vóc dáng, 6 kiểu dựng sẵn, 13 tư thế, 12 bộ đồ), THƯ VIỆN ĐIỆN ẢNH v2.8 (`nang-cap/dien-anh.js`: 3 lớp chiều sâu, ánh sáng `nonSang`, nhãn tên trên đầu `nhanTenDau`, sóng va chạm `songVaCham`, tả cảnh & cận vật ≥25–35%), bỏ phụ đề thoại chữ trắng (`nang-cap/bo-phu-de.js`), chuyển cảnh thông minh KHÔNG thẻ đen (`nang-cap/chuyen-canh.js`), và nhịp cắt chuẩn 3,5–4s/shot (hành động/hoảng loạn 1,8–2,8s, nói/kể 3,5–5s, >4s bắt buộc zoom/pan nhẹ). Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video hoạt hình que theo thương hiệu kênh.
---

# Style "Hoạt hình que kể chuyện" (bộ RX v1.6.10 · Lớp kênh nâng cấp v2.8)

Bộ tự chứa. **Gốc kho = thư mục gốc dự án chứa `vo/`, `may/`, `nhan-dang/`, `nang-cap/`, `giong-vieneu/`, `_lam/`** (cùng nơi đặt `SKILL.md` gốc và `CLAUDE.md`; liên kết `.agents/skills/rx-style-que-chuyen-tien/SKILL.md` trỏ về đó).
Mọi đường dẫn trong bộ tính từ gốc kho; mọi lệnh chạy từ gốc kho (trừ khi tờ hướng dẫn nói khác).
Python luôn chạy với `python -I` (hoặc `python3` nếu gói cài ở user-site).

## Bắt đầu

Đọc `CLAUDE.md` ở gốc kho **trước tiên** rồi đi theo đúng 6 bước trong đó (kèm 5 ghi đè nâng cấp v2.1 bên dưới):

| Bước | Ra cái gì |
|---|---|
| 1 · Kiểm máy | Node 20+, Python 3.10+, FFmpeg, numpy/scipy/pillow, Playwright + Chromium |
| 2 · Chủ đề | 1 đề đã chốt + ngôn ngữ video |
| 3 · Lời | `_lam/<tên>/loi.md` (có thẻ `[thoại: <vai>]` để tự chia đúng giọng nhân vật; **không dùng `[thẻ]` màn đen**) |
| 4 · Giọng | `audio/voice.wav` + `lines-timed.json` + `words.json` — **dùng VieNeu-TTS đa giọng phân vai trên máy, BỎ `Giọng Thầy`, KHÔNG dùng GenMax** |
| 5 · Dựng | `_lam/<tên>/out/video.mp4` (đúng 6 vai thương hiệu + `phim-que.js` v2.8 + nhịp cắt 3,5–4 s/shot + nhạc + 44 SFX qua `nang-cap/sfx_nang_cao.py` −18 LUFS) |
| 6 · Bìa + tiêu đề | 3 ảnh bìa + 3 tiêu đề trong `_lam/<tên>/bia/` |

Đang làm dở → đọc `_lam/*/TIEN-DO.md` mới nhất trước, hỏi "làm tiếp nhé?", đi tiếp từ đúng chỗ đó.

---

## ⚠ 1. Giọng đọc v2.1: BỎ `Giọng Thầy` · ĐA GIỌNG PHÂN VAI CỐ ĐỊNH THEO THƯƠNG HIỆU KÊNH (ghi đè bước 4)

- **BỎ HOÀN TOÀN `Giọng Thầy`.** Lệnh `doc_giong.py` tự chặn nếu truyền `Giọng Thầy`.
- **Giọng kể chuyện mặc định:** **`Hải Đăng`** (Nam · Bắc · tự nhiên, nhịp gọn).
- **Khóa sẵn 6 giọng cố định cho bộ thương hiệu kênh** (tự nhận diện ngay qua thẻ `[thoại: <vai>]` trong `loi.md` nhờ `PHAN_VAI_MAC_DINH` trong `giong-vieneu/doc_giong.py`):

| Vai trong `[thoại: ...]` | Nhân vật thương hiệu | Giọng VieNeu v3turbo cố định | Ghi chú |
|---|---|---|---|
| Người kể (`ke`, không gắn thẻ) | Người dẫn chuyện | **`Hải Đăng`** | Nam · Bắc · tự nhiên |
| `[thoại: duc]` / `chu_kenh` | **Đức (Chủ kênh · Hoodie)** | **`Xuân Vĩnh`** | Nhân vật chủ kênh (mặt dựng theo ảnh thật) |
| `[thoại: minh]` / `tran_minh` | **Trần Minh (28t)** | **`Xuân Vĩnh`** | Nam trẻ tự nhiên |
| `[thoại: lan]` / `bs_lan` | **BS. Nguyễn Lan (34t)** | **`Ngọc Linh`** | Nữ Bắc điềm đạm |
| `[thoại: ong_hai]` / `hai` | **Ông Hai (62t)** | **`Thiền Tâm Đức`** | Nam lớn tuổi trầm ấm |
| `[thoại: cuong]` / `pham_cuong` | **Phạm Cường (21t)** | **`Quốc Tuấn`** | Nam trẻ năng động |
| `[thoại: hung]` / `do_hung` | **Đỗ Hùng (43t)** | **`Thiện Minh`** | Nam trung niên trầm, rắn rỏi |
| Vai phụ khác (`nam`, `nu`, `me`, `ba`, `loa`, `thong_bao`…) | Vai phụ / Loa phát thanh | Tự phân giọng tương ứng (`Minh Đức` + lọc band-pass cho `loa`/`thong_bao`) | Xem đủ 40+ vai trong `giong-vieneu/doc_giong.py` |

Tuỳ biến riêng từng dự án (nếu cần thêm vai phụ mới): tạo `_lam/<tên>/audio/phan-vai.json`.

```bash
python -I giong-vieneu/doc_giong.py _lam/<tên> --thu     # xem phân vai từng câu + ước thời lượng
python -I giong-vieneu/doc_giong.py _lam/<tên>           # đọc đa giọng → voice.wav + tự sinh lines-timed.json + words.json
```
- **Miễn phí, chạy trên máy, không cần API key.** Đọc lại 1 câu: `--cau 7`.
- **Tự sinh luôn `lines-timed.json` và `words.json`** từ năng lượng wav từng câu + `moc-cau.json`, không bắt buộc chạy `moc_chu.py` (Whisper) nếu chạy offline.

---

## ⚠ 2. CẤM TUYỆT ĐỐI thẻ đen chuyển cảnh (`blackCard` / `theChuong` màn hình đen)

- **KHÔNG BAO GIỜ** cắt ra màn hình đen chữ trắng để chuyển chương, báo mốc ngày hay nhấn ý (bỏ hoàn toàn `blackCard` và `theChuong` kiểu màn đen của bộ cũ).
- **Lồng ghép trực tiếp vào bối cảnh mới** bằng bộ hàm trong **`nang-cap/chuyen-canh.js`**:
  - `theDiaDiem(t, 'NGÀY 4 · KHU CHUNG CƯ TẦNG 12', 'Hành lang tối om')` — dải thẻ trượt êm ở góc trên/dưới trái ngay trên cảnh thật.
  - `chuyenCanhMo(t, 0.16)` — chuyển cảnh mờ nhẹ 0,16 s đầu cảnh mới (không ngắt đen).
  - `chuHieuUng('BỐP!', x, y, t, t0)` — chữ hiệu ứng truyện tranh bật nảy ngay tại vị trí hành động.
  - `quangSang(x, y, r, '240,210,130', 0.28)` — quầng sáng mềm cho đèn pin, đèn đường, đèn bàn.
- Trong `doc_giong.py`, dòng `## ` trong `loi.md` chỉ chèn khe chuyển đoạn tự nhiên `0,55 s` (không chèn 1,9 s trống cho thẻ đen).

---

## ⚠ 3. Nhân vật v2.5: 🔒 BỘ 6 NHÂN VẬT THƯƠNG HIỆU + Mặt người Việt + 4 Vóc dáng & 6 Kiểu vai VN

### A. Bộ 6 nhân vật chính mặc định của kênh (`nhan-dang/vai-mat-dien.js` — ĐÃ CHỐT)

Khi làm video YouTube cho kênh, **BẮT BUỘC dùng đúng 6 vai đã chốt sau — KHÔNG tự vẽ lại hay đổi tóc/da/nét mặt cố định của họ** (xem hồ sơ chi tiết + ảnh đối chiếu chuẩn tại **`nhan-dang/BO-NHAN-VAT-KENH.md`** và `_lam/nhan-vat-chu-kenh/out/duyet-hoodie.png`):

| Mã vai | Nhân vật | Vai trò | Tạo hình cố định | Thẻ giọng `[thoại: ...]` |
|---|---|---|---|---|
| `DUC` (`CHU_KENH`) | **Đức (Chủ kênh)** | Nhân vật chính thương hiệu kênh | Da sáng vàng hồng ấm · Tóc đen ngắn ôm 2 bên, trán cao + lọn mái mảnh · Mặt tròn phúc hậu không kính, bọng mắt cười + râu cằm lún phún chấm mềm · **Áo Hoodie xanh dương `#2378c8`** + jogger xám than + sneaker trắng | `duc` / `chu_kenh` (`Xuân Vĩnh`) |
| `MINH` | **Trần Minh (28t)** | Nhân vật chính / Người dẫn dắt | Da trắng sáng · Tóc **Undercut** · Kính vuông · Jacket be + thun trắng + túi đeo chéo đen + sneaker trắng | `minh` (`Xuân Vĩnh`) |
| `LAN` | **BS. Nguyễn Lan (34t)** | Bác sĩ cấp cứu / Y tế | Da trắng sáng · Tóc nữ **mái bay buộc đuôi ngựa** · Blouse trắng gọn + áo xanh mint + ống nghe mảnh | `lan` (`Ngọc Linh`) |
| `ONG_HAI` | **Ông Hai (62t)** | Cựu kỹ sư điện / Kỹ thuật | Da vàng ngăm · Tóc bạc chải gọn + 3 nếp nhăn trán + kính tròn + ria bạc · Sơ mi xanh cài 2 bút + thắt lưng da | `ong_hai` (`Thiền Tâm Đức`) |
| `CUONG` | **Phạm Cường (21t)** | Shipper công nghệ / Trinh sát | Da trắng nhẹ · Tóc **Khá Bảnh** (mullet đầu moi, đuôi rủ cả sau lưng) · Khoác gió xanh phối trắng + jogger đen + sneaker trắng | `cuong` (`Quốc Tuấn`) |
| `HUNG` | **Đỗ Hùng (43t)** | Chủ tiệm tạp hóa / Đối trọng | Da vàng sáng · Tóc **Side Part 7/3** · Râu cằm + hàm vuông + mày rậm · Áo polo xanh than viền cổ trắng + kaki nâu | `hung` (`Thiện Minh`) |

Kèm sẵn 5 đạo cụ cầm tay trong `vai-mat-dien.js`: `doDenPin(bat)`, `doHopYTe()`, `doCoLe()`, `doBinhNuoc()`, `doSoTay()`, bảng da `DA_VIET` và độ dày gọn `CHI_GON`.

Nạp đủ tệp lớp nhận dạng & hiệu ứng ngay sau `vo/kieu.js` trong `_lam/<tên>/dung/index.html`:

```html
<script>KIEU.ngonNgu = 'vi';</script>
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/toc-vn.js"></script>
<script src="../../../nhan-dang/vai-mat-dien.js"></script>
<script src="../../../nhan-dang/phim-que.js"></script>
<script src="../../../nang-cap/chuyen-canh.js"></script>
<script src="../../../nang-cap/dien-anh.js"></script>
<script src="../../../nang-cap/bo-phu-de.js"></script>
<!-- chỉ nạp thêm vai-that.js khi video có nhân vật người thật trong sổ đó -->
<!-- <script src="../../../nhan-dang/vai-that.js"></script> -->
```

### B. Bộ kiểu tóc hiện đại & đời thường người Việt cho vai phụ mới (`nhan-dang/toc-vn.js` + `vai-mat-dien.js`)
- **Nam hiện đại (`toc-vn.js`):** `tocUndercut` · `tocSidePart` · `tocLayerNam` · `tocDauDinh` · **thêm trong `vai-mat-dien.js`:** `tocKhaBanh` (mullet đầu moi) · `tocTreTrau` (Mohican dựng gai)
- **Nữ hiện đại (`toc-vn.js`):** `tocBobNu` · `tocMaiBayDai` · `tocBuiCao` · `tocBuocThap`
- **Đời thường / Ông / Bà (`toc-vn.js`):** `tocKhanQuang` · `tocNonLaHienDai` · `tocOngGia` · `tocBaGiaBui`
- **6 khuôn vai phụ dựng sẵn:** `VN_NAM_TRE` · `VN_NU_TRE` · `VN_CONG_SO` · `VN_VE_CHAI` · `VN_ONG` · `VN_BA`.

### C. Tay chân dày 2 đốt khớp khuỷu–gối + Bàn tay sắc nét 6 dáng (`nhan-dang/chan-tay.js` v2.2)
- Mọi nhân vật gọi qua **`NGUOI(vai, { x, y, s, t, tuThe, ... })`** (giải IK 2 đốt khớp khuỷu–gối, nhịp thở, nhún thân khi đi/chạy, xoay mũi giày theo pha bước và độ trễ cổ tay *follow-through*).
- **Luôn truyền `t`** để nhân vật cử động mềm mại thay vì đứng đơ.
- **7 tư thế diễn xuất mềm dựng sẵn qua `tuThe`:** `'noiChuyen'` · `'diBo'` · `'chay'` · `'dam'` (tại `tDam`) · `'cuiNhat'` / `'dayXe'` · `'ngoi'` · `'vayTay'`.
- **6 dáng bàn tay sắc nét (`ban:`):** `'buong'` · `'xoe'` (5 ngón rõ) · `'nam'` (ôm đè trước cán đạo cụ; thêm `holdTruoc: true` nếu muốn vật nằm trước như sổ tay) · `'chi'` · `'like'` 👍 · `'hi'` ✌️ · `false`. Tự lật chiều ngón cái `lat` đúng giải phẫu, ẩn nét que đen (`globalAlpha = 0`) mà vẫn đi qua `nvArm()` cho `soat_tay.js` (K14).
- Riêng dáng ngồi gục (`dang: 'ngoiGuc'`): gọi `P(VAI, { ..., dang: 'ngoiGuc', guc: 0 })`.

```js
// 1) Chế độ THUYẾT TRÌNH / TÀI CHÍNH (giữ nguyên v2.2):
drawChar(NGUOI(MINH, { x: 460, y: 690, s: 0.90, t, facing: 1, look: 0.45, tuThe: 'noiChuyen', mouth: lip('001', 'line') }));
```

### D. Chế độ PHIM HÀNH ĐỘNG, SINH TỒN & ĐỜI THƯỜNG VIỆT NAM (`nhan-dang/phim-que.js` v2.5 — KHUYÊN DÙNG)
Khi làm phim truyện kể, sinh tồn, hành động hay chuyện đời thường người Việt, **ƯU TIÊN dùng `drawChar(PHIM(vaiHoacKieu, o))`** thay cho `NGUOI(...)`:
- **Tỷ lệ dáng phim cao thanh mảnh:** đầu gọn (`r=92`), thân áo gọn (bỏ thân bầu quả trứng), chân dài tự nhiên (`238 đv`), vai & hông liền mạch không lộ vệt đen cắt ngang, góc nhìn nghiêng 3/4 có mũ hoodie sau gáy và giày rõ hướng bước.
- **Tỷ lệ cảnh toàn điện ảnh (`wide shot`):** đặt nhân vật ở cỡ **`s: 0.44–0.56`** (chiếm 30–42% chiều cao khung) để mở rộng không gian sân trường, cầu thang dài, phố chợ, rừng sâu — hạn chế nhồi bảng chữ kiểu slide thuyết trình.
- **Rule Mặt Người Việt mặc định (`netViet !== false`):**
  - Mọi nhân vật (trừ `zombie`) tự động mang nét mặt Việt Nam tự nhiên, gần gũi: bảng da ấm 4 sắc `DA_VIET`, tóc đen kiểu Việt, chân mày mềm tự nhiên, bọng mắt cười mảnh, sống mũi nhỏ tròn, ửng hồng má nhẹ khi cười.
  - **CẤM** vẽ mắt xếch/một mí rập khuôn; giữ nét đầu que tròn hiện đại dễ đọc ở khoảng cách xa.
  - Bật/đổi kính nhanh bằng `kinh: 'tron' | 'vuong'`.
- **4 Vóc dáng (`vocDang:`):**
  - `'thuong'` (mặc định) — dáng thanh mảnh điện ảnh chuẩn.
  - `'coBap'` — **tập gym / võ sĩ**: vai rộng chữ V, đường ngực cơ, bắp tay & đùi dày khỏe.
  - `'gay'` — **mọt sách / thiếu ăn**: vai gọn, thân mảnh nhẹ.
  - `'dam'` — **trung niên / doanh nhân / bán hàng**: dáng đầy đặn thân thiện, đầm chắc.
- **6 Kiểu hình nhân vật đời thường VN dựng sẵn (`PHIM('<kieu>', o)` hoặc `TAO_VAI('<kieu>', o)`):**
  - `'gym'` — `coBap`, tóc Undercut, áo ba lỗ thể thao (`baLo`) + băng cổ tay.
  - `'motSach'` — `gay`, tóc Layer, kính tròn (`kinh: 'tron'`), áo sơ mi + gile len cài bút (`gile`).
  - `'doanhNhan'` — `dam`, tóc Side Part 7/3, kính vuông (`kinh: 'vuong'`), vest xanh than + cà vạt (`vest`).
  - `'sinhVien'` — `thuong`, tóc Layer, áo hoodie trẻ trung (`hoodie`).
  - `'treTrau'` — `thuong`, tóc Mohican dựng gai (`tocTreTrau`), áo thể thao sọc vai + dây chuyền (`theThao`).
  - `'buonBan'` — `dam`, tóc búi thấp, tạp dề buôn bán/quán ăn (`dauBep`).
- **Rule 3 Dấu đồng nhất (mở rộng nhân vật cho mọi chủ đề):**
  - Mọi vai phụ mới phải rõ đủ **3 dấu nhận diện ngay trong 0,5 giây**: *(1) Vóc dáng `vocDang`* + *(2) Mặt Việt kèm tóc/kính* + *(3) Trang phục `do` kèm đạo cụ nghề nghiệp*.
  - 6 nhân vật thương hiệu kênh (`DUC`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`) **khóa cố định 100%** khuôn mặt/tóc (`matToc`) & giọng đọc VieNeu, nhưng được **nhập vai tạm thời theo tập** bằng cách truyền ghi đè `vocDang`, `do`, `kinh` (vd `DUC` tập gym `vocDang: 'coBap', do: 'baLo'` hay `DUC` làm doanh nhân `vocDang: 'dam', do: 'vest'`).
- **11 tư thế hành động toàn thân (`tuThe:`):**
  - Cơ bản: `'dung'` · `'diBo'` · `'chay'` · `'noiChuyen'` · `'ngoi'` · `'vayTay'`
  - Hành động & sinh tồn:
    - `'namSan'` — nằm ngửa thẳng trên sàn (thêm `sup: true` để nằm úp sấp té ngã / zombie gục!)
    - `'ngoiCoGoi'` — ngồi bệt co 2 gối sát ngực (thêm `omDau: true` để ôm đầu hoảng loạn!)
    - `'quyGoi'` — quỳ 1 gối cúi người lục đồ / nhặt vật
    - `'theVo'` — tấn võ & đòn đánh **4 pha thực tế v2.8** (`don: 'thu' | 'dam' | 'vung' | 'da' | 'goi'`, truyền `tDon` mốc tung đòn: rút vai lấy đà → bùng đòn xoay hông đổ toàn thân → giữ lực va chạm + `songVaCham` + `vetVung` + `camRung` → hồi về thủ; `gangMMA: true` đeo găng đỏ)
    - `'zombie'` · `'zombieChay'` (chạy nước rút gầm gừ `mouth: 'gao'`) · `'zombieGiat'` (đứng im lìm giật đầu theo chu kỳ)
- **12 bộ trang phục theo tập (`do:`):**
  - `'macDinh'` (đồ gốc của vai; riêng `DUC` giữ hoodie xanh `#2378c8`) · `'hoodie'` (tùy chỉnh `mauAo`, vd `'#6b3fa0'`) · `'tapVo'` · `'vayNu'` · `'dauBep'` · `'sinhTon'` · `'zombie'` · `'doNgu'` (pyjama kẻ sọc KTX nhàu nhĩ) · `'baLo'` (gym + băng cổ tay) · `'vest'` (vest + cà vạt) · `'gile'` (sơ mi + gile len + bút) · `'theThao'` (tracksuit sọc + dây chuyền).
- **Chuyển động mượt v2.6 (tích hợp sẵn trong `phim-que.js` v2.6 + `dien-anh.js` v2.6):**
  - **Đủ 2 tay 3/4 + gối gập đúng hướng tiến (`-f`)**: hai vai gắn sát 2 mép thân (`vaiXa` đổ bóng nhẹ tách lớp chiều sâu + `vaiGan`), đầu gối luôn gập về phía trước — triệt tiêu hoàn toàn lỗi 1 tay hoặc chạy như đi lùi.
  - **Khóa chân chạm đất (`quangDuong`):** truyền `quangDuong: Math.abs(x - x0)` khi dùng `chay` / `diBo` / `zombieChay` để pha bước khớp 100% quãng đường dịch chuyển (không trượt chân), kèm 4 pha bước có trọng lực & độ trễ đầu/tay (*follow-through*).
  - **Chớp mắt tự nhiên tự động (`tuChop !== false`)** lệch pha giữa các nhân vật.
  - **Chuyển tư thế mềm không nhảy khung:** truyền `{ tuTheTruoc: 'dung', tChuyen: 1.2, durChuyen: 0.24 }` ngay trong `PHIM(...)` để nội suy mượt (có overshoot 3,5 %) giữa 2 tư thế.
  - **Motion Blur có sẵn của `may.js`:** bật `blur(t) { return (t > tDon && t < tDon + 0.2) ? 3 : 1; }` ở tích tắc đòn đánh nhanh kết hợp `vetVung(...)` + `camRung(...)`.
- **Gắn mũ/phụ kiện đầu luôn khớp 100% (`afterDau(r, f)`):** truyền callback `afterDau` vào `PHIM(...)` để vẽ mũ bảo hiểm, nón, tai nghe ngay trong hệ tọa độ đầu (không bao giờ lệch khi xoay thân, lao đánh `theVo` hay chuyển tư thế).
- **Tắt phụ đề thoại chữ trắng (`nang-cap/bo-phu-de.js`):** nạp sau `dien-anh.js` trong `index.html` để vô hiệu hóa `sayNguoi` / `sayText` (vẫn giữ `lip()` khớp miệng 30 fps bình thường).
- **Tương thích 100%** với `drawChar(...)`, `sayNguoi(...)`, `soat_tay.js` (K14) và `soat_mep.py` (KHÔNG sửa `vo/` hay `may/`).

```js
// 2) Chế độ PHIM NGƯỜI VIỆT v2.5:
drawChar(PHIM(DUC,        { x: 420, y: 580, s: 0.50, t, facing: 1, tuThe: 'noiChuyen', mouth: 'smile' })); // chủ kênh mặc định hoodie xanh
drawChar(PHIM(DUC,        { x: 640, y: 580, s: 0.50, t, facing: 1, vocDang: 'coBap', do: 'baLo', tuThe: 'theVo', don: 'thu' })); // DUC nhập vai tập gym
drawChar(PHIM('gym',      { x: 860, y: 580, s: 0.50, t, facing: -1, tuThe: 'noiChuyen', mouth: 'smile' })); // gọi nhanh vai tập gym
drawChar(PHIM('motSach',  { x: 1060, y: 580, s: 0.50, t, facing: -1, tuThe: 'dung', mouth: 'line' }));      // gọi nhanh vai mọt sách
drawChar(PHIM('doanhNhan',{ x: 1280, y: 580, s: 0.50, t, facing: -1, tuThe: 'noiChuyen', mouth: 'smile' })); // gọi nhanh doanh nhân
```

---

## ⚠ 4. Kho 44 Sound Effects thực tế & Trộn chuẩn −18 LUFS (`nang-cap/sfx_nang_cao.py` v2.8)

Dùng `nang-cap/sfx_nang_cao.py` thay cho gọi trực tiếp `tieng/may/tieng_code.py` (tương thích 100% với **22 công thức gốc** + **22 công thức đời thường / sinh tồn / hành động thực tế** — mật độ khuyến nghị **6–12 SFX / phút**, tối đa 15):

`coi_bao_dong` · `loa_thong_bao` · `dam_manh` · `cao_cua` · `tim_dap` · `chuong_dien_thoai` · `tut_mat_song` · `khoa_cua` · `voi_nuoc_kho` · `xe_ve_chai` · `cho_bep` · `buoc_chay` · **mới v2.8:** `quat_tran` · `kinh_vo` · `xit_co2` · `zombie_gam` · `kim_loai_va` · `mua_mai_ton` · `cat_xich` · `phanh_xe` · `dap_cua_go` · `den_cup`

```bash
python -I nang-cap/sfx_nang_cao.py kieu
python -I nang-cap/sfx_nang_cao.py tao  _lam/<tên>
python -I nang-cap/sfx_nang_cao.py tron _lam/<tên> --lop code --ra _lam/<tên>/audio/tron.wav --nhac _lam/<tên>/out/nhac-nen.wav
```

---

## ⚠ 5. Bối cảnh & Phụ kiện Điện ảnh v2.4 (`nang-cap/dien-anh.js`) + 5 Luật Dựng Cảnh Cho Mọi Chủ Đề

Để áp dụng linh hoạt cho **mọi loại content tương lai** (sinh tồn, kinh dị, đời thường, lịch sử, khoa học…) mà khung hình vẫn sâu 3 lớp như phim hoạt hình thật, skill tách thành **2 tầng**:

### Tầng 1 · Thư viện kỹ thuật điện ảnh & chuyển động mượt (`nang-cap/dien-anh.js` v2.6)
- **Chất liệu bề mặt:** `tuongGach(x, y, w, h, mau)` · `tuongVanGo(x, y, w, h, mau)` · `sanGradient(y, tren, duoi)` · `cuaKinhPhanQuang(x, y, w, h)`
- **Ánh sáng định hướng & chiều sâu:** `nonSang(x, y, rongTren, rongDuoi, cao, rgb, alpha)` (nón sáng tam giác cho đèn đường, đèn trần, đèn pin, ánh trăng) · `denBanCucBo(x, y, bat)` · `lopToiVien(doDam)` · `buiAnhSang(t, x, y, w, h)` (hạt bụi lơ lửng trong nón sáng)
- **Tiền cảnh 3 lớp (POV & Parallax):** `khungCuaSoPOV()` (song cửa kính nhìn xuyên ra ngoài) · `tienCanhMo(fn, alpha)` · `parallaxLop(heSo, camDx, fn)`
- **Máy quay & đòn đánh mượt (v2.8):** `camRung(t, t0, cuong, dur)` (rung tắt dần khi va chạm) · `camBam(t, xMucTieu, o)` (máy quay bám chủ thể) · `vetVung(x, y, r, goc0, goc1, t, t0, o)` (vệt cung mờ vũ khí/cú đấm) · **`songVaCham(x, y, t, t0, o)`** (sóng xung kích & tia lực bung ngay điểm trúng đòn)
- **Chữ, UI gọn & Sơ đồ giải thích KHÔNG đóng hộp:** `chuPhim(txt, x, y, { size, mau, rot })` · `bienKienTruc(txt, x, y, { nen, mau })` · **`nhanTenDau(ten, x, y, t, t0, { phu, mau })`** (**BẮT BUỘC gắn trên đầu mỗi nhân vật khi giới thiệu lần đầu**) · **`soDoMuiTen(t, cacBuoc, { tieuDe, t0, tre })`** (**BẮT BUỘC chèn lớp icon nối mũi tên trên nền mờ ở các đoạn giải thích quy luật / cơ chế / kế hoạch hành động!**) · `iconGachCheo(veIconFn, x, y, txt)` · `timDapIcon(x, y, t)` · `loaPhatThanh(x, y, t, tieuDe, dongChu)` · `dienThoaiToiGian(x, y, gio, ten, trangThai)`

### Tầng 2 · 7 Luật bắt buộc khi tự vẽ bối cảnh, tả cảnh & chuyển cảnh (`_lam/<tên>/dung/boi-canh.js`)
1. **1 địa điểm truyện = 1 bối cảnh riêng:** Kịch bản nhắc tới địa điểm nào (quầy chợ, cầu thang zic-zac, hang đá, boong tàu, phòng cấp cứu…) thì **vẽ thật địa điểm đó** trong tệp bối cảnh riêng của tập — **CẤM** thay bằng hộp chữ thuyết minh hay lặp 1 phòng cho quá 3 cảnh khác địa điểm.
2. **Đủ 3 lớp chiều sâu + nhân vật cỡ `s: 0.44–0.56`:** Hậu cảnh có chất liệu (`tuongGach`/`tuongVanGo`/`sanGradient`) + biển tên → Trung cảnh nhân vật & đồ vật tương tác → Tiền cảnh (`khungCuaSoPOV`/`khungOKinhCua`/`tienCanhMo`) hoặc ánh sáng định hướng (`nonSang` + `buiAnhSang`).
3. **BẮT BUỘC có cảnh TẢ CẢNH & CẬN VẬT kể chuyện (≥ 25–35% thời lượng) + Sơ đồ icon nối mũi tên ở đoạn giải thích (v2.8):** Bất cứ khi nào lời kể miêu tả bầu không khí (nóng oi bức + `songNhiet`, mưa xối xả `muaNhieuLop`, cúp điện), liệt kê vật phẩm / đồ tự chế (`canhCanVat`), tin nhắn điện thoại, rơi đèn pin, cắt xích sắt (`tiaLua`), hay góc nhìn xuyên ô kính (`khungOKinhCua`) → **phải cắt sang cảnh tả cảnh / cận vật riêng**; khi nhân vật/người kể **giải thích quy luật, kế hoạch hay chuỗi nhân-quả** → **chèn thêm lớp `soDoMuiTen(t, cacBuoc, ...)` (icon nối mũi tên trên nền mờ bán trong suốt)** để người xem nắm ý ngay trong 1 giây!
4. **Chuyển cảnh thông minh, nhịp cắt 3,5–4 s & chuyển động sống động (v2.8):**
   - **Nhịp cắt cảnh chuẩn (BẮT BUỘC):** Giữ trung bình **3,5 – 4,0 s/shot** cho toàn video: pha **đánh nhau / hoảng loạn / rượt đuổi** cắt nhanh **1,8 – 2,8 s** (đổi góc toàn → cận đòn → phản ứng/va chạm); pha **nói / kể thường** giữ **3,5 – 5,0 s**; **mọi shot giữ trên 4 s bắt buộc phải có zoom hoặc pan nhẹ** (`CAM.zoom`, `CAM.ease`, `camBam`) để khung hình không bao giờ đứng im.
   - Dùng `chuyenCanhThongMinh(t, dur, kieu)` (`'quet-phai'` / `'quet-trai'` khi đổi địa điểm, `'mo-mat'` khi sang ngày mới/tỉnh dậy, `'chop'` khi kính vỡ/đèn pha/cúp điện, `'keo-trai'`/`'keo-phai'` khi đổi góc nhanh + `chuyenCanhKeoMay`) thay vì chỉ cắt cứng; kết hợp `CAM.ease` / `camBam` / `camRung` / `vetVung` / `songVaCham` / `tuTheTruoc`+`tChuyen` / `quangDuong` / `shot.blur` để mọi cảnh đều có nhịp chuyển động mượt mà.
5. **Có dấu vết môi trường:** Mỗi bối cảnh thêm ít nhất 2–3 chi tiết phụ đúng hoàn cảnh (đèn bàn, công tắc, ba lô đặt sàn, ghế, rác/vết cào/vệt nước/đồ đạc) để cảnh sống động, không trống trơn.
6. **Gắn biển kiến trúc đời thật:** Cửa phòng, quầy hàng, tòa nhà, cột mốc đều dùng `bienKienTruc(...)` giúp người xem liếc 0,5 giây là biết ngay đang ở đâu.
7. **Chỉn chu & Đồng nhất bối cảnh tuyệt đối ở MỌI cảnh chính lẫn cảnh phụ / cận cảnh / POV (BẮT BUỘC — v2.8):**
   - **Đúng địa điểm, đúng tầng, đúng biển hiệu 100%:** Tuyệt đối **CẤM** tái sử dụng hàm nền tầng/phòng khác cho cảnh phụ/POV mà để lọt biển phòng hay đồ vật sai địa điểm (vd cảnh ngoài cửa phòng y tế tầng 2 phải là `HÀNH LANG TẦNG 2` · `PHÒNG Y TẾ` · `TRỰC BẢO VỆ`, **CẤM** để sót `P.407` hay máy bán nước tầng 4).
   - **Không bao giờ để tường trơn / nền rỗng phía sau nhân vật (kể cả cảnh cận vật / rơi đồ):** Phía sau và xung quanh nhân vật luôn phải có kết cấu tường (`tuongGach`/`tuongVanGo`), phào/chân tường, gạch lát phối cảnh, chân đồ vật thực của chính căn phòng đó (tủ thuốc, cửa sắt, giường, bàn, tủ điện…) và ánh sáng đồng nhất.
   - **Đúng thứ tự lớp chiều sâu (Z-order) & tỷ lệ xa–gần:** Nhân vật/vật thể ở phía sau luôn vẽ **TRƯỚC** và có tỷ lệ `s` nhỏ hơn nhân vật phía trước — CẤM để nhân vật sau đè lên tay/vũ khí/mặt nhân vật trước.
   - **Soát ảnh xem trước cả cảnh phụ & POV trước khi render full:** Kiểm tra kỹ biển hiệu, vật dụng xung quanh và lớp tiền–hậu cảnh trên từng cảnh phụ/cận cảnh trước khi xuất `out/video.mp4`.

---

## Bản đồ tài liệu & Luật cứng

| Tờ | Nội dung |
|---|---|
| `CLAUDE.md` | 6 bước, cách nói chuyện, 7 luật cứng |
| `dung/SACH-KIEU.md` | sách kiểu 15 luật kiểm (ghi đè: không dùng thẻ đen, dùng tay chân 2 đốt mềm & đa giọng) |
| `vo/HAM.md` | mọi hàm vẽ nền, đồ vật, chữ, máy quay, bản đồ |
| `nhan-dang/BO-NHAN-VAT-KENH.md` | **v2.5 (ĐÃ CHỐT):** hồ sơ 6 nhân vật thương hiệu kênh (`DUC`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG` — hình + giọng cố định) & quy tắc giữ đồng nhất |
| `nhan-dang/vai-mat-dien.js` | **v2.4 (ĐÃ CHỐT):** mã nguồn 6 nhân vật thương hiệu (`DUC`/`CHU_KENH`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`), bảng da `DA_VIET`, `tocKhaBanh`, `tocTreTrau` & 5 đạo cụ |
| `nhan-dang/LUAT-NHAN-DANG.md` | luật vẽ người thật + BƯỚC 0 tra ảnh (`tim_anh.py`) + 7 cái bẫy |
| `nhan-dang/toc-vn.js` | **v2.0:** 12 kiểu tóc hiện đại VN + 6 vai mẫu phụ (`VN_NAM_TRE`, `VN_NU_TRE`, `VN_VE_CHAI`, `VN_ONG`, `VN_BA`, `VN_CONG_SO`) |
| `nhan-dang/chan-tay.js` | **v2.2:** tay chân dày 2 đốt khớp khuỷu–gối mềm mại + 7 `tuThe` động + 6 dáng bàn tay sắc nét sạch viền đen (chế độ thuyết trình) |
| `nhan-dang/phim-que.js` | **v2.8:** chế độ **PHIM NGƯỜI VIỆT mượt mà** (`PHIM` / `TAO_VAI`): **đòn đánh 4 pha thực tế** (`dam`/`vung`/`da`/`goi` + `tDon`), đủ 2 tay 3/4, gối gập đúng hướng `-f`, chớp mắt tự động, khóa bước `quangDuong`, chuyển tư thế mềm `tuTheTruoc`/`tChuyen`, 4 vóc dáng, 6 kiểu dựng sẵn, 13 tư thế (`zombieChay`, `zombieGiat`), 12 bộ đồ (`doNgu`), miệng `gao` |
| `nang-cap/chuyen-canh.js` | **v2.7:** bộ chuyển cảnh thông minh không thẻ đen (`chuyenCanhThongMinh`, `chuyenCanhQuet`, `chuyenCanhMoMat`, `chuyenCanhChop`, `chuyenCanhKeoMay`, `chuyenCanhMo`, `theDiaDiem`, `chuHieuUng`, `quangSang`) |
| `nang-cap/dien-anh.js` | **v2.8:** thư viện điện ảnh, tả cảnh, nhãn tên, va chạm & sơ đồ giải thích (`tuongGach`, `tuongVanGo`, `sanGradient`, `cuaKinhPhanQuang`, `nonSang`, `denBanCucBo`, `lopToiVien`, `khungCuaSoPOV`, `khungOKinhCua`, `chuPhim`, `bienKienTruc`, **`nhanTenDau`**, **`soDoMuiTen`**, `iconGachCheo`, `timDapIcon`, `loaPhatThanh`, `dienThoaiToiGian`, `camRung`, `camBam`, `vetVung`, **`songVaCham`**, `buiAnhSang`, `parallaxLop`, `canhCanVat`, `songNhiet`, `tiaLua`, `muaNhieuLop`) |
| `nang-cap/bo-phu-de.js` | **v2.4:** tắt hẳn phụ đề thoại chữ trắng (`sayNguoi`/`sayText`), giữ nguyên `lip()` khớp miệng |
| `nang-cap/sfx_nang_cao.py` | **v2.8:** **44 SFX thực tế** (22 gốc + 22 mở rộng: thêm `quat_tran`, `kinh_vo`, `xit_co2`, `zombie_gam`, `kim_loai_va`, `mua_mai_ton`, `cat_xich`, `phanh_xe`, `dap_cua_go`, `den_cup`) + trộn −18 LUFS |

**Luật cứng giữ nguyên:**
1. Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/`, mã vẽ `thumbnail/may/`. Mọi nâng cấp của kênh đặt ở `giong-vieneu/`, `nhan-dang/`, `nang-cap/`, `SKILL.md`; mỗi video đặt trong `_lam/<tên>/`.
2. Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa (`banDo(t, { vung: 'viet-nam' })`).
3. Số liệu thật (với đề tài liệu/tài chính), chữ Việt đủ dấu (`KIEU.ngonNgu = 'vi'`), soát bằng `soat_chu_hinh.py` + `soat_tay.js`.
4. **Mới (v2.8):** Không dùng `Giọng Thầy` · Không dùng thẻ đen chuyển cảnh · Tắt phụ đề thoại chữ trắng qua `nang-cap/bo-phu-de.js` · 6 nhân vật thương hiệu (`DUC`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`) luôn giữ đồng nhất khuôn mặt/tóc & giọng đọc · Dùng **`PHIM()` v2.8** (mặt Việt `netViet`, đủ 2 tay 3/4, gối `-f`, đòn đánh 4 pha `theVo`, khóa bước `quangDuong`, `afterDau`, `s: 0.44–0.56`) + **`dien-anh.js` v2.8** (3 lớp chiều sâu, `nhanTenDau` khi giới thiệu nhân vật lần đầu, `songVaCham` + `vetVung` + `camRung`, ≥ 25–35% cảnh tả cảnh & cận vật) · **Nhịp cắt chuẩn 3,5–4 s/shot** (đánh nhau/hoảng loạn 1,8–2,8 s; nói/kể 3,5–5 s; mọi shot > 4 s bắt buộc có zoom/pan nhẹ) · Video luôn có phân vai giọng thật + SFX thực tế gắn hành động qua `sfx_nang_cao.py` (−18 LUFS).

## Lớp riêng của kênh (giữ lại khi nâng cấp bộ gốc)

`SKILL.md`, `.agents/skills/rx-style-que-chuyen-tien/`, `giong-vieneu/`, `nhan-dang/`, `nang-cap/` và `_lam/` là lớp riêng, **không thuộc bộ gốc**. Khi tải bản style mới, chép các thư mục/tệp này sang.
