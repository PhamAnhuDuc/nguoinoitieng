---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN (lịch sử tiền tệ, kinh tế, đời thường, sinh tồn, hành động, truyện kể) ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + 48 tiếng động SFX thực tế + ngắt nhạc Music Drop (`nang-cap/sfx_nang_cao.py` v3.0, −18 LUFS), giọng đọc đa nhân vật phân vai điều khiển tốc độ `[nhanh]`/`[cham]`/`[nghi]`/`[ngat_nhac]` bằng VieNeu-TTS chạy trên máy (mặc định Hải Đăng — BỎ Giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa + 3 tiêu đề. Tích hợp sẵn CHUẨN BIÊN KỊCH & VISUAL BEAT v3.0 (`nang-cap/BIEN-KICH.md` + máy soát `nang-cap/soat_kich_ban.py`: Cold Open 15s, vòng lặp căng thẳng 60–90s, ≥25–45% thoại, cấm cắt giả), BỘ 6 NHÂN VẬT THƯƠNG HIỆU KÊNH đồng nhất cả TẠO HÌNH (`matToc`) lẫn GIỌNG ĐỌC (`DUC`/`CHU_KENH`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`), CHẾ ĐỘ PHIM NGƯỜI VIỆT TỐC ĐỘ CAO v3.0 (`nhan-dang/phim-que.js`: chuỗi nhiều nhịp `nhip` trong 1 shot, cử chỉ nói gắn biên độ giọng `voId`, 18 tư thế gồm `giatMinh`/`chiTay`/`dayVat`/`moCua`/`quayDau`, combo `theVo`, đủ biểu cảm `wide`/`sq`/`grit`/`wavy`, bụi chân chạy), THƯ VIỆN ĐIỆN ẢNH v3.0 (`nang-cap/dien-anh.js`: cận mặt lớn `canMatPHIM`, góc qua vai OTS `quaVaiPHIM`, cận hành động `canHanhDongTay`, `camPunchZoom`, `duongTocDo`, `songVaCham`, `nhanTenDau`), chuyển cảnh cắt gắt `cat-cung`/`whip-pan` KHÔNG thẻ đen (`nang-cap/chuyen-canh.js` v3.0), bỏ phụ đề thoại (`nang-cap/bo-phu-de.js`), và MÁY SOÁT CẮT GIẢ & CẢNH ĐỨNG YÊN (`nang-cap/soat_nhip_hinh.py`). Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video hoạt hình que theo thương hiệu kênh.
---

# Style "Hoạt hình que kể chuyện" (bộ RX v1.6.10 · Lớp kênh nâng cấp v3.1)

Bộ tự chứa. **Gốc kho = thư mục gốc dự án chứa `vo/`, `may/`, `nhan-dang/`, `nang-cap/`, `giong-vieneu/`, `_lam/`** (cùng nơi đặt `SKILL.md` gốc và `CLAUDE.md`; liên kết `.agents/skills/rx-style-que-chuyen-tien/SKILL.md` trỏ về đó).
Mọi đường dẫn trong bộ tính từ gốc kho; mọi lệnh chạy từ gốc kho (trừ khi tờ hướng dẫn nói khác).
Python luôn chạy với `python -I` (hoặc `python3` nếu gói cài ở user-site).

## Bắt đầu

Đọc `CLAUDE.md` ở gốc kho **trước tiên** rồi đi theo đúng 6 bước trong đó (kèm 6 ghi đè nâng cấp v3.0 bên dưới):

| Bước | Ra cái gì |
|---|---|
| 1 · Kiểm máy | Node 20+, Python 3.10+, FFmpeg, numpy/scipy/pillow, Playwright + Chromium |
| 2 · Chủ đề | 1 đề đã chốt + ngôn ngữ video |
| 3 · Lời & Visual Beat | `_lam/<tên>/loi.md` theo chuẩn **`nang-cap/BIEN-KICH.md`** (Cold Open 15s, ≥25–45% `[thoại: <vai>]`, thẻ nhịp `[nhanh]`/`[cham]`/`[nghi]`/`[ngat_nhac]`, thẻ shot kèm `act:` riêng; **chạy `python -I nang-cap/soat_kich_ban.py _lam/<tên> --nghiem` ĐẠT trước khi sang Bước 4**) |
| 4 · Giọng | `audio/voice.wav` + `lines-timed.json` + `words.json` + `ngat-nhac.json` — **dùng VieNeu-TTS v3.0 đa giọng + điều tốc `[nhanh]`/`[cham]` + khe đối thoại nhanh `0,15 s`, BỎ `Giọng Thầy`, KHÔNG dùng GenMax** |
| 5 · Dựng | `_lam/<tên>/out/video.mp4` (chạy `tao_cau_hinh_v3.py` → `tao_giong.py` để có `VO.loud` + `SHOT_META` + `bang-tieng.json`; 6 vai thương hiệu + `phim-que.js` v3.1 + `dien-anh.js` v3.1 đa cỡ góc `toan`/`trung`/`canMatPHIM`/`quaVaiPHIM`/`canHanhDongTay` + nhạc nền có điểm nhấn `"diem"` + 48 SFX & Music Drop qua `sfx_nang_cao.py` −18 LUFS; **chạy `soat_nhip_hinh.py _lam/<tên> --nghiem` ĐẠT chống cắt giả & cảnh đứng yên**) |
| 6 · Bìa + tiêu đề | 3 ảnh bìa + 3 tiêu đề trong `_lam/<tên>/bia/` |

Đang làm dở → đọc `_lam/*/TIEN-DO.md` mới nhất trước, hỏi "làm tiếp nhé?", đi tiếp từ đúng chỗ đó.

---

## ⚠ 0. Biên kịch cuốn hút & Visual Beat v3.0 (`nang-cap/BIEN-KICH.md` + `nang-cap/soat_kich_ban.py` — BẮT BUỘC ở Bước 3)

Đọc kỹ **`nang-cap/BIEN-KICH.md`** trước khi viết `loi.md`:
1. **Cold Open 15 giây đầu (BẮT BUỘC):** Vào thẳng giữa biến cố sinh tử / nghịch lý / đếm ngược ngay từ giây 0:00 — **CẤM** mở bằng tiểu sử lê thê (*"Tao tên X, năm nay Y tuổi..."*).
2. **Vòng lặp căng thẳng 60–90 s:** Mỗi chặng truyện đủ 4 bước (*Mục tiêu → Mẹo/chiến thuật thực tế → Sự cố phá hỏng kế hoạch / tiến thoái lưỡng nan → Giải pháp thông minh & cái giá phải trả*). Không viết tuyến tính phẳng 1 chiều.
3. **Diễn thay vì kể tuột:** Tỷ lệ câu thoại đa nhân vật `[thoại: <vai>]` đạt **≥ 25–45%**, trung vị **≤ 16 từ/câu**, có ít nhất 2 xung đột đối thoại ngắn.
4. **Thẻ nhịp & Music Drop trực tiếp trong `loi.md`:** Dùng `[nhanh]` (1,09×), `[rat_nhanh]` (1,15×), `[cham]` (0,92×), `[nghi: 0.6]`, `[ngat_nhac: 0.8]` (tự động cắt nhạc nền đột ngột ngay trước cú hù/twist).
5. **1 Visual Beat = 1 hành động riêng (`act:`):** Mỗi thẻ shot `<!-- S001 | boi_canh | goc | 2.5s | act: Ai làm gì với vật gì -->` phải mô tả hành động hình ảnh cụ thể; **CẤM** cắt cơ học `P1/2`, `P2/2` mà dùng chung 1 bố cục vẽ.
6. **Cửa kiểm Bước 3 (BẮT BUỘC ĐẠT trước khi đọc giọng):**
```bash
python -I nang-cap/soat_kich_ban.py _lam/<tên> --nghiem
```

---

## ⚠ 1. Giọng đọc v3.0: BỎ `Giọng Thầy` · ĐA GIỌNG PHÂN VAI + ĐIỀU TỐC NHỊP + MUSIC DROP (ghi đè bước 4)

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
- **Tự sinh luôn `lines-timed.json`, `words.json` và `audio/ngat-nhac.json` (Music Drop)** từ năng lượng wav từng câu + thẻ `[nhanh]`/`[rat_nhanh]`/`[cham]`/`[nghi]`/`[ngat_nhac]` (đối thoại nối nhau tự rút khe xuống `0,15 s`).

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

### D. Chế độ PHIM HÀNH ĐỘNG, SINH TỒN & ĐỜI THƯỜNG VIỆT NAM (`nhan-dang/phim-que.js` v3.0 — KHUYÊN DÙNG)
Khi làm phim truyện kể, sinh tồn, hành động hay chuyện đời thường người Việt, **ƯU TIÊN dùng `drawChar(PHIM(vaiHoacKieu, o))`** (và `canMatPHIM` / `quaVaiPHIM` trong `dien-anh.js` v3.0) thay cho `NGUOI(...)`:
- **Tỷ lệ dáng phim cao thanh mảnh:** đầu gọn (`r=92`), thân áo gọn (bỏ thân bầu quả trứng), chân dài tự nhiên (`238 đv`), vai & hông liền mạch không lộ vệt đen cắt ngang, góc nhìn nghiêng 3/4 có mũ hoodie sau gáy và giày rõ hướng bước.
- **ĐA CỠ GÓC ĐIỆN ẢNH v3.0 (CẤM khóa cứng 1 cỡ `0.44–0.56` cho toàn video!):**
  - **Toàn cảnh (`toan`):** `s: 0.46–0.54` (~25% số shot) — mở rộng không gian sân, hành lang, chạy đuổi.
  - **Trung cảnh (`trung`):** `s: 0.62–0.76` (~25%) — tương tác 2–3 nhân vật, hành động rõ thân trên.
  - **Cận mặt (`can-mat`):** gọi **`canMatPHIM(vai, { t, ben, eyes, brows, mouth, nhip, tocDo })`** (`s: 1.05–1.30`, ~20%) — đầu chiếm 38–46% khung, đổi biểu cảm đúng từ khóa!
  - **Qua vai OTS (`qua-vai`):** gọi **`quaVaiPHIM(vaiTruoc, vaiSau, { t, ben, truoc, sau })`** (~15%) — bắt buộc có trong hội thoại & cảnh đối mặt!
  - **Cận hành động / POV (`can-tay` / `pov`):** gọi **`canHanhDongTay(t, fn)`** (~15%) — có chuyển động tay/đạo cụ thực, KHÔNG đặt vật đứng im như slide.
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
- **18 tư thế hành động toàn thân (`tuThe:`):**
  - Cơ bản: `'dung'` (tự đảo trọng tâm nhẹ) · `'diBo'` · `'chay'` (kèm bụi chân `buiChan !== false`) · `'noiChuyen'` (**v3.0: truyền `voId` để cử chỉ tay + gật đầu đập theo biên độ giọng thật 30fps!**) · `'ngoi'` · `'vayTay'`
  - Diễn xuất tốc độ cao v3.0:
    - `'giatMinh'` — giật nảy người lùi lại (`tGiat`), 2 tay giơ thủ trước ngực
    - `'chiTay'` — chồm thân chỉ tay quyết liệt (`ban: 'chi'`)
    - `'dayVat'` — gồng lực 2 tay đẩy bàn / chặn cửa / kéo vật nặng (có rung gồng)
    - `'moCua'` — vươn tay vặn tay nắm / kéo mở hoặc sập cửa (`durMo`)
    - `'quayDau'` — đứng hoặc vừa chạy vừa ngoái đầu nhìn nguy hiểm phía sau
  - Hành động & sinh tồn:
    - `'namSan'` — nằm ngửa thẳng trên sàn (thêm `sup: true` để nằm úp sấp té ngã / zombie gục!)
    - `'ngoiCoGoi'` — ngồi bệt co 2 gối sát ngực (thêm `omDau: true` để ôm đầu hoảng loạn!)
    - `'quyGoi'` — quỳ 1 gối cúi người lục đồ / nhặt vật
    - `'theVo'` — tấn võ & đòn đánh **4 pha thực tế + COMBO v3.0** (`don: 'thu' | 'dam' | 'vung' | 'da' | 'goi'` hoặc mảng `['dam','da','vung']`, `tDon` số đơn hoặc mảng `[0.25, 0.95, 1.65]` cho đòn liên hoàn!)
    - `'zombie'` · `'zombieChay'` (chạy nước rút gầm gừ `mouth: 'gao'` + bụi chân) · `'zombieGiat'` (đứng im lìm giật đầu theo chu kỳ)
- **Biểu cảm & Multi-Beat trong 1 shot v3.0 (xóa sổ "nhân vật đứng đơ 1 tư thế"):**
  - Đủ bộ mắt `eyes: 'dot' | 'wide' | 'sq' | 'happy' | 'closed' | 'zombie'` và miệng `mouth: 'line' | 'o' | 'D' | 'smile' | 'frown' | 'grit' | 'wavy' | 'gao'`.
  - **Chuỗi nhiều nhịp `nhip:` trong 1 shot:** truyền `nhip: [{ t: 0, tuThe: 'diBo', x: 320 }, { t: 1.2, tuThe: 'giatMinh', x: 520, eyes: 'wide', mouth: 'o' }, { t: 2.0, tuThe: 'chiTay', brows: 'angry', mouth: 'grit' }]` để 1 nhân vật tự đổi tư thế, vị trí và biểu cảm mượt mà trong cùng 1 shot!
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

## ⚠ 4. Kho 48 Sound Effects thực tế, Music Drop & Trộn chuẩn −18 LUFS (`nang-cap/sfx_nang_cao.py` v3.0)

Dùng `nang-cap/sfx_nang_cao.py` thay cho gọi trực tiếp `tieng/may/tieng_code.py` (tương thích 100% với **22 công thức gốc** + **26 công thức đời thường / sinh tồn / hành động / chuyển cảnh thực tế** — mật độ khuyến nghị **8–14 SFX / phút**, tự động áp dụng **Music Drop** từ `audio/ngat-nhac.json` khi trộn `--nhac`):

`coi_bao_dong` · `loa_thong_bao` · `dam_manh` · `cao_cua` · `tim_dap` · `chuong_dien_thoai` · `tut_mat_song` · `khoa_cua` · `voi_nuoc_kho` · `xe_ve_chai` · `cho_bep` · `buoc_chay` · `quat_tran` · `kinh_vo` · `xit_co2` · `zombie_gam` · `kim_loai_va` · `mua_mai_ton` · `cat_xich` · `phanh_xe` · `dap_cua_go` · `den_cup` · **mới v3.0:** `vut_canh` (whip-pan whoosh) · `tim_dung` (sub-bass drop khi ngắt nhạc/twist) · `tay_nam_cua` (vặn tay nắm cửa lạch cạch) · `tho_doc` (thở dốc hồi hộp)

```bash
python -I nang-cap/sfx_nang_cao.py kieu
python -I nang-cap/sfx_nang_cao.py tao  _lam/<tên>
python -I nang-cap/sfx_nang_cao.py tron _lam/<tên> --lop code --ra _lam/<tên>/audio/tron.wav --nhac _lam/<tên>/out/nhac-nen.wav
```

---

## ⚠ 5. Bối cảnh & Phụ kiện Điện ảnh v2.4 (`nang-cap/dien-anh.js`) + 5 Luật Dựng Cảnh Cho Mọi Chủ Đề

Để áp dụng linh hoạt cho **mọi loại content tương lai** (sinh tồn, kinh dị, đời thường, lịch sử, khoa học…) mà khung hình vẫn sâu 3 lớp như phim hoạt hình thật, skill tách thành **2 tầng**:

### Tầng 1 · Thư viện kỹ thuật điện ảnh & tốc độ cao (`nang-cap/dien-anh.js` v3.0)
- **Chất liệu bề mặt:** `tuongGach(x, y, w, h, mau)` · `tuongVanGo(x, y, w, h, mau)` · `sanGradient(y, tren, duoi)` · `cuaKinhPhanQuang(x, y, w, h)`
- **Ánh sáng định hướng & chiều sâu:** `nonSang(x, y, rongTren, rongDuoi, cao, rgb, alpha)` · `denBanCucBo(x, y, bat)` · `lopToiVien(doDam)` · `buiAnhSang(t, x, y, w, h)`
- **Góc máy điện ảnh đa cỡ (v3.0):** **`canMatPHIM(vai, o)`** (cận mặt lớn cắt ngang ngực) · **`quaVaiPHIM(vaiTruoc, vaiSau, o)`** (góc qua vai OTS xóa phẳng 2D) · **`canHanhDongTay(t, fn, o)`** (cận hành động có chuyển động thực, thay vật đứng yên) · `khungCuaSoPOV()` · `khungOKinhCua()` · `tienCanhMo(fn, alpha)` · `parallaxLop(heSo, camDx, fn)`
- **Máy quay & đòn đánh tốc độ cao (v3.0):** **`camPunchZoom(t, t0, zTu, zDen, o)`** (đẩy máy giật nhanh 0,18s cho cú sốc/twist) · **`duongTocDo(t, o)`** (speed lines 24fps) · `camRung(t, t0, cuong, dur)` · `camBam(t, xMucTieu, o)` · `vetVung(x, y, r, goc0, goc1, t, t0, o)` · `songVaCham(x, y, t, t0, o)`
- **Chữ, UI gọn & Sơ đồ giải thích KHÔNG đóng hộp:** `chuPhim(txt, x, y, { size, mau, rot })` · `bienKienTruc(txt, x, y, { nen, mau })` · `nhanTenDau(ten, x, y, t, t0, { phu, mau })` · `soDoMuiTen(t, cacBuoc, { tieuDe, t0, tre })` (chỉ dùng cho mẹo sinh tồn / chiến thuật / cơ chế đáng giá, KHÔNG dùng tóm tắt điều hiển nhiên) · `iconGachCheo` · `timDapIcon` · `loaPhatThanh` · `dienThoaiToiGian`

### Tầng 2 · 8 Luật bắt buộc khi tự vẽ bối cảnh, tả cảnh & chuyển cảnh (`_lam/<tên>/dung/boi-canh.js` & `phim.js`)
1. **1 địa điểm truyện = 1 bối cảnh riêng:** Kịch bản nhắc tới địa điểm nào thì **vẽ thật địa điểm đó** trong `boi-canh.js` — **CẤM** thay bằng hộp chữ thuyết minh hay lặp 1 phòng cho quá 3 cảnh khác địa điểm.
2. **Đủ 3 lớp chiều sâu + ĐA CỠ GÓC (v3.0):** Hậu cảnh có chất liệu + biển tên → Trung cảnh nhân vật & đồ vật tương tác → Tiền cảnh (`quaVaiPHIM` / `khungCuaSoPOV` / `khungOKinhCua` / `tienCanhMo`) hoặc ánh sáng định hướng (`nonSang` + `buiAnhSang`). Luân phiên `toan` (`0.46–0.54`) ↔ `trung` (`0.62–0.76`) ↔ `canMatPHIM` (`1.05–1.30`) ↔ `quaVaiPHIM` ↔ `canHanhDongTay`.
3. **Cận hành động kể chuyện + Sơ đồ chiến thuật "À há!" (v3.0):** Cảnh cận vật **bắt buộc có chuyển động thực** (`canHanhDongTay`: tay rút/chìa/đập/xoay, vật rơi nảy, cửa rung, tia lửa `tiaLua`, mưa `muaNhieuLop`, sóng nhiệt `songNhiet`), KHÔNG đặt vật đứng im rồi dán caption kiểu slide. Sơ đồ `soDoMuiTen` chỉ bật cho mẹo sinh tồn / chiến thuật / bài toán tài nguyên.
4. **CẤM CẮT CẢNH GIẢ & CẢNH ĐỨNG YÊN — Cắt gắt `cat-cung` mặc định (v3.0):**
   - **CẤM TUYỆT ĐỐI** gộp nhiều shot khác nội dung vào cùng 1 nhánh `if (n <= X)` giữ nguyên vị trí nhân vật rồi chỉ đổi nhẹ `CAM.zoom` (lỗi cắt giả). Hai shot kề nhau phải đổi ít nhất **2 yếu tố**: cỡ góc máy (`toan`/`trung`/`canMatPHIM`/`quaVaiPHIM`/`canHanhDongTay`), hướng nhìn/vị trí, hoặc hành động mới!
   - **Nhịp cắt & hành động bên trong shot:** Trung bình **2,5–3,8 s/shot** (hành động/hoảng loạn **1,6–2,6 s**, đối thoại/kể **2,8–4,2 s**). Mọi shot ≥ 2,5 s phải có **chuyển động nhân vật/vật thể thực** (`nhip:` 2–3 pha, `diBo`/`chay`, `dayVat`, `giatMinh`, `chiTay`, `theVo` combo, `noiChuyen` có `voId`) — **không dùng camera zoom chậm để che nhân vật đứng đơ**!
   - **Chuyển cảnh sắc nét:** Mặc định dùng **cắt cứng (`'cat-cung'`)** giữa các shot cùng phân cảnh để giữ nhịp nhanh, chỉ dùng `'whip-trai'`/`'whip-phai'` + `chuyenCanhKeoMay` + `sfx: vut_canh` khi đảo góc nhanh, `'quet-phai'`/`'quet-trai'`/`'mo-mat'` khi đổi địa điểm hoặc sang ngày mới, và `'chop'` khi va chạm/chớp đèn. Dùng `camPunchZoom` ở cú sốc/twist.
5. **Có dấu vết môi trường:** Mỗi bối cảnh thêm ít nhất 2–3 chi tiết phụ đúng hoàn cảnh để cảnh sống động, không trống trơn.
6. **Gắn biển kiến trúc đời thật:** Cửa phòng, quầy hàng, tòa nhà, cột mốc đều dùng `bienKienTruc(...)`.
7. **Chỉn chu & Đồng nhất bối cảnh tuyệt đối ở MỌI cảnh chính lẫn cảnh phụ / cận cảnh / POV:** Đúng tầng, đúng biển hiệu 100%, không nền rỗng, đúng Z-order xa–gần.
8. **Sinh cấu hình chuẩn v3.1, điểm nhấn nhạc `"diem"` & Cửa kiểm Bước 5 (BẮT BUỘC):**
   - Ngay sau khi đọc giọng (Bước 4), chạy script dùng chung để tự sinh `canh.json` (đủ `noi`), `dung/shots-meta.js` (đủ `act`, `goc`, `vo_id`), `tieng/bang-tieng.json` (48 SFX) và `audio/diem-nhac.json`, rồi chạy `tao_giong.py` để sinh `dung/giong.js` (`VO[voId].loud` 30fps nuôi cử chỉ nói!):
```bash
python -I nang-cap/tao_cau_hinh_v3.py _lam/<tên>
python -I may/cong-cu/tao_giong.py _lam/<tên>
```
   - Khi lập `nhac/ban-nhac.json`, **KHÔNG để `"diem": []` trống** — gắn các mốc dập nhạc (lấy gợi ý từ `audio/diem-nhac.json`) ngay cuối Cold Open (giây 10–18) và tại các cú twist/va chạm lớn đồng bộ với `[ngat_nhac]`.
   - Cuối Bước 5 bắt buộc chạy kiểm định chống cắt giả & cảnh đứng yên:
```bash
python -I nang-cap/soat_nhip_hinh.py _lam/<tên> --nghiem
```
Chặn tự động nếu tỷ lệ **cắt cảnh giả > 15%** (sau bù zoom/pan), **cảnh đứng yên > 22%** (sau bù zoom), hoặc **trung vị shot > 4,5 s**.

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
| `nang-cap/BIEN-KICH.md` | **v3.0:** chuẩn biên kịch 15s Cold Open, vòng lặp căng thẳng 60–90s, ≥25–45% thoại, thẻ nhịp `[nhanh]`/`[cham]`/`[nghi]`/`[ngat_nhac]` & luật 1 Visual Beat = 1 hành động |
| `nang-cap/soat_kich_ban.py` | **v3.0:** cửa kiểm tự động cuối Bước 3 (chấm điểm kịch bản /100, chặn mở đầu tiểu sử, ít thoại, cắt giả `P1/2` thiếu `act:`, thiếu OTS) |
| `nang-cap/tao_cau_hinh_v3.py` | **v3.1:** sinh tự động `canh.json`, `dung/shots-meta.js`, `tieng/bang-tieng.json` (48 SFX) & gợi ý `audio/diem-nhac.json` từ `loi.md` + `lines-timed.json` |
| `nang-cap/soat_nhip_hinh.py` | **v3.0:** cửa kiểm tự động cuối Bước 5 (bù zoom+pan để bắt chính xác cắt cảnh giả, cảnh đứng yên & shot quá dài) |
| `nhan-dang/phim-que.js` | **v3.0:** chế độ **PHIM NGƯỜI VIỆT tốc độ cao**: chuỗi nhiều nhịp `nhip` trong 1 shot, cử chỉ nói gắn `VO.loud` (`voId`), 18 tư thế (`giatMinh`, `chiTay`, `dayVat`, `moCua`, `quayDau`, combo `theVo`), đủ biểu cảm `wide`/`sq`/`grit`/`wavy`, bụi chân chạy |
| `nang-cap/chuyen-canh.js` | **v3.0:** bộ chuyển cảnh thông minh không thẻ đen (mặc định `'cat-cung'` sắc nét + `'whip-trai'`/`'whip-phai'`, `chuyenCanhQuet`, `chuyenCanhMoMat`, `chuyenCanhChop`, `chuyenCanhKeoMay`, `theDiaDiem`, `chuHieuUng`, `quangSang`) |
| `nang-cap/dien-anh.js` | **v3.0:** thư viện điện ảnh đa cỡ góc & tốc độ (`canMatPHIM`, `quaVaiPHIM`, `canHanhDongTay`, `camPunchZoom`, `duongTocDo`, `tuongGach`, `tuongVanGo`, `sanGradient`, `cuaKinhPhanQuang`, `nonSang`, `denBanCucBo`, `lopToiVien`, `khungCuaSoPOV`, `khungOKinhCua`, `chuPhim`, `bienKienTruc`, `nhanTenDau`, `soDoMuiTen`, `camRung`, `camBam`, `vetVung`, `songVaCham`, `buiAnhSang`, `parallaxLop`, `canhCanVat`, `songNhiet`, `tiaLua`, `muaNhieuLop`) |
| `nang-cap/bo-phu-de.js` | **v2.4:** tắt hẳn phụ đề thoại chữ trắng (`sayNguoi`/`sayText`), giữ nguyên `lip()` khớp miệng |
| `nang-cap/sfx_nang_cao.py` | **v3.0:** **48 SFX thực tế** (22 gốc + 26 mở rộng: thêm `vut_canh`, `tim_dung`, `tay_nam_cua`, `tho_doc`) + tự động cắt nhạc nền **Music Drop** từ `audio/ngat-nhac.json` + trộn −18 LUFS |

**Luật cứng giữ nguyên:**
1. Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/`, mã vẽ `thumbnail/may/`. Mọi nâng cấp của kênh đặt ở `giong-vieneu/`, `nhan-dang/`, `nang-cap/`, `SKILL.md`; mỗi video đặt trong `_lam/<tên>/`.
2. Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa (`banDo(t, { vung: 'viet-nam' })`).
3. Số liệu thật (với đề tài liệu/tài chính), chữ Việt đủ dấu (`KIEU.ngonNgu = 'vi'`), soát bằng `soat_chu_hinh.py` + `soat_tay.js`.
4. **Mới (v3.0):** Bắt buộc đạt **`soat_kich_ban.py --nghiem`** cuối Bước 3 (Cold Open 15s, ≥25% thoại, có `act:` & `qua-vai`, có thẻ nhịp `[nhanh]`/`[cham]`/`[nghi]`/`[ngat_nhac]`) · Không dùng `Giọng Thầy` · Không dùng thẻ đen chuyển cảnh · Tắt phụ đề thoại chữ trắng qua `bo-phu-de.js` · 6 nhân vật thương hiệu đồng nhất · Dùng **`PHIM()` v3.0** (`nhip` multi-beat, `voId`, 18 tư thế, combo `theVo`, biểu cảm `wide`/`sq`/`grit`/`wavy`) + **`dien-anh.js` v3.0** (đa cỡ góc `toan`/`trung`/`canMatPHIM`/`quaVaiPHIM`/`canHanhDongTay`, `camPunchZoom`, `duongTocDo`, cắt cứng `'cat-cung'` mặc định) · 48 SFX + Music Drop qua `sfx_nang_cao.py` (−18 LUFS) · Bắt buộc đạt **`soat_nhip_hinh.py --nghiem`** cuối Bước 5 (chống cắt giả & cảnh đứng yên).

## Lớp riêng của kênh (giữ lại khi nâng cấp bộ gốc)

`SKILL.md`, `.agents/skills/rx-style-que-chuyen-tien/`, `giong-vieneu/`, `nhan-dang/`, `nang-cap/` và `_lam/` là lớp riêng, **không thuộc bộ gốc**. Khi tải bản style mới, chép các thư mục/tệp này sang.
