# CÔNG THỨC TIẾNG — KÊNH MẪU ĐỜI MỚI (L-25)

> Em con Tab B L-25 · 11/12/2026 · 16:55 → 17:35 (giờ máy) · 0 đồng, không gọi API, không tải gì từ mạng.
> Đo 15 video 1080p tiếng gốc (opus 48 kHz): **10 video đời mới** (Rockefeller 02/2026 → Escobar 12/2026) + **3 video đời cũ** (2008, Depression, Wolf) + 2 video giữa (Singapore 12/2025, Palantir 01/2026) để thấy lúc chuyển đời.
> ⚠ **Em không nghe được bằng tai.** Mọi kết luận ở đây đến từ số đo, ảnh phổ và so dạng sóng. Chỗ nào chưa chắc thì ghi ở mục 5, kèm 9 đoạn nghe (~3 phút) để anh nghe kiểm.
> Kiểm lại 13 luật cũ A1–A13 của bản soi âm thanh trước (đo trên 3 video đời cũ, 23/10).
> Đây là **luật**, không phải tệp tiếng. Không chép nhạc / tiếng của kênh mẫu. Học con số, tự làm kho riêng.

---

## ĐỌC 2 PHÚT

**Đời mới khác đời cũ ở 4 chỗ chính:**

1. **Nhạc to hơn hẳn dưới giọng.** Đời cũ nhạc nằm dưới giọng 19–22 dB. Đời mới chỉ **14–16 dB** (7/10 video). Gần một nửa thời gian nhạc ở mức "đầy". Nhạc vẫn **không né giọng**.
2. **Móc kết bằng 1 tiếng "bùm".** Cả 15/15 video đều có tiếng này, rơi khoảng **giây 17–35** (trung vị ~24 s), ngay sau câu chốt móc ("Well, it all started with a kid named Dario."). Sau tiếng bùm là bài nhạc mới.
3. **Bộp vẫn là cùng 1 tệp cũ, nhưng thưa hơn.** Còn khoảng **1 lần / phút** (đời cũ 2–3,4 lần). Có thêm 1 tệp bộp thứ hai cao hơn (~960 Hz). Bộp đời mới **có rơi vào cú cắt** (10–29 %), còn đời cũ thì không.
4. **Ít im lặng hơn.** 7/10 video đời mới im hẳn ≤ 0,56 lần / phút. Hai video mới nhất (11–12/2026) im lại nhiều hơn (0,7–1 lần / phút). Chỗ im gần như luôn nằm ngay sau dấu chấm câu.

**Giữ nguyên từ đời cũ:** 1 giọng nam trầm (phổ giọng giống hệt nhau qua 13 video), tốc độ ~150 chữ / phút, nhạc không bơm theo câu, chữ đầu vào ngay giây 0, kết có 12–15 s nhạc.

**Mới thấy ở 2 video gần nhất (NVIDIA Scandal 11/2026, Escobar 12/2026):** giọng **sáng hơn**: +2–3 dB ở dải 2–4 kHz, +4 dB ở dải 4–8 kHz, và **nhạc kết to ngang giọng** suốt 9–10 s. Mới 2 video thì chưa đủ gọi là luật, nên ghi là "đang chuyển".

**Chưa đo được:** tổng số tiếng động / phút, độ dài từng loại tiếng động, mức to riêng của tiếng bộp. Lý do: bộ tách MRX (tách lời / nhạc / tiếng động) đã mất. Em thử 3 cách thay thế, cả 3 đều không đạt (mục 5).

---

## 1 · 8 LUẬT QUAN TRỌNG NHẤT (đời mới)

