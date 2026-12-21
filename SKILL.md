---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN (lịch sử tiền tệ, kinh tế, đời thường, sinh tồn, truyện kể) ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + 34 tiếng động SFX sinh bằng Python, giọng đọc đa nhân vật nam/nữ/ông/bà tiếng Việt bằng VieNeu-TTS chạy trên máy (mặc định Hải Đăng — BỎ Giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa + 3 tiêu đề. Nhân vật có nét nhận dạng riêng, bộ tóc hiện đại người Việt Nam (nam/nữ/cô bán ve chai/ông/bà), tay chân dày 2 đốt khớp khuỷu-gối cử động mềm mại, KHÔNG dùng thẻ đen chuyển cảnh mà lồng trực tiếp vào cảnh mới. Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video hoạt hình que kể chuyện.
---

# Style "Hoạt hình que kể chuyện" (bộ RX v1.6.10 · Lớp kênh nâng cấp v2.0)

Bộ tự chứa. **Gốc kho = thư mục chứa tệp này**: `.claude/skills/rx-style-que-chuyen-tien/`.
Mọi đường dẫn trong bộ tính từ gốc kho; mọi lệnh chạy từ gốc kho (trừ khi tờ hướng dẫn nói khác).
Python luôn chạy với `python -I`.

## Bắt đầu

Đọc `CLAUDE.md` ở gốc kho **trước tiên** rồi đi theo đúng 6 bước trong đó (kèm 5 ghi đè nâng cấp v2.0 bên dưới):

| Bước | Ra cái gì |
|---|---|
| 1 · Kiểm máy | Node 20+, Python 3.10+, FFmpeg, numpy/scipy/pillow, Playwright + Chromium |
| 2 · Chủ đề | 1 đề đã chốt + ngôn ngữ video |
| 3 · Lời | `_lam/<tên>/loi.md` (có thẻ `[thoại: <vai>]` để tự chia giọng nam/nữ/ông/bà; **không dùng `[thẻ]` màn đen**) |
| 4 · Giọng | `audio/voice.wav` + `lines-timed.json` + `words.json` — **dùng VieNeu-TTS đa giọng trên máy, BỎ `Giọng Thầy`, KHÔNG dùng GenMax** |
| 5 · Dựng | `_lam/<tên>/out/video.mp4` (kèm nhạc + 34 SFX nâng cao qua `nang-cap/sfx_nang_cao.py`) |
| 6 · Bìa + tiêu đề | 3 ảnh bìa + 3 tiêu đề trong `_lam/<tên>/bia/` |

Đang làm dở → đọc `_lam/*/TIEN-DO.md` mới nhất trước, hỏi "làm tiếp nhé?", đi tiếp từ đúng chỗ đó.

---

## ⚠ 1. Giọng đọc v2.0: BỎ `Giọng Thầy` · ĐA GIỌNG Nam/Nữ/Ông/Bà/Loa (ghi đè bước 4)

- **BỎ HOÀN TOÀN `Giọng Thầy`.** Lệnh `doc_giong.py` tự chặn nếu truyền `Giọng Thầy`.
- **Giọng kể chuyện mặc định:** **`Hải Đăng`** (Nam · Bắc · tự nhiên, nhịp gọn).
- **Tự động đổi giọng theo nhân vật `[thoại: <vai>]`** trong `loi.md` (không cần đọc 1 giọng cho mọi vai như trước):

| Vai trong `[thoại: ...]` | Giọng VieNeu v3turbo mặc định | Ghi chú |
|---|---|---|
| Người kể (`ke`) | **`Hải Đăng`** | Nam · Bắc · tự nhiên |
| Nam trẻ (`nam`, `nam_tre`, `huy`, `thanh_nien`) | **`Xuân Vĩnh`** / `Quốc Tuấn` | Nam trẻ tự nhiên |
| Nam trung niên / thầy / sếp (`thay`, `chu`, `sep`) | **`Thiện Minh`** / `Thanh Bình` | Nam trầm kể chuyện |
| Ông / người lớn tuổi (`ong`, `cu_ong`) | **`Thiền Tâm Đức`** | Nam lớn tuổi trầm |
| Nữ trẻ / cô gái (`nu`, `nu_tre`, `co_gai`, `mai_anh`) | **`Ngọc Huyền`** / `Quỳnh Anh` | Nữ trẻ tự nhiên |
| Mẹ / cô bán hàng / cô ve chai (`me`, `co`, `co_ve_chai`) | **`Ngọc Linh`** / `Trúc Ly` | Nữ trung niên đằm |
| Bà / nữ lớn tuổi (`ba`, `cu_ba`) | **`Đoan Trang`** | Nữ lớn tuổi |
| Loa phát thanh / tin tức (`loa`, `thong_bao`) | **`Minh Đức`** + lọc band-pass | Tự lọc âm nghe như loa thật |

Tuỳ biến riêng từng dự án: tạo `_lam/<tên>/audio/phan-vai.json` (vd `{"ke": "Hải Đăng", "huy": "Xuân Vĩnh", "co_ve_chai": "Ngọc Linh"}`).

```bash
python -I giong-vieneu/doc_giong.py _lam/<tên> --thu     # xem phân vai từng câu + ước thời lượng
python -I giong-vieneu/doc_giong.py _lam/<tên>           # đọc đa giọng → voice.wav + tự sinh lines-timed.json + words.json
```
- **Miễn phí, chạy trên máy, không cần API key.** Đọc lại 1 câu: `--cau 7`.
- **Tự sinh luôn `lines-timed.json` và `words.json`** từ năng lượng wav từng câu + `moc-cau.json`, không bắt buộc phải chạy `moc_chu.py` (Whisper) nếu máy chạy offline.

---

## ⚠ 2. CẤM TUYỆT ĐỐI thẻ đen chuyển cảnh (`blackCard` / `theChuong` màn hình đen)

- **KHÔNG BAO GIỜ** cắt ra màn hình đen chữ trắng để chuyển chương, báo mốc ngày hay nhấn ý (bỏ hoàn toàn `blackCard` và `theChuong` kiểu màn đen của bộ cũ).
- **Lồng ghép trực tiếp vào bối cảnh mới** bằng bộ hàm trong **`nang-cap/chuyen-canh.js`**:
  - `theDiaDiem(t, 'NGÀY 4 · MÁY BÁN HÀNG TỰ ĐỘNG', 'Sảnh tầng 1 · Thư viện')` — dải thẻ trượt êm ở góc trên/dưới trái ngay trên cảnh thật.
  - `chuyenCanhMo(t, 0.16)` — chuyển cảnh mờ nhẹ 0,16 s đầu cảnh mới (không ngắt đen).
  - `chuHieuUng('BỐP!', x, y, t, t0)` — chữ hiệu ứng truyện tranh bật nảy ngay tại vị trí hành động.
  - `quangSang(x, y, r, '240,210,130', 0.28)` — quầng sáng mềm cho đèn đường, đèn bàn, ánh nắng.
- Trong `doc_giong.py` v2.0, dòng `## ` trong `loi.md` chỉ chèn khe chuyển đoạn tự nhiên `0,55 s` (không chèn 1,9 s trống cho thẻ đen).

---

## ⚠ 3. Nhân vật v2.0: Tóc hiện đại Việt Nam + Tay chân 2 đốt mềm mại

Nạp đủ 4 tệp lớp nhận dạng & hiệu ứng ngay sau `vo/kieu.js` trong `_lam/<tên>/dung/index.html`:

```html
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/toc-vn.js"></script>
<script src="../../../nhan-dang/vai-that.js"></script>
<script src="../../../nang-cap/chuyen-canh.js"></script>
```

### A. Bộ kiểu tóc hiện đại & đời thường người Việt (`nhan-dang/toc-vn.js`)
- **Nam hiện đại:** `tocUndercut` · `tocSidePart` (7/3) · `tocLayerNam` · `tocDauDinh`
- **Nữ hiện đại:** `tocBobNu` · `tocMaiBayDai` (tóc dài mái bay) · `tocBuiCao` (búi củ tỏi + kẹp) · `tocBuocThap`
- **Đời thường / Lao động:** `tocKhanQuang` (khăn rằn/vải buộc đầu cô bán ve chai, cô bán hàng) · `tocNonLaHienDai` (nón lá có quai lụa)
- **Ông / Bà:** `tocOngGia` (tóc bạc muối tiêu thưa thái dương) · `tocBaGiaBui` (bạc rẽ ngôi giữa, búi tròn có trâm cài)
- **6 khuôn vai dựng sẵn:** `VN_NAM_TRE` · `VN_NU_TRE` · `VN_CONG_SO` · `VN_VE_CHAI` · `VN_ONG` · `VN_BA` (đều đã có sẵn `hair`/`hairHi` chuẩn cho cảnh quay lưng).

### B. Tay chân dày 2 đốt khớp khuỷu – gối cử động mềm mại (`nhan-dang/chan-tay.js` v2.0)
- Mọi nhân vật gọi qua **`NGUOI(vai, { x, y, s, t, tuThe, ... })`** (giải IK 2 đốt khớp khuỷu tay & khớp đầu gối, có nhịp thở, nhún thân khi đi/chạy, xoay mũi giày theo pha bước và độ trễ cổ tay *follow-through*).
- **Luôn truyền `t`** để nhân vật cử động sống động thay vì đứng đơ.
- **7 tư thế diễn xuất mềm dựng sẵn qua `tuThe`:**
  - `'noiChuyen'` (tay cử chỉ luân phiên tự nhiên theo lời nói)
  - `'diBo'` (đi bộ gập gối 2 đốt + vung tay đối xứng)
  - `'chay'` (người đổ nghiêng, gối gập cao, tay vung gấp)
  - `'dam'` (thủ → rút vai → tung cú đấm 2 đốt tại `tDam` → thu tay)
  - `'cuiNhat'` / `'dayXe'` (gập tay đẩy xe / cầm vật có độ nhún)
  - `'ngoi'` (ngồi gập gối 90° tự nhiên)
  - `'vayTay'` (vẫy tay mềm xoay quanh khớp khuỷu)
- Vẫn giữ nguyên tương thích ngược với `arms: [...]` cũ và vẫn đi qua `nvArm()` để `soat_tay.js` (K14) đo chuẩn.

```js
drawChar(NGUOI(VN_NAM_TRE, { x: 460, y: 690, s: 0.94, t, facing: 1, look: 0.45, tuThe: 'noiChuyen', mouth: lip('001', 'smile') }));
```

---

## ⚠ 4. Kho Sound Effects mở rộng & Trộn chuẩn (`nang-cap/sfx_nang_cao.py`)

Dùng `nang-cap/sfx_nang_cao.py` thay cho gọi trực tiếp `tieng/may/tieng_code.py` (tương thích 100% với 22 công thức gốc + vá sẵn lỗi thiếu trường `ta` + thêm **12 công thức SFX truyện kể / đời thường / hành động**):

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
| `nhan-dang/LUAT-NHAN-DANG.md` | luật vẽ người thật + BƯỚC 0 tra ảnh (`tim_anh.py`) + 7 cái bẫy |
| `nhan-dang/toc-vn.js` | **v2.0:** 12 kiểu tóc hiện đại VN + 6 vai mẫu (`VN_NAM_TRE`, `VN_NU_TRE`, `VN_VE_CHAI`, `VN_ONG`, `VN_BA`, `VN_CONG_SO`) |
| `nhan-dang/chan-tay.js` | **v2.0:** tay chân dày 2 đốt khớp khuỷu–gối mềm mại + 7 `tuThe` động |
| `nang-cap/chuyen-canh.js` | **v2.0:** `theDiaDiem`, `chuyenCanhMo`, `chuHieuUng`, `quangSang` (thay thẻ đen) |
| `nang-cap/sfx_nang_cao.py` | **v2.0:** 34 SFX (22 gốc + 12 mới) + trộn −18 LUFS |

**Luật cứng giữ nguyên:**
1. Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/`, mã vẽ `thumbnail/may/`. Mọi nâng cấp của kênh đặt ở `giong-vieneu/`, `nhan-dang/`, `nang-cap/`, `SKILL.md`; mỗi video đặt trong `_lam/<tên>/`.
2. Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa (`banDo(t, { vung: 'viet-nam' })`).
3. Số liệu thật (với đề tài liệu/tài chính), chữ Việt đủ dấu (`KIEU.ngonNgu = 'vi'`), soát bằng `soat_chu_hinh.py` + `soat_tay.js`.
4. **Mới (v2.0):** Không dùng `Giọng Thầy` · Không dùng màn hình đen chữ trắng chuyển cảnh · Nhân vật chính luôn truyền `t` qua `NGUOI()` để cử động 2 đốt mềm mại · Video có thoại nam/nữ phải phân vai giọng thật + có SFX gắn hành động.

## Lớp riêng của kênh (giữ lại khi nâng cấp bộ gốc)

`SKILL.md`, `giong-vieneu/`, `nhan-dang/`, `nang-cap/` và `_lam/` là lớp riêng, **không thuộc bộ gốc**. Khi tải bản style mới, chép năm thư mục/tệp này sang.
