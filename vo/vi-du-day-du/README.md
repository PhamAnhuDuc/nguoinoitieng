# VÍ DỤ ĐẦY ĐỦ · đoạn 60 giây "The $50 Million Mistake That Killed Blockbuster" (21 cảnh)

Đã qua: giám khảo 8/10, chủ kênh duyệt. Chạy trên bộ v1.3 (lớp máy `may\` + lớp vỏ `vo\`). Dùng để xem cách viết một dự án hoàn chỉnh.

| Tệp | Là gì |
|---|---|
| `loi.md` | Lời (1 dòng = 1 câu, `## The Late Fee` = thẻ chương, `[thẻ] …` = câu lên thẻ đen S05, `[thoại: founder] …` = nhân vật nói) |
| `canh.json` | Tờ cảnh: mốc cắt, khung kênh mẫu từng cảnh (`mau`, `so`), câu nhân vật nói (`noi`), mốc phụ cho tiếng động (`ev`, giây cả video), hàng ảnh đặt cạnh |
| `dung\shots-a.js`, `shots-b.js`, `shots-c.js` | 21 cảnh, chia 3 nhóm (3 người dựng song song, tiền tố tên riêng `a_`, `b_`, `C_`) |
| `dung\timeline.js` | Dòng thời gian + `VIG_DEM` (tối góc cảnh đêm) |
| `dung\giong.js` | Độ to giọng cho khớp miệng (đã sinh sẵn từ giọng của ví dụ) |
| `dung\index.html` | Trang dựng: máy + vỏ + đồ riêng đề (`vo\vi-du-de\blockbuster.js`) + các cảnh |
| `dung\BRIEF-EM-CON.md` | Brief mẫu chia cảnh cho người dựng song song |
| `nhac\ban-nhac.json` | Bảng nhạc đã dùng (định dạng: `may\cong-cu\nhac\BAN-NHAC.md`) |

Xem hình (chạy từ thư mục gốc kho):
```
cd vo/vi-du-day-du/dung
HTML=index.html node ../../../may/render.js preview 0,192,660,1320,1758 ../xem
HTML=index.html node ../../../may/render.js video ../out/hinh.mp4
```
**Giọng, nhạc, video, ảnh, khung kênh mẫu không đi theo kho.** Xuất được hình đầy đủ ngay; muốn có tiếng thì tự đọc giọng cho `loi.md` (bước 2–3 trong `may\HUONG-DAN.md`) và soạn nhạc từ `nhac\ban-nhac.json`. `khung_mau.py` / `do_bao_hoa.py` / `dat_canh.py` dùng khoá `khung_kenh_mau` để so khung kênh mẫu; để trống thì vẫn chạy, chỉ bỏ qua phần so khung.

Ghi chú: cảnh S01 vẽ gần như nguyên bố cục một khung kênh mẫu → chỉ dùng cho bản thử, **không dùng ở bản công khai** (sách 16.3).

Last updated: 2026-12-12 by thợ dựng L-25 via Claude Code — tạo khi đưa ví dụ ra ngoài thư mục dự án (bộ v1.1) · v1.2: `loi.md` có `[thẻ]`, `[thoại: …]`, `canh.json` có 6 mốc `ev`