| # | Luật | Số (đời mới, 10 video trừ khi ghi khác) | Đời cũ | Vì sao người xem thấy cuốn | Cách làm khi dựng |
|---|---|---|---|---|---|
| **T1** | **Nhạc dày, sát giọng, không né** | nhạc dưới giọng trung vị **14,1–16,4 dB** ở 7/10 (NVIDIA 20,3 · Elon 19,7 · Jobs 28,8) · "đầy" ≤ 15 dB chiếm **35–54 %** thời gian, "mỏng" ≥ 25 dB chỉ **8–28 %** · nhạc trong khe ngừng chỉ **+0,4…+1,6 dB** so với lúc nói (không né) | 19,2–22,5 dB · đầy 14–34 % · mỏng 25–40 % | Tấm nền dày giữ năng lượng, video nghe "chạy" kể cả lúc chỉ có lời kể. Không né theo câu thì tai không bị bơm lên xuống | Nhạc code: đặt mức nhạc **thấp hơn giọng 15 dB** (đo RMS 1 s), dao động trong đoạn từ −6 đến −26 dB. **Không** dùng nén né giọng (sidechain). Mỗi đoạn chỉ đổi mức khi đổi bài |
| **T2** | **Móc kết bằng "bùm" + bài mới** | 15/15 video · giây **9,5–35,1** (trung vị đời mới ~24 s) · nền vọt **13–23 dB** · đuôi **0,2–2,2 s** (trung vị 1,6 s) · rơi ngay sau câu chốt móc, kiểu "Well, it began with a very poor kid and one very simple rule." | có, giây 10–44 · vọt 19–25 dB · đuôi 0,7–3,2 s | Đánh dấu "hết lời hứa, bắt đầu chuyện". Tai được báo là đã sang phần mới, nên người xem đi tiếp | ElevenLabs hoặc code: tiếng bùm trầm có đuôi ~1,8 s, đặt vào khe sau câu chốt móc (giây 20–30), đỉnh cao hơn nền ~18 dB (bằng hoặc hơn giọng một chút). Bài nhạc mới vào đúng lúc đuôi tắt |
| **T3** | **Đổi nhạc theo mốc chuyện** | đổi lớn **0,48–0,90 / phút** ở 9/10 (Jobs 0,37; trung vị 0,65) · đổi đoạn **0,78–2,05 / phút** (mỗi đoạn trung vị 22–55 s) · đổi hay rơi vào **mốc thời gian / nơi chốn / cảnh mới** ("Between February and March 1872…", "Back in 1895…", "7.30am.") và **lúc vào / ra đoạn quảng cáo** | đổi lớn 0,12–0,48 / phút cùng thước | Mỗi 30–60 s có màu nhạc mới, tai không kịp quen. Đổi đúng mốc chuyện thì người xem "thấy" chuyện rẽ trước cả hình | Kho nhạc theo vai (giữ A5). Mỗi chương 1–2 bài, đổi ở câu mốc thời gian / câu rẽ. Đổi gắt (cắt thẳng) ở mốc lớn, mờ chéo ≤ 1 s ở mốc nhỏ |
| **T4** | **Bộp: 1 tệp riêng của kênh, đúng lúc đồ hiện** | **cùng tệp bộp cũ** (tâm phổ ~810 Hz, ~25 ms, nhãn PANNs "Plop") còn ở **cả 10/10** video mới: **0,37–1,67 lần / phút** (trung vị ~1,0) · so dạng sóng với bộp Wolf: Rockefeller 0,81 · Margin Call 0,91 · JP Morgan 0,90 · thêm **tệp bộp thứ hai ~960 Hz** (NVIDIA ↔ JP Morgan 0,96) · bộp trùng cú bật hình [−1, +4 hình]: 5–38 %, gấp ≥ 2 lần ngẫu nhiên (7–12 %) ở 7/10 · lệch trung vị **−1,6…+1,8 hình** | Wolf 3,4 · Depression 1,9 · Singapore 2,8 / phút · trùng cú bật 24–44 % | Tai báo "có cái mới" kể cả khi mắt đang nhìn chỗ khác. 1 tiếng lặp mãi thì thành tiếng của kênh | Tự làm **1 tệp bộp riêng** (ElevenLabs "short soft cartoon pop" hoặc code: 25–30 ms, tâm 800–1.000 Hz) + 1 biến thể cao hơn. Đặt ở **hình đầu tiên đồ hiện** (0 đến +1 hình). Khoảng 1–2 lần / phút cho đồ quan trọng. Mức: theo luật cũ ~giọng −12 dB (đời mới chưa đo lại được) |
| **T5** | **Bộp được phép rơi vào cú cắt khi cú cắt mở ra đồ mới** | bộp trùng cú cắt ±4 hình: **10–29 %** ở 8/10 video (ngẫu nhiên 5–10 %) | 0–7 % (bằng ngẫu nhiên) | Đời mới cắt cảnh hay "bật" luôn đồ mới vào khung, nên tiếng đi theo đồ chứ không theo cú cắt | Gắn bộp theo **đồ hiện**, không theo cú cắt. Cú cắt mở ra đồ chính thì được có bộp. **Không** gắn tiếng lướt vào mọi cú cắt |
| **T6** | **Im hẳn hiếm, chỉ ngay sau dấu chấm** | im ≥ 0,5 s (−40 dB) giữa bài: **0–0,56 / phút** ở 7/10 video (Epstein 0, Margin Call 0,07, JP Morgan 0,06) · NVIDIA Scandal 0,97 · Escobar 0,73 · Jobs 2,66 (ngoại lệ) · **50/55 (91 %)** chỗ im nằm ngay sau dấu chấm câu · dài trung vị 0,53–0,82 s (tối đa 1,5 s) · hay đặt sau câu chốt ("Then it got worse." · "Zero." · "Until…"), trước mốc thời gian ("…2026. One month before…"), quanh đoạn quảng cáo | 0,12–1,56 / phút | Im lặng là dấu chấm của chương. Dùng ít thì mỗi lần dùng đều "đập" | Tắt cả nhạc **0,6–0,9 s** sau câu chốt, tối đa ~0,5 lần / phút, rồi vào bài mới hoặc câu mốc thời gian. **Không** im giữa câu |
| **T7** | **1 giọng nam trầm, nhanh, đều, khô** | f0 trung vị **92–109 Hz** · **145–161 chữ / phút** (trung vị ~153) · khe giữa 2 câu trung vị **0,44–0,52 s** · đỉnh / RMS 9,9–10,0 dB · phổ giọng theo 8 băng **lệch nhau ≤ 1,3 dB** từ 06/2025 tới 11/2026 (cùng giọng, cùng chuỗi xử lý) · 2 video mới nhất: dải 2–4 kHz +2–3 dB, 4–8 kHz **+4 dB**, đỉnh / RMS 10,6 dB | 84–95 Hz · 143–151 chữ / phút · khe 0,42–0,44 s | Tai bám 1 người nên tin. Khe ngắn ~0,45 s giữ nhịp dồn | 1 giọng cho cả kênh. Khe câu 0,4–0,5 s, khe dài hơn chỉ ở chỗ im có chủ đích (T6). Không vang. Tiếng Việt: so tốc độ bằng thời lượng câu, không so số chữ (1 chữ Anh ≈ 1,32 tiếng Việt) |
| **T8** | **Kết: câu trích dẫn → rút ngắn → nhạc kết** | sau chữ cuối **11,9–14,6 s** · nhạc rút xuống dưới giọng 30 dB trong **0,2–2,9 s** (Jobs 4,3) · rồi nhạc kết **thấp hơn giọng 6–11 dB** trong 3–8 s · **2 video mới nhất: nhạc kết −1,5 dB (ngang giọng) trong 9–10 s** · câu cuối là câu trích dẫn ("As he himself once said, stay hungry, stay foolish." · "As a wise man once said, power tends to corrupt…") ở **≥ 5/10** video mới (NVIDIA, Anthropic, Jobs, NVIDIA Scandal, Escobar) | sau chữ cuối 12–21 s · nhạc kết −9…−12 dB · không thấy câu trích dẫn | Câu trích là nốt lặng cuối, chỗ rút nhạc cho câu đó rơi vào chỗ yên. Nhạc kết là chỗ cho thẻ video kế tiếp | Câu cuối → nhạc cắt hoặc tụt 1–2 s → nhạc kết 10–12 s ở mức giọng −6 dB (hoặc ngang giọng nếu theo 2 video mới nhất). Tổng đuôi 12–15 s |

**Độ to tổng (giữ A13, sửa số):** đời mới **−17,9 … −18,4 LUFS** (Jobs −21,2), LRA **2,8–4,5 LU**, đỉnh thật chạm −2,2 … +0,1 dBTP. Cách làm: trộn về **−18 LUFS**, LRA 3–4,5, đỉnh ≤ −1 dBTP (YouTube tự kéo về −14, nên vẫn đủ to).

**Mở (giữ A12, sửa):** chữ đầu ở **0,0 s** cả 15 video (lớp giọng Demucs bắt đầu 0,05–0,15 s). Đời mới có **nhạc ngay từ giây 0**: nền giây đầu −35 … −41 dBFS ở 8/10 video, 0–8 s nằm dưới giọng 14–21 dB (8/10; Jobs, Escobar ~28 dB). Đời cũ thì giây đầu gần như không có nhạc (2008 −52, Wolf −45 dBFS). Cách làm: nhạc vào cùng chữ đầu, ở mức giọng −16 dB. Không nhạc hiệu, không logo tiếng.

---

## 2 · KIỂM LẠI 13 LUẬT CŨ (A1–A13)

