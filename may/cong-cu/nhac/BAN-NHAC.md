# MÁY SOẠN NHẠC BẰNG CODE — cách chạy + định dạng bảng nhạc

> Lớp máy của kho kiểu video (`may\cong-cu\nhac\`). Dùng chung cho mọi kiểu, không mang nhạc hiệu / giai điệu của kênh nào.
> Luật nhạc của kiểu kênh mẫu: `tieng\CONG-THUC-TIENG.md` (T1 nhạc dày liền · T2 bùm cuối móc · T3 đổi bài ở mốc chuyện · T6 im hiếm · T8 câu trích → rút → kết).

## 1. Chạy

| Việc | Lệnh (chạy ở thư mục gốc kho) | Ra |
|---|---|---|
| Cần trước | `python -I may/cong-cu/moc_chu.py <du-an>` · `python -I may/cong-cu/shots_json.py <du-an>` | `audio\lines-timed.json` · `out\shots.json` |
| Lập bảng nháp | `python -I may/cong-cu/nhac/soan_nhac.py lap <du-an>` | `nhac\ban-nhac.json` (không đè tệp có sẵn, trừ khi thêm `--ghi-de`) |
| Soạn | `python -I may/cong-cu/nhac/soan_nhac.py soan <du-an> [--ban <du-an>/nhac/ban-nhac.json] [--ra <du-an>/out/nhac-nen.wav] [--tieng tu-dong\|cc0\|code] [--khong-can]` | wav 48 kHz 24-bit, dài đúng `t1` cảnh cuối · `nhac\not.json` · `nhac\nhac-tu-soan.mid` |
| Xem đang dùng tiếng nào | `python -I may/cong-cu/nhac/soan_nhac.py kiem` | in ra "bộ CC0 …" hoặc "tổng hợp bằng code" |
| Xem các kiểu đoạn | `python -I may/cong-cu/nhac/soan_nhac.py kieu` | — |
| Nhạc rời không lời | `python -I may/cong-cu/nhac/soan_nhac.py roi <ban.json> --ra <tệp.wav>` | bảng chỉ dùng số giây, có `"dai"` |
| Soát "lộ máy" | `python -I may/cong-cu/nhac/soat_nhac.py <du-an>/out/nhac-nen.wav --not <du-an>/nhac/not.json --canh <du-an>/out/shots.json --giong <du-an>/audio/voice.wav` | bảng ĐẠT / LỘ (đọc mục 5) |
| Dò hụt | `python -I tieng/cong-cu/do_hut.py <du-an>/out/nhac-nen.wav -40` | chỉ được hụt ở chỗ im cố ý |

Sau khi soạn, trộn: **có tiếng động** (đường chính) → `python -I tieng/may/tieng_code.py tron <du-an> --lop code --ra <du-an>/audio/tron.wav --nhac <du-an>/out/nhac-nen.wav`; **chưa có tiếng động** → chép `out\nhac-nen.wav` sang `audio\nhac-nen.wav` rồi `python -I may/cong-cu/tron.py <du-an>`. Cả hai đặt nhạc dưới giọng 15 dB, kéo về −18 LUFS.

Có `audio\voice.wav` thì máy tự cân nhạc dưới từng câu cho đều (±1,5 dB, giữ `muc` riêng của đoạn). Không có thì cân theo mốc câu của `lines-timed.json`.

## 2. Tiếng nhạc cụ: 2 chế độ

| Chế độ | Khi nào | Tiếng ra sao |
|---|---|---|
| **CC0** (bộ thu thật VSCO-2 CE + VCSL, Versilian Studios, CC0 1.0) | máy tìm thấy bộ tiếng | dàn dây / gỗ / đồng / gõ thu thật — nghe thật nhất. Nhạc cụ bộ không có (`hat`, `kick`) vẫn tổng hợp bằng code; `mar` / `keys` mượn đàn hạc, `bass_s` mượn contrabass gảy |
| **Code** (`tong_hop.py`, numpy thuần) | không có bộ, hoặc ép `--tieng code` / `BO_TIENG_NHAC=tat` | bảng sóng + vỏ tắt dần + lọc: đủ làm tấm nền dưới giọng, nghe "điện tử" hơn, không thay được dàn nhạc thật. Chạy trên máy sạch, không tải gì |

`--tieng tu-dong` (mặc định) = có bộ CC0 thì dùng, không thì code. `--tieng cc0` = bắt buộc CC0 (không thấy thì dừng). Dòng `tiếng:` máy in sau khi soạn (và khoá `"tieng"` trong `nhac\not.json`) cho biết lần đó dùng chế độ nào.

**Máy tìm bộ CC0 theo thứ tự:**

1. Biến `BO_TIENG_NHAC=<thư mục chứa vsco2ce\ và vcsl\>` (`BO_TIENG_NHAC=tat` = coi như không có).
2. `may\cong-cu\nhac\bo-tieng-nhac\` — tải 1 lần bằng `python -I may/cong-cu/nhac/tai_bo_tieng.py` (~1,3 GB, chỉ tệp .wav từ 2 kho GitHub chính chủ).
3. Dò thư mục tên `bo-tieng-nhac` ở các thư mục cha của kho (tới 6 tầng, sâu 2 tầng), lấy bộ đủ nhạc cụ nhất. Chỉ đọc, không ghi gì vào đó.

Bộ đệm mẫu đã đọc nằm ở `may\cong-cu\nhac\_dem\` (đổi bằng biến `BO_TIENG_DEM`), xoá lúc nào cũng được. Thử ngày 12/12: chế độ CC0 tự bật nhờ bước 3 (tìm thấy `bo-tieng-nhac\` của một Hộp trên máy).

## 3. Định dạng bảng nhạc (`nhac\ban-nhac.json`)

Mẫu có ghi chú từng ô: [ban-nhac.mau.json](ban-nhac.mau.json). Khoá bắt đầu bằng `_` là ghi chú, máy bỏ qua (ở mọi tầng).

### 3.1 Khoá chung

| Khoá | Giá trị | Mặc định | Nghĩa |
|---|---|---|---|
| `doan` | danh sách đoạn (3.2) | **bắt buộc** | các đoạn nhạc theo thời gian |
| `diem` | danh sách điểm (3.3) | `[]` | chỗ im |
| `chu` | tên nốt `"D4"`, `"C#4"`, `"Bb3"` hoặc số MIDI 50–72 | `62` (Rê 4) | chủ âm cả bài |
| `hat` | số nguyên | `11` | hạt giống: cùng số ra y hệt, đổi số ra bản khác |
| `nhip_hoa` | số nguyên ≥ 1 | `4` | trong 1 đoạn, hợp âm đổi mỗi bao nhiêu ô 4 phách (lớn = đổi chậm, đứng yên dưới lời) |
| `ranh_sach` | true / false | `true` | nốt đoạn cũ chặn ở ranh (+80 ms), đoạn mới vào nhanh |
| `can_giong` | true / false | `true` | tự cân nhạc dưới từng câu |
| `nhuong_db` | số dB | `3` | lúc đang nói, dải 300 Hz–3 kHz của nhạc hạ bấy nhiêu |
| `dai` | số giây | t1 cảnh cuối | chỉ cần cho nhạc rời (`roi`) |

### 3.2 Một đoạn (`doan[i]`)

| Khoá | Giá trị | Mặc định | Nghĩa |
|---|---|---|---|
| `tu` | mốc (3.4) | **bắt buộc** | đầu đoạn |
| `den` | mốc | `tu` của đoạn sau, đoạn cuối thì hết bài | cuối đoạn. Để hở giữa 2 đoạn = khoảng không nốt (nên kèm 1 điểm `im` để cắt cả đuôi vang) |
| `kieu` | `tomo` · `ke` · `tich_tac` · `dang` · `lanh` · `am` · `xuong` · `ket` · `nghi` | **bắt buộc** | kiểu đoạn (bảng 3.5). `vp` (tên cũ) = `tich_tac` |
| `cuong` | 0–1 | tuỳ kiểu (0,4–0,8) | độ mạnh tay chơi (lực nốt) |
| `lot` | true / false | `false` | thêm lớp dây lót giữ hợp âm liền suốt đoạn (T1). Nên bật ở mọi đoạn có lời |
| `lot_cuong` | 0–1 | = `cuong` | **sàn** độ to lớp lót so với cả đoạn: 0,3 → −12,5 dB · 0,45 → −8,9 · 0,5 → −8 · 0,75 → −4,5 · 1 → −2. Lót chìm dưới sàn thì máy tự nâng (in `lớp lót nâng lên sàn`), lót đã to hơn sàn thì giữ (từ v1.2) |
| `muc` | số dB | 0 | đè mức đoạn so với các đoạn khác (vd `-4` = rút mỏng khi trích dẫn) |
| `dieu` | `ionian` · `mixolydian` · `dorian` · `aeolian` · `phrygian` · `lydian` | tuỳ kiểu | điệu thức (trưởng · trưởng mộc · thứ sáng · thứ buồn · tối căng · lấp lánh) |
| `bpm` | số | tuỳ kiểu (92–112) | nhịp gốc — máy tự nắn ±20 % cho đoạn tròn phách |
| `vang` | `phong` · `hang` · `kho` | `phong` | vang phòng · vang hang dài (tối) · không vang. Bảng cũ ghi `coi` (`tran`/`dong`/`am_phu`…) vẫn đọc được |
| `trong` | true / false | `false` | chỉ kiểu `ke`: thêm trống nhẹ (kick + hat) |
| `nghi` | `[{"tu": giây, "den": giây}]` | — | chỉ kiểu `tich_tac`: khoảng tạm ngưng trong đoạn |
| `timp_tic` | true / false | `false` | chỉ kiểu `tich_tac`: timpani gõ phách |
| `ly_cao` | true / false | `false` | chỉ kiểu `lanh`: ly thuỷ tinh lên quãng tám |
| `giai` | tên nhạc cụ | `bn_stac` | chỉ kiểu `am`: nhạc cụ trả lời ở khe giọng |
| `ghi` | chữ | — | ghi chú (in ra, lưu trong not.json) |

### 3.3 Một điểm (`diem[j]`)

Lớp máy chỉ có 1 loại: `{"t": <mốc>, "loai": "im", "den": <mốc>}` — tắt cả nhạc (cả đuôi vang) từ `t` tới `den`, mép 40 ms. Nốt bắt đầu trong khoảng im bị bỏ. **Tiếng bùm cuối móc không nằm ở máy nhạc** — tầng tiếng động `tieng\may\tieng_code.py` (`bum`) làm; bảng nhạc chỉ cho đoạn móc kết đúng chỗ bùm.

### 3.4 Mốc

| Dạng | Nghĩa |
|---|---|
| `12.5` | số giây |
| `"S04"` · `"S04.het"` | đầu / cuối cảnh S04 trong `out\shots.json` |
| `"S04.bay"` | mốc `ev` tên `bay` của cảnh S04 |
| `"the2"` · `"the2.het"` | đầu / cuối thẻ chương thứ 2 (cảnh có `"chuong": true` trong `canh.json`) |
| `"loi16"` · `"loi16.het"` | câu giọng `i = 16` trong `lines-timed.json` bắt đầu / dứt (vd chỗ câu trích) |
| `"cuoi"` | hết bài (t1 cảnh cuối) |
| thêm `"+0.3"` / `"-1.5"` | dời mốc, vd `"S10-0.2"`, `"cuoi-12"` |

Mốc theo mã cảnh / câu giọng thì dựng lại xê dịch giây nhạc vẫn đổi đúng chỗ.

### 3.5 Kiểu đoạn (theo vai trong chuyện)

| Kiểu | Dùng cho | Tiếng |
|---|---|---|
| `tomo` | móc, mở chuyện | gảy dây đi bè 8 có nghỉ + bassoon ngắt + clarinet giữ nốt (dorian) |
| `ke` | đoạn kể chính | phím gỗ rải móc 8 lặp + bass gảy + phím mềm phách 2–4, tuỳ chọn trống nhẹ (aeolian) |
| `tich_tac` | thủ tục, tiền, văn phòng, hơi hài | bassoon ngắt + tuba + violin gảy + clarinet "gõ phím" ở khe giọng (phrygian). Toàn nốt ngắt nên **luôn bật `lot`** (từ v1.2 lớp lót tự giữ sàn, hết hụt dưới −40 dB) |
| `dang` | dồn tới mốc lớn | pedal trầm + dây rung cung đi lên + timpani vê + chũm chọe vuốt đúng cuối đoạn |
| `lanh` | mất mát, sụp đổ, câu trích | bè trầm + violin cao nhỏ + ly thuỷ tinh + chuông thưa |
| `am` | bí ẩn, tội ác, nguy hiểm | gảy 3+3+2 phrygian + bassoon trả lời + ly lạnh |
| `xuong` | rơi, tụt dốc | bè trầm đi xuống từng nửa cung + timpani |
| `ket` | sau câu cuối | vòng kết về chủ âm (VI–VII–i / IV–V–I), dây + đàn hạc vuốt + chuông, ngân tới hết |
| `nghi` | để trống | không nốt |

Khuôn kênh mẫu (đoạn 60 s): `tomo` (móc, kết ở bùm) → `im` suốt thẻ chương → `ke` → `dang` tới mốc lớn → `lanh` → `lanh` `muc −4` từ câu trích → `ket`. Video dài: mỗi 22–55 s một đoạn mới, đổi ở câu mốc thời gian / nơi chốn (T3); im 0,6–0,9 s sau câu chốt, tối đa ~0,5 lần / phút (T6); nhạc kết 10–12 s sau câu cuối (T8).

## 4. Lớp lót và chỗ hụt (v1.2, 12/12)

Hụt = nhạc nền tụt dưới −40 dB (`do_hut.py`) ngoài chỗ im cố ý. Trước v1.2 đoạn `tich_tac` hụt nhiều chỗ: lớp lót chỉ nằm dưới các bè ngắt ~15–17 dB, `lot_cuong` chỉ đổi lực nốt 48–56 (~0,5 dB) rồi bị chuẩn hoá mức nhóm nuốt mất, mẫu dây CC0 ngắn nhất ~6,2 s hết trước khi hợp âm 8–10 s đổi, và mỗi hợp âm mới lên dần 0,5 s chồng lên tiếng kéo cung vốn đã lên chậm. Bản này:

- lớp lót tách riêng khi chơi, đặt **sàn** theo `lot_cuong` so với cả đoạn (bảng 3.2), nâng tối đa 15 dB, không hạ lót đã to;
- hợp âm dài > 5 s kéo cung lại (gối 0,4 s); hợp âm sau trong đoạn vào sớm 0,05 s, không thêm lên dần (gối < 0,15 s nên máy soát không tính bè va).

Đo trên `canh.json` ví dụ + giọng đoạn 60 s, chế độ CC0: 3 bảng thử có `tich_tac` (hạt 23 / 5 / 11, có bảng thêm `dang` có chũm chọe) **trước 1 / 7 / 3 chỗ hụt ngoài chỗ im → sau 0 / 0 / 0**; đáy đoạn `tich_tac` (RMS 0,1 s nhỏ nhất) −38,8 / −42,6 / −42,7 dB → −37,2 / −37,5 / −37,1 dB, p1 −38,0 / −40,1 / −38,4 → −35,6 / −35,8 / −35,3 dB. Chế độ code không hụt cả trước lẫn sau. Máy soát sau sửa: bè va 0 / phút, lạc điệu 0. Bảng mẫu `ban-nhac.mau.json`: chỉ lót đoạn móc được nâng (+0,5 dB), các đoạn khác lót đã trên sàn.

## 5. Đọc bảng soát `soat_nhac.py`

- **Mục 2 "nhạc đổi ở mốc chuyện"** (từ v1.2) chấm đúng luật T3: mốc = ranh đoạn **đổi kiểu** trong `nhac\not.json` (đoạn nối tiếp cùng kiểu, vd `lanh` → `lanh` `muc −4`, là cố ý giữ mạch, không tính) + giây **hết thẻ chương** (`"chuong": true`). Cần ≥ 60 % mốc đổi rõ. Thiếu `--not` thì chỉ còn mốc thẻ chương (máy in nhắc).
- **Dòng "2b · nhạc đổi ở từng cú cắt"** chỉ in tham khảo, **không chấm**: kênh mẫu đổi nhạc theo mốc chuyện, không theo từng cảnh, nên số này thấp (40–50 %) là bình thường. Bản trước chấm mục 2 theo từng cú cắt nên hay báo LỘ sai.
- **"Nhạc nở khi giọng nghỉ ≥ +2 dB"** là thước của bộ cũ — kênh mẫu theo T1 chỉ nở +0,4…+1,6 dB, nên "LỘ" ở mục này là đúng kiểu.

## 6. Tệp trong thư mục

| Tệp | Việc |
|---|---|
| `soan_nhac.py` | lệnh chính: kiểu đoạn, lập bảng nháp, chơi, vang, tự cân theo giọng |
| `ly_thuyet.py` | điệu thức, hợp âm, xếp bè (chung, không giai điệu kênh nào) |
| `tong_hop.py` | tiếng nhạc cụ tổng hợp bằng code |
| `bo_tieng.py` · `bo-tieng.json` · `tai_bo_tieng.py` | bộ tiếng CC0 (tìm, đọc, hiệu chỉnh quãng tám, tải) |
| `am.py` | đọc / ghi wav không cần ffmpeg, tìm ffmpeg khi cần |
| `midi.py` | ghi tệp .mid |
| `soat_nhac.py` | soát "lộ máy" (lặp, không đổi theo mốc chuyện, nhịp cứng, bè va, độ to) — cách đọc ở mục 5 |

**Đã bỏ khỏi lớp máy** (thuộc kênh team cũ, không mặc định): kiểu đoạn `que` / `than`, nhạc hiệu + biến tấu, cú đệm câu đùa, bảng cõi. Bản cũ còn trong `_cu\` để tra lịch sử.

---

Last updated: 2026-12-12 by em con (v1.2 tiếng động + nhạc) via Claude Code — `lot_cuong` thành sàn lớp lót (hết hụt `tich_tac`), mục 4 lớp lót + số đo, mục 5 đọc bảng soát (mục 2 chấm theo mốc chuyện T3, cú cắt chỉ tham khảo) · trước đó 2026-12-12 by em con (gom máy soạn nhạc về lớp máy) via Claude Code — tách khỏi kiểu nhạc kênh team cũ, thêm chế độ tổng hợp bằng code, lệnh `lap`, bảng mẫu kênh mẫu
