---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN TIỀN / SINH TỒN ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + tiếng động sinh bằng Python, giọng đọc tiếng Việt bằng VieNeu-TTS chạy trên máy (giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa (thumbnail) + 3 tiêu đề. Tích hợp sẵn BỘ 5 NHÂN VẬT THƯƠNG HIỆU KÊNH đã chốt (MINH, LAN, ONG_HAI, LINH, HUNG trong nhan-dang/vai-mat-dien.js) có tạo hình Việt hiện đại, chân tay dày tự nhiên và bàn tay sắc nét qua lớp nhan-dang để giữ đồng nhất xuyên suốt mọi video YouTube. Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video hoạt hình que theo thương hiệu kênh.
---

# Style "Hoạt hình que kể chuyện tiền" (bộ RX v1.6.10)

Bộ tự chứa. **Gốc kho = thư mục gốc dự án chứa `vo/`, `may/`, `nhan-dang/`, `giong-vieneu/`, `_lam/`** (cùng nơi đặt `SKILL.md` gốc và `CLAUDE.md`; liên kết `.agents/skills/rx-style-que-chuyen-tien/SKILL.md` trỏ về đó).
Mọi đường dẫn trong bộ tính từ gốc kho; mọi lệnh chạy từ gốc kho (trừ khi tờ hướng dẫn nói khác).
Python luôn chạy với `python -I`.

## Bắt đầu

Đọc `CLAUDE.md` ở gốc kho **trước tiên** rồi đi theo đúng 6 bước trong đó:

| Bước | Ra cái gì |
|---|---|
| 1 · Kiểm máy | Node 20+, Python 3.10+, FFmpeg, numpy/scipy/pillow/faster-whisper, Playwright + Chromium; dựng thử 2,5 giây |
| 2 · Chủ đề | 1 đề đã chốt + ngôn ngữ video |
| 3 · Lời | `_lam/<tên>/loi.md` |
| 4 · Giọng | `audio/voice.wav` + giờ từng chữ — **dùng VieNeu-TTS trên máy, KHÔNG dùng GenMax** (xem mục dưới) |
| 5 · Dựng | `_lam/<tên>/out/video.mp4` |
| 6 · Bìa + tiêu đề | 3 ảnh bìa + 3 tiêu đề trong `_lam/<tên>/bia/` |

Đang làm dở → đọc `_lam/*/TIEN-DO.md` mới nhất trước, hỏi "làm tiếp nhé?", đi tiếp từ đúng chỗ đó.
**Không đọc giọng lại** khi `audio/voice.wav` đã có (tốn credit lần nữa).

## ⚠ Giọng đọc: VieNeu-TTS giọng Thầy — ghi đè bước 4 của `CLAUDE.md`

Kênh này **không dùng GenMax**. Bỏ qua mọi đoạn trong `CLAUDE.md` và `may/HUONG-DAN.md` nói về
GenMax, API key, `.env`, credit và `may/cong-cu/giong.py`. Thay bằng:

```
python -I giong-vieneu/doc_giong.py _lam/<tên> --thu     # xem số câu + ước thời lượng (không đọc)
python -I giong-vieneu/doc_giong.py _lam/<tên>           # đọc thật → audio/voice.wav
python -I may/cong-cu/moc_chu.py _lam/<tên> --ngon-ngu vi   # bước sau giữ nguyên
```

- Giọng mặc định: **`Giọng Thầy`** (preset VieNeu v3 Turbo). Đổi giọng: `--giong "Thiện Minh"`.
  Xem danh sách: `python -I -X utf8 -c "from vieneu import Vieneu; [print(t) for t in Vieneu('v3turbo').list_preset_voices()]"`
- **Miễn phí, chạy trên máy, không gọi mạng, không cần API key.** Không bao giờ hỏi người dùng về credit.
- Đọc **từng câu một** rồi ghép, nên đọc lại một câu là `--cau 7` (vài giây, không đụng câu khác) —
  thay cho `giong.py --doc-lai`. Tệp từng câu giữ ở `audio/giong-vieneu/cau-NNN.wav`; chạy lại chỉ đọc câu còn thiếu.
- Mốc đầu/cuối chính xác của từng câu nằm ở `audio/giong-vieneu/moc-cau.json` (do máy biết chỗ ghép),
  dùng để cắt cảnh thay vì dò `silencedetect`.
- Thẻ chương `## Tên chương` vẫn tự chèn 1,9 s lặng trước câu mở chương, y như bộ gốc.
- Tốc độ thật trên máy này: ~1 giây giọng mỗi ~1,5 giây chạy (CPU). Video 60 giây ≈ 1,5–2 phút đọc.
- `giong-vieneu/model/` là thư mục model dựng bằng hardlink từ cache HuggingFace (không tốn thêm dung lượng).
  Đừng xoá; mất thì lệnh tự dựng lại.

## ⚠ Nhân vật: BỘ 5 NHÂN VẬT THƯƠNG HIỆU KÊNH (ĐÃ CHỐT) + chân tay dày tự nhiên

Kênh này **không dùng** luật "không vẽ giống mặt" (`dung/SACH-KIEU.md` 5.8.1) và **ưu tiên dùng cố định bộ 5 nhân vật thương hiệu đã chốt** để giữ đồng nhất hình ảnh xuyên suốt các video YouTube của kênh.

Đọc **`nhan-dang/BO-NHAN-VAT-KENH.md`** và **`nhan-dang/LUAT-NHAN-DANG.md`** trước khi dựng cảnh.

### 🔒 Bộ 5 nhân vật chính mặc định của kênh (`nhan-dang/vai-mat-dien.js`)

Khi người dùng gọi `/rx-style-que-chuyen-tien` để làm video YouTube cho kênh (đặc biệt series *"Thành phố mất điện 1 tháng"* hoặc các câu chuyện dùng dàn nhân vật chính), **BẮT BUỘC nạp và dùng đúng 5 vai đã chốt sau — KHÔNG tự vẽ lại hay đổi tóc/da/quần áo cố định của họ**:

| Mã vai | Nhân vật | Vai trò | Nhận diện cố định |
|---|---|---|---|
| `MINH` | **Trần Minh (28t)** | Nhân vật chính / Người dẫn dắt | Da trắng sáng · Tóc **Undercut** · Kính vuông · Jacket be + thun trắng + túi đeo chéo đen + sneaker trắng |
| `LAN` | **BS. Nguyễn Lan (34t)** | Bác sĩ cấp cứu / Y tế | Da trắng sáng · Tóc nữ **mái bay buộc đuôi ngựa** · Blouse trắng gọn + áo xanh mint + ống nghe mảnh |
| `ONG_HAI` | **Ông Hai (62t)** | Cựu kỹ sư điện / Kỹ thuật | Da vàng ngăm · Tóc bạc chải gọn + 3 nếp nhăn trán + kính tròn + ria bạc · Sơ mi xanh cài 2 bút + thắt lưng da |
| `LINH` | **Phạm Linh (21t)** | Shipper công nghệ / Trinh sát | Da trắng nhẹ · Tóc **Khá Bảnh** (mullet đầu moi, đuôi rủ sau lưng) · Khoác gió xanh phối trắng + jogger đen + sneaker trắng |
| `HUNG` | **Đỗ Hùng (43t)** | Chủ tiệm tạp hóa / Đối trọng | Da vàng sáng · Tóc **Side Part 7/3** · Râu cằm + hàm vuông + mày rậm · Áo polo xanh than viền cổ trắng + kaki nâu |

- Chỉ tạo vai mới cho **nhân vật phụ** hoặc **người thật có tên riêng** ngoài dàn 5 nhân vật chính (tái sử dụng bảng da `DA_VIET`, kiểu tóc Việt `tocUndercut`, `tocKhaBanh`, `tocTreTrau`, `tocSidePart`, `tocNuHienDai` và `chiDay: CHI_GON`).
- Ảnh mẫu chuẩn đối chiếu: `_lam/nhan-vat-mat-dien/out/xem/` (`f0030.png`, `f0090.png`, `f0150.png`, `f0210.png`, `f0275.png`, `f0335.png`).

```html
<!-- thêm vào _lam/<tên>/dung/index.html, NGAY SAU dòng nạp vo/kieu.js -->
<script>KIEU.ngonNgu = 'vi';</script>
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/vai-mat-dien.js"></script>
<!-- chỉ nạp thêm vai-that.js khi video có nhân vật người thật trong sổ đó -->
<!-- <script src="../../../nhan-dang/vai-that.js"></script> -->
```

```js
// NGUOI(...) thay cho P(...) — chân tay dày gọn, bàn tay sắc nét, mặc định TAY_TU_NHIEN
drawChar(NGUOI(MINH, { x: 400, y: 650, s: 0.85, facing: 1, look: 0.35, mouth: 'line',
  arms: [
    { from: SH_L, a: 98, L: 174, b: 0.09, ban: 'buong' },
    { from: SH_R, a: 16, L: 164, b: 0.24, ban: 'nam', hold: () => doDenPin(true) },
  ] }));
```

- `nhan-dang/net-mat.js` — thư viện nét cơ bản: tóc (`tocVuotNguoc`, `tocBuXu`, `duoiNgua`), nét mặt (`nhanTran`, `ranhMuiMa`, `chanChim`, `tuiMat`, `mayRam`, `hamVuong`, `camChe`), râu (`rauQuaiNon`, `rauCam`), kính (`kinhDay`), đồ (`aoKhoacDa`, `coLo`, `theDeoCo`). Gộp bằng `ND(...)`.
- `nhan-dang/chan-tay.js` — **chân tay dày tự nhiên**: ống áo thon đồng bộ nét viền + bàn tay sắc nét 6 dáng (`'buong'`, `'xoe'`, `'nam'`, `'chi'`, `'like'`, `'hi'`), tự lật chiều ngón cái đúng giải phẫu, ẩn nét que đen (`globalAlpha = 0`) mà vẫn giữ `soat_tay.js` đo đủ (luật K14). Khi cầm đồ (`ban: 'nam'`), bàn tay nắm đè trước cán đồ (dùng `holdTruoc: true` nếu muốn vật nằm trước lòng bàn tay như sổ tay).
- `nhan-dang/vai-mat-dien.js` — **sổ 5 nhân vật thương hiệu đã chốt** (`MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG`), bảng da `DA_VIET`, kiểu tóc Việt hiện đại, trang phục hiện đại và 5 đạo cụ (`doDenPin`, `doHopYTe`, `doCoLe`, `doBinhNuoc`, `doSoTay`).
- `nhan-dang/vai-that.js` — sổ vai người thật khác dùng lại khi làm đề người thật.
- **Không sửa `vo/`** — mọi nét gắn qua hook `after` có sẵn của `drawChar`.
- **Ba bẫy hay dính:**
  1. Vai có tóc tự vẽ phải đặt thêm `hair` + `hairHi` đúng màu, nếu không cảnh quay lưng ra tóc đen (`nv2` bỏ qua `hairStyle: 'none'` khi `back: true`).
  2. Dùng tay dày thì **phải đi qua `NGUOI()`**, đừng tự đặt `arms: []` (`soat_tay.js` phải báo "lượt vẽ tay" > 0). Riêng `dang: 'ngoiGuc'` dùng `P(VAI, { ..., dang: 'ngoiGuc', guc: 0 })`.
  3. Độ cong cánh tay `b` để **không bị cong ngược**: tay buông trái (`SH_L`) dùng `b` dương (`+0.08..+0.12`), tay buông phải (`SH_R`) dùng `b` âm (`-0.08..-0.12`); tay phải vươn sang phải dùng `b` dương (`+0.18..+0.26`), tay trái vươn sang trái dùng `b` âm (`-0.18..-0.26`).

## Bản đồ tài liệu

| Tờ | Nội dung |
|---|---|
| `CLAUDE.md` | 6 bước, cách nói chuyện, 7 luật cứng — đọc đầu tiên |
| `README.md` | tổng quan kho, phiên bản, phần dành cho người làm bộ |
| `dung/SACH-KIEU.md` | sách kiểu: 15 luật kiểm, nhịp, máy quay, nhân vật, nền, màu, chữ, kịch bản, tiếng, thumbnail |
| `dung/CHI-MUC-KHUNG.md` | loại cảnh → khung tham chiếu (dùng khi không có tư liệu kênh mẫu) |
| `dung/NANG-SAU.md`, `dung/X-VI-Y.md` | ghi chú nâng cao, vì sao chọn X thay Y |
| `may/HUONG-DAN.md` | dựng 1 video từ thư mục trống, kèm lệnh từng bước |
| `vo/HAM.md` | mọi hàm vẽ sẵn (nhân vật, nền, đồ vật, chữ, máy quay, bản đồ) |
| `vo/nhan-vat/HUONG-DAN.md` | con rối người que chi tiết |
| `tieng/CONG-THUC-TIENG.md` | công thức nhạc + tiếng động, bảng mức trộn, cách đo |
| `thumbnail/LUAT-THUMB.md` | 12 luật bìa + 3 bìa mẫu |
| `nhan-dang/BO-NHAN-VAT-KENH.md` | **lớp riêng (ĐÃ CHỐT):** hồ sơ 5 nhân vật thương hiệu kênh (`MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG`) + quy ước giữ đồng nhất |
| `nhan-dang/LUAT-NHAN-DANG.md` | **lớp riêng:** luật vẽ người thật có nét giống (ghi đè 5.8.1) + bảng nét + chân tay dày |
| `_lam/nhan-vat-mat-dien/` | **lớp riêng:** bộ 6 khung ảnh đối chiếu chuẩn của 5 nhân vật thương hiệu kênh |
| `vo/vi-du-day-du/` | ví dụ đầy đủ 21 cảnh (đoạn 60 giây) chạy được trên bộ này |

## Luật cứng (đọc bản đầy đủ trong `CLAUDE.md`, mục "Luật cứng")

1. Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/`, mã vẽ của `thumbnail/may/`. Mọi thứ của video nằm trong `_lam/<tên>/` (chép khung từ `may/mau-du-an/`). Nét riêng của kênh để ở `nhan-dang/`, gắn qua hook `after`.
2. Video tiếng Việt dùng **giọng Việt** — ở kênh này là VieNeu `Giọng Thầy`; chữ trên màn dùng phông đủ dấu, soát bằng `soat_chu_hinh.py`.
3. Bản đồ Việt Nam phải đủ Hoàng Sa + Trường Sa — chỉ dùng `banDo(t, { vung: 'viet-nam' })`.
4. Số liệu thật, có nguồn, không bịa.
5. Không chép kênh mẫu (đề, câu, tiêu đề, bìa, linh vật, logo).
6. Không cần API key (giọng chạy trên máy). Nếu tờ nào trong bộ đòi key GenMax thì tờ đó đã lỗi thời — xem mục giọng ở trên.
7. Chỉ làm trong thư mục style, không dò thư mục khác trên máy.

## Lớp riêng của kênh (giữ lại khi nâng cấp bộ)

`SKILL.md`, `giong-vieneu/`, `nhan-dang/` và `_lam/` là lớp riêng, **không thuộc bộ gốc**. Khi tải bản
style mới về thư mục mới, chép bốn thứ này sang, đừng chép đè ngược lại.
