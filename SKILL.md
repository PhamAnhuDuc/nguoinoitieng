---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN (lịch sử tiền tệ, kinh tế, đời thường, sinh tồn, hành động, truyện kể) ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + 34 tiếng động SFX sinh bằng Python (`nang-cap/sfx_nang_cao.py`), giọng đọc đa nhân vật phân vai bằng VieNeu-TTS chạy trên máy (mặc định Hải Đăng — BỎ Giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa + 3 tiêu đề. Tích hợp sẵn BỘ 5 NHÂN VẬT THƯƠNG HIỆU KÊNH đồng nhất cả TẠO HÌNH (`matToc` tách trang phục theo tập) lẫn GIỌNG ĐỌC (`MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG`), CHẾ ĐỘ PHIM HÀNH ĐỘNG & SINH TỒN (`nhan-dang/phim-que.js` v2.3: dáng cao thanh mảnh, chân dài, góc 3/4, 11 tư thế toàn thân gồm nằm sàn, ngồi co gối ôm đầu, quỳ gối, tấn MMA, zombie, 7 bộ đồ theo tập), chế độ thuyết trình (`chan-tay.js` v2.2), bộ tóc hiện đại VN (`toc-vn.js`), và KHÔNG dùng thẻ đen chuyển cảnh (`nang-cap/chuyen-canh.js`). Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video hoạt hình que theo thương hiệu kênh.
---

# Style "Hoạt hình que kể chuyện" (bộ RX v1.6.10 · Lớp kênh nâng cấp v2.3)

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
| 5 · Dựng | `_lam/<tên>/out/video.mp4` (dùng đúng 5 nhân vật thương hiệu đã chốt + nhạc + 34 SFX qua `nang-cap/sfx_nang_cao.py`) |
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
| `[thoại: minh]` / `tran_minh` | **Trần Minh (28t)** | **`Xuân Vĩnh`** | Nam trẻ tự nhiên |
| `[thoại: lan]` / `bs_lan` | **BS. Nguyễn Lan (34t)** | **`Ngọc Linh`** | Nữ Bắc điềm đạm |
| `[thoại: ong_hai]` / `hai` | **Ông Hai (62t)** | **`Thiền Tâm Đức`** | Nam lớn tuổi trầm ấm |
| `[thoại: linh]` / `pham_linh` | **Phạm Linh (21t)** | **`Quốc Tuấn`** | Nam trẻ năng động (không nhầm sang giọng nữ) |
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

## ⚠ 3. Nhân vật v2.1: 🔒 BỘ 5 NHÂN VẬT THƯƠNG HIỆU ĐÃ CHỐT + Tóc VN + Tay chân 2 đốt mềm mại

### A. Bộ 5 nhân vật chính mặc định của kênh (`nhan-dang/vai-mat-dien.js` — ĐÃ CHỐT)

Khi làm video YouTube cho kênh, **BẮT BUỘC dùng đúng 5 vai đã chốt sau — KHÔNG tự vẽ lại hay đổi tóc/da/quần áo cố định của họ** (xem hồ sơ chi tiết + 6 ảnh đối chiếu chuẩn tại **`nhan-dang/BO-NHAN-VAT-KENH.md`** và `_lam/nhan-vat-mat-dien/out/xem/`):

| Mã vai | Nhân vật | Vai trò | Tạo hình cố định | Thẻ giọng `[thoại: ...]` |
|---|---|---|---|---|
| `MINH` | **Trần Minh (28t)** | Nhân vật chính / Người dẫn dắt | Da trắng sáng · Tóc **Undercut** · Kính vuông · Jacket be + thun trắng + túi đeo chéo đen + sneaker trắng | `minh` (`Xuân Vĩnh`) |
| `LAN` | **BS. Nguyễn Lan (34t)** | Bác sĩ cấp cứu / Y tế | Da trắng sáng · Tóc nữ **mái bay buộc đuôi ngựa** · Blouse trắng gọn + áo xanh mint + ống nghe mảnh | `lan` (`Ngọc Linh`) |
| `ONG_HAI` | **Ông Hai (62t)** | Cựu kỹ sư điện / Kỹ thuật | Da vàng ngăm · Tóc bạc chải gọn + 3 nếp nhăn trán + kính tròn + ria bạc · Sơ mi xanh cài 2 bút + thắt lưng da | `ong_hai` (`Thiền Tâm Đức`) |
| `LINH` | **Phạm Linh (21t)** | Shipper công nghệ / Trinh sát | Da trắng nhẹ · Tóc **Khá Bảnh** (mullet đầu moi, đuôi rủ cả sau lưng) · Khoác gió xanh phối trắng + jogger đen + sneaker trắng | `linh` (`Quốc Tuấn`) |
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

### D. Chế độ PHIM HÀNH ĐỘNG & SINH TỒN (`nhan-dang/phim-que.js` v2.3 — KHUYÊN DÙNG cho truyện kể / sinh tồn)
Khi làm phim truyện kể, sinh tồn, hành động (kiểu *30 Ngày Zombie*, *Lạc Rừng*, *Thành phố mất điện*), **ƯU TIÊN dùng `drawChar(PHIM(vai, o))`** thay cho `NGUOI(...)`:
- **Tỷ lệ dáng phim cao thanh mảnh:** đầu gọn (`r=92`), thân áo thẳng hẹp (bỏ thân bầu quả trứng), chân dài tự nhiên (`238 đv`), vai & hông liền mạch không lộ vệt đen cắt ngang, góc nhìn nghiêng 3/4 có mũ hoodie sau gáy và giày rõ hướng bước.
- **Tỷ lệ cảnh toàn điện ảnh (`wide shot`):** đặt nhân vật ở cỡ **`s: 0.44–0.56`** (chiếm 30–42% chiều cao khung) để mở rộng không gian sân trường, cầu thang dài, đàn zombie, rừng sâu — hạn chế nhồi bảng chữ kiểu slide thuyết trình.
- **11 tư thế hành động toàn thân (`tuThe:`):**
  - Cơ bản: `'dung'` · `'diBo'` · `'chay'` · `'noiChuyen'` · `'ngoi'` · `'vayTay'`
  - Hành động & sinh tồn mới:
    - `'namSan'` — nằm ngửa thẳng trên sàn (thêm `sup: true` để nằm úp sấp té ngã / zombie gục!)
    - `'ngoiCoGoi'` — ngồi bệt co 2 gối sát ngực (thêm `omDau: true` để ôm đầu hoảng loạn!)
    - `'quyGoi'` — quỳ 1 gối cúi người lục đồ / nhặt vật
    - `'theVo'` — tấn võ MMA chân trụ rộng (`don: 'thu' | 'dam' | 'da' | 'goi'`, `gangMMA: true` đeo găng đỏ)
    - `'zombie'` — khom lưng, đầu gục, tay vươn thẳng lết bước, mắt trắng dã
- **Tách Khuôn mặt + Tóc + Giọng thương hiệu (`vai.matToc`) khỏi Trang phục theo tập (`do:`):**
  - Giữ nguyên 100% mặt, tóc, kính, ria, nếp nhăn và giọng đọc VieNeu của `MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG` nhưng đổi nhanh trang phục ăn khớp bối cảnh:
  - `do:` `'macDinh'` (đồ gốc) · `'hoodie'` (tùy chỉnh `mauAo`, vd `'#6b3fa0'`) · `'tapVo'` · `'vayNu'` (váy + giày cao gót) · `'dauBep'` (tạp dề đầu bếp) · `'sinhTon'` (quai balo trekking) · `'zombie'` (áo rách tối màu).
- **Tương thích 100%** với `drawChar(...)`, `sayNguoi(...)`, `soat_tay.js` (K14) và `soat_mep.py` (KHÔNG sửa `vo/` hay `may/`).

```js
// 2) Chế độ PHIM HÀNH ĐỘNG / SINH TỒN (v2.3):
drawChar(PHIM(MINH,    { x: 520, y: 580, s: 0.50, t, facing: 1, do: 'hoodie', mauAo: '#6b3fa0', tuThe: 'theVo', don: 'da', gangMMA: true }));
drawChar(PHIM(LAN,     { x: 980, y: 580, s: 0.49, t, facing: 1, do: 'vayNu',  tuThe: 'chay', mouth: 'o', brows: 'worried' }));
drawChar(PHIM(ONG_HAI, { x: 820, y: 580, s: 0.50, t, facing: -1, do: 'dauBep', tuThe: 'noiChuyen', mouth: 'smile' }));
```

---

## ⚠ 4. Kho 34 Sound Effects mở rộng & Trộn chuẩn −18 LUFS (`nang-cap/sfx_nang_cao.py`)

Dùng `nang-cap/sfx_nang_cao.py` thay cho gọi trực tiếp `tieng/may/tieng_code.py` (tương thích 100% với **22 công thức gốc** + vá sẵn lỗi thiếu trường `ta` + thêm **12 công thức SFX đời thường / sinh tồn / hành động**):

`coi_bao_dong` · `loa_thong_bao` · `dam_manh` · `cao_cua` · `tim_dap` · `chuong_dien_thoai` · `tut_mat_song` · `khoa_cua` · `voi_nuoc_kho` · `xe_ve_chai` · `cho_bep` · `buoc_chay`

```bash
python -I nang-cap/sfx_nang_cao.py kieu
python -I nang-cap/sfx_nang_cao.py tao  _lam/<tên>
python -I nang-cap/sfx_nang_cao.py tron _lam/<tên> --lop code --ra _lam/<tên>/audio/tron.wav --nhac _lam/<tên>/out/nhac-nen.wav
```

---

## Bản đồ tài liệu & Luật cứng

| Tờ | Nội dung |
|---|---|
| `CLAUDE.md` | 6 bước, cách nói chuyện, 7 luật cứng |
| `dung/SACH-KIEU.md` | sách kiểu 15 luật kiểm (ghi đè: không dùng thẻ đen, dùng tay chân 2 đốt mềm & đa giọng) |
| `vo/HAM.md` | mọi hàm vẽ nền, đồ vật, chữ, máy quay, bản đồ |
| `nhan-dang/BO-NHAN-VAT-KENH.md` | **v2.1 (ĐÃ CHỐT):** hồ sơ 5 nhân vật thương hiệu kênh (hình + giọng cố định) & quy tắc giữ đồng nhất |
| `nhan-dang/vai-mat-dien.js` | **v2.1 (ĐÃ CHỐT):** mã nguồn 5 nhân vật thương hiệu (`MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG`), bảng da `DA_VIET`, `tocKhaBanh`, `tocTreTrau` & 5 đạo cụ |
| `nhan-dang/LUAT-NHAN-DANG.md` | luật vẽ người thật + BƯỚC 0 tra ảnh (`tim_anh.py`) + 7 cái bẫy |
| `nhan-dang/toc-vn.js` | **v2.0:** 12 kiểu tóc hiện đại VN + 6 vai mẫu phụ (`VN_NAM_TRE`, `VN_NU_TRE`, `VN_VE_CHAI`, `VN_ONG`, `VN_BA`, `VN_CONG_SO`) |
| `nhan-dang/chan-tay.js` | **v2.2:** tay chân dày 2 đốt khớp khuỷu–gối mềm mại + 7 `tuThe` động + 6 dáng bàn tay sắc nét sạch viền đen (chế độ thuyết trình) |
| `nhan-dang/phim-que.js` | **v2.3 (MỚI):** chế độ **PHIM HÀNH ĐỘNG & SINH TỒN** (`PHIM(vai, o)`): dáng cao thanh mảnh, chân dài, góc 3/4, 11 tư thế toàn thân (`namSan`, `ngoiCoGoi`, `quyGoi`, `theVo`, `zombie`...), tách `matToc` thương hiệu khỏi 7 bộ trang phục tập |
| `nang-cap/chuyen-canh.js` | **v2.0:** `theDiaDiem`, `chuyenCanhMo`, `chuHieuUng`, `quangSang` (thay thẻ đen) |
| `nang-cap/sfx_nang_cao.py` | **v2.0:** 34 SFX (22 gốc + 12 mới) + trộn −18 LUFS |

**Luật cứng giữ nguyên:**
1. Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/`, mã vẽ `thumbnail/may/`. Mọi nâng cấp của kênh đặt ở `giong-vieneu/`, `nhan-dang/`, `nang-cap/`, `SKILL.md`; mỗi video đặt trong `_lam/<tên>/`.
2. Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa (`banDo(t, { vung: 'viet-nam' })`).
3. Số liệu thật (với đề tài liệu/tài chính), chữ Việt đủ dấu (`KIEU.ngonNgu = 'vi'`), soát bằng `soat_chu_hinh.py` + `soat_tay.js`.
4. **Mới (v2.3):** Không dùng `Giọng Thầy` · Không dùng màn hình đen chữ trắng chuyển cảnh · 5 nhân vật chính luôn giữ đồng nhất khuôn mặt/tóc (`vai-mat-dien.js` `matToc`) & giọng đọc (`doc_giong.py`) · Dùng **`PHIM()`** (dáng cao thanh mảnh, `s: 0.44–0.56`, 11 tư thế toàn thân, đổi đồ theo bối cảnh) cho phim sinh tồn/hành động và `NGUOI()` cho thuyết trình · Video luôn có phân vai giọng thật + SFX gắn hành động qua `sfx_nang_cao.py`.

## Lớp riêng của kênh (giữ lại khi nâng cấp bộ gốc)

`SKILL.md`, `.agents/skills/rx-style-que-chuyen-tien/`, `giong-vieneu/`, `nhan-dang/`, `nang-cap/` và `_lam/` là lớp riêng, **không thuộc bộ gốc**. Khi tải bản style mới, chép các thư mục/tệp này sang.