| Mã | Luật cũ (đời cũ) | Đời mới đo được | Kết luận |
|---|---|---|---|
| A1 | 1 giọng kể đóng mọi vai | phổ giọng 8 băng giống nhau (lệch ≤ 1,3 dB) ở 13/15 video · f0 92–109 Hz | **GIỮ.** Chưa đo lại riêng câu thoại (không có máy nhận người nói, ECAPA lần này không chạy) |
| A2 | Giọng to, đều, khô, đỉnh / RMS 10,1 dB | đỉnh / RMS 9,9–10,0 dB (2 video mới nhất 10,6) | **GIỮ.** Đuôi vang không đo lại. 2 video mới nhất giọng sáng hơn (xem T7) |
| A3 | Nhạc 2 mức, trung vị 19–23 dB dưới giọng, không bơm | trung vị 14–16 dB ở 7/10 · đầy 35–54 % · mỏng 8–28 % · khe ngừng +0,4…+1,6 dB | **SỬA → T1.** Nhạc cao hơn ~5 dB. Vẫn còn 2 mức, nhưng mức "mỏng" hiếm. Luật "không bơm" giữ |
| A4 | Đổi bài ~1 / phút, đúng câu rẽ | đổi lớn 0,48–0,90 / phút · đổi đoạn mỗi 22–55 s · đổi rơi vào khe giữa 2 câu nhiều hơn ngẫu nhiên (×1,3–1,8) ở 5/10, gần bằng ngẫu nhiên ở 5/10 (Elon, Anthropic, Jobs, JP Morgan, Escobar) | **SỬA → T3.** "Đúng câu rẽ" là xu hướng, không phải luật cứng. Mốc rõ nhất là câu mốc thời gian / nơi chốn và chỗ vào / ra quảng cáo |
| A5 | Kho nhạc theo vai, dùng lại qua video | có 1 cặp chắc: Elon ↔ JP Morgan cùng một đoạn nhạc (so dạng sóng 0,94); 2 cặp yếu 0,71–0,74 | **GIỮ (bằng chứng yếu).** Chưa so có hệ thống giữa các bài |
| A6 | Lặng 0,6–1,2 s ở chuyển đoạn lớn | 0–0,56 / phút ở 7/10 · 91 % sau dấu chấm · 2 video mới nhất 0,7–1 / phút · Jobs 2,66 | **SỬA → T6.** Hiếm hơn đời cũ. Chỗ đặt giữ nguyên |
| A7 | Bộp cùng 1 tệp; từ hình đầu hoặc trễ 1–3 hình, không bao giờ sớm | cùng tệp ở 10/10 video, thưa hơn (~1 / phút), thêm tệp ~960 Hz · lệch trung vị −1,6…+1,8 hình, có cú sớm 1–2 hình | **SỬA → T4.** Tệp giữ nguyên, mật độ giảm. Luật "không bao giờ sớm" **không xác nhận được**: máy bắt cú bật hình lệch ±1–2 hình |
| A8 | Tiếng động 12–15 / phút, nhỏ hơn giọng 11–16 dB, không gắn cú cắt | tổng / phút **không đo được** · bộp trùng cú cắt 10–29 % (ngẫu nhiên 5–10 %) | **SỬA → T5** (phần cú cắt). Phần mật độ + mức: **chưa đo được**, tạm dùng số cũ |
| A9 | Đoạn sụp (55–85 %): tiếng dày ×1,4–2,8, nhạc +3–7 dB | nhạc lên ≥ 1,5 dB ở đoạn 55–85 % chỉ ở 5/10 (JP Morgan +6,4 · Anthropic +2,6 · NVIDIA +2,1 · Rockefeller +2,0 · Escobar +1,6); Margin Call, Epstein thì nhạc mỏng đi | **BỎ như luật cứng.** Đời mới nhạc dày đều cả bài. Tiếng dày: chưa đo được |
| A10 | Tiếng mô tả hướng (đi lên, bùm chương) | "bùm" cuối móc 15/15 (→ T2) · tiếng "đi lên" không đo lại | **GIỮ phần bùm, nâng thành T2.** Phần "đi lên" chưa đo |
| A11 | Thoại: lượt cách nhau 0,6 s | không tách được lượt thoại · khe câu chung 0,44–0,52 s | **CHƯA ĐO** |
| A12 | Mở thẳng; kết 12–21 s nhạc, −15 LU | chữ đầu 0,0 s · nhạc có từ giây 0 · kết 12–15 s, nhạc kết −6…−11 dB dưới giọng (2 video mới nhất ngang giọng) | **SỬA** (mục 1 "Mở" + T8) |
| A13 | −17 ± 1 LUFS, LRA 3,5–4,5 | −17,9…−18,4 LUFS · LRA 2,8–4,5 | **SỬA nhẹ:** đích −18 LUFS |

**Luật mới (đời cũ chưa có):** T2 bùm cuối móc (thật ra đời cũ đã có, nhưng luật cũ chưa ghi) · câu trích dẫn ở cuối (T8) · đoạn quảng cáo giữa bài có nhạc riêng, đổi nhạc lúc vào / ra (thấy ở Margin Call 244 s / 308 s, JP Morgan 281 s; lời nhắc "sponsor" ở Singapore, Palantir, Epstein, Elon, Anthropic) · "nền tắt dưới lời" (nhạc tắt ≥ 0,5 s trong lúc vẫn nói) 0–0,9 lần / phút.

---

## 3 · BẢNG SỐ ĐỦ (15 video, sinh tự động bằng `bang.py`)

"Giọng trên nền" = giọng to hơn lớp nền (nhạc + tiếng động, tách bằng Demucs) bao nhiêu dB, cửa sổ 1 s lúc đang nói. "Đổi lớn" = thước chặt (±12 s). "Đổi đoạn" = thước lỏng (±6 s), đã soi bằng mắt trên ảnh phổ. "Bộp tệp cũ" = quét bằng mẫu bộp Wolf. "Mọi cụm lặp" = gộp mọi tiếng lặp cùng tệp (có lẫn vòng nhạc / tiếng nói lặp, chỉ tham khảo).

