# BẢNG TIẾNG MẪU — cách viết `bang-tieng.json`

> Mẫu chung [bang-tieng.mau.json](bang-tieng.mau.json): đoạn 60 giây móc → bùm cuối móc → thẻ chương → kể → kết, mốc theo `vo\vi-du-day-du\canh.json`. Chép thành `<du-an>\tieng\bang-tieng.json`, đổi theo cảnh của bạn. Cách chạy + luật đếm: [CONG-THUC-TIENG.md](../CONG-THUC-TIENG.md) mục 7.

- **Mỗi tiếng 1 dòng** trong `"tieng"`: `ten` (tên tệp) · `luc` (lúc nào) · `kieu` (công thức code, xem `python -I tieng/may/tieng_code.py kieu`) · `kg` (không gian cho đuôi vang: `kho` · `phong` · `vp` · `sanh` · `cua_hang` · `ngoai` · `rong`) · `muc` (dB so với giọng: thường −18 · nền nơi chốn −22…−24 · bộp −14 · bùm −8) · `dai` (giây) · `ta` (lời tả **tiếng Anh** cho tầng ElevenLabs) · `hanh_dong` + `vi_sao` (cho bảng tiến độ). Dòng chỉ có khoá bắt đầu bằng `_` (vd `"_phan"`) là ghi chú, máy bỏ qua.
- **`luc`** = mốc trong `out\shots.json`: `"S04"` đầu cảnh S04 · `"S04.dap"` mốc phụ `dap` của cảnh S04 · thêm `"+0.1"` / `"-0.2"` để dời giây · hoặc ghi thẳng số giây `12.5`. Sửa bảng cảnh thì tiếng đi theo.
- **Mốc phụ `ev`** khai trong `canh.json` của cảnh: `"ev": {"dap": 10.9}`, đơn vị là **giây cả video** (không tính từ đầu cảnh), đặt đúng khung vật chạm / hiện. `shots_json.py` chép nguyên sang `out\shots.json`; máy tiếng (`S04.dap`) và máy nhạc (BAN-NHAC mục 3.4) đọc cùng mốc. Thiếu mốc thì máy báo `cảnh S04 không có mốc "dap"`.
- **Đếm trước khi làm:** ≤ 15 tiếng / phút · vật mới thấy được → có tiếng · không tiếng cho chữ hiện, nhãn, số chạy, thẻ đen, cú cắt · bùm 1 lần ở thẻ chương sau câu chốt móc · bộp 1–2 lần / phút cho đồ hiện · đoạn kết để nhạc kết làm việc.

---

Last updated: 2026-12-12 by em con (v1.2 tiếng động + nhạc) via Claude Code — tạo bảng mẫu chung
