---
name: rx-style-que-chuyen-tien
description: Dựng VIDEO HOẠT HÌNH NGƯỜI QUE KỂ CHUYỆN TIỀN (lịch sử tiền tệ, bong bóng tài chính, vỡ nợ, lừa đảo, kinh tế) ngang 16:9 1920x1080 30fps, 100% bằng code — hình vẽ bằng Canvas/JS, nhạc + tiếng động sinh bằng Python, giọng đọc tiếng Việt bằng VieNeu-TTS chạy trên máy (giọng Thầy), dựng khung bằng Playwright + FFmpeg, kèm 3 ảnh bìa (thumbnail) + 3 tiêu đề. Nhân vật người thật có tên được vẽ CÓ NÉT GIỐNG (tóc, nếp nhăn, kính, đồ đặc trưng) và có chân tay dày (ống áo + bàn tay, ống quần + giày) qua lớp nhan-dang. Dùng khi người dùng gõ "bắt đầu", "làm tiếp", /rx-style-que-chuyen-tien, hoặc muốn làm video kể chuyện tiền kiểu người que, video giải thích lịch sử tài chính bằng hoạt hình que.
---

# Style "Hoạt hình que kể chuyện tiền" (bộ RX v1.6.10)

Bộ tự chứa. **Gốc kho = thư mục chứa tệp này**: `.claude/skills/rx-style-que-chuyen-tien/`.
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

## ⚠ Nhân vật: vẽ CÓ NÉT GIỐNG + chân tay dày — ghi đè luật 5.8.1 của sách kiểu

Kênh này **không dùng** luật "không vẽ giống mặt" (`dung/SACH-KIEU.md` 5.8.1). Mỗi người thật có tên
phải có **tạo hình riêng**: ít nhất 3 dấu nhận ra + nét mặt theo tuổi. Mọi luật khác của sách giữ nguyên.

Đọc **`nhan-dang/LUAT-NHAN-DANG.md`** trước khi vẽ người thật đầu tiên (7 luật N1–N7, giới hạn
không vượt, 4 cái bẫy kỹ thuật, danh sách kiểm).

```html
<!-- thêm vào _lam/<tên>/dung/index.html, NGAY SAU dòng nạp vo/kieu.js -->
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/vai-that.js"></script>
```

```js
// NGUOI(...) thay cho P(...) — cú pháp tư thế y như cũ, chỉ đổi tên hàm
drawChar(NGUOI(JENSEN, { x: 640, y: 690, s: 1.0, facing: -1, look: -0.2, mouth: 'line',
  arms: [{ from: SH_L, a: 112, L: 186, b: -0.18 }, { from: SH_R, a: -26, L: 190, b: 0.22, ban: 'xoe' }] }));
```

- `nhan-dang/net-mat.js` — thư viện nét: tóc (`tocVuotNguoc`, `tocBuXu`, `duoiNgua`), nét mặt
  (`nhanTran`, `ranhMuiMa`, `chanChim`, `tuiMat`, `mayRam`, `hamVuong`, `camChe`), râu
  (`rauQuaiNon`, `rauCam`), kính (`kinhDay`), đồ (`aoKhoacDa`, `coLo`, `theDeoCo`). Gộp bằng `ND(...)`.
- `nhan-dang/chan-tay.js` — **chân tay dày**: ống áo thon + bàn tay (`buong` `nam` `xoe` `chi`),
  ống quần + giày, thay tay que 1 nét của bộ. Dùng qua **`NGUOI(vai, o)` thay cho `P(vai, o)`**;
  mọi tham số tư thế cũ (`from` `a` `L` `b` `to` `c1/c2` `hold` `que` `walk`) giữ nguyên.
  Thêm `ban:` cho mỗi tay, `quan` / `giay` / `bo` (măng sét) cho nhân vật.
- `nhan-dang/vai-that.js` — sổ vai dùng lại cho mọi video. Thêm người mới: chép khuôn mẫu cuối tệp.
- **Không sửa `vo/`** — mọi nét gắn qua hook `after` có sẵn của `drawChar`.
- **Hai bẫy hay dính:**
  1. Vai có tóc tự vẽ phải đặt thêm `hair` + `hairHi` đúng màu, nếu không cảnh quay lưng ra tóc đen
     (bộ gốc bỏ qua `hairStyle: 'none'` khi `back: true`).
  2. Dùng tay dày thì **phải đi qua `NGUOI()`**, đừng tự đặt `arms: []`: máy soát `soat_tay.js` bọc
     hàm `nvArm` để đo tay (luật cứng K14), không đi qua nó là máy báo sạch dù tay dài quá.
     Soát xong phải thấy dòng "lượt vẽ tay" > 0.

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
| `nhan-dang/LUAT-NHAN-DANG.md` | **lớp riêng:** luật vẽ người thật có nét giống (ghi đè 5.8.1) + bảng nét + chân tay dày |
| `_lam/thu-nhan-vat/` | **lớp riêng:** tờ thử 6 khung của lớp nhận dạng (cũ/mới, quay lưng, ngồi, đi) |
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