| Video | Tháng | Đời | LUFS | LRA | Đỉnh | Chữ/ph | Khe câu p50 (s) | f0 p50 (Hz) | Giọng trên nền p10–p50–p90 (dB) | % đầy ≤15 | % mỏng ≥25 | Nền khe ngừng so lúc nói p50 (dB) | Đổi lớn /ph | Đổi đoạn /ph | Im −40 dB ≥0,5 s giữa bài /ph | Nền tắt dưới lời /ph | Bộp tệp cũ /ph · mọi cụm lặp /ph | Bùm móc (s · vọt dB · đuôi s) | Kết: sau chữ cuối (s) · nhạc kết so giọng (dB) · dài (s) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2008 | 2025-06 | cũ | -16,9 | 3,8 | -1,0 | 143,3 | 0,44 | 84 | 13,6–22,5–32,8 | 13,6 | 40,2 | 0,5 | 0,37 | 0,82 | 1,56 | 2,01 | 0,52 · 1,56 | 9,7 · 24,8 · 0,7 | 17,1 · -10,0 · 5,8 |
| Depression | 2025-08 | cũ | -17,8 | 4,1 | -0,1 | 150,9 | 0,42 | 91 | 11,2–20,7–30,9 | 22,8 | 32,2 | 1,9 | 0,12 | 1,40 | 0,12 | 0,36 | 1,94 · 2,00 | 20,0 · 24,2 · 2,6 | 21,0 · -8,8 · 4,0 |
| Wolf | 2025-10 | cũ | -17,7 | 3,7 | -0,0 | 151,3 | 0,44 | 95 | 7,9–19,2–28,7 | 33,7 | 24,7 | 1,3 | 0,48 | 1,45 | 0,18 | 0,24 | 3,39 · 4,84 | 18,2 · 18,9 · 1,8 | 12,0 · -11,6 · 2,3 |
| Singapore | 2025-12 | giữa | -17,9 | 3,4 | 0,1 | 155,2 | 0,44 | 99 | 7,6–18,0–28,4 | 36,7 | 20,2 | 1,8 | 0,68 | 1,49 | 0,00 | 0,37 | 2,79 · 3,22 | 44,3 · 22,2 · 2,2 | 10,9 · -11,6 · 2,2 |
| Palantir | 2026-01 | giữa | -18,5 | 3,5 | 0,0 | 146,4 | 0,44 | 96 | 10,2–19,1–27,2 | 25,8 | 17,8 | 2,3 | 0,65 | 0,46 | 0,07 | 0,39 | 0,13 · 0,78 | 21,0 · 24,4 · 3,2 | 10,6 · -8,5 · 7,2 |
| Rockefeller | 2026-02 | mới | -18,4 | 3,7 | 0,0 | 154,4 | 0,44 | 95 | 6,6–14,9–27,4 | 50,8 | 13,7 | 0,4 | 0,59 | 1,63 | 0,44 | 0,79 | 1,09 · 4,54 | 17,1 · 19,2 · 2,1 | 13,9 · -6,8 · 8,2 |
| Margin Call | 2026-03 | mới | -18,0 | 4,5 | 0,1 | 154,3 | 0,44 | 109 | 4,9–14,1–24,7 | 54,2 | 9,5 | 1,6 | 0,66 | 1,16 | 0,07 | 0,00 | 1,46 · 1,46 | 9,5 · 16,9 · 0,2 | 11,9 · -11,0 · 3,7 |
| NVIDIA | 2026-07 | mới | -18,2 | 3,9 | 0,0 | 150,9 | 0,44 | 97 | 8,0–20,3–29,7 | 34,7 | 28,3 | 1,4 | 0,69 | 1,04 | 0,14 | 0,62 | 0,83 · 3,93 | 28,4 · 18,4 · 2,2 | 12,7 · -6,1 · 7,0 |
| Epstein | 2026-07 | mới | -18,1 | 4,0 | 0,1 | 155,4 | 0,44 | 103 | 5,2–15,5–26,7 | 47,7 | 15,3 | 1,3 | 0,48 | 1,99 | 0,00 | 0,00 | 1,67 · 1,67 | 20,7 · 12,9 · 0,8 | 14,6 · -11,2 · 3,2 |
| Elon | 2026-08 | mới | -18,3 | 3,8 | -1,6 | 144,7 | 0,48 | 92 | 8,2–19,7–29,6 | 34,5 | 26,4 | 1,1 | 0,68 | 1,57 | 0,16 | 0,52 | 1,04 · 1,88 | 30,9 · 19,2 · 2,2 | 12,6 · -11,2 · 3,6 |
| Anthropic | 2026-10 | mới | -18,1 | 3,4 | -0,0 | 152,2 | 0,52 | 96 | 7,9–16,0–28,0 | 43,6 | 17,4 | 1,1 | 0,67 | 1,29 | 0,56 | 0,50 | 0,95 · 2,92 | 24,8 · 23,1 · 1,6 | 13,3 · -8,9 · 5,3 |
| Jobs | 2026-10 | mới | -21,2 | 4,0 | -5,9 | 157,4 | 0,48 | 94 | 17,0–28,8–35,2 | 6,7 | 67,6 | 0,7 | 0,37 | 1,31 | 2,66 | 7,66 | 0,37 · 3,55 | 24,2 · 22,7 · 2,2 | 13,6 · -12,5 · 0,0 |
| JP Morgan | 2026-11 | mới | -17,9 | 4,1 | 0,1 | 160,6 | 0,48 | 99 | 6,5–16,4–26,5 | 44,2 | 13,4 | 1,5 | 0,90 | 0,78 | 0,06 | 0,24 | 1,38 · 3,60 | 21,5 · 16,6 · 1,6 | 14,5 · -11,3 · 3,0 |
| NVIDIA Scandal | 2026-11 | mới | -18,1 | 2,8 | -2,2 | 151,9 | 0,46 | 101 | 8,0–14,6–24,0 | 52,9 | 8,4 | 1,5 | 0,55 | 1,93 | 0,97 | 0,90 | 0,97 · 0,97 | 35,1 · 14,5 · 1,0 | 14,5 · -1,4 · 9,0 |
| Escobar | 2026-12 | mới | -18,2 | 2,9 | -1,6 | 147,5 | 0,46 | 104 | 7,7–15,8–26,8 | 45,1 | 12,4 | 1,2 | 0,64 | 2,05 | 0,73 | 0,64 | 0,88 · 1,12 | 24,6 · 17,7 · 1,2 | 13,0 · -1,5 · 10,0 |

Ghi chú từng video:
- **Jobs (10/2026) là ngoại lệ:** trộn nhỏ (−21,2 LUFS), nhạc mỏng (29 dB dưới giọng, nền chỉ có mặt 43 % thời gian), im 2,7 lần / phút. Đây là chuyện buồn / tưởng niệm. **Đừng lấy Jobs làm khuôn mặc định.**
- **Palantir (01/2026):** gần như không dùng tệp bộp cũ (0,13 / phút).
- **Rockefeller:** số "bộp" bị lẫn tiếng nói (2 cụm lặp có 100 % lúc đang nói, to hơn giọng ~10 dB, có lẽ là tiếng nói lặp lại). Số thật có thể thấp hơn.

---

## 4 · CÁCH LÀM KHI DỰNG — BẢNG MỨC TRỘN

| Lớp | Mức | Đặt ở đâu | Làm bằng gì |
|---|---|---|---|
| Tổng | −18 LUFS · LRA 3–4,5 · đỉnh ≤ −1 dBTP | — | trộn xong đo bằng `do_tong.py`; từ v1.3 `tieng_code.py tron` in dòng **KẾT LUẬN tiếng** ĐẠT / TRƯỢT (LUFS −18,5…−17,5, LRA 3–4,5, đỉnh ≤ −1) kèm cách sửa LRA; v1.4 báo ⚠ **đuôi không lời > 3 s** ở đoạn ngắn < 2 phút (đoạn 60 s kết nhạc ≤ 3 s; kết 12–15 s chỉ cho video trọn) |
| Giọng | mốc 0 dB (mọi mức dưới tính so với giọng) | ở giữa, khô, khe câu 0,4–0,5 s | TTS 1 giọng nam trầm |
| Nhạc "đầy" (mặc định) | giọng −12 … −16 dB | ~45 % thời lượng, nhất là móc 8–30 s và đoạn đang lên | nhạc code / kho theo vai |
| Nhạc "vừa" | giọng −16 … −24 dB | ~40 % | như trên |
| Nhạc "mỏng" | giọng ≤ −25 dB | ≤ 15 % (đoạn kể chậm, câu nặng) | như trên |
| Né giọng | **không** (nhạc trong khe ngừng chỉ +1 dB) | — | tắt sidechain |
| Đổi bài | đổi lớn ~0,65 / phút, đổi đoạn mỗi 30–40 s | câu mốc thời gian / nơi chốn, câu rẽ, vào / ra quảng cáo | cắt thẳng ở mốc lớn, mờ chéo ≤ 1 s ở mốc nhỏ |
| Bùm cuối móc | đỉnh cao hơn nền ~18 dB, đuôi ~1,8 s | khe sau câu chốt móc, giây 20–30 | ElevenLabs (tạo riêng) hoặc code |
| Bộp | ~giọng −12 dB (số cũ, đời mới chưa đo lại được) | hình đầu tiên đồ hiện (0 đến +1 hình) · ~1–2 / phút cho đồ chính · được rơi vào cú cắt nếu cú cắt mở ra đồ mới | 1 tệp riêng của kênh 25–30 ms, 800–1.000 Hz + 1 biến thể |
| Im hẳn | tắt mọi lớp 0,6–0,9 s | ngay sau dấu chấm của câu chốt, ≤ 0,5 / phút | — |
| Kết | rút 1–2 s → nhạc kết giọng −6 dB (hoặc ngang giọng) 10–12 s | sau câu cuối (nên là câu trích dẫn) | bài kết cố định của kênh |
| Mở | nhạc vào ở giây 0, giọng −16 dB | cùng chữ đầu | — |

**Máy soát tiếng cho video mình dựng** (dùng lại bộ mã ở `cong-cu/`, thước đạt): LUFS −17,5…−18,5 · giọng trên nền trung vị 13–18 dB, "đầy" 30–55 % · nhạc trong khe ngừng ≤ +2 dB · có bùm cuối móc ở giây 15–35 · im giữa bài ≤ 1 / phút và ≥ 85 % ngay sau dấu chấm · đổi lớn 0,4–0,9 / phút · bộp riêng của kênh 0,8–2 / phút, trùng cú bật hình gấp ≥ 2 lần ngẫu nhiên · đuôi sau câu cuối 11–15 s.

---

## 5 · CHƯA ĐO ĐƯỢC / CẦN NGƯỜI NGHE

### 5.1 Chưa đo được, và vì sao

| Thước | Vì sao chưa đo được | Đã thử gì |
|---|---|---|
| **Tổng số tiếng động / phút**, độ dài từng loại, mức to tiếng động so giọng | Demucs không tách được tiếng động ra khỏi nhạc (tiếng bộp có khi rơi sang lớp giọng, có khi sang lớp trống). Bộ MRX (tách lời / nhạc / tiếng động) dùng ngày 23/10 **đã mất**, trên máy không còn bản nào | (1) bắt cú nổi trên lớp Demucs, chấm bằng đáp án MRX cũ (sk3) của 3 video đời cũ: tốt nhất F1 0,24 (đúng 18–21 %) · (2) dạy mạng nhỏ "tách tiếng động" từ lớp MRX của Depression: hỏng, đúng 3–4 % · (3) bộ phân loại theo từng cú (năng lượng 4 lớp + 527 nhãn PANNs), dạy trên 2 video, chấm trên video thứ 3: đúng 41–100 % nhưng chỉ bắt được 2–6 % số tiếng. **Cả 3 đều bỏ.** Muốn đo lại cần 1 bộ tách lời / nhạc / tiếng động (MRX hoặc tương đương, phải tải) |
| Tiếng đi cùng cú bật hình (tính trên mọi tiếng) | Danh sách cú bật trong `<mã>-nhip.json` có 25–38 cú / phút, phần lớn không có tiếng, nên cộng dồn bị chìm (`khop_hinh.py`: vượt ngẫu nhiên ≈ 0) | Chỉ đo được trên tiếng bộp đã nhận ra bằng mẫu (T4) |
| Mức to riêng của bộp | Bộp luôn chồng lên giọng, đo đỉnh bản trộn thì ra mức của giọng | Dùng số cũ ~giọng −12 dB |
| Tiếng "đi lên", tiếng chuyển chương ở giữa bài, đoạn sụp có dày tiếng không | Phụ thuộc đếm tiếng động | — |
| Thoại: khe trước lượt đáp | Không tách được ai nói câu nào | Khe câu chung 0,44–0,52 s |
| Số bài nhạc thật / video | Không nghe được. 2 thước cho 2 số khác nhau (Depression: thước chặt 2 cú, thước lỏng 23, ảnh phổ 0–7 phút thấy ~9–10 cú gắt) | Báo cả 2 thước. Số thật nằm giữa |
| Nhạc cụ | Điểm PANNs rất thấp (0,003–0,017) | Chỉ tham khảo: cả 2 đời đều là gõ phím gỗ (marimba / vibraphone / glockenspiel), dây / cello, kèn đồng, bộ gõ. NVIDIA, Elon, JP Morgan có thêm bộ trống |
| Giọng 2 video mới nhất có đổi người / đổi máy đọc không | Chỉ có phổ (sáng hơn ~4 dB ở 4–8 kHz), f0 vẫn 101–104 Hz | Cần người nghe N6a ↔ N6b |

### 5.2 Đoạn nghe kiểm (~3 phút)

Ở thư mục `nghe\` trong thư mục khai ở khoá `tieng_kenh_mau` (`may\cau-hinh\duong-dan.local.json`; 854p, chỉ dùng nội bộ, không đăng).

| Tệp | Video · giây | Nghe gì | Kiểm luật |
|---|---|---|---|
| `N1-bum-cuoi-moc-Escobar-0m18.mp4` | Escobar `PJ4QiFvgr6E` 18–31 s | "…one very simple rule." → bùm có đuôi (~24,6 s) → bài mới | T2 |
| `N2-ket-nhac-to-Escobar-20m05.mp4` | Escobar 1205–1228 s | câu trích "Plata, o plomo. Your choice." → nhạc rút ~2,5 s → nhạc kết to ngang giọng | T8 |
| `N3-nhac-day-duoi-giong-MarginCall-0m00.mp4` | Margin Call `adpt6KW4Jb4` 0–15 s | nhạc "đầy" (~12 dB dưới giọng) có che lời không | T1 |
| `N4-bop-tep-cu-MarginCall-5m35.mp4` | Margin Call 335–385 s | bộp tệp cũ ở ~339,4 s và ~381,1 s (máy thấy trùng cú bật hình) | T4 |
| `N5-im-sau-cau-chot-NVScandal-1m40.mp4` | NVIDIA Scandal `eS1zZKHFzwE` 100–112 s | "Then it got worse." → im ~1 s → câu mới | T6 |
| `N6a-giong-Anthropic-1m00.mp4` + `N6b-giong-sang-NVScandal-1m00.mp4` | Anthropic `H5GYXhpE5yI` 60–70 s ↔ NVIDIA Scandal 60–70 s | cùng 1 người đọc không? bản 11/2026 có sáng / gắt hơn không? | T7 |
| `N7-doi-bai-moc-thoi-gian-Rockefeller-9m55.mp4` | Rockefeller `sMH8WchxQR8` 595–610 s | đổi bài ở "Between February and March 1872, the massacre peaked." | T3 |
| `N8-ngoai-le-nhac-mong-Jobs-0m15.mp4` | Jobs `rkJ9v-GJzLw` 15–32 s | nhạc mỏng + nhiều chỗ im: xác nhận đây là ngoại lệ | T1 · T6 |

---

## 6 · CÁCH ĐO + CHẠY LẠI

| Bước | Mã (`cong-cu/`) | Làm gì |
|---|---|---|
| 0 | `chung.py` | đường dẫn, danh sách video, đọc wav / lời / nhịp, gom chữ thành câu. Đọc chỗ tư liệu từ khoá `tieng_kenh_mau`, `do_kenh_mau` trong `may\cau-hinh\duong-dan.local.json` (biến `TIENG_GOC`, `TIENG_DO` ghi đè được) |
| 1 | `do_tong.py` | bản trộn: ebur128 (LUFS, LRA, đỉnh) · im hẳn (−50 / −40 dB, ≥ 0,5 s) + vị trí so với câu · chữ / phút, khe câu |
| 2 | Demucs htdemucs (card đồ hoạ nếu có) | tách giọng / trống / bass / khác (15 video ~8 phút trên RTX 3060) |
| 2c | `panns_cnn14.py` + `sed.py` (card đồ hoạ nếu có) | PANNs Cnn14 **tự dựng bằng torch**, nạp thẳng trọng số ở thư mục biến `KIEU_MO_HINH` (mặc định `tieng\mo-hinh\`, không đi theo bộ; không cần gói ngoài) → 527 nhãn mỗi 50 ms trên lớp nền |
| 3 | `do_lop.py` | giọng trên nền, né giọng, nền tắt dưới lời, đổi lớn, móc / kết, cao độ (pyin), phổ giọng, nhạc cụ. Phần "sfx" trong tệp này là cú nổi thô (**không dùng**, xem 5.1) |
| 3b | `doi_bai.py` | đổi đoạn (thước lỏng) + câu đang nói lúc đổi |
| 4 | `khop_hinh.py` | cộng dồn cú nổi quanh cú bật / cú cắt (thử, kết quả ≈ ngẫu nhiên, giữ lại để soát video mình khi có danh sách cú bật sạch từ máy dựng) |
| 5 | `lap_tep.py` | tìm tiếng lặp cùng tệp (so dạng sóng ≥ 0,72) + so chéo giữa các video |
| 6 | `quet_bop.py` | quét bộp bằng mẫu (tương quan ≥ 0,7 + cú nổi ≥ 8 dB). Chấm trên Wolf bằng đáp án MRX cũ: 56 cú, 61 % trùng bộp cũ, 70 % trùng tiếng động thật, bắt được ~41 % số bộp cũ → **số đếm là sàn**. Video mình: `--mau <tệp mẫu bộp của mình>.npy` |
| 7 | `moc_ket.py` | bùm cuối móc, nền 0–8 s / 8–30 s, phần kết |
| — | `ve.py` · `bang.py` | ảnh nhạc cả bài (mức giọng / nền, độ đổi, ảnh phổ) · bảng số mục 3 |
| — | `mau-do-bop-kenh-mau-810hz.npy` | mẫu bộp kênh mẫu (trung bình 15 lần ở Wolf), **chỉ để đo**, không dùng dựng |

Số liệu gốc (json từng video): `tieng\so-lieu\` (bản chép) · nguồn + lớp tách + ảnh phổ: thư mục khoá `tieng_kenh_mau` (`ra\`, `tach\` ~11 GB xoá được, `soi\`, `nghe\`) · số đo nhịp / chữ: thư mục khoá `do_kenh_mau`. Hai khoá khai ở `may\cau-hinh\duong-dan.local.json` (mẫu: `duong-dan.mau.json`), tư liệu nằm ngoài kho.

Chạy lại — **phần ĐO kênh mẫu của người làm style, thành viên dựng video không cần chạy** (Git Bash, `PY` = python có demucs + torch, đứng trong `tieng/cong-cu/`; việc nặng chạy lần lượt từng việc):
1. tách wav: `ffmpeg -i <video> -vn -ac 2 -ar 44100 -c:a pcm_s16le $TIENG_GOC/wav/<mã>.wav`
2. `"$PY" -m demucs -n htdemucs -d cuda -o $TIENG_GOC/tach <wav…>` (máy không có card đồ hoạ: `-d cpu`, rất chậm)
3. `"$PY" -I sed.py` (cần trọng số PANNs, xem 2c)
4. `"$PY" -I do_tong.py` → `do_lop.py` → `doi_bai.py` → `lap_tep.py` → `lap_tep.py --so-cheo` → `quet_bop.py` → `moc_ket.py` → `bang.py`

Cần sẵn cho mỗi video: `<mã>-tu.json` (giờ từng chữ) + `<mã>-nhip.json` (cú cắt + cú bật) trong thư mục khoá `do_kenh_mau`.

## 7 · LÀM TIẾNG ĐỘNG CHO VIDEO MỚI — 2 TẦNG, 1 BẢNG (chốt 11/12 · bảng mẫu chung + công thức tên chung từ v1.2, 12/12)

> Bộ dựng hình: lớp máy `may\` + lớp vỏ `vo\` (xem `README.md` ở gốc kho; ví dụ đầy đủ `vo\vi-du-day-du\`). Bộ tiếng động `tieng\may\` giữ nguyên chỗ. Mọi lệnh dưới đây **chạy từ thư mục gốc kho**.
> **Đường trộn chính** khi CÓ tiếng động: `python -I tieng/may/tieng_code.py tron <du-an> --lop code --ra <du-an>/audio/tron.wav --nhac <du-an>/out/nhac-nen.wav` (giọng + nhạc + tiếng động). Khi CHƯA có tiếng động: `python -I may/cong-cu/tron.py <du-an>` (giọng + nhạc, đọc `audio\nhac-nen.wav`). Ghép hình + tiếng không dùng `-shortest`; tiếng dài hơn hình thì thêm `-t <t1 cảnh cuối>`.

Mục 1–6 là **đo** kênh mẫu. Mục này là **làm**. Tiếng động không lấy kho tiếng team, không lấy mẫu tiếng của ai. Luật đếm theo T1–T8 ở trên.

### 7.1 Bước 1 — viết bảng tiếng `<du-an>/tieng/bang-tieng.json` (dùng chung cho cả 2 tầng)

**Bảng mẫu đi theo kho:** [tieng/mau/bang-tieng.mau.json](mau/bang-tieng.mau.json) — đoạn 60 giây chung (móc → bùm cuối móc → thẻ chương → kể → kết, 16 tiếng, mốc theo `vo\vi-du-day-du\canh.json`), cách viết từng ô: [tieng/mau/BANG-TIENG.md](mau/BANG-TIENG.md). Chép thành `<du-an>\tieng\bang-tieng.json` rồi đổi theo cảnh của bạn.

```json
{"tieng": [{"ten": "giay-truot", "luc": "S03.dat", "kieu": "giay_truot", "kg": "phong", "muc": -18, "dai": 0.8,
            "ta": "A sheet of paper sliding across a wooden desk and stopping",
            "hanh_dong": "tờ hồ sơ trượt vào bàn", "vi_sao": "vật mới vào khung"}]}
```

| Ô | Nghĩa |
|---|---|
| `luc` | mốc cảnh trong `out/shots.json`: `S03` = đầu cảnh, `S03.dat` = mốc phụ `dat` của cảnh, `+0.05` = lệch giây; hoặc số giây. Nhờ vậy tiếng trùng đúng khung vật hiện, sửa bảng cảnh thì tiếng đi theo |
| `ev` (trong `canh.json`) | mốc phụ của cảnh: `"ev": {"dat": 6.4}`, đơn vị **giây cả video** (không tính từ đầu cảnh). `shots_json.py` chép nguyên sang `out/shots.json`; máy tiếng và máy nhạc đọc cùng mốc |
| `kieu` | công thức code (bảng 7.3, hoặc gõ `python -I tieng/may/tieng_code.py kieu`) |
| `kg` | không gian cho đuôi vang: `kho` (không vang) · `phong` · `vp` · `sanh` · `cua_hang` · `ngoai` · `rong` |
| `muc` | dB so với giọng: tiếng thường −18 · nền nơi chốn −22…−24 · bộp −14 · bùm −8 |
| `ta` | lời tả tiếng Anh gửi ElevenLabs (tầng nâng cấp) |

Đếm trước khi làm: **≤ 15 tiếng / phút** · vật mới thấy được → có tiếng (±2 khung) · **không** tiếng cho chữ hiện, nhãn bật, số chạy, thẻ đen, cú cắt · bùm chỉ 1 lần sau câu chốt móc · bộp riêng của kiểu 1–2 lần / phút cho đồ hiện.

### 7.2 Bước 2 — tạo tiếng + trộn

| Tầng | Lệnh (Git Bash, chạy từ thư mục gốc kho) | Tiền |
|---|---|---|
| **Mặc định — code** | `python -I tieng/may/tieng_code.py tao <du-an>` → `<du-an>/tieng/code/<ten>.wav` (+ `<du-an>/tieng-dong.json` dạng Hộp cho tầng dưới) | 0 đồng |
| **Nâng cấp — ElevenLabs** | `python -I tieng/may/tieng_dong.py tao _lam <ten-du-an> --uoc --tran 1500` (chỉ báo credit) → bỏ `--uoc` để tạo thật → `<du-an>/02-tieng-dong/<ten>.mp3`. API key đọc dòng `ELEVENLABS_API_KEY` trong tệp `.env` **của bạn**: công cụ tự tìm theo thứ tự biến `KIEU_ENV` → khoá `"env"` trong `may/cau-hinh/duong-dan.local.json` → `.env` ở thư mục gốc có `CLAUDE.md` chứa bộ (Hộp, hoặc thư mục kênh). Thêm khoá bằng `thêm API key` (Hộp) — **đừng đặt `KIEU_ENV` trỏ tệp của máy khác**; công cụ không in khoá | ~11 credit / giây ước; thực trừ ít hơn |
| Trộn (đường chính, cả 2 tầng) | `python -I tieng/may/tieng_code.py tron <du-an> --lop code\|11lab --ra <du-an>/audio/tron.wav --nhac <du-an>/out/nhac-nen.wav` (nhạc soạn bằng `may/cong-cu/nhac/soan_nhac.py`, mục 7.5) | — |
| In bảng cho tiến độ | `python -I tieng/may/tieng_code.py bang <du-an>` (giây · hành động · tiếng · vì sao · cách làm code · mô tả ElevenLabs · mức) | — |
| Xem danh sách công thức | `python -I tieng/may/tieng_code.py kieu` (theo nhóm, kèm tên cũ còn dùng được, các không gian `kg`) | — |

`tieng/may/tieng_dong.py` là bản **chép nguyên** `may\tieng_dong.py` của Hộp RX 0.5.2 ( model eleven_text_to_sound_v2, prompt_influence 0,45, kho theo băm lời tả, trần credit mỗi video, bỏ qua tiếng đã có). Hai tệp đỡ `dung_chung.py` (đọc khoá, ghi nhật ký) + `dung_giong.py` viết lại tối thiểu cho chạy độc lập. Không sửa tệp gốc của Hộp.

Bộ trộn làm gì (giống nhau cho 2 tầng): đo giọng lúc đang nói làm mốc → nhạc dưới giọng 15 dB (không né, đúng T5) → mỗi tiếng chỉnh về giọng + `muc` → cắt dưới 90 Hz → cả lớp tiếng động né −3 dB khi có lời → tiếng ElevenLabs được dời cho cú chạm rơi đúng khung → tổng −18 LUFS, chặn đỉnh ≤ −1 dBTP.

### 7.3 Công thức code có sẵn (`tieng/may/tieng_code.py`, mỗi hàm `k_<kieu>`)

Mỗi công thức = **ĐÁNH** (cú chạm 2–8 kHz, vài ms) + **THÂN** (120–600 Hz theo chất liệu) + **ĐUÔI** (vang theo `kg`, nhân chập với xung nhiễu tắt dần). Thêm công thức mới = thêm 1 hàm `k_<tên>(d, s)` với dòng chú thích mô tả trên cùng dòng `def` (bảng tiến độ lấy chú thích đó làm cột "cách làm"), rồi thêm tên vào `NHOM` để lệnh `kieu` in đúng nhóm.

Từ v1.2 (12/12) công thức **đặt tên theo loại tiếng**, không theo đề. **Tên cũ vẫn chạy** (bí danh `BI_DANH`, ra tiếng y hệt từng mẫu) nên bảng tiếng cũ không phải sửa. 22 công thức:

| Nhóm | Công thức (← tên cũ) |
|---|---|
| Vật chạm / trượt / rơi | `giay_truot` (← `giay_truot_go`) · `nhua_truot` · `kim_loai_roi` · `dap_xuong` (← `dau_dap`) · `vat_nhe_roi` (← `giay_roi_thung`) · `vut_vao` (← `bao_xoay`) · `tat_dien` (← `tat_den`) |
| Người | `buoc_chan` (← `buoc_chan_da`, sàn cứng) · **`buoc_tuyet`** · **`buoc_soi`** · `cuoi_nen` (yếu nhất: tiếng người tổng hợp còn thô) |
| Xe / máy | **`banh_go`** (xe kéo / xe ngựa bánh gỗ) · `may_bay_xa` (← `phan_luc`) · `nen_may` (← `may_tinh_cu`, ù máy điện cũ) |
| Thiên nhiên | **`gio`** · **`song_nuoc`** |
| Nền nơi chốn | `nen_pho` (← `pho_dem`) · `nen_dong_nguoi` (← `dam_dong_trong`, trong nhà đông người) · **`dam_dong_xa`** (ngoài trời, xa) |
| Dấu của kiểu | `bop` (đặt 900 Hz, đo ra ~1.000 Hz, 28 ms) · `bop_cao` (~1.190 Hz) · `bum` (bùm cuối móc, đuôi ~1,8 s) |

**In đậm** = 6 công thức mới v1.2 (chưa ai nghe bằng tai, mới đo phổ: gió tâm phổ ~620 Hz có cơn giật · tuyết ~1.700 Hz, sỏi ~2.400 Hz, mỗi bước 1 chùm hạt · bánh gỗ ~270 Hz có cú xóc + kẽo kẹt · sóng ~2.000 Hz, 1 con sóng ~4,5 s · đám đông xa ~580 Hz). Đề cần tiếng chưa có → ghép công thức gần nhất hoặc dùng tầng ElevenLabs cho riêng tiếng đó (cùng bảng, cột `ta`).

Bộp của kiểu đời mới **cao hơn** bộp kênh mẫu đo được (810 Hz) một chút → không chép dấu tiếng của kênh mẫu.

### 7.4 Số thật

| | Đoạn 60 s đề đầu tiên (11/12) — bản code | cùng đoạn — bản ElevenLabs | Bảng mẫu chung v1.2 (12/12) — bản code |
|---|---|---|---|
| Số tiếng | 16 (14,6 / phút) | 16, cùng bảng | 16 (14,6 / phút) trên `canh.json` ví dụ + 6 mốc `ev` |
| Tiền | 0 | ước 278 credit → **thực trừ 137 credit** (trần 1.500) | 0 |
| Tổng | −17,9 LUFS · LRA 2,5 · đỉnh −2,5 dBTP | như bên trái | −18,0 LUFS · LRA 2,3 · đỉnh −2,0 dBTP (nhạc từ `ban-nhac.mau.json`) |

**Chưa ai nghe bằng tai** — đo phổ + độ to đạt, "nghe có thật không" là việc của chủ kênh.

### 7.5 Nhạc nền phải là lớp dày liền, sát dưới giọng (vòng sửa 1, 11/12)

Giám khảo vòng 1: nhạc thưa, có chỗ **hụt dưới −40 dB ở 5,6–6,1 s** → nghe như mất tiếng.

- **Máy soạn nhạc** ở lớp máy: `may\cong-cu\nhac\` (cách chạy + định dạng bảng: `may\cong-cu\nhac\BAN-NHAC.md`). Cần trước `out\shots.json` (`python -I may/cong-cu/shots_json.py <du-an>`) + `audio\lines-timed.json` (`moc_chu.py`); cảnh thẻ chương đánh `"chuong": true` trong `canh.json`. Bảng nhạc: chép `may\cong-cu\nhac\ban-nhac.mau.json` thành `<du-an>\nhac\ban-nhac.json`, hoặc lập nháp `python -I may/cong-cu/nhac/soan_nhac.py lap <du-an>`. Soạn: `python -I may/cong-cu/nhac/soan_nhac.py soan <du-an>` → `out\nhac-nen.wav`; tiếng nhạc cụ `--tieng tu-dong|cc0|code` (bộ thu thật CC0 nếu máy có, không có thì tổng hợp bằng code).
- **Lớp lót** trong `ban-nhac.json`: mỗi đoạn thêm `"lot": true` (+ `"lot_cuong"` 0–1 nếu cần). `soan_nhac.py` (hàm `_lot_day`) rải 1 lớp dây kéo dài (vc / vla / cb) theo đúng hoà âm của đoạn (`b.hop`), nối liền qua chỗ trống giữa các câu nhạc. Chỉ bỏ `lot` ở đoạn cố ý mỏng (đoạn "đang" trước cú lật) và ở điểm im có chủ ý (thẻ chương).
- **Từ v1.2 (12/12) `lot_cuong` là SÀN của lớp lót so với cả đoạn:** 0,3 → −12,5 dB · 0,45 → −8,9 · 0,5 → −8 · 0,75 → −4,5 · 1 → −2. Lót chìm dưới sàn (đoạn toàn nốt ngắt như `tich_tac`) thì máy tự nâng lên sàn (in dòng `lớp lót nâng lên sàn`); lót đã to hơn sàn (đoạn `lanh`) thì giữ nguyên. Hợp âm dài > 5 s kéo cung lại để mẫu dây không hết giữa chừng; hợp âm sau vào sớm 0,05 s, không thêm lên dần → không lõm ở chỗ đổi hợp âm. Trước bản này `lot_cuong` chỉ đổi lực nốt 48–56 (~0,5 dB) và bị chuẩn hoá mức nhóm nuốt mất, nên tăng `lot_cuong` "không ăn".
- **Dò hụt bằng máy** trước khi trộn: `python -I tieng/cong-cu/do_hut.py <du-an>/out/nhac-nen.wav -40`. Nhạc nền chỉ được hụt ở điểm im cố ý (thẻ chương; đoạn ví dụ 26,1–27,8 s) và chớp ≤ 0,1 s giữa 2 nốt.
- **Soát nhạc mục 2** (`soat_nhac.py`) chấm "nhạc đổi ở **mốc chuyện**" theo T3: ranh đoạn đổi kiểu trong `nhac\not.json` + hết thẻ chương, cần ≥ 60 % mốc đổi rõ. Dòng `2b · nhạc đổi ở từng cú cắt` chỉ in tham khảo, **không chấm**.
- Trộn theo đường chính ở đầu mục 7 (`tieng_code.py tron … --nhac <du-an>/out/nhac-nen.wav`).
- Số đoạn 60 s sau sửa: nhạc trung vị −26,4 dB, không còn hụt ở 5,6–6,1 s · bản code −17,9 LUFS, LRA 2,3, đỉnh −1,7 dBTP · bản ElevenLabs −18,0 LUFS, đỉnh −1,8 dBTP · tiếng động vẫn 16 (14,6 / phút), **không tốn thêm credit ElevenLabs** (cùng mã lời nhắc → dùng lại tệp cũ).

---

Last updated: 2026-12-12 by thợ dựng L-25 via Claude Code — v1.4: đuôi không lời ≤ 3 s cho đoạn ngắn · 2026-12-12 by thợ dựng L-25 via Claude Code — v1.3: tron in KẾT LUẬN tiếng · trước đó 2026-12-12 by em con (v1.2 tiếng động + nhạc) via Claude Code — mục 7: bảng tiếng mẫu chung `tieng\mau\` (bỏ trỏ `_cu\`), 22 công thức tên chung + bí danh tên cũ + lệnh `kieu`, ghi rõ `ev` là giây cả video, `lot_cuong` = sàn lớp lót (sửa hụt `tich_tac`), soát nhạc mục 2 theo mốc chuyện · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.1 theo bài thử bàn giao: nhạc chạy từ lớp máy `may\cong-cu\nhac\`, ghi rõ đường trộn chính (`tieng_code.py tron … --nhac`) và đường phụ (`tron.py`), tư liệu ngoài kho ghi bằng khoá `tieng_kenh_mau` / `do_kenh_mau`, lệnh chạy từ gốc kho · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — điểm dừng 5: bỏ tên kênh khỏi bộ, gọi "kênh mẫu" · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — đường dẫn 2 lớp may/ + vo/ · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — đổi đường dẫn sau khi gom: ví dụ tiếng động ở `_cu\doan-60s\`, máy soạn nhạc ở `_cu\bo-2d\cong-cu\nhac\`, bản y chang `_lam\doan-60s-ychang\`; `tieng\may\` giữ nguyên · trước đó 2026-12-11 by thợ dựng L-25 (vòng sửa 1) via Claude Code — mục 7.5: nhạc nền lớp lót liền (`lot`), máy dò hụt `cong-cu/do_hut.py`, số trộn lại · trước đó 2026-12-11 by thợ dựng L-25 (điểm dừng 3) via Claude Code — thêm mục 7: làm tiếng động 2 tầng (code mặc định · ElevenLabs nâng cấp) dùng chung 1 bảng tiếng, lệnh, công thức, số thật đoạn 60 s · trước đó 2026-12-11 by em con Tab B L-25 via Claude Code — công thức tiếng kênh mẫu đời mới: đo 15 video (10 mới · 2 giữa · 3 cũ), 8 luật T1–T8, kiểm lại A1–A13 (giữ 3 · sửa 7 · bỏ 1 · chưa đo 2), 9 đoạn nghe, bộ mã đo ở cong-cu/
