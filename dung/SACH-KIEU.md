# SÁCH KIỂU — HOẠT HÌNH QUE KỂ CHUYỆN TIỀN (học từ kênh mẫu, đời mới)

> **Bộ `kieu-kenh-mau` v1.6** (xem mục "Phiên bản" trong [README](../README.md)). Luật trong sách là luật của bản đã qua: tờ nhân vật · đoạn 60 giây · 3 thumbnail (chủ kênh chấm "ngang"). Luật đã bỏ nằm ở **phụ lục cuối sách**, không dùng.
> **Ai đọc:** Claude của thành viên hoặc của team, lúc dựng một video kiểu này về **đề của mình**. Đọc danh sách kiểm + mục ★ + mục 0 trước khi vẽ cảnh đầu tiên; các mục sau tra khi cần.
> **Cách ghi một luật:** số luật · luật · **vì sao** (người xem cảm thấy gì) · bằng chứng (bao nhiêu video kênh mẫu đời mới làm vậy).
> **Đời mới** gồm 10 video từ 02/2026 đến 12/2026 (Rockefeller → Escobar). Đời cũ (2025) chỉ dùng để thấy cái gì đã bị bỏ.
> **Tờ kèm theo:** số đích [vo/SO-DICH.json](../vo/SO-DICH.json) · hàm vẽ sẵn [vo/HAM.md](../vo/HAM.md) · từng bước dựng [may/HUONG-DAN.md](../may/HUONG-DAN.md) · chỉ mục khung mẫu [dung/CHI-MUC-KHUNG.md](CHI-MUC-KHUNG.md) · tiếng [tieng/CONG-THUC-TIENG.md](../tieng/CONG-THUC-TIENG.md) · "làm X vì người xem thấy Y" [X-VI-Y.md](X-VI-Y.md) · phụ lục học (66 ô nhân vật, 125 ẩn dụ, 20 kiểu nối cảnh) ở tư liệu học nội bộ (không đi theo kho; tư liệu học, không phải bộ dựng).
> Đường dẫn trong sách tính từ **gốc kho** (thư mục chứa `README.md`). Lệnh chạy từ gốc kho.

---

## DANH SÁCH KIỂM — 15 luật của bản đã qua (soát trước khi báo xong)

| # | Luật | Kiểm bằng |
|---|---|---|
| K1 | Đầu người chính chiếm **25–45 % chiều cao khung**, khung cắt ngang gối hoặc ngang ngực (4.6.2) | mắt, đặt cạnh khung mẫu (`khung_mau.py`, `dat_canh.py`) |
| K2 | Bàn / quầy **chéo 15–25°**, máy **lệch trục** (6.7) | mắt, khung "Sau bàn" trong `dung\CHI-MUC-KHUNG.md` |
| K3 | **Qua vai ≥ 1/4 số cảnh có người**, người tiền cảnh bị mép khung cắt (5.5.6) | đếm trên lưới `luoi.py` |
| K4 | Nền không trơn, có **vật kể chuyện** theo khung mẫu cùng loại (7.1, 7.3) | khung cùng loại trong `dung\CHI-MUC-KHUNG.md` |
| K5 | **Màu nền lấy mẫu** từ khung cùng loại (8.2.6) | `do_bao_hoa.py --mau` · bảng `mau_nen_mac_dinh` trong `vo\SO-DICH.json` |
| K6 | Sáng / bão hoà / ấm-lạnh **trong dải**, cả trung vị lẫn **từng cảnh** (8.1.16) | `do_sang.py`, `do_bao_hoa.py` in ĐẠT / TRƯỢT + bảng từng cảnh; cảnh có cờ LẠNH / ẤM QUÁ / XÁM / NỀN MỎNG thì sửa cảnh đó |
| K7 | Máy quay mặc định **phóng chậm**; theo thước cửa sổ 0,5 s: yên **3–35 %**, cảnh có phóng **50–92 %** (4.1) | `do_nhip.py --du-an <du-an>` in ĐẠT / TRƯỢT |
| K8 | Nền **phủ kín khung**, không hở mép khi máy lùi / lia (7.18) | `soat_mep.py` ĐẠT |
| K9 | Tay **que một nét**, không khuỷu, không bàn tay; **xám chỉ ở người phụ / đám đông** (5.1.5, 8.2.6) | mắt trên lưới `luoi.py` |
| K10 | Thẻ đen: chữ **hiện theo lời**, dòng **không trôi** (10.2.3) | `blackCard` trong `vo\chu.js`, xem lưới khung thẻ |
| K11 | **Cảnh dài hơn 5 s** thì cắt ra, hoặc trong cảnh có **≥ 2 cú bật** (đồ hiện / đổi) hoặc **1 cú đẩy máy** (3.9) | `do_nhip.py` và `do_bao_hoa.py` báo DÀI > 5s |
| K12 | **Ẩn dụ phải có người phản ứng** trong khung (cười gian, sợ, ôm, ngã…), không để vật đứng một mình (11.5, AKrjI9 202.0) | mắt, loại "Đống của cải có người" trong `dung\CHI-MUC-KHUNG.md` |
| K13 | **≥ 2 câu thoại có phụ đề / 60 giây** (nhân vật nói thật, `sayNguoi` + khớp miệng; 1GowFT 200–236 có thoại liên tục) (10.3.1) | đếm mục `noi` trong `canh.json`: đoạn 60 s ≥ 2 câu |
| K14 | **v1.6 · Tay que vươn tối đa ≈ 1 thân** (đo thẳng vai → đầu tay ≤ 1,05 × 246 = 258 đơn vị người). Vật ở xa thì **người bước lại gần** hoặc **cầm que chỉ** (`arm.que`, `queChi`), không kéo dài tay. Cố ý dài (bàn tay vô hình, tay khuất sau bàn) thì ghi `dai: true` (5.1.8) | `node may/cong-cu/soat_tay.js --du-an <du-an>` mã 0 (soát mọi khung) |
| K15 | **v1.6 · Vật mới hiện (đồ bật, chữ, nhãn, ghim) phải đứng yên trọn ≥ 0,8 s trước cú cắt** (3.10) | chữ gõ: `soat_chu_go.py`; đồ / nhãn: mắt trên lưới 2 hình / giây (`luoi.py <du-an>/out/video.mp4`) |

**Tự soát trước khi gọi chủ kênh (v1.6):** xem **cả bài ở 2 hình / giây** (`python -I may/cong-cu/luoi.py <du-an>/out/video.mp4`), không chỉ vài khung chụp thử. Lỗi tay dài, vật lóe rồi mất, chữ đè, hở mép thường nằm ở khung giữa hai mốc chụp thử.

Máy đạt là **cửa dưới**. Câu chấm trước hết vẫn là ★4.

---

## ★ ĐỌC TRƯỚC MỤC 0 — NGANG TRƯỚC, NÂNG SAU

| # | Luật | Vì sao |
|---|---|---|
| ★1 | **Làm y chang kênh mẫu trước.** Chủ kênh chấm "ngang" xong mới được nâng. Ý nâng nào nghĩ ra trong lúc làm thì ghi vào [NANG-SAU.md](NANG-SAU.md), không làm ngay | Bản 87 điểm vừa chép vừa "nâng" nên trôi khỏi kênh mẫu (tay ống có tay áo, bóng nặng, cận đầu to nhồi đồ) → bị chê. Bản y chang làm đúng 1 việc là giống, qua được |
| ★2 | **Dựng từ trang trắng**, không lấy bếp cũ làm nền rồi sửa | Bếp cũ (`_cu\`) mang sẵn thói quen lệch |
| ★3 | **Khung mẫu luôn trước mặt.** Tra loại cảnh trong `dung\CHI-MUC-KHUNG.md`, ghi mã khung vào `canh.json` (trường `mau`, `so`), chạy `khung_mau.py` ra `mau\Sxx.jpg`, đặt cạnh mà so trong lúc vẽ | Mắt so trực tiếp bắt lệch nhanh hơn đọc luật. Chọn sai loại khung kéo theo lấy màu nền sai |
| ★4 | **Giám khảo hỏi câu tổng thể trước:** "Đặt cạnh kênh mẫu có ra cùng một kênh không? Sát bằng hay hơn bản trước chưa?" (ảnh `dat_canh.py`). Qua câu đó rồi mới chấm mục nhỏ | Mục nhỏ đạt hết mà nhìn tổng vẫn khác kênh là hỏng |
| ★5 | **Đề xuất nào trái kênh mẫu thì bỏ**, kể cả khi nghe "hay hơn" | "Hay hơn" là việc của bước nâng, sau khi chấm ngang |

**Bộ dựng:**

| Thứ | Ở đâu |
|---|---|
| 2 lớp (đọc [README](../README.md)) | **Lớp máy** `may\` (chung mọi kiểu): `may.js` (khung chạy, `camera()`, hậu kỳ theo `KIEU.tone`), `sync.js` (khớp miệng), `render.js`, `cong-cu\`, `cau-hinh\`, `mau-du-an\` (khung dự án mới). **Lớp vỏ kênh mẫu** `vo\`: `kieu.js` (chỗ nạp duy nhất, đặt `KIEU.tone`, `KIEU.lwk`, `KIEU.phong`), `nhan-vat\nv2.js`, `may-quay.js` (`CAM.hold`, `CAM.zoom`, `CAM.ease`), `chu.js` (`sayText`, `sayNguoi`, `typeOn`, `blackCard`, `theChuong`, `nameTag`, `label`, `propText`), `do-vat.js` (đồ chung, `cone`, `phongBi`), `nen.js` (nền chung), `vai.js`. Phông: `vo\fonts\` (Kaushan, Kalam, Patrick Hand), `vo\phong\` (Sriracha). Từng bước dựng: `may\HUONG-DAN.md` |
| Danh sách hàm vẽ | `vo\HAM.md` (mọi hàm vỏ + hàm cơ bản lớp máy, có ví dụ) |
| Đồ riêng đề ví dụ | `vo\vi-du-de\blockbuster.js` (`envelope`, `vhs`, `storeSign`), **không nạp mặc định**. Đề mới chép thành `vo\vi-du-de\<đề>.js` |
| Giọng · mốc chữ · khớp miệng | `may\cong-cu\giong.py` · `moc_chu.py` · `tao_giong.py` (ra `dung\giong.js` của dự án) — mục 13.10 |
| Khung kênh mẫu | thư mục thật nằm **ngoài kho**, khai ở `may\cau-hinh\duong-dan.local.json` khoá `khung_kenh_mau` (chép từ `duong-dan.mau.json`). Chỉ mục loại cảnh → khung: `dung\CHI-MUC-KHUNG.md`. Nội bộ (2.4). **Không có khung** (thành viên thường không có): để trống `""`, mọi công cụ vẫn chạy và báo "bỏ qua phần so khung"; dùng cột "Nhìn thấy gì" của `dung\CHI-MUC-KHUNG.md` làm chỉ dẫn bằng chữ |
| Nhạc · trộn | `may\cong-cu\nhac\` (13.11) · trộn 13.12 |
| Máy đo / soát | mục 17 |
| Nhân vật | `vo\nhan-vat\nv2.js` + `vo\nhan-vat\HUONG-DAN.md` |
| Ví dụ đủ (đoạn 60 s Blockbuster, đã qua) | `vo\vi-du-day-du\` (21 cảnh, chạy trên `may\` + `vo\`; đọc `README.md` trong đó) |
| Tiếng động | `tieng\may\` (13.9) |
| Code cũ, chỉ giữ lịch sử, **không dùng** | `_cu\` (`bo-2d\`, `nhan-vat\` 66 ô, `doan-60s\` bản 87 điểm) |
| Danh sách nâng sau | [NANG-SAU.md](NANG-SAU.md) |

---

## 0 · ĐỌC 2 PHÚT — 12 LUẬT CỐT

1. **Mỗi câu kể một hình.** Ý trừu tượng phải thành **vật cụ thể vẽ đúng nghĩa đen và có chuyển động**. Một video đạt có khoảng 30–40 ẩn dụ, kèm trò đùa nhỏ.
2. **Nhịp:** cảnh trung vị ~3,4 s, khoảng 15 cú cắt/phút, khoảng 30 cú "bật đồ"/phút.
3. **Máy quay:** mặc định mỗi cảnh phóng chậm 1–1,8 %/s; đứng yên chỉ khi khung mẫu đứng yên. Cả video ~1/4 thời gian yên, ~60 % cảnh có phóng. Kéo lùi máy để hé lộ.
4. **Nhân vật que đầu tròn (`nv2.js`):** đầu ~40 % chiều cao người, mặt nằm thấp, không cổ. Tay là que một nét đen cong mềm, không khuỷu, không bàn tay. Viền đầu bị tóc, râu, mũ hoặc kính phá. Bóng nhẹ: lưỡi liềm tối nhẹ sau đầu, không viền sáng.
5. **Màu da = vai:** người thật có tên thì có da, vai vô danh thì mặt trắng, đám đông thì xám không mặt, kẻ giấu mặt thì đầu đen trơn.
6. **Chỉ ~1/4 cảnh nhìn thẳng ống kính.** Phần còn lại là 3/4, quay lưng, qua vai. Hội thoại dựng bằng cặp góc qua vai đảo chiều.
7. **Nền ≥ 3 lớp**, có vật thật hoặc gáy người to ở tiền cảnh. Trên mọi bàn có vật kể chuyện.
8. **Sáng vừa, phẳng, giữ trắng:** sáng trung vị 40–48, không phủ xám đều, tối góc chỉ cảnh đêm. Màu nền lấy mẫu từ khung kênh mẫu cùng loại. Ánh sáng có hướng (nón trong suốt) khoảng 1 lần/phút. Cảnh tối thì tối cả nhân vật.
9. **Thẻ đen chữ viết tay** chừng 1 thẻ mỗi 50–60 s (video thắng mạnh dày gấp đôi). Chương 1 mở ở giây 16–35.
10. **Tiếng:** 1 giọng nam trầm ~150 chữ/phút. Nhạc dày dưới giọng ~15 dB và không né giọng. "Bùm" ở cuối móc (giây 20–30). Đổi bài nhạc ở mốc chuyện.
11. **Mở bằng cảnh đỉnh / kết quả, gọi lại cảnh đó ở cuối.** Kết bằng câu trích dẫn rồi 12–15 s nhạc (video trọn). **Đoạn ngắn 60 s: kết nhạc ≤ 3 s.**
12. **Tay nghề chỉ là sàn.** 3 video "thường" của kênh mẫu vẽ ngang 7 video thắng. Video thắng hay thua do **đề, thumbnail và lời hứa của tiêu đề**. Hình phải giữ lời hứa đó suốt video.

---

## 1 · KIỂU NÀY LÀ GÌ, ĐỀ NÀO HỢP

| # | Luật | Vì sao |
|---|---|---|
| 1.1 | Phim tài liệu kể chuyện bằng hoạt hình 2D phẳng, dài **12–20 phút**, 1 người kể. Nhân vật que đầu tròn, nền vẽ tay nhiều lớp. **100 % code, không ảnh / video AI, không phim kho** | Người xem cảm thấy đang nghe một câu chuyện có người thật, không phải bài giảng. Hình hoạt hình làm đề khô (tài chính, công nghệ) dễ nuốt |
| 1.2 | Đề hợp nhất: **tiền · doanh nghiệp · người giàu / quyền lực có thật · vụ bê bối · khủng hoảng kinh tế** | 7/7 video thắng của kênh mẫu đời mới đều là đề tiền / công ty / người quyền lực |
| 1.3 | Đề tội ác nặng (ma tuý, giết người, xâm hại) **kéo video xuống**. Nếu buộc phải làm thì giữ hình về TIỀN + trò đùa, đừng dồn tông tối | Epstein và Escobar đều rơi vào nhóm thường dù vẽ đẹp. Epstein tối ~40 % thời lượng, ~25 % khung là giấy tờ |
| 1.4 | **Hình giữ lời hứa của tiêu đề trong suốt video.** Tiêu đề hứa "giàu" thì phải thấy tiền, biểu đồ, số chạy khắp nơi | Epstein ("…Got So Rich") gần như không có hình về tiền; Margin Call không vẽ cơ chế ký quỹ → cả hai thường / giữa |
| 1.5 | Bộ kiểu theo **đời mới** | Đời mới động hơn hẳn (máy yên 23 % so với 35–88 %), và đó là thứ đang thắng bây giờ |
| 1.6 | **Không trùng đề kênh mẫu đã làm.** Đề đã có (15 video đã đo): Rockefeller · Escobar · Epstein · Steve Jobs · Elon Musk · NVIDIA (2 video) · Anthropic · Palantir · Singapore · Margin Call · Wolf of Wall Street · J.P. Morgan · Great Depression · 2008 Financial Crisis | Trùng đề thì người xem so thẳng với bản kênh mẫu, và dễ thành chép (2.2) |

---

## 2 · LUẬT CẤM (luật cấm duy nhất của kho)

| # | Không được | Được |
|---|---|---|
| 2.1 | Dùng **linh vật kênh mẫu** (người kính tròn to, răng thỏ, nơ đỏ, gi-lê nâu), tên kênh, logo kênh, hay bất kỳ dấu riêng nào của họ | Tự làm người kể / linh vật riêng **nếu cần** (không bắt buộc) |
| 2.2 | Chép câu kể, tiêu đề, thumbnail, đề cụ thể của kênh mẫu | Học cách dựng câu, cách chọn đề (xem [X-VI-Y.md](X-VI-Y.md)) |
| 2.3 | Dùng tệp nhạc / tiếng / giọng của kênh mẫu | Tự soạn nhạc bằng code, tự làm tệp bộp riêng của kênh (mục 13) |
| 2.4 | Đưa khung hình kênh mẫu vào video, thumbnail hay tài liệu phát hành | Khung kênh mẫu chỉ dùng **nội bộ để so** lúc dựng. Thư mục khung nằm ngoài kho, khai ở khoá `khung_kenh_mau` (`may\cau-hinh\duong-dan.local.json`); chỉ mục ở `dung\CHI-MUC-KHUNG.md` |
| 2.5 | Chép **lỗi** của kênh mẫu (mục 16) | — |

Logo của **công ty là chủ đề** (ví dụ ngân hàng, hãng xe trong đề) thì vẽ lại phẳng có nét viền như báo chí minh hoạ. Đây là chuyện của đề, không phải đồ của kênh mẫu.

---

## 3 · NHỊP (máy đo được, đích ở `vo\SO-DICH.json`)

| # | Thước | Đích (trung vị đời mới) | Dải chấp nhận | Vì sao |
|---|---|---|---|---|
| 3.1 | Độ dài cảnh trung vị | **3,4 s** | 2,5–4,4 s | Mắt vừa đọc xong hình thì có hình mới. Dài hơn 4,5 s là thấy chậm (Singapore 5,1 s, nhóm giữa) |
| 3.2 | Phân bố cảnh p10 / p90 | 0,6 / 6,8 s | — | Có cảnh rất ngắn (cú đập) và cảnh dài (cảnh lập, thẻ chương). Đừng cắt đều như máy đếm |
| 3.3 | Cú cắt / phút | **15** | 12,6–21,2 | Bốn video thắng mạnh nhất cắt 18–21 cú/phút, nhưng Elon / NVIDIA thắng với ~13. Đây không phải luật thắng |
| 3.4 | Cú "bật" (đồ hiện / đổi trong cảnh) / phút | **31** | 25–38 | Trong cảnh vẫn liên tục có cái mới. Mắt không bao giờ được nghỉ quá 2 s. **Máy tính là 1 cú bật khi ≥ 0,6 % điểm ảnh của khung đổi so với khung trước** (dưới 35 %; từ 35 % trở lên là cú cắt). Ngưỡng ở `vo\SO-DICH.json` → `dich_ban_dung.bat_nguong`. Vật nhỏ hiện ra chiếm dưới 0,6 % khung thì máy không đếm |
| 3.5 | Khoảng giữa 2 cái mới (cắt hoặc bật) | trung vị **0,9 s**, p90 3,0 s | p90 2,1–3,6 | — |
| 3.6 | Chữ / phút của lời kể | **151** | 143–158 | Tiếng Việt: so bằng **thời lượng câu**, không so số chữ (1 chữ Anh ≈ 1,32 tiếng Việt) |
| 3.7 | Câu ngắn | trung vị ~7 chữ/câu, 60 % câu ≤ 6 chữ, ~2,2 s/câu | — | Câu ngắn → mỗi câu đổi được một hình (luật 0.1) |
| 3.8 | **Cắt theo ý câu, không cắt giữa câu** | — | — | Lượt dựng lại trước cắt giữa câu ra 85 cảnh so với 47 cảnh gốc → rối |
| 3.9 | **Cảnh dài hơn 5 s phải cắt, hoặc có ≥ 2 cú bật, hoặc 1 cú đẩy máy** (`CAM.ease` đẩy, hay đẩy nấc 4.3) | — | — | Bài thử bàn giao lần 2: giám khảo bắt cảnh dài hơn 5 s (cảnh dài nhất 8,1 s). Kênh mẫu p90 6,8 s nhưng cảnh dài luôn có cái mới. `do_nhip.py` báo cảnh > 5 s có < 2 cú bật; `do_bao_hoa.py` gắn cờ DÀI > 5s |
| 3.10 | **v1.6 · Vật mới hiện phải đứng yên trọn ≥ 0,8 s trước cú cắt** (đồ bật, nhãn, ghim, chữ gõ) | — | ≥ 0,8 s | Hiện ra rồi bị cắt ngay thì mắt chỉ kịp thấy một cái lóe, không đọc được, và máy đếm thêm cú bật vô ích. Chữ gõ đã có máy (`soat_chu_go.py`, v1.4); đồ / nhãn soát bằng lưới 2 hình / giây (K15) |

---

## 4 · MÁY QUAY

| # | Luật | Vì sao | Bằng chứng |
|---|---|---|---|
| 4.1 | **Mặc định mỗi cảnh `CAM.zoom` chậm 1–1,8 %/s** (cả khung như 1 tấm, đổi tốc độ và tâm giữa các cảnh). **`CAM.hold` chỉ khi khung mẫu cùng loại đứng yên.** Lia / đẩy êm có giữ (`CAM.ease`: giữ → đẩy → giữ) khi cần nối 2 thứ. `do_nhip.py` tính **đoạn GIỮ của `CAM.ease`, `CAM.hold`, thẻ đen, thẻ chương là "yên"** (**từ v1.3 máy CHẤM bằng thước cửa sổ 0,5 s**: so khung cách nhau 0,5 s, thấy được phóng chậm 1–1,8 %/s mà thước so từng khung liền nhau bỏ sót; dải đo lại trên 5 video kênh mẫu bằng đúng thước này: yên 0,13–0,30, có phóng 0,54–0,87; thước cũ chỉ in để so) → đích yên **3–35 %** (khoảng 5 video nới 0,05; đoạn 60 s cũng dùng dải này), cảnh có phóng **50–92 %** | Hình phẳng mà vẫn "thở"; chỗ yên đã có sẵn ở thẻ và đoạn giữ. Bài thử bàn giao để nhiều cảnh `CAM.hold` → yên 35 %, phóng 29 %, trượt. Bản 87 điểm thì ngược lại: phóng đều 3 %/s mọi cảnh, không lúc nào yên → bị chê | 10/10 (máy đo), 60 % cảnh có zoom · số đích `vo\SO-DICH.json` |
| 4.2 | **Kéo lùi để hé lộ**: 1,4 → 1,0 trong 1,2–3 s, chậm dần cuối, rồi trôi tiếp. Dùng cho: quy mô, hoá ra là màn hình / ảnh, ẩn dụ lộ ra | Người xem "à" một cái, vì thông tin được cho từ từ | 9/10 |
| 4.3 | Cảnh thoại dài: **đẩy từng nấc theo câu** (cắt cứng 1,0 → 1,25 → 1,5) | Tăng căng thẳng mà không cần vẽ thêm | 2/10 rõ |
| 4.4 | Lia ngang theo vật, hàng người, bảng ghim; lia xuyên tường; nghiêng lên từ đồ vật lên mặt | Nối 2 thứ trong 1 cú, không cần cắt | 7/10 |
| 4.5 | Góc cực (mắt cá, dưới lên, trên xuống, nghiêng khung 6–10°) phải **vẽ bản riêng cho góc đó**, không xoay hình phẳng | Hình xoay lộ ngay là giả | 4/10 |
| 4.6 | Tỉ lệ cỡ khung (ước, đếm trên kênh mẫu): trung 30–45 % · cận 12–35 % (cận của kênh mẫu = cắt ngang ngực, đầu to vừa, xem 4.6.2) · toàn 15–25 % · **qua vai 8–15 % số cảnh (20–40 lần / video)** · cận vật / giấy / màn 20–30 % · trên xuống 3–5 % | Đổi cỡ liên tục là một phần của "nhịp" | 10/10 |
| 4.6.1 | → phụ lục | | |
| 4.6.2 | **Cỡ người trong khung:** đầu chiếm **25–45 % chiều cao khung** ở cảnh có người chính; khung chặt, hay cắt ngang gối hoặc ngang ngực, người tiền cảnh **bị mép khung cắt**. 2 người thường chiếm gần hết khung. Cận thật (đầu to hơn) chỉ khi câu cần mặt | Kênh mẫu hay cắt ngang ngực, người to trong khung; bản đầu đa số trung / toàn cảnh nên người nhỏ, nhìn khác kênh | AKrjI9 46.0–46.5, 54.0 · 1GowFT 227.0 |
| 4.7 | **Không lệch lớp (parallax)**: cả khung là 1 tấm | Giữ chất "sách tranh" | chưa thấy video nào lệch lớp |
| 4.8 | **Không** lấy Jobs làm đích (yên 3 %, zoom 90 %, cảnh 4,4 s) | Đó là cực, và là video thường | — |
| 4.9 | **Đích là số đo, không phải số đặt.** Đặt máy bằng `CAM.zoom(t, z0, rate, cx, cy)` (`rate` 0,01–0,018 = 1–1,8 %/s), rồi đo lại bằng `do_nhip.py` (mục 17) trước khi báo xong | Số đặt và số máy đo thường lệch nhau | đo đoạn 60 s |
| 4.10 | **Vật lớn bay vào nhanh hoặc vật đổi hình trên nền trơn bị máy đo đếm là cú cắt** (phong bì trượt 0,45 s; phong bì → nút phát trên nền phẳng). Cho vật vào ≥ 0,8 s, nền cảnh ẩn dụ có vân / đồ phụ (bàn gỗ, cốc) để mắt bám | Giữ số cắt / phút trong dải 12,6–21,2 | đo đoạn 60 s: 23,8 → 21,0 cắt / phút |

---

## 5 · NHÂN VẬT

### 5.1 Khung người

| # | Luật | Vì sao |
|---|---|---|
| 5.1.1 | Đầu **~40 % chiều cao** người lớn (`nv2.js`: bán kính 118 / cao 620, trẻ con 45–50 %), to cỡ vai, đè lên đỉnh thân. Mỗi vai lệch ±3 % để khỏi "đúc khuôn". Đầu rộng **1,0–1,15× thân** | Đầu to = mặt đọc được ở cỡ nhỏ trên điện thoại |
| 5.1.2 | Đầu **tròn** (đời mới gần như tròn hẳn, không dẹt), **mặt nằm thấp**: mắt dưới tâm đầu, miệng nhỏ ở nửa dưới, tóc phủ nửa trên. Kính gọng chữ nhật. **Viền đầu luôn bị phá** bởi khối tóc, râu, mũ, búi hay kính lòi ra | Phá viền làm mỗi người có một bóng dáng riêng, nhận ra được cả khi quay lưng. Lượt dựng trước làm "quả trứng trơn" nên mọi người giống nhau · đời mới 1GowFT 24.5, 108.5 |
| 5.1.3 | **Không cổ.** Đầu đè lên mép trên thân 3–6 %, cổ áo làm khớp nối. Quay lưng thì lộ mẩu gáy da dưới tóc | 15/15 |
| 5.1.4 | Thân **trứng / hạt đậu**: vai hẹp, hông nở, đáy tròn, **không vai vuông**. Nữ mặc váy chuông. Quay lưng thì thân giữ nguyên khối, chỉ bỏ ve áo, cúc, cà vạt | 15/15 |
| 5.1.5 | **Tay = que một nét đen, cong mềm, đầu nét tròn, KHÔNG khuỷu, KHÔNG bàn tay, KHÔNG tay áo**, dày ≈ nét viền, mọc ở mép vai (`arms` trong `nv2.js`). Cầm vật thì **vật nằm ngay đầu que** (`hold`). Chỉ tay = nắm đen + ngón trỏ (`point: true`). Góc nhọn chỉ khi gập hẳn (chống cằm, GSkySD 15) — nv2 chưa có, xem mục 18 | Một nét nói được mọi cử chỉ mà không làm rối hình. Khuôn cũ RX làm tay 2 đốt nên trông như người máy; bản 87 điểm làm tay gấp khúc, tay ống có tay áo, bàn tay tròn → bị chê |
| 5.1.6 | Chân: 2 que một nét, cong nhẹ (đi thì cong gập gối nhẹ), móc chân ngắn xiên ra ngoài (bỏ ở người xa). **Luôn có bóng elip** xám mờ dưới chân, rộng ≈ thân +20 %; khi chạy / nhảy thì bóng rời chân | Không có bóng là người "lơ lửng". Đây là lỗi Rockefeller V1–V3 |
| 5.1.7 | Nét viền đen `#0a0a0a`, đều, không run. **Người: ~7 px @1080 ở trung / toàn cảnh, cận dày lên theo cỡ đầu ~11–13 px @1080** (1GowFT 227.0). `nv2.js` tự tính nét theo cỡ đầu, người tí hon có trần để khỏi thành cục đen. Nét nền / đồ vật nhân hệ số chung `KIEU.lwk` = 1,4 trong `vo\kieu.js` (từng cảnh đổi được qua `shot.lwk`) | Giữ cảm giác cùng một cây bút qua mọi cỡ khung. Bản đầu tính nét theo khung 720 nên người chỉ ra 4–5 px, mảnh hơn kênh mẫu |
| 5.1.8 | **v1.6 · Tay dài tối đa ≈ 1 thân** (đo thẳng vai → đầu tay ≤ 1,05 × chiều cao thân = 258 đơn vị người; thân = `NV_T.bot − NV_T.top` = 246). Vật ở xa hơn: **cho người bước lại gần** (dời `x` / `y`, thêm `walk` lúc đi tới) hoặc **cầm que chỉ** (`arm.que`, `queChi`). Cố ý dài (bàn tay vô hình thò từ mép khung 5.2, tay khuất sau bàn) thì ghi `dai: true`. `nv2.js` v1.6 **không kẹp tay** (giữ hình bản cũ), chỉ in 1 dòng `[tay dài]` khi chụp; máy `soat_tay.js` chặn (K14). Kẹp tay tự động để v2 | Tay que vươn nửa màn hình làm người thành con rối cao su, mất cảm giác thân trứng chắc. Chủ kênh chê "tay dài" ở video dựng 13/12 (tay 2,37 thân); máy đo thêm 4 chỗ 1,35–2,07 thân |

### 5.2 Bàn tay — chỉ vẽ khi bàn tay chính là ý

| Khi | Vẽ |
|---|---|
| Cầm vật (mặc định) | **Không bàn tay**: vật nằm ngay đầu que (`hold`), hoặc nét quấn quanh cán. Vật vẽ kỹ hơn tay |
| Ôm vật to | 2 que vòng ôm 2 mép vật, thấy được ở 2 mép, không vẽ bàn tay |
| Chỉ tay | Nắm tay đen tròn + 1 ngón trỏ (trung, cận); không ngón ở xa |
| Bắt tay | 2 nét gặp nhau thành **một nút đen tròn** |
| Thì thầm | Bàn tay đen khum che miệng |
| Đập bàn / gõ cửa | Đầu nét thành cục tròn |
| Nắm đấm / súng cận chiếm khung | Bàn tay 4 ngón thật (da hoặc găng đen) |
| **Bàn tay vô hình** | 1 nét tay đen dài thò vào từ ngoài mép khung để đóng dấu, viết, hất quân cờ. Hàng chục tay chỉ trỏ = bị cả hội đồng quay lưng. (v1.6: ghi `dai: true` cho tay đó, 5.1.8) |
| **Chỉ vật ở xa** (bảng, biểu đồ, bản đồ) **v1.6** | **Que chỉ** gỗ sẫm mảnh viền đen, đầu que đen, nắm đen ở chỗ cầm: `arm.que: [x, y]` (que tới đúng điểm) hoặc `arm.que: số` (que dài nối hướng tay). Tay vẫn ngắn tự nhiên, không kéo dài quá 1 thân (5.1.8) |

**Vì sao:** bàn tay hiếm thì mỗi lần có bàn tay, người xem biết đó là cử chỉ quan trọng.

### 5.3 Tô màu + bóng

| # | Luật | Vì sao |
|---|---|---|
| 5.3.1 | Mỗi mảng tô **1 màu phẳng + 1 bóng mép cứng NHẸ** cùng tông, chỉ tối hơn một chút. Không chuyển màu trên người, **không viền sáng** quanh người / tay | Chất "sách tranh". Bóng loang mềm là dấu hình AI. Bản 87 điểm bóng nặng + viền sáng → bị chê |
| 5.3.2 | **Lưỡi liềm bóng trên đầu**: mảnh, tối nhẹ, nằm phía sau đầu (ngược hướng nhìn) ở `nv2.js`. Nhìn thẳng thì nằm **dưới-phải** (đèn mặc định trên-trái). 3/4 hay nghiêng thì dồn về **phía gáy**. **Có nguồn sáng trong cảnh thì nằm phía đối diện nguồn, luật này thắng mọi luật khác** | Đầu tròn thành khối 3D chỉ bằng 1 mảng. Hướng bóng theo đèn cho người xem tin cảnh có thật (phân xử trên 12 khung cận, 11/12) |
| 5.3.3 | Áo: **1 màu trầm dịu + 1 dải sáng nhạt ngang vai + 1 dải tối nhẹ ở mép xa** (bóng nhẹ, mép cứng, bản sao lệch của hình áo, không phải chữ nhật đứng) | Thân có khối mà không cần vẽ nếp · đời mới 1GowFT 108.5 |
| 5.3.4 | Tóc là **khối "mũ" riêng có viền đen, phồng ra ngoài viền đầu**, 2 tông, 1 vệt sáng cung, 1–3 nét sợi. **Mỗi vai một dáng tóc riêng**, không tô lại màu cùng một khuôn tóc | Tóc là thứ chính để phân biệt người |
| 5.3.5 | Râu / ria là **khối màu đặt lên đầu**, không phải nét. Râu lún phún = chấm xám | — |
| 5.3.6 | Chất liệu chỉ bằng **dấu nhỏ**: 2–3 dấu "~" trên áo da, 2 vệt loá chéo trên kính | Gợi chất mà không làm rối |
| 5.3.7 | Chuyển màu mềm **chỉ** có ở lớp ánh sáng phủ lên nhân vật (mục 8) và ở thumbnail | — |

### 5.4 Màu da = vai (dàn cảnh bằng màu)

| Tầng | Màu | Dùng cho |
|---|---|---|
| 1 | Da be / đào `#E8C5A8 · #EED3AE · #D9C2A5`, bóng tối hơn 1 bậc | Vai chính + **người thật có tên** (kể cả xuất hiện 3 s). Người có tên được tô đúng tông thật (be → nâu đậm) |
| 2 | **Mặt trắng** `#F4F4F2` + lưỡi liềm xám `#CFCFCF` | Vai vô danh, hư cấu, dùng 1 lần |
| 3 | Mặt xám / nửa trên mặt xám che mắt | Nạn nhân giấu danh tính |
| 4 | **Đầu đen trơn** không mặt (chỉ khi vai thoáng qua, ≤ 1 cảnh, không làm gì) · **kẻ xấu có diễn** thì vẽ mặt bình thường (mặt trắng hoặc có da), như sếp ở bản ví dụ | Kẻ quyền lực không nêu tên, người bí ẩn. Đầu đen trơn mà phải nhếch mép, đếm tiền, nghe báo cáo thì người xem không đọc được ý |
| 5 | Xám không mặt | Đám đông nền (mục 5.10) |
| Đặc biệt | Người chết trong ảnh → xám · bệnh → tím / xám xanh · giận sôi → cả mặt hồng đỏ · hồi tưởng → cả người xám | — |

**Vì sao:** người xem biết ngay ai quan trọng mà không cần đọc tên. Người chưa được nhắc tới thì xám, được nhắc tới thì hiện màu. **Cho phép:** người thật nhưng chỉ là vai phụ được để mặt trắng, nếu khung đã có ≥ 2 người có da (tránh loãng điểm nhìn). Bản kênh mẫu cũng không đều ở chỗ này (Jobs, Anthropic cho mọi vai có da).

### 5.5 Góc nhìn

| # | Luật | Vì sao |
|---|---|---|
| 5.5.1 | Tỉ lệ góc trong cảnh có người: **3/4 ~40 % · nhìn thẳng ~25 % · quay lưng + 3/4 sau ~22 % · nghiêng hẳn ~8 % · trên xuống / dưới lên ~5 %** | Người trong phim nhìn nhau chứ không nhìn khán giả, nên người xem "lén nhìn" một chuyện có thật. Lượt dựng lại trước: 0/9 cảnh 3/4 / quay lưng, máy tự dựng 79 % nhìn thẳng → trông như slide |
| 5.5.2 | Nhìn thẳng chỉ dùng cho: cận tuyên bố, độc thoại, phản ứng 1 người, cảnh ý tưởng nền trơn | — |
| 5.5.3 | **3/4** (`look` 0..1): đầu vẫn tròn, **cả cụm mắt-mày-miệng-kính-ria trượt về mép phía nhìn**, cách mép 15–25 % đường kính. Tóc phình dày về phía gáy. Gọng kính kéo ra / lòi khỏi viền đầu ở mép xa | Mặt thành "cửa sổ khoét trong tóc", đọc hướng nhìn ngay |
| 5.5.4 | **Nghiêng hẳn**: 1 mắt + 1 nét mày sát mép trước, miệng chạm mép. Mũi đặc điểm / ria / kính lòi ra ngoài viền tròn. Dùng cho 2 người đối mặt cùng khung | — |
| 5.5.5 | **Quay lưng**: tóc phủ ~2/3 trên đầu, đáy lộ lưỡi liềm da gáy tối hơn mặt. **Phải để mép tai, mép má hoặc gọng kính ló ra viền đầu**, nếu không đầu thành quả bóng. Người lạ quay lưng → đầu xám đặc | — |
| 5.5.5b | **3/4 sau** (`back: true` trong `nv2.js`, theo 1GowFT 203.5–214.0): tóc phủ đỉnh + nửa sau đầu, **da chia 2 tông bằng một đường cong rõ**, mép kính + mắt + khoé miệng lộ ở rìa trước. Người hói có vành tóc sau gáy. Dùng cho qua vai và người tiền cảnh | Bản đầu S03 là cái đầu hói trơn to, S15 là khối tóc tròn → mất dáng người |
| 5.5.5c | **Mũ, vương miện vẫn hiện khi quay lưng / 3/4 sau** (`crown`, `cap` của `drawChar`; từ v1.2 nv2 tự vẽ ở nhánh `back`) | Đồ nhận vai (vua, cảnh sát) mất khi quay lưng thì người xem không biết ai là ai |
| 5.5.6 | **Qua vai**: gáy / má người gần chiếm **1/4–1/3 khung**, cắt mép dưới + bên, to 1,5–2× người kia, **tối như bóng cắt**. Đảo góc ngược 2 chiều như phim. **≥ 1/4 số cảnh có người** là qua vai (K3) | Xương sống của hội thoại (13/15). Người xem ngồi ngay sau lưng nhân vật |
| 5.5.7 | Trên xuống: đầu to, thân tịt, mặt dồn đáy đầu; trên cao hẳn thì vẽ đỉnh đầu thật. Dưới lên: hiếm với người | — |

### 5.6 Dáng

Dáng là **bản vẽ đổi cứng**, không xoay 3D. Thân giữ khối trứng, chỉ gập chân, đổi tay que, đổi đầu. Thân được uốn cong khi cúi hay rón rén. Tư liệu học nội bộ ghi 26 dáng, mỗi dáng ứng với 1 khung kênh mẫu. Dáng có trong kênh mẫu thì giữ và **vẽ bằng que nv2**; cách vẽ cũ (tay khuỷu, tay ống) đã bỏ (phụ lục).

| Dáng (mã dáng · khung mẫu) | Trạng thái | Ghi chú |
|---|---|---|
| Đứng tay buông | **đã vẽ bằng nv2** | — |
| Đứng hai tay sau lưng (B1 · 1GowFT 24.5) | **đã vẽ** | S07 bản ví dụ |
| Hai tay sau gáy | **đã vẽ** | S20 (sếp ngả ghế) |
| Đi ngang chân chữ X (B2 · AKrjI9 108) | **đã vẽ** | chân que cong gập gối nhẹ (AKrjI9 54.5), thân phải dời |
| Ngồi sau bàn (B6 · adpt6K 35) | **đã vẽ** | bàn chéo 15–25°, tay que đặt lên mặt bàn hoặc cầm giấy (5.6.12) |
| Ngồi ghế văn phòng ngả lưng (B5 · H5GYXh 249) | **đã vẽ** | S20 |
| Chỉ tay nắm đen + ngón trỏ (B14 · GSkySD 73) | **đã vẽ** | không dùng 3 ngón que |
| Cầm vật (vật ở đầu que) · hai tay giơ vật (B15 · 1GowFT 387) | **đã vẽ** | S02 giơ hồ sơ, S08 giơ hộp băng |
| Quay 3/4, 3/4 sau, quay lưng, qua vai (A2, A3, A5, A6, A7) | **đã vẽ** | 5.5.3, 5.5.5, 5.5.5b, 5.5.6 |
| Đi về ống kính (B3) · chạy bóng rời chân (B4) | chưa vẽ bằng nv2 | chạy: tay que cong mềm, không khuỷu |
| Ôm thùng đi (B19 · eS1zZK 4.5) | chưa vẽ | 2 que ôm 2 mép thùng, không bàn tay |
| Bắt tay nút đen (B22) · khoác vai (B23 · eS1zZK 540) | chưa vẽ | 2 que gặp nhau thành 1 nút đen |
| Viết bảng quay lưng (B21) · gọi điện (B20) · thì thầm tay khum (B24) | chưa vẽ | bàn tay khum là ngoại lệ ở 5.2 |
| Khoanh tay 1 nét vắt (B16 · rkJ9v 763.5) | chưa vẽ | nét vắt phải đi qua mảng sáng (sơ mi), không đi trên áo tối |
| Chống hông (B17 · npoPed 70) | chưa vẽ | kênh mẫu có dáng này |
| Chống cằm (B18 · GSkySD 15) | chưa vẽ | ⚠ khung mẫu có khuỷu nhọn, nv2 không khuỷu → chỗ phân vân (mục 18) |
| Ngồi sofa (B7) · cúi gập (B13) · rón rén (B26) | chưa vẽ | vẽ lại bằng que khi đề cần |
| Ngồi gục / ngồi bệt ôm gối (B8 · sMH8Wc 900) | **đã vẽ** (v1.3) | `drawChar({..., dang: 'ngoiGuc', tay: 'buong' \| 'omGoi'})`, `y` = mặt sàn, gối nhọn, đầu gục + chúi tới (`guc` 0..1) |
| Ôm đầu (1GowFT 199 · GSkySD 233) | **đã vẽ** (v1.3) | `dang: 'omDau'`; tay que vòng từ mép thân lên, đầu que chạm 2 bên đầu, vẽ đè lên đầu (không bị đầu che); `dangK` 0..1 đổi dáng qua 0,2–0,3 s |
| Quỳ 1 / 2 gối (B9, B10) · nằm giường (B11) · nằm sấp ngã (B12) · ngủ gục bàn (B25) | chưa vẽ | tay que, không khuỷu |

| # | Luật | Vì sao |
|---|---|---|
| 5.6.1 | **Đi bộ thật**: 2 que bắt chéo chữ X kiểu kéo cắt luân phiên, gối gập nhẹ, thân nhún. **Không trượt** | Trượt là dấu hiệu rẻ tiền dễ thấy nhất |
| 5.6.2 | Cử chỉ đổi trong 0,6–0,75 s (5–10 hình) rồi **giữ 1–3 s**. Không đung đưa đều như máy đếm nhịp | Cử chỉ theo ý câu thì mới có nghĩa |
| 5.6.3 | Ngồi bàn: **tay que đặt lên mặt bàn** hoặc cầm vật trên bàn, không chĩa thẳng xuống như cột | — |
| 5.6.4 | **Vai chính phải "làm"** (đi, chỉ, cầm, ôm đầu, đập bàn), không chỉ đứng | Epstein: vai chính đứng thẳng mặt trung tính → video thường |
| 5.6.5 | Quay đầu = đổi bản vẽ cứng hoặc 3 vạch chuyển động sau gáy. **Cấm hoà tan 2 tư thế** | Hoà tan ra "mặt ma 2 lớp" (lỗi kênh mẫu Wolf 13:01) |
| 5.6.6 | **Cấm đi tại chỗ**: chân đang bước (`walk: t` trong `nv2.js`) thì thân phải dời. Soát bằng mắt trên lưới 2 khung/giây (`luoi.py`) | Vòng 1 S02: 3 người "đi" mà không tiến |
| 5.6.7 | **Dáng cầm phải thấy đủ 2 tay** (dùng dáng chỉ / cầm, không dùng dáng đi khi đang ôm đồ). **Khoanh tay trước bụng không phải dáng đứng mặc định** — đám đông mặc định đứng tay buông | S13 vòng 1 cầm băng mà không thấy tay |
| 5.6.8 | **Nhìn sau lưng thì không có miệng**; tay đặt gần cằm không được đọc ra râu; mảng tóc bạc phải nằm trên đầu, không lơ lửng | Lỗi S04 vòng 1 |
| 5.6.9 | **Mọi cảnh có người ghi trường `lam` trong bảng cảnh = động từ + vật cụ thể** ("nhét phong bì vào thùng thư"), không ghi "đứng". Tự soát bảng cảnh | Ép vai chính "làm" (5.6.4) ngay từ bảng cảnh, không đợi lúc vẽ |
| 5.6.10 | Tay không dài quá **1,5 lần** chiều cao thân, không để tay dài như sợi dây | — |
| 5.6.11 | → phụ lục | |
| 5.6.12 | **Tay + ngồi sau bàn:** (1) tay que một nét cong mềm, không khuỷu, không bàn tay, không tay áo (5.1.5); cầm vật thì vật ở đầu que. (2) Tay đổi dáng qua vài khung theo câu, rồi giữ (S20: trên bàn → trước ngực → dưới cằm → sau gáy); **không có khung tay chĩa ngang** vô nghĩa. (3) Người sau bàn: **bàn / quầy chéo 15–25°** (`banCheo` trong `vo\nen.js`), sếp to sau bàn, mép bàn ngang bụng, tay que đặt lên mặt bàn hoặc đẩy / cầm tờ giấy; người tiền cảnh bị mép khung cắt (AKrjI9 46.0–46.5). (4) Trên bàn 2–3 đồ kể chuyện, 3 cảnh cùng phòng thì khác phông | Kênh mẫu dùng tay que mảnh ở mọi cảnh, kể cả sau bàn. Bản ví dụ có tay que, đã qua |
| 5.6.13 | **Tay mặc định = buông**: `drawChar` không có `arms` thì nv2 vẽ 2 tay que buông xuôi (`TAY_BUONG`). Muốn không tay thì ghi rõ `arms: []`. Muốn bóng thoại tự đặt cạnh đầu (tránh mũ / vương miện) thì dùng `sayNguoi(lines, ch)` (10.3.1); toạ độ miệng / đỉnh đầu: `diemDau(ch)` | Bài thử bàn giao lần 2 vấp ở chỗ `drawChar` thiếu `arms`. Mặc định an toàn hơn |
| 5.6.14 | **Người phản ứng ở cảnh kết dùng dáng sẵn `omDau` / `ngoiGuc`**, không tự chế tay. Tay que cong 2 điểm uốn (`c1`, `c2`) vẫn là 1 nét mềm, không khuỷu | Bài thử bàn giao 3 tự chế tay ôm đầu thì tay bị đầu che, dáng không đạt |

### 5.7 Nét mặt

| # | Luật |
|---|---|
| 5.7.1 | Mắt mặc định: **chấm bầu dục đen dọc nhỏ**, không tròng trắng, không chấm sáng, đặt thấp (dưới tâm đầu). **Mặt to theo đầu**: hai mắt cách nhau **~29 % bề ngang đầu** (AKrjI9 46.5), kính rộng **~50 %** bề ngang đầu (1GowFT 226.5); mắt, miệng, mày to theo (`nv2.js` tự tính) |
| 5.7.2 | Bộ mắt: nhắm cung lồi (cười) · cung võng (buồn, ngủ) · mí ngang cắt nửa (chán, tự mãn) · `> <` (đau, hoảng) · chữ "T" (cau quyết) · X (ngất) · xoáy ốc (choáng). Tròn to có con ngươi chỉ dành cho thumbnail |
| 5.7.3 | **Mày chỉ có khi có cảm xúc**: V = giận, ∧ = lo/buồn, 1 bên nhướng = nghi. Vai chính có tên được giữ mày mảnh trung tính. **Vì sao:** mày ở mọi khung thì mặt nào cũng "đang diễn", không còn chỗ để cảm xúc nổi lên (lỗi Rockefeller V1–V3) |
| 5.7.4 | Miệng đổi hình cứng: gạch (mặc định) · o / hạt (đang nói) · D trắng (cười to, **để dành cho câu chốt**, không dùng khi mày giận) · hình thang đen lưỡi đỏ (hét) · răng lưới ô + mắt nheo (cười gian) · gợn sóng (lo) |
| 5.7.5 | Dấu phụ: mồ hôi xanh 1–3 giọt · lệ mức 1 (1 giọt) / mức 2 (2 dòng xanh lơ chảy tới cằm) · gân giận chữ thập · mây nghĩ chứa hình · z z · ??? · sao 4 cánh (đắc ý) |
| 5.7.6 | **Không mũi, không tai**, trừ khi đó là dấu nhận ra người (mũi to đặc trưng của một nhân vật lịch sử) |
| 5.7.7 | Già theo bậc: thêm dần nếp "( )" khoé miệng → vạch trán → chân chim → túi mắt; tóc đen → xám → vành móng ngựa bạc. Một người nhiều tuổi thì **giữ** khuôn đầu, mắt, màu da và **đổi** tóc, áo, nếp mặt; màu áo là sợi chỉ nối các tuổi |
| 5.7.8 | **Bộ nét mặt cận** đổi theo nhịp lời: mày + nếp chỉ thêm khi có cảm xúc; lúc trung tính giữ mặt sạch. Cận phải có 1 lần đổi nét đúng chữ. Bản ví dụ: S04 mím môi nhịn cười rồi bật cười đúng chữ "laugh", S20 nhắm mắt cười đúng "can't lose". Cận mà mặt đứng yên = phí cỡ cảnh to nhất. Giá trị `eyes`, `mouth`, `brows` có sẵn: `vo\HAM.md` mục 2 |

### 5.8 Nhận ra người thật

| # | Luật | Vì sao |
|---|---|---|
| 5.8.1 | **Không vẽ giống mặt.** Giữ khuôn chung, chỉ thêm **1–2 dấu nhận ra** (tóc lạ, kính, râu, mũ, áo đặc trưng) | Nhận ra mà không thành tranh biếm hoạ |
| 5.8.2 | Lần đầu xuất hiện: **nhãn tên viết tay trắng viền đen (Kaushan) + mũi tên cong chỉ vào NGƯỜI** (`nameTag`), không chỉ vào tờ giấy hay vật; tên công ty có 2 người sáng lập thì 2 mũi tên tới 2 người (tsZIyy 26.0, PJ4QiF 1.0). Có thể thêm dòng chức danh nhỏ | 10/10 · bản ví dụ S06 |
| 5.8.3 | Thêm biển tên vàng trên bàn / thẻ ngực khi là cảnh công việc | 8/10 |

### 5.9 Người châu Á / đề Việt (bắt buộc với kênh Việt)

| # | Làm | Không làm |
|---|---|---|
| 5.9.1 | Dân thường mặt trắng như mọi vai vô danh; người có tên da be | **Không tô da vàng** để chỉ người châu Á |
| 5.9.2 | Mắt chấm tròn hoặc dẹt nhẹ | **Không** mắt 1 gạch / xếch / híp (lỗi kênh mẫu ở lính Nhật, Singapore 261 s) |
| 5.9.3 | Nhận ra bằng **đồ + bối cảnh đúng thời**: áo bà ba, khăn rằn, áo dài, áo Tôn Trung, mũ cối, dép tổ ong, xe đạp Thống Nhất, tem phiếu; hiện đại: áo chống nắng, mũ bảo hiểm, xe máy. **Đồ sẵn của bộ (v1.4)**, không tự vẽ qua `after`: `drawChar({..., outfit: 'aoThe', mu: 'khanXep'})` (áo the + khăn xếp, người có chức sắc đầu thế kỷ 20) · `mu: 'nonLa'` (chỉ ở bến, chợ, đồng, 5.9.4) · `mu: 'muCat'` (người Pháp) · đồ `tauHoiNuoc`, `tienDong` / `xauTien`, `banTho`. Tiền Việt xưa: `moneyBag(..., { dau: 'dong' })` hoặc `{ dau: false }`, **không để dấu `$`**. **v1.5:** gánh hàng `donGanh` + `thung` (đồ trong thúng: `doCu`, `rau`, `tien`), 7 món đồ cũ `doCu`; phố `nenPhoVietXua` / `nhaPhoViet` (7.23) | Bài thử bàn giao 4 tự vẽ khăn xếp ra mũ len kẻ sọc, áo the thành khối đen |
| 5.9.4 | Nón lá **chỉ khi đúng cảnh** (nông thôn, chợ) | Không dùng nón lá làm ký hiệu "người Việt" chung |
| 5.9.5 | Chữ trên màn là **tiếng Việt có dấu thật**; tên báo hư cấu | — |
| 5.9.6 | **Bản đồ Việt Nam luôn có Hoàng Sa + Trường Sa**, tô cùng màu đất Việt Nam, **và hai quần đảo cân nhau** (v1.5): cùng số đảo, cùng cỡ chấm, cùng cỡ nhãn ở mọi cỡ bản đồ (đầy khung 12/12 · thu nhỏ 8/8 · cỡ thế giới 4/4). Hoàng Sa gồm cụm Lưỡi Liềm, cụm An Vĩnh và các đảo lẻ (Tri Tôn, Linh Côn, Bạch Quy). Máy soát **TRƯỢT** khi thiếu một quần đảo, khi bên ít dưới 3/4 số đảo bên nhiều (**3/4, không phải 1/2**: ở mức 1/2 máy không bắt được bản 6/10 của bài thử Bạch Thái Bưởi; Tab A duyệt 12/12), khi chỉ 1 quần đảo có nhãn, hoặc khi cỡ nhãn chênh quá 25 %. Quần đảo hay nhãn tự vẽ ngoài `banDo` thì máy không thấy, phải soát bằng mắt. Bài thử bàn giao 5: Hoàng Sa 3 chấm cạnh Trường Sa 12 đảo, trông như phụ. Vẽ bằng `banDo` vùng `viet-nam` (v1.4: nhãn "Hoàng Sa", "Trường Sa" bật sẵn, Lào / Campuchia khác màu Trung Quốc) hoặc `the-gioi` (cũng đủ 2 quần đảo). **Máy chặn:** khung nào có Biển Đông (105–121°E, 5–22°N) mà thiếu đảo thì `banDo` báo `LOI_BAN_DO` và `soat_mep.py` in **TRƯỢT**. Không tự vẽ bản đồ Việt Nam ngoài `banDo` (máy không soát được) | Luật cứng, không ngoại lệ |
| 5.9.7 | Đề nhiều nhóm người: phân biệt bằng trang phục, xung đột thì dùng ẩn dụ không gán nhóm nào là ác | Không châm biếm chính trị đương thời |

### 5.10 Đám đông + người xa (9 bậc)

| Bậc | Hình | Khi |
|---|---|---|
| A | Mỗi người 1 nét riêng, đủ mặt + màu | Nhóm có tên (hội đồng) |
| B | Mặt trắng + mũ / tóc / áo màu khác nhau | Người qua đường gần |
| C | Hạt đậu trắng trơn không tóc không áo | "Người thường", nhân viên vô danh |
| D | **Khối xám không mặt**, 2–3 tông xám xen kẽ theo hàng, có chân + bóng (`crowdMan`) | Vòng ngoài nhóm, hàng chờ, phố |
| E | **Hàng gáy tròn tối cắt mép dưới khung** (`khanGia`, `nguoiXemSau` trong `vo\nen.js`) | Khán giả, phóng viên |
| F | Bóng đen đặc (ngược sáng có viền sáng) | Khán phòng, người tí hon |
| G–I | Thân xám nét xám · hàng nét cung tay vẫy · biển đầu chấm kiểu vảy cá | Đám đông dày, mít tinh |

**Đám đông mặt hướng về máy (AKrjI9 41.0): dùng `damDong(t, o)`** (v1.3, `vo\nhan-vat\nv2.js`), **không** vẽ bằng vòng lặp `drawChar` (lộ cả hàng chân que, bài thử bàn giao 3 bị bắt). Hàng sau giấu chân, thân trứng chồng nhau; hàng đầu to có mặt + tóc, bị mép dưới cắt; tông xám lệch nhẹ; vài tay que vẫy giấy (`vay`, `giay`); nhún theo t. Mặc định phủ khung + biên khi máy lùi 0,8. Đám đông xa: `chan: true` (chỉ hàng đầu có chân + bóng). Chừa lối cho vai chính: `loi: [x, rộng]`. Đám nhìn từ sau (khán giả): `khanGia` (`vo\nen.js`).

**Ngưỡng cỡ:** người cao ≥ 1/6 khung thì đủ mặt + màu; 1/8–1/10 khung thì đầu chấm không mặt; xa hơn nữa thì bóng đen. Tiền cảnh gáy luôn tối nhất, lớp xa nhất nhạt nhất. **Vì sao:** chiều sâu rẻ nhất mà vẫn giữ mắt người xem ở vai chính. Lượt trước tô màu cho cả đám đông nên khung rối.

---

## 6 · DÀN CẢNH (ai nhìn ai)

| # | Luật | Vì sao |
|---|---|---|
| 6.1 | ~75 % cảnh có người thì người **nhìn nhau / nhìn vật / nhìn màn hình**. Thân hướng máy thì đầu vẫn xoay về người kia | Người xem là "con ruồi trên tường" |
| 6.2 | 2 người nói chuyện, 6 cách: 2 mép khung 3/4 quay vào nhau · cặp qua vai đảo chiều · sát mặt đối đầu · 2 bên bàn · **chia khung chéo răng cưa khi gọi điện** · 2 người nghiêng cùng khung | Đổi cách dàn giữ hội thoại không đơn điệu |
| 6.3 | **2 lớp chuyện trong 1 khung**: người tiền cảnh lớn phản ứng, chuyện khác diễn ra ở hậu cảnh | 1 khung kể 2 ý |
| 6.4 | Người làm việc với máy / nhìn vấn đề: **quay lưng hoặc 3/4 sau**, màn hình là chủ thể | — |
| 6.5 | **Cỡ người = quyền lực**: người thắng to ở tiền cảnh, kẻ thua bé tí ở giữa. Cô lập bằng khoảng trống | — |
| 6.6 | Người thứ 3 lấn mép khung (gáy, vai, mũ) để tạo lớp. Bàn tay vô hình thay cho vẽ thêm người | — |
| 6.7 | **Bỏ chính diện:** bàn / quầy đặt **chéo 15–25°** (`banCheo`: **mặc định đã cho góc nhìn bàn ~20°, không cần chỉnh**. Tham số `doNghieng` (tên cũ `goc` vẫn nhận) chỉ là độ dốc mép trước, 3–6, mặc định 4,1, **không phải góc bàn**; đặt `goc` > 10 thì bộ bỏ qua; xem `vo\HAM.md`), máy **lệch trục** (không đứng giữa nhìn thẳng vào tường). **Khung chặt**: cắt ngang gối hoặc ngang ngực, đầu sát mép trên; **người tiền cảnh bị mép khung cắt**. Bàn chéo ~6° là chưa đủ | Mọi bàn nằm ngang song song khung = cảnh dẹt như sân khấu. Kênh mẫu: AKrjI9 46.0–46.5, 54.0 · 1GowFT 202.0, 227.0 |
| 6.8 | **Cỡ người:** đầu người chính chiếm **25–45 % chiều cao khung** (4.6.2). 2 người thì chiếm gần hết khung | Bản đầu người nhỏ trong khung, nhìn khác kênh |

---

## 7 · NỀN

| # | Luật | Vì sao | Bằng chứng |
|---|---|---|---|
| 7.1 | **≥ 3 lớp**: tiền cảnh (gáy người / lưng ghế / bàn / lá to) · giữa (vai chính) · sau (tường + cửa sổ / phố). Cảnh lập nơi chốn và cảnh đông **4–5 lớp** | Có chiều sâu → người xem "bước vào" cảnh. Lượt dựng lại trước chỉ 2–3 lớp xếp hàng ngang như diềm | 15/15 |
| 7.2 | Phối cảnh 1 điểm tụ (sàn ca rô, bàn dài, dãy kệ chạy sâu, lối đi); nhà / toà tháp nhìn dưới lên. Nhìn thẳng chính diện chỉ cho cảnh lập / ẩn dụ, cảnh có người thì bàn chéo + máy lệch trục (6.7) | — | 15/15 · 1GowFT 170.0 |
| 7.3 | **Vật kể chuyện trên mọi bàn**: khung ảnh gia đình, lịch ghi năm, giấy vo viên, va li rỗng, thùng carton | Nền tự kể chuyện, người xem tinh mắt được thưởng | 12/12 |
| 7.4 | Chất liệu bằng dấu nhỏ, **chỉ ở chỗ khung mẫu có**: vài viên gạch rời thay cả bức tường, vết nứt chữ T, nét gạch ngắn làm vân. **Không tô chuyển** | — | — |
| 7.5 | **Đồ vật vẽ kỹ hơn người** (xe, tên lửa, chip, quân cờ có 2 tông + logo) | Người giản → đồ nổi; đồ là thứ đang được kể. Đồ phức tạp phải vẽ như hoạ sĩ, **không** khối code đơn giản (lỗi sofa / lốc xoáy / nhà hộp ở lượt trước) | 4/10 ghi rõ |
| 7.6 | Bóng elip xám dưới chân + dưới đồ đạc gần mọi cảnh (`soft` trong `vo\do-vat.js`) | Đồ "đứng" trên sàn | 6/10 ghi rõ |
| 7.7 | **Một bối cảnh lặp lại, chỉ đổi trạng thái** (ánh sáng, màu, đồ vật) để kể thời cuộc. Quay lại cảnh cũ thì đổi góc | Người xem thấy thời gian trôi trên cùng một chỗ | 6/15 |
| 7.8 | Cảnh không người (cận vật, giấy, màn hình, bản đồ, cảnh lập) **20–30 %** số cảnh. Trên ~25 % là quá tay | Epstein ~25 % giấy tờ cận → mắt phải đọc nhiều | — |
| 7.9 | Nền trơn ẩn dụ **≤ ~10 %** số cảnh, luôn có quầng bầu dục sáng sau chủ thể | Đời cũ (2008) 55 % nền xám trơn, đã bị bỏ | — |
| 7.10 | Kho bối cảnh hay dùng: văn phòng ngày · văn phòng đêm có màn hình · sân khấu đèn rọi · phòng xử án / quốc hội · phố theo thời kỳ · nhà máy / kho · bảng ghim chỉ đỏ · bản đồ · toà nhà thật (cảnh lập). Nền chung có sẵn: `vo\nen.js` (7.18) | — | `dung\CHI-MUC-KHUNG.md` |
| 7.11 | **Nền dày bằng vật liệu + đồ kể chuyện đúng cảnh** theo khung mẫu cùng loại (gạch, gỗ, khung cửa, cửa sổ, lịch, biển tên), không nhồi đồ, không đếm cho đủ số | Bản 87 điểm nhồi ≥ 10 vật / cảnh → lệch kênh mẫu | khung mẫu đặt cạnh |
| 7.12 | → phụ lục | | |
| 7.13 | **Kệ băng / kệ sách phải thấy gáy + nhãn + khối**, dãy kệ chạy sâu về điểm tụ (1GowFT 170.0). Cấm vạch màu thay hộp | S09/S12 vòng 1 bị chê "kệ là vạch màu" | — |
| 7.14 | → phụ lục | | |
| 7.15 | **Biển hiệu thương hiệu thật**: giữ màu được, **không chép dáng logo** (vé xé, khung đặc trưng); chữ trên biển viết bằng phông chữ trên vật (Patrick Hand nghiêng, 10.1.3) trong hình chữ nhật đơn. **Nút phát:** không vẽ chữ nhật đỏ có tam giác trắng giữa (đọc ra YouTube + rủi ro nhãn hiệu); giữ vật của câu chuyện (phong bì → nút phát vẽ tay không chữ, bản ví dụ S06) | Học tay nghề, không chép nhận diện | S09 vòng 1 |
| 7.16 | **Góc phòng chéo:** cảnh văn phòng có người đặt bàn chéo 15–25° (6.7, `banCheo`) | Mọi bàn nằm ngang song song khung = cảnh dẹt như sân khấu | — |
| 7.17 | **Đồ không lặp:** một vật y hệt chỉ được ở **tối đa 2 bối cảnh**; mỗi cảnh có **1 vật kể chuyện riêng** chỉ cảnh đó có. Tự soát trên lưới | Tranh núi lặp ~6 cảnh, đồng hồ 4 cảnh → người xem thấy "đồ kho", không thấy phòng của ai | — |
| 7.18 | **Nền phủ kín khung.** Dùng nền chung `vo\nen.js` (`nenCanhLap`, `nenMatTienGach`, `nenPhongGiamDoc` + `banCheo`, `nenVanPhongDem` + `banDem`, `nenSanKhau` + `khanGia` + `bucNoi`): mặc định phủ kín khung + biên 20 % mỗi phía. Cảnh tự vẽ nền thì gọi `nenPhu('#mã màu')` đầu tiên. Đổi bố cục qua tham số, đừng dùng nguyên bố cục mặc định cho mọi cảnh (16.3). Soát bằng `soat_mep.py` | Máy lùi / lia mà nền chỉ vừa khung thì hở mép trắng | nền `nen.js` đã thử lùi 0,8, lia ±80: 0 điểm hở (`vo\HAM.md` mục 7) |
| 7.19 | **Nền ngoài trời dày** theo tsZIyy 24.5: cây nhiều cụm 2 tông ở hai mép, đồi nhiều lớp, núi xa nhạt, lối đất cong. Có sẵn: `nenNgoaiTroiCo` (đồng cỏ), `nenNgoaiTroiTuyet` (mùa đông), `nenBenCang` (bến, tàu buồm) + đồ cảnh `cayThong`, `tangDa`, `nhaGo`, `coBay`, `tuyetRoi`, `tauBuom`. **Tuyết màu kem hơi ấm**, không trắng xanh; trời xanh nhạt; điểm ấm bằng nhà gỗ, cửa sổ vàng, cờ đỏ. Màu: `ngoai_troi_co`, `ngoai_troi_tuyet`, `ben_cang` trong `mau_nen_mac_dinh` | Bài thử bàn giao lần 2: cảnh ngoài trời S01, S17 đo LẠNH, xám trung tính 32–36 %, giám khảo bắt | tsZIyy 24.5 · `may\thu-nen\` |
| 7.20 | **Hạ sáng bằng khối tối ở mép và tiền cảnh** (cây, đá, lưng người, mép bàn, bóng tường; **nằm trong khung nhìn 1280×720**: vẽ ngoài khung, vd y > 720, chỉ hiện khi máy lùi, không hạ sáng được), **không bao giờ bằng cách làm xám cả cảnh** (vấp 22) | Phủ xám cả khung làm mất điểm trắng và ra cảnh "đục" lạnh. Khối tối ở mép vừa hạ L vừa gom mắt vào giữa, đúng viền / giữa 0,85–0,96 | tsZIyy 24.5 · 1GowFT 227.0 |
| 7.21 | **Cửa sổ theo thời.** `ngoai: 'pho'` / `'dem'` của `nenPhongGiamDoc` và cửa sổ của `nenVanPhongDem` là toà cao tầng kính, chỉ hợp đề đời nay. **Đề lịch sử đặt `thoi: 'xua'`**: phố cổ thấp tầng (mái dốc, ống khói, cửa sổ ô nhỏ, tháp chuông xa), đêm thì cửa sổ vàng ấm. Hoặc `ngoai: 'cay'` / `'troi'`. Cửa tự vẽ thì gọi `canhNgoaiCua` (v1.3) | Bài thử bàn giao 3 (Paris 1719): cửa sổ ra cao ốc kính, sai thời | `vo\HAM.md` |
| 7.22 | **Bến / sông chiều tà và đêm**: `nenBenCang(t, { thoi: 'chieu' \| 'dem' })` theo eS1zZK 37.5–38.5: trời tím → hồng → cam, mây hồng; **hàng cây bờ xa là khối tán 2 tông liền nhau**, không phải chuỗi chấm tròn; nước có vệt phản chiếu; đặt `shot.vig` 0,2 / 0,3. Khung bến thật để đặt cạnh: HawmGu 31.5, y51Jjc 55.5 (1GowFT 374.0 là bãi biển ẩn dụ). Bến chiều có người + tàu nét ~8,9 % (hơi trên dải): bớt `phoXa` hoặc tàu nhỏ (v1.4) | Bài thử bàn giao 4: hàng cây chấm tròn, cảnh bến nét 11–12 % | `dung\CHI-MUC-KHUNG.md` hàng Bến |
| 7.23 | **Phố Việt xưa** (v1.5): `nenPhoVietXua(t, o)` (ngày / chiều / đêm) và `nhaPhoViet(x, yb, w, h, o)`: nhà phố thời Pháp ở Sài Gòn / Hà Nội, mái ngói đỏ, cửa chớp xanh, ban công hoa sắt, tường vàng đất, mái hiên sọc có biển hàng (`bienHieu`, chữ qua `label`). Cửa sổ: `ngoai: 'pho-viet-xua'` / `'dem-viet-xua'`, `canhNgoaiCua({ kieu: 'pho-viet-xua' })`. **Đừng dùng `pho-xua` cho đề Việt** (phố châu Âu có tháp chuông) | Bài thử bàn giao 5 tự vẽ nhà phố ở 9 cảnh; cửa sổ `pho-xua` ra tháp chuông châu Âu | `vo\HAM.md` |

---

## 8 · ÁNH SÁNG + MÀU

### 8.1 Ánh sáng

| # | Luật | Vì sao |
|---|---|---|
| 8.1.1 | **Ánh sáng có hướng ~1 lần / phút** (trung vị ~17 lần / video) | Ánh sáng là thứ biến "slide" thành "phim" |
| 8.1.2 | **Nón / nêm sáng**: đa giác hình thang từ nguồn xuống sàn, alpha 0,15–0,30, chế độ `screen`, **mép rõ (mờ ≤ 4 px)**. Ngoài nón phủ lớp tối `multiply` alpha 0,35–0,6 có lỗ = hình nón. Kèm elip sáng trên sàn. Thứ tự vẽ: nền → nhân vật → lớp tối có lỗ → lớp nón | Dồn mắt vào 1 chỗ, như đèn sân khấu |
| 8.1.3 | **Người trong nón bị nhuộm màu nón, phần thò ra ngoài bị phủ tối.** Làm bằng mask, không vẽ lại nhân vật | Người xem tin ánh sáng có thật |
| 8.1.4 | **Cảnh tối thì tối cả nhân vật** (`multiply` navy `#1e2a4a` alpha 0,5–0,7 gồm cả người). Không giữ da sáng trong cảnh tối. Nguồn sáng trong cảnh (cửa sổ, đèn) vẽ **sau** lớp phủ. Ngoại lệ: nền đen trơn trừu tượng thì không làm tối người | Giữ da sáng trong phòng tối là dấu "dán người lên nền" |
| 8.1.5 | **Ngược sáng**: nhân vật phủ tối 60–80 % + **viền 3–5 px màu nguồn** ở mép phía nguồn. Dùng cho cảnh âm mưu, quyền lực, bí ẩn | 8/10 |
| 8.1.6 | Quan sát kênh mẫu: màn hình / TV hắt sáng thành quầng màu quanh màn + nửa mặt phía màn tô màu màn; nến / điện thoại sáng từ dưới cằm. Bản ví dụ **không** nhuộm mặt (S15); muốn làm thì ghi [NANG-SAU.md](NANG-SAU.md) | — |
| 8.1.7 | **Ánh sáng đổi theo cảm xúc ngay trong cảnh**: lớp tối tăng 0 → 0,6 trong 1,5–3 s khi bị từ chối / thua (phủ cả bóng thoại). Loé ý thì ngược lại + tia toả | Người xem cảm cùng nhân vật mà không cần lời |
| 8.1.8 | **Tối góc nhẹ chung, tối góc mạnh chỉ cảnh đêm / tối.** Chung cả đoạn: `KIEU.tone.vig` = 0,10 (một chỗ trong `vo\kieu.js`). Cảnh đêm / tối đặt riêng trong `VIG_DEM` ở `timeline.js` của dự án (bản ví dụ: 0,2–0,3 ở S01, S07, S08, S15, S16, S17). Đích: viền / giữa trung vị 0,85–0,96, % cảnh tối viền (< 0,8) **15–40 %** (v1.3 đặt 15–38 theo kênh mẫu 28–37 %; v1.5.1 nới trần 40 để không báo trượt bản chủ kênh đã duyệt John Law 40 %). **Trần tối góc `KIEU.tone.vigMax` = 0,30** (v1.3): `VIG_DEM` cao hơn cũng chỉ ra 0,30. Đặt tối viền ở cảnh đêm, không rải cho mọi cảnh | Gom mắt vào giữa mà không làm cả video tối đục |
| 8.1.9 | Vệt nắng chéo trong suốt qua cửa sổ (`screen` 0,15–0,25, góc 30–45°) **phủ cả nhân vật** · tia sáng toả sau đầu khi loé ý · quầng bầu dục sau chủ thể trên nền trơn | — |
| 8.1.10 | **Đèn bật → có màu**: nhân vật bắt đầu là bóng đen đặc → xám → đủ màu trong 0,5–1 s, mỗi người lệch nhịp 0,2–0,3 s | Giới thiệu nhân vật bằng ánh sáng |
| 8.1.11 | **Khử màu giữ 1 màu nhấn**. Nghĩa cố định: xám = hồi tưởng / thất bại / tang · sepia = sơ đồ · hạ sáng = tuổi thơ | Người xem đọc được "đây là quá khứ" ngay |
| 8.1.12 | **Không quá tay tối**: tông tối ≤ ~30 % thời lượng | Epstein ~40 % → video thường |
| 8.1.13 | **Nón sáng tối đa 2 / phút** (`cone()` trong `vo\do-vat.js`, alpha ~0,12, mép cứng; bản ví dụ 2 nón trong 65 s: đèn đường S16, đèn bàn S17; `banDem` có sẵn nón đèn bàn) | Vòng 1 rải nón khắp nơi → giám khảo: ánh sáng 5/10, "nón mất giá" |
| 8.1.14 | Quầng chỉ ở **nguồn sáng thật** (đèn, cửa sổ, màn hình), không quầng trên vật | Đĩa sáng trên cặp nhìn như vết bẩn |
| 8.1.15 | → phụ lục | |
| 8.1.16 | **Độ sáng + màu trong dải** (đo khung giữa mỗi cảnh, 1280×720, bỏ thẻ đen; dải ở `vo\SO-DICH.json` → `dich_ban_dung`). `do_sang.py`: **sáng L trung vị 40–48** · **viền / giữa 0,85–0,96** · điểm trắng p98 209–255 · % khung có trắng thật (≥ 0,5 % điểm ảnh R, G, B ≥ 235) 17–78 % · % cảnh tối viền 15–40 % (v1.5.1: trần 38 → 40, nới để không báo trượt bản chủ kênh đã duyệt John Law 40 %). `do_bao_hoa.py`: **bão hoà** (S HSV trung vị) 11–31 % (v1.5.1) · **ấm-lạnh** (trung bình R − B, thang 0–255) −10…+17. Hai máy in ĐẠT / TRƯỢT. Bản ví dụ đạt: 46,9 · 0,86 · 235 · 53 % · 37 %. **Từ v1.2 hai máy in thêm bảng từng cảnh** và gắn cờ: SÁNG QUÁ (L > 56), VIỀN SÁNG HƠN GIỮA, LẠNH (ấm-lạnh < −18), ẤM QUÁ (> +40), XÁM (xám trung tính > 25 % mà cảnh lạnh, hoặc > 45 %), RỰC (bão hoà > 48), NỀN MỎNG (**mật độ nét** < 5,5 %), DÀI > 5s. Cảnh nào khung kênh mẫu cùng loại (trường `so`) cũng vậy thì được tha (in "được"); ấm quá không bao giờ được tha. **Mật độ nét** (Canny 50/150 trên khung 480×270): dải **6,9–8,3 %** (v1.3); nền thưa dưới dải là thiếu vật / vân. **Cách đặt dải (v1.3): đo 5 video kênh mẫu đời mới (1GowFT, AKrjI9, H5GYXh, PJ4QiF, tsZIyy) bằng CHÍNH máy của bộ**: khung giữa mỗi cảnh theo mốc cảnh đã đo, thu về 1280×720 như bản dựng, bỏ thẻ đen, lấy trung vị cảnh từng video, dải = khoảng của 5 video. Số từng video: `vo\SO-DICH.json` → `hieu_chinh_v13`. Kết quả: nét 6,94–8,24 · viền/giữa 0,90–0,95 · % cảnh có trắng 31–77 (trần nới 68 → 78) · p98 215–254 · % tối viền 28–37 (trần siết 41 → 38). Số của thước khác (giám khảo đo 2 hình/giây, cỡ khác) **không so được** với số máy này; muốn so thì đo cả kênh mẫu lẫn bản mình bằng cùng một thước. **Bão hoà (v1.5.1, một thước `do_bao_hoa.py`):** kênh mẫu 11,4–22,8; bản chủ kênh đã duyệt Blockbuster 24,7 · John Law 22,9 · Chú Hỏa 30,4 → dải **11–31**: sàn theo kênh mẫu, trần **nới để không báo trượt bản chủ kênh đã duyệt**. Dải cũ 20–31 lấy từ bản ví dụ, sàn cao hơn 3/5 video kênh mẫu. Ngưỡng ở `dich_ban_dung.canh_le`, `mat_do_net`, `xam_trung_tinh` | Bản 87 điểm tối đậm, phủ xám → bị chê "màu tối đậm" |
| 8.1.17 | **Một chỗ đổi độ sáng, không phủ xám đều.** `KIEU.tone = { mul: '#ffffff', vig: 0.10, vigR: 0.45 }` trong `vo\kieu.js` (trắng = giữ nguyên màu); cảnh đêm đặt `VIG_DEM` trong `timeline.js`. **Điểm trắng giữ trắng**: da, áo, mặt trắng, giấy vẽ đúng màu gốc của vai. Muốn trầm thì **đổi màu nền** (8.2.6), không nhân xám lên nền hay lên cả khung. Thẻ đen bỏ qua lớp hậu kỳ (`noTone: true`). Đêm tô nền xanh than sáng, đừng đen. Sáng TRƯỢT thì hạ màu tường / trời / sàn theo khung mẫu cùng loại, hoặc thêm khối tối ở mép / tiền cảnh (7.20) | Nhân xám cả khung hay nhân xám lên nền đều ra xám đục, mất điểm trắng (p98 ~168, 0 % khung có trắng thật) |

### 8.2 Màu

| # | Luật |
|---|---|
| 8.2.1 | Độ sáng trung vị L **40–48** (8.1.16): **không rực, không phấn, trầm dịu mà sáng vừa, phẳng**. Số màu / khung ~23 (19–30; đề nhiều đồ nhỏ tới 40–46) |
| 8.2.2 | **Mỗi chương / bối cảnh một bảng màu** (đỏ cam lửa · xanh đêm · xám xỉn bãi rác · hoàng hôn hồng tím). Giữ ~13 tông cho 80 % thời lượng, **không đổi nền cầu vồng** (lỗi máy tự dựng: 85 %) |
| 8.2.3 | Đêm: navy `#1e2a3a → #2c3a50`, cửa sổ vàng `#e2b46a` · trong nhà ngày: kem `#efe9df` / be `#d8c8a8`, gỗ `#8b4a2f` · quyền lực: rèm đỏ đô `#7a1e1e` |
| 8.2.4 | Trời ban ngày 1 màu phẳng; **hoàng hôn = dải cong đặc tím → đỏ → cam → vàng** |
| 8.2.5 | Mã màu số liệu: tiền / tăng / tốt = **xanh lá**; xấu / lỗ = **đỏ**; số đổi màu theo giá trị |
| 8.2.6 | **Màu nền lấy mẫu bằng máy, không đoán.** Mỗi cảnh ghi khung kênh mẫu cùng loại vào trường `so` của `canh.json`, chạy `python -I may/cong-cu/do_bao_hoa.py <video> <du-an> [Sxx] --mau` → in 6 màu chính lấy mẫu thật (k-means) + bảng bão hoà / L so với khung mẫu. Điểm xuất phát theo loại cảnh: bảng `mau_nen_mac_dinh` trong `vo\SO-DICH.json` (đủ hơn: `NEN_MAU` trong `vo\nen.js`), ví dụ tường be `#bead97`, mặt tiền gạch `#8f4a3e`, tường đỏ gạch `#a54e47`, tường kem `#f0ece1`; tông mát (v1.3): tường kem lạnh `#bec7c2` (eS1zZK 308.0), tường xám xanh nhạt `#9ca3ab` + sàn sáng `#d7d9d6` (H5GYXh 72.0), trong `nen.js` là `NEN_MAU.kemLanh`, `NEN_MAU.xamXanh`. Hai tông mát luôn đi kèm vật ấm (gỗ, sofa, cây), không thì cảnh bị cờ LẠNH. **Xám chỉ ở người phụ / đám đông.** Không nhân xám lên nền. Da, áo, đồ trắng giữ màu gốc |
| 8.2.7 | Tông ấm của khung mẫu, tránh xám lạnh (xám xanh `#7a8288`, `#848378` làm cảnh "đục") |

---

## 9 · NỐI CẢNH

| # | Luật | Vì sao |
|---|---|---|
| 9.1 | **Cắt cứng là chính.** Mỗi video có thêm 8–15 kiểu nối **mang nghĩa** | Nối đặc biệt chỉ đáng giá khi hiếm |
| 9.2 | **Thẻ đen chữ viết tay** (mục 10.2): ~16 thẻ / video (8–36) | Dấu chấm câu của chuyện, người xem được thở rồi bị móc tiếp |
| 9.3 | **Ô truyện 2–3 ô trượt vào lần lượt** trên nền đen (~5 lần / video): mỗi ô trượt 9–19 hình, chậm dần cuối + nhoè, cách nhau 0,4–0,8 s, viền đen 5 px | Kể nhanh 3 việc trong 3 s |
| 9.4 | **Chia khung chéo răng cưa** (tia chớp) cho cuộc gọi điện: cạnh răng cưa 2 bậc, góc ~29° | 12/15 |
| 9.5 | **Hoà tan giữ nguyên góc máy = thời gian trôi** (tóc dài ra, ngày ↔ đêm), 0,6–1 s. Hoà tan chỉ khi có nghĩa (1–5 lần / video) | Người xem hiểu "đã nhiều năm" mà không cần nói |
| 9.6 | Thu nhỏ cảnh thành **ảnh trong báo / TV** (scale 1 → 0,3 + khử màu) · đẩy xuyên vào màn hình · biến hình khớp (logo → phòng) | Nối chuyện riêng với chuyện của cả xã hội |
| 9.7 | Lịch lật / xé, đồng hồ quay, báo bay vào chồng nhau (−12° → −3° trong 1 s) | Nối thời gian bằng đồ vật |
| 9.8 | Chớp trắng (nổ), tối dần về đen (cuối đoạn buồn), khói "poof", silhouette lướt sát ống kính làm màn gạt | — |
| 9.9 | **Cảnh mở được gọi lại ở cuối** (y nguyên hoặc thêm 1 chi tiết) | Vòng chuyện khép lại → người xem thấy "trọn" (10/15) |
| 9.10 | Bảng ghim chỉ đỏ làm **trục nhớ**: quay lại 6–7 lần, lớn dần; cuối video tắt dần từng ảnh | Giúp người xem nhớ ai là ai trong chuyện nhiều người |

---

## 10 · CHỮ TRÊN MÀN

### 10.1 Phông

| # | Luật |
|---|---|
| 10.1.1 | **Kaushan Script trắng** cho mọi chữ nổi trên màn (video tiếng Anh) — phụ đề cạnh đầu, địa danh, nhãn tên, thẻ đen, thẻ chương (tsZIyy 21.0, 1GowFT 28.0, PJ4QiF 1.0). Hàm trong `vo\chu.js`: `sayText`, `typeOn`, `nameTag`, `blackCard`. Tệp phông: `vo\fonts\KaushanScript-Regular.ttf` (`kieu.js` tự nạp). **Chữ trên vật** dùng Patrick Hand nghiêng (10.1.3) |
| 10.1.2 | ⚠ **Kaushan Script (và Caveat Brush) thiếu dấu tiếng Việt** (thiếu 9/11 chữ thử). → **Video tiếng Việt** thay Kaushan bằng **_Sriracha_** (Cadson Demak, thiết kế Pablo Impallari & Cadson Demak · giấy phép **SIL Open Font License 1.1** — dùng thương mại, nhúng video, kiếm tiền YouTube, không cần ghi công trên video). Tệp: `vo\phong\Sriracha-Regular.ttf` + giấy phép `vo\phong\Sriracha-OFL.txt`. **v1.4: đề Việt mặc định Sriracha nghiêng 9°** (`KIEU.nghiengVi`; cũ 4°, chữ đứng thẳng còn Kaushan kênh mẫu nghiêng). Phông khác để chọn: `KIEU.phongVi = 'merienda'` (Merienda Bold, `vo\phong\merienda\`, OFL) hoặc `'dancing'` (Dancing Script Bold, `vo\phong\dancing\`, OFL); cả hai tải từ kho google/fonts, đủ 11/11 chữ thử + 146 nguyên âm có dấu. **Tờ so phông `vo\phong\SO-PHONG-VIET.png`** đặt các phương án cạnh Kaushan trên thẻ đen và nền sáng; chủ kênh chọn, chưa chọn thì giữ Sriracha nghiêng. **Từ v1.3 `kieu.js` nạp sẵn Sriracha. Đề Việt chỉ cần thêm `<script>KIEU.ngonNgu = 'vi';</script>` sau dòng nạp `kieu.js` trong `index.html`** (mẫu dự án có sẵn dòng chú thích). Mọi chữ nổi trên màn (`sayText`, `sayNguoi`, `typeOn`, `nameTag`, `blackCard`, `theChuong`) tự đổi sang Sriracha, nghiêng 4°, làm mảnh 2,2 %, chuẩn hoá NFC, nới khoảng dòng cho dấu chữ hoa; chuỗi tự ngắt dòng theo khoảng trắng (`ngatDong`, không cắt giữa tiếng). `blackCard` câu dài tự chia 2 dòng cân, vẫn hiện theo lời; cụm không được tách ghi `opt.giu: ['phá sản']`. Kiểm bằng `vo\phong\kiem_dau.py` (fontTools): **đủ 11/11 chữ thử** (Đồng, Tiền, Nguyễn, Phượng, Mỹ, Ước, Hoả, Quỹ, Lửa, ỔN, KỂ) + đủ 146 nguyên âm có dấu. Đặt cạnh thẻ đen gốc (Anthropic 1:08,5–1:10,5): cùng dáng cọ, "d" không thắt vòng; Sriracha đậm hơn gốc một chút → làm mảnh bằng viền màu nền (≈ 2,2 % cỡ chữ) + nghiêng thêm ~4°. Chưa đặt cạnh Sriracha với khung Kaushan đời mới (mục 18) |
| 10.1.3 | **Mọi chữ trên vật** (biển hiệu, nhãn hũ, biển tên, báo, hoá đơn) dùng **Patrick Hand nghiêng ~11°** (`propText`, `label` trong `vo\chu.js`), chữ dài thì thu cỡ cho vừa ô; ô quá chật thì sửa ô · **không lộ tên trước lúc lời kể nói ra** (S02 vòng 1 hiện nhãn tên sớm) · không ghi năm sai lời · đề Việt: **v1.5: chữ trên vật mặc định Merienda nét 500** (`KIEU.phongVatVi`; `'patrick'` để tắt). Có glyph chưa chắc đọc được: Patrick Hand có ư / ơ nhưng râu nằm ngang đầu chữ, ở 26 px "Phương" đọc ra "Phuong" (bài thử bàn giao 5). Đổi phông thì chạy `doc_chu_nho.py`, phải ĐẠT 21/21 cặp ở 26 px. Biển / nhãn có dấu cách mép khung ≥ 0,35 chiều cao chữ hoa |
| 10.1.4 | **Lớp chữ và vật:** biển / nhãn / biển tên không đè lên vật chính; vật không che chữ trên biển (S13 vòng 1: chồng băng che biển thành "NE…EASES"); chữ trên biển phải trọn trong khung suốt cảnh, kể cả lúc máy phóng (bản ví dụ S19); dấu đóng đặt trên mảng tường trống, không trên tường nhiều đồ hay ngang tay người. **Vì sao:** chữ bị che mất nghĩa; dấu trên nền rối thì không đọc được trong 1 s |
| 10.1.5 | **Soát phông bằng mắt, không tin máy chấm** (máy chấm từng chấm sai phông) |

### 10.2 Thẻ đen

| # | Luật |
|---|---|
| 10.2.1 | Nền **đen tuyền `#000`**, chữ **Kaushan trắng**, không viền, không quầng, 1 dòng (2 dòng khi câu dài). **Chữ hiện theo từng chữ của lời** (eS1zZK 22.5). Hàm: `blackCard(words, x, y, size, align, opt)` trong `vo\chu.js` — `words` 1 dòng `[[chữ, giây], …]` hoặc nhiều dòng `[[[chữ, giây], …], …]`; `y` là chân chữ ở giữa khối dòng; `opt.cach` = khoảng dòng. Cảnh thẻ đặt `noTone: true` |
| 10.2.2 | Chữ hoa cao ~45–50 px @720. **Câu dài thì chữ nhỏ lại** cho vừa ≤ 75 % bề ngang (tối thiểu ~32 px) |
| 10.2.3 | **Bố cục tính cho cả câu đặt giữa khung**, rồi chữ hiện dần từ trái của bố cục đó (dòng cố định, không trôi khi chữ thêm vào). `blackCard` làm sẵn đúng như vậy |
| 10.2.4 | **Gõ dần từng từ, khớp lời đọc** (mốc từng chữ lấy từ `audio\words.json` do `moc_chu.py` sinh). Hết câu giữ 0,5–1 s rồi cắt cứng. Được cắt giữa câu ("As Pa…") để lời kể chạy tiếp sang cảnh sau. Không mờ vào / mờ ra |
| 10.2.5 | Chữ trên thẻ là **câu rẽ / móc tò mò ngắn** của lời kể ("A great idea. One problem. Nobody wanted it yet.") |
| 10.2.6 | **Thẻ chương**: nền đen, **Kaushan trắng không viền** (tsZIyy 21.0), hiện nguyên câu ngay, cỡ bằng hoặc to hơn. 3–5 chương / video. **Chương 1 ở giây 16–35** (14/15 video). Hàm: `theChuong(ten, x, y, size)` trong `vo\chu.js` (nền đen, Kaushan trắng, hiện trọn). Trong `canh.json` cảnh thẻ chương đánh `"chuong": true` (máy soạn nhạc đọc để im nhạc đúng chỗ). Dòng `## Tên chương` trong `loi.md` làm `giong.py` tự chèn 1,9 s lặng trước câu mở chương (13.10) |
| 10.2.7 | **Chữ đầu của thẻ gõ hiện trọn**: 1–2 ký tự lẻ trên nền đen làm `do_nhip` không khớp điểm ảnh và đếm nhầm thành cú cắt (S06 bị đếm 2 cú). Từ chữ thứ 2 gõ dần như cũ. Nhịp phải ≤ 21,2 cắt / phút đo bằng máy. **Vì sao:** thước đo nhịp là cửa dưới; cắt giả làm hỏng thước |

### 10.3 Thoại + nhãn + số

| # | Luật |
|---|---|
| 10.3.1 | **Thoại không khung (chính)**: **Kaushan trắng viền đen mảnh** (`sayText`), đặt cạnh / trên đầu người nói, có **1 vạch trắng ngắn chỉ về miệng**. `sayNguoi(lines, ch, opt)` tự lấy toạ độ miệng từ nv2 (`diemDau`), đặt chữ cạnh đầu phía còn chỗ, tránh mũ / vương miện; `sayText` khi muốn tự đặt. Chỉ câu nhân vật nói thật mới có phụ đề + khớp miệng (mục `noi` trong `canh.json` → `may\cong-cu\tao_giong.py` → `dung\giong.js`; trong cảnh dùng `said()`, `lip()`); câu lời dẫn thì không ai mấp máy miệng, không phụ đề. Đổi theo vế câu. Lời nhân vật lên hình ở **~23 % số cảnh** (máy tự dựng chỉ có 2 %) |
| 10.3.2 | Bóng thoại khung: chữ nhật trắng bo tròn dài ngang, viền đen 3–4 px, đuôi nhọn, chữ đen gõ dần. Phóng từ ~60 % → 100 % trong 4–7 hình. Dùng cho câu "đinh", câu trích thật |
| 10.3.3 | Mây hét răng cưa (qua điện thoại / hét) · mây nghĩ cộng dồn quanh đầu · bóng nét rối (thuật ngữ, chửi) |
| 10.3.4 | **Nơi chốn + năm**: Kaushan trắng **có viền đen**, gõ từng ký tự (`typeOn`), **góc dưới trái** mặc định (tsZIyy 24.0), chân chữ x 40, y 670 (ví dụ đầy đủ S16, S18; mẫu dự án `shots-a.js`). Góc **trên trái** (34, 70) chỉ khi đáy khung bận (eS1zZK 25.0; ví dụ S01); **chữ gõ phải hiện trọn ≥ 0,8 s trước khi cắt cảnh** (v1.4, `soat_chu_go.py` báo); viết lên vật khi có vật hợp (năm trên gáy nhân vật, trên địa cầu) |
| 10.3.5 | **Số lên hình**: chữ viết tay to, xanh lá = tiền / tốt, đỏ = xấu, **đếm số chạy**. Câu có số ≤ ~2,4 / phút, 1 câu 1 số (máy tự dựng 6,6 câu số / phút → ngợp) |
| 10.3.6 | **Dấu đỏ đập** (REJECTED, FAILED): khung đỏ nghiêng, hơi trong, đập to rồi thu trong 1 hình; xanh lá cho tốt |
| 10.3.7 | Màn hình máy: CRT có vạch quét, UI vẽ tay phẳng, terminal chữ xanh gõ dần, giao diện tình báo nền xanh than nét xanh lơ hiện từng ô + con trỏ bấm |
| 10.3.8 | Bản đồ: lục địa phẳng viền đen dày, biển 2–3 dải đậm dần quanh bờ, nét đứt đỏ vẽ dần + máy bay / tàu chạy theo (1GowFT 206.5–208.5). Hàm: `banDo(t, { vung, noiBat, ghim, duong })`, `vung` = `bac-my` · `chau-au` · `bac-thai-binh-duong` · `the-gioi` (`vo\HAM.md`). **Ghim là mảng phẳng `[kinh, vĩ, giây]`** (vd `ghim: [[106.7, 10.78, 0.9]]`), không viết lồng `[[kinh, vĩ], giây]` (máy báo `LOI_BAN_DO: ghim sai cú pháp`); tàu / máy bay tới điểm cuối đè lên ghim, đặt `duong.an: true`. `vung: 'viet-nam'` (v1.4: láng giềng 3 tông, `tenNuoc`, nhãn quần đảo tự dời vào vùng an toàn khi máy đẩy); `the-gioi` cũng có 2 quần đảo. `tam: [kinh, vĩ]` dời tự do từ v1.3 (đã sửa gấp ±180: trước đó đổi kinh độ tâm ra dải đất ngang chạy suốt khung); dời tâm thì bản đồ tự lặp ngang (`lap`) nên máy lùi không thấy vết cắt. Đường bay / ghim không lặp: chọn tâm sao cho đường nằm gọn một phía đường cắt. **Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa** |
| 10.3.9 | Báo: giấy xám / kem, tít IN HOA viết tay, **ảnh trên báo vẽ lại cảnh trong video**. Tên báo hư cấu cho đề Việt |
| 10.3.10 | **Soát chính tả mọi chữ trên đồ** trước khi dựng (kênh mẫu sai "ANTROPIC", "COORPORATION", "IPO FILLING"…) |

---

## 11 · ẨN DỤ — Ý TRỪU TƯỢNG THÀNH HÌNH

| # | Luật | Vì sao |
|---|---|---|
| 11.1 | **Mỗi ý trừu tượng = 1 vật cụ thể vẽ đúng nghĩa đen, có chuyển động** (vỡ, bay, mọc, đập, đổ) | Người xem "thấy" khái niệm khó và nhớ lâu hơn nghe |
| 11.2 | Video đạt có **~30–40 ẩn dụ + trò đùa nhỏ**. Video thường ~23 và gần như không đùa | Elon (thắng) ~38 ẩn dụ nhiều gag · Epstein (thường) ~23 không gag |
| 11.3 | Cách vẽ thứ vô hình: AI = robot có tính cách · dữ liệu = sách / giấy chất đống / mây nét đứt · tính toán = pin, chip, tủ máy chủ · quốc gia = quả bóng mang cờ · quy trình tài chính = cỗ máy / ảo thuật / máy xay · thời gian = lịch, đồng hồ, trời đổi màu · quyền lực = vương miện, ngai, bàn cờ, con rối · che giấu = vỏ ốc, hộp đen, bóng đen không mặt | — |
| 11.4 | **Catalogue 125 dòng "ý → hình"** chia 8 nhóm (tiền · quyền lực · khủng hoảng · công nghệ · thời gian · pháp lý · cái chết · thành công / cảm xúc) ở tư liệu học nội bộ (không đi theo kho). Dùng làm **gợi ý cách nghĩ**, không chép nguyên cảnh | Học cách biến ý thành hình, không chép hình |
| 11.5 | **Ẩn dụ luôn có người phản ứng** ngay trong khung: người ngồi trên đống tiền cười gian (AKrjI9 202.0), người ôm, ngã, hoảng. Vật đứng một mình trên nền chỉ là minh hoạ | Người xem cảm qua mặt người. Giám khảo bài thử bàn giao lần 2 đòi luật này, mẫu là AKrjI9 202.0 |
| 11.6 | **Cú bật "của cải / thành công" dùng `lapLanh(t, { tam, tranh: [người] })`** (v1.5): 4–6 sao hiện lần lượt quanh người, **không bao giờ đè lên mặt**; luôn đưa nhân vật vào `tranh`, đừng tự rải sao bằng vòng lặp | Bài thử bàn giao 5 (S18): sao đè lên mặt chú Hỏa |

---

## 12 · KỊCH BẢN + CẤU TRÚC

| # | Luật | Vì sao |
|---|---|---|
| 12.1 | **Mở bằng cảnh đỉnh / kết quả** (giàu nhất → vào tù, họp báo lúc nửa đêm) trong 15–20 s. Câu đầu 2–14 chữ, 7–10 cú cắt, 8–12 câu. Câu chốt móc kiểu "Nhưng mọi chuyện bắt đầu từ…" → **bùm** → thẻ chương 1 ở giây 16–35 | Hứa trước cái đáng xem, rồi mới kể từ đầu |
| 12.2 | **3–5 chương**, mỗi chương ~3–4 phút, mở bằng thẻ đen | — |
| 12.3 | Người kể chiếm 85–96 % thời lượng. Tiểu phẩm có thoại 4–15 % (mỗi cái 4–21 s) | Tiểu phẩm là chỗ vui, nhưng chuyện vẫn do người kể dắt |
| 12.4 | Câu hỏi ~2 / phút, 36–47 % được trả ngay bằng câu ≤ 4 chữ. Câu rẽ ("Nhưng…", "Rồi…") ~1,6–2 / phút. **Không quá ~60 s** không có câu hỏi hay câu rẽ | Cứ ~1 phút lại có một móc nhỏ giữ người xem |
| 12.5 | Đầu mỗi đoạn có **cảnh lập không người** (toà nhà, phố, cảng) rồi mới vào người | — |
| 12.6 | Phần tuổi thơ của nhân vật chính có ở ≥ 7/10 video về người | Người xem gắn với nhân vật trước khi thấy họ giàu / ngã |
| 12.7 | Quảng cáo giữa video 34–65 s, vào / ra bằng chuyển cảnh mang nghĩa và **khác chế độ hình** (khử màu, khung trình duyệt vẽ). Càng ngắn càng tốt | Epstein 65 s (dài nhất) → video thường |
| 12.8 | **Kết**: gọi lại cảnh mở → câu trích dẫn → nhạc kết 12–15 s. Kết dài 20–30 s, **0 câu xin đăng ký**. **Đoạn ngắn (60 s, bài thử): nhạc kết ≤ 3 s sau câu cuối**; luật 12–15 s chỉ áp cho video trọn. **Không có câu trích chắc chắn** (đề lịch sử Việt hay gặp) thì kết bằng câu chốt của người kể, **không bịa câu trích** | Kết bằng ý, không bằng lời xin. Bài thử bàn giao 4 để đuôi nhạc 15 s ở đoạn 56 s → LRA 14,9, đoạn kết lê thê |
| 12.9 | Đổi sang tiếng Việt: viết lại cho người Việt nói, không dịch văn phong Anh | — |
| 12.10 | Viết `loi.md`: 1 dòng = 1 câu, số viết bằng chữ, `## Tên chương` cho thẻ chương (dòng này không được đọc lên, chỉ chèn lặng) | Giọng đọc và mốc chữ đi theo đúng từng dòng |

---

## 13 · TIẾNG (đủ số + cách làm ở [CONG-THUC-TIENG.md](../tieng/CONG-THUC-TIENG.md))

| # | Luật | Số |
|---|---|---|
| 13.1 (T1) | **Nhạc dày sát giọng, không né giọng** | nhạc thấp hơn giọng ~15 dB; mức "đầy" 35–55 % thời gian; tắt sidechain |
| 13.2 (T2) | **"Bùm" cuối móc** + bài nhạc mới | giây 20–30, đỉnh cao hơn nền ~18 dB, đuôi ~1,8 s. Chỗ cho bùm + thẻ chương: 1,9 s lặng `giong.py` tự chèn (13.10) |
| 13.3 (T3) | **Đổi nhạc theo mốc chuyện** (câu mốc thời gian / nơi chốn, vào / ra quảng cáo) | đổi lớn ~0,65 / phút, mỗi đoạn 30–40 s |
| 13.4 (T4–T5) | **1 tệp bộp riêng của kênh**, đặt ở hình đầu tiên đồ hiện. Được rơi vào cú cắt nếu cú cắt mở ra đồ mới | ~1–2 / phút cho đồ chính, 25–30 ms, 800–1.000 Hz |
| 13.5 (T6) | **Im hẳn hiếm**, chỉ ngay sau dấu chấm của câu chốt | 0,6–0,9 s, ≤ 0,5 lần / phút |
| 13.6 (T7) | **1 giọng nam trầm, nhanh, đều, khô** | khe câu 0,4–0,5 s, không vang. Mặc định giọng Brian (13.10). **Kênh tiếng Việt: giọng Việt của GenMax** (13.10) |
| 13.7 (T8) | **Kết**: câu trích dẫn → nhạc rút 1–2 s → nhạc kết | đuôi 12–15 s (video trọn) · **đoạn ngắn < 2 phút: đuôi không lời ≤ 3 s**, `tieng_code.py tron` báo ⚠ khi > 3 s (v1.4) |
| 13.8 | Tổng | −18 LUFS, LRA 3–4,5, đỉnh ≤ −1 dBTP. Nhạc vào từ giây 0. Không nhạc hiệu, không logo tiếng. `tieng_code.py tron` in dòng **KẾT LUẬN tiếng** ĐẠT / TRƯỢT + cách sửa LRA (v1.3) |

**Vì sao:** nhạc dày làm video nghe "chạy" kể cả lúc chỉ có lời. Bùm báo hết lời hứa, bắt đầu chuyện. Đổi nhạc đúng mốc thì người xem nghe thấy chuyện rẽ trước cả khi thấy hình. Bộp lặp mãi một tệp thành tiếng riêng của kênh.

**Chưa đo được:** tổng tiếng động / phút (bộ tách lời / nhạc / tiếng động đã mất). Tạm dùng số cũ 12–15 / phút, giọng −11…−16 dB.

### 13.9 Tiếng động — 2 tầng, CÙNG 1 bảng tiếng

Mỗi video viết **1 bảng tiếng** `<du-an>\tieng\bang-tieng.json` (mốc lấy từ mốc cảnh trong `out\shots.json`, ví dụ `S06.roi`, nên tiếng trùng đúng khung vật hiện). Hai tầng chỉ khác **cách làm ra tệp tiếng**, mọi thứ khác giữ nguyên (chỗ đặt, mức, né giọng, trộn).

| Tầng | Làm bằng gì | Tiền | Lệnh |
|---|---|---|---|
| **Mặc định — code** | `tieng\may\tieng_code.py`: mỗi tiếng 1 công thức vật lý (lớp ĐÁNH 2–8 kHz + THÂN 120–600 Hz theo chất liệu + ĐUÔI vang theo không gian `kg`), cắt ù < 90 Hz, bộp riêng của kiểu `bop` (~1.000 Hz, 30 ms) + biến thể `bop_cao` (~1.190 Hz). Python + numpy + scipy | 0 đồng | `python -I tieng/may/tieng_code.py tao <du-an>` |
| **Nâng cấp — ElevenLabs** | `tieng\may\tieng_dong.py` (bản chép Hộp RX 0.5.2: eleven_text_to_sound_v2, prompt_influence 0,45, kho theo băm, trần credit mỗi video) + 2 tệp đỡ `dung_chung.py`, `dung_giong.py`. Dùng cột `ta` (lời tả tiếng Anh) của cùng bảng | ~11 credit / giây khi đặt độ dài; thực trừ đoạn 60 s: **137 credit / 16 tiếng** | `python -I tieng/may/tieng_dong.py tao _lam <ten-du-an> --uoc --tran 1500` (báo trước) → bỏ `--uoc` để tạo |

**Bảng tiếng mẫu:** chép `tieng\mau\bang-tieng.mau.json` thành `<du-an>\tieng\bang-tieng.json` (cách đọc ở `tieng\mau\BANG-TIENG.md`). Xem tên + công thức tiếng code: `python -I tieng/may/tieng_code.py kieu` (22 công thức tên chung: `giay_truot`, `dap_xuong`, `vat_nhe_roi`, `buoc_chan`, `buoc_tuyet`, `gio`, `song_nuoc`…; tên công thức cũ vẫn chạy). **Mốc phụ `ev`** của cảnh (ví dụ `S06.hien`) khai trong `canh.json`: `"ev": {"hien": 15.9}`, đơn vị **giây cả video**, không tính từ đầu cảnh; xong chạy lại `shots_json.py`.

Luật đếm: ≤ 15 tiếng / phút, KHÔNG tiếng cho chữ / nhãn / số chạy / thẻ đen / cú cắt (trừ bùm cuối móc). Mức: tiếng thường −18 dB · nền −22…−24 · bùm −8 · bộp −14 (so với giọng). Chi tiết: [CONG-THUC-TIENG.md](../tieng/CONG-THUC-TIENG.md) mục 7.

### 13.10 Giọng + mốc chữ

| Bước | Lệnh | Ghi chú |
|---|---|---|
| Ước tiền (không tốn gì) | `python -I may/cong-cu/giong.py <du-an> --thu` | in từng khúc + số ký tự + **ước credit** (~0,8–1 credit / ký tự). **Đọc thật tốn credit GenMax, phải được duyệt** |
| Đọc | `python -I may/cong-cu/giong.py <du-an>` → `audio\voice.wav` | mặc định trong `may\cau-hinh\may.json`: giọng **Brian** `nPczCjzI2devNBz1zQrb` (giọng mẫu sẵn của ElevenLabs, nam trầm kể chuyện) qua GenMax, mô hình `eleven_v3`, `--ngon-ngu en`. Đổi giọng: `--giong <mã>`. Khoá API đọc từ tệp `.env` ở khoá `env` trong `may\cau-hinh\duong-dan.local.json` (hoặc `--env <tệp>`), không bao giờ in ra |
| Lặng cho thẻ chương | tự động | dòng `## Tên chương` trong `loi.md` → chèn **1,9 s lặng** (khoá `lang_chuong_giay` trong `may.json`) trước câu mở chương: chỗ cho bùm cuối móc + thẻ chương |
| Mốc chữ | `python -I may/cong-cu/moc_chu.py <du-an>` (mặc định `--ngon-ngu en`; đề Việt thêm `--ngon-ngu vi`) | ra `audio\words.json`, `audio\lines-timed.json`, `audio\soat-chu.json` (chỗ nghi đọc sai). Máy nghe thường sớm hơn giọng ~0,3 s → **mốc dùng trong cảnh = giây trong `words.json` + 0,3 s**. **Đề Việt: máy dò ĐỌC SAI (v1.4)** giữ tinh thần luật cũ của RX ("máy nghe ra chữ Việt khác = ĐỌC SAI") nhưng không báo oan: (1) giọng Bắc gộp **tr/ch, s/x, d/gi/r** không tính là sai; (2) số viết bằng chữ hay chữ số đều được ("hai mươi" = "20"); (3) **chỉ báo khi 2 lượt nghe cùng sai** (large-v3-turbo cả bài, rồi `medium` nghe riêng câu bị nghi); lệch một lượt thì ghi "nghi, không báo". Bài thử 4: 5 câu (3 oan) → 2 câu sai thật. Máy in lệnh `giong.py <du-an> --doc-lai <số câu> --thu`: **đọc lại đúng câu đó** (vài chục credit) và ghép vào `voice.wav` ở giữa khoảng nghỉ (bản gốc giữ `voice-goc.wav`), rồi chạy lại `moc_chu.py`. Giọng vấp mãi một chữ thì sửa chữ trong `loi.md`. Máy báo "không chạy được CUDA … → chạy CPU, không phải lỗi" là bình thường (đồ bật, chữ thẻ đen hiện, miệng mở); cắt cảnh ở chỗ nghỉ |
| Khớp miệng | `python -I may/cong-cu/tao_giong.py <du-an>` → `dung\giong.js` | đọc mục `noi` của `canh.json` |
| **Kênh tiếng Việt** | `giong.py` và `moc_chu.py` thêm `--ngon-ngu vi` (hoặc đặt `ngon_ngu: "vi"` trong `may.json`) | **Dùng giọng Việt của GenMax**, không dùng giọng Anh đọc tiếng Việt. **Xem giọng (0 credit, v1.4):** `python -I may/cong-cu/liet_ke_giong.py --gioi nam --vung bac --dung ke-chuyen --tai-mau <du-an> --do` liệt kê giọng Việt của GenMax (tìm "vietnamese"; lọc `language=vi` không ăn: 297 giọng), in mã / tên / giới / vùng / mô tả / lượt dùng / link nghe mẫu, tải và đo bản nghe mẫu miễn phí (ngôn ngữ, tiếng/giây, độ trầm). Tiêu chí: vùng giọng theo đề (Bắc / Nam), nam trầm, đều, kể chuyện, nhiều lượt dùng; đọc thử một câu ~50 ký tự (~50 credit) với 1–2 giọng cuối. **Có chủ kênh thì chủ kênh chọn; làm một mình thì tự chọn theo tiêu chí và ghi mã giọng + lý do.** Ghi mã vào `may\cau-hinh\may.json` khoá `giong_mac_dinh` (hoặc `--giong <mã>`). **Ngân sách tiếng Việt (đo thật bài thử 4):** ~15 ký tự / giây (~3,8 tiếng / giây), **1 credit / ký tự** → 60 s ≈ 850–900 ký tự ≈ 850–900 credit (bài thử dùng trần **1.000 credit**; trần cụ thể do Tab A quyết) · **video 10 phút ≈ 9.000 ký tự ≈ 9.000 credit** (thành viên cần biết trước). `--thu` in ước credit + thời lượng theo các số này. Chữ trên màn: `KIEU.ngonNgu = 'vi'` (10.1.2) |

### 13.11 Nhạc soạn bằng code (`may\cong-cu\nhac\`)

| Bước | Lệnh |
|---|---|
| Cần trước | `audio\lines-timed.json` (`moc_chu.py`) + `out\shots.json`: `python -I may/cong-cu/shots_json.py <du-an>`. Cảnh thẻ chương đánh `"chuong": true` trong `canh.json` |
| Bảng nhạc | chép `may\cong-cu\nhac\ban-nhac.mau.json` thành `<du-an>\nhac\ban-nhac.json`, **hoặc** tự lập bảng nháp: `python -I may/cong-cu/nhac/soan_nhac.py lap <du-an>`. Đọc lại, sửa tay (đổi kiểu đoạn ở bùm và ở mốc chuyện; câu trích → nhạc rút mỏng → nhạc kết ngắn; `"lot": true` cho lớp lót dây liền). Định dạng bảng: `may\cong-cu\nhac\BAN-NHAC.md` |
| Soạn | `python -I may/cong-cu/nhac/soan_nhac.py soan <du-an>` → `out\nhac-nen.wav` (dài đúng `t1` cảnh cuối). Tiếng nhạc cụ `--tieng tu-dong\|cc0\|code`: có bộ thu thật CC0 thì dùng, không có thì tổng hợp bằng code (luôn chạy được). Xem đang dùng gì: `soan_nhac.py kiem` |
| Soát | `python -I may/cong-cu/nhac/soat_nhac.py <du-an>/out/nhac-nen.wav --not <du-an>/nhac/not.json --canh <du-an>/out/shots.json --giong <du-an>/audio/voice.wav` · dò hụt: `python -I tieng/cong-cu/do_hut.py <du-an>/out/nhac-nen.wav -40` (chỉ được hụt ở chỗ im cố ý) |

**Không dùng kiểu đoạn `que` / `than`** (mang nhạc hiệu của bộ khác).

**Từ v1.2:** lớp lót có sàn `lot_cuong` (sàn của lớp lót so với cả đoạn, mặc định 0,5 ≈ −8 dB), nên kiểu `tich_tac` hết hụt dưới −40 dB và dùng được. `soat_nhac.py` **mục 2 chấm nhạc đổi ở mốc chuyện** (đoạn đổi kiểu + hết thẻ chương, đạt khi ≥ 60 %); dòng 2b đếm theo từng cú cắt chỉ để tham khảo. Mục "nhạc nở khi giọng nghỉ" báo LỘ là đúng kiểu (T1, nhạc dày sát giọng), không phải lỗi.

### 13.12 Trộn + ghép hình

| Khi | Lệnh |
|---|---|
| **Có tiếng động (đường chính)** | `python -I tieng/may/tieng_code.py tron <du-an> --lop code --ra <du-an>/audio/tron.wav --nhac <du-an>/out/nhac-nen.wav` → giọng + nhạc + tiếng động, nhạc dưới giọng 15 dB (không né), cả lớp tiếng tự né −3 dB khi có lời, tổng −18 LUFS, đỉnh ≤ −1 dBTP. Tầng ElevenLabs: `--lop 11lab` |
| Chưa có tiếng động | chép `out\nhac-nen.wav` sang `audio\nhac-nen.wav`, rồi `python -I may/cong-cu/tron.py <du-an>` → `audio\tron.wav` (giọng + nhạc) |
| Ghép hình + tiếng | từ `<du-an>\`: `ffmpeg -i out/hinh.mp4 -i audio/tron.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/video.mp4`. **Không dùng `-shortest`** (cắt mất khung cuối). Tiếng dài hơn hình thì thêm `-t <t1 cảnh cuối>` |

---

## 14 · THUMBNAIL

Thumbnail thuộc **lớp vỏ**, thư mục `thumbnail\`. **Đã qua 12/12:** 3 thumbnail, chủ kênh chấm "ngang" (`thumbnail\ra\3-thumb.png`). Luật + số đo 37 thumbnail kênh mẫu: [thumbnail/LUAT-THUMB.md](../thumbnail/LUAT-THUMB.md); máy vẽ ở `thumbnail\may\`. Dùng **chung hệ nhân vật** với video (`nv2.js`), vẽ bản riêng cho thumbnail (không phóng to nhân vật video). Thumbnail được phép chuyển màu mềm và mắt sốc có tròng trắng.

---

## 15 · BẠO LỰC + CHỦ ĐỀ NHẠY CẢM

| # | Luật kho |
|---|---|
| 15.1 | Súng vẽ được, chĩa được, nhưng **cắt trước khi bắn**. Đe doạ hay nhất là súng đặt trên bàn cạnh phong bì |
| 15.2 | Bắn chỉ khi ở xa, người bắn quay lưng; **không ai trúng đạn trên hình** |
| 15.3 | **Không máu trên người.** Máu chỉ trừu tượng (mực đỏ loang trên bản đồ). Giọt đỏ trên vật chỉ khi là trò đùa nhẹ |
| 15.4 | **Chết = vắng mặt + đồ để lại** (mũ, kính + ghế trống, ảnh chuyển xám + ruy băng đen, bia mộ có số). **Không vẽ người nằm chết, kể cả ở xa** |
| 15.5 | Nhân vật chính chết: bóng đen tuyền, khung tối sầm, cắt đen |
| 15.6 | Tự sát / chết trong tù: kể bằng giấy tờ + đồ vật, không vẽ cảnh |
| 15.7 | Nổ = sao cam vàng + khói đen tròn + chớp trắng toàn khung |
| 15.8 | Ma tuý: gói trắng, lọ đầu lâu, não có mặt; không cảnh dùng thuốc |
| 15.9 | Nạn nhân không lộ mặt; kẻ quyền lực giấu tên là đầu đen trơn |

**Vì sao:** người xem cảm được sự nặng nề qua cái vắng, không bị sốc ghê. Video không bị YouTube hạn chế.

---

## 16 · LỖI KHÔNG CHÉP

### 16.1 Lỗi của kênh mẫu

| Lỗi | Luật |
|---|---|
| Sai chính tả trên đồ ("ANTROPIC", "COORPORATION", "IPO FILLING", "SOFWARE") | Soát chính tả mọi chữ trước khi dựng |
| Xoay đầu bằng hoà tan 2 tư thế → mặt ma 2 lớp | Đổi bản vẽ cứng (5.6.5) |
| Tấm chưa trượt vào xong, khung có mảng trắng | Soát khung đầu mỗi cảnh |
| Vai phụ đầu nhỏ hơn thân | Đầu ≥ thân mọi vai |
| Mắt 1 gạch cho người châu Á; nón lá cho mọi dân Đông Nam Á; bàn tính + ria rủ = "người Hoa" | Mục 5.9 |
| Người ngã ngổn ngang ở xa | Mục 15.4 |
| Dồn giấy tờ cận ~25 %, tông tối ~40 %, vai chính chỉ đứng, ẩn dụ không gag, quảng cáo 65 s (Epstein) | 7.8 · 8.1.12 · 5.6.4 · 11.2 · 12.7 |
| Linh vật kênh + răng thỏ | Luật cấm 2.1 |

### 16.2 Lỗi các lượt RX dựng lại trước (không lặp lại)

| Lỗi | Luật |
|---|---|
| Nhân vật đúc cùng khuôn: đầu tròn đều, tóc đối xứng, 1 khuôn tóc tô lại màu | Mỗi vai một bóng dáng đầu + tóc riêng; thử nhận ra ở cỡ thumbnail |
| Bát tóc nằm trong viền sọ | Tóc phồng ra ngoài viền (5.3.4) |
| Thân hộp vai vuông; dải bóng là chữ nhật đứng | 5.1.4 · 5.3.3 |
| Tay 2 đốt; tay đung đưa như máy đếm nhịp | 5.1.5 · 5.6.2 |
| Người lơ lửng không bóng | 5.1.6 |
| Nhoè chồng làm miệng "biến hình"; miệng D cười lúc mày giận | Miệng / mắt đổi cứng nguyên khung (5.7.4) |
| 0/9 cảnh 3/4 / quay lưng; người nhìn thẳng 79 % | 5.5.1 |
| Cảnh 2–3 lớp xếp hàng như diềm; đống tiền thưa; đồ lặp y hệt | 7.1; đồ đông phải dày, lặp thì xoay / đổi cỡ / đổi màu |
| Đồ phức tạp là khối code đơn giản | 7.5 |
| Nền đổi màu cầu vồng 85 % | 8.2.2 |
| Zoom 3 % đều mọi cảnh, không lúc nào yên; rung nhỏ 21 / phút | 4.1; cú máy theo ý, không rải đều |
| 0 tiếng động; nhạc 1 bài 1 mức; giọng trễ 1,4 s; đọc 120 chữ / phút | Mục 13 |
| Cắt giữa câu; số dày 6,6 câu / phút; lời nhân vật lên hình 2 % | 3.8 · 10.3.5 · 10.3.1 |
| Máy chấm sai phông | 10.1.5 |
| Cờ "thở" để đạt thước gần yên | Không làm đẹp thước bằng mẹo |
| Thumbnail nét "AI đại trà" | Mục 14 |
| (Vòng 2) Báo "đã sửa" tay vòng / tay dài mà chưa sửa | Soát lưới bằng mắt trước khi báo; tay ≤ 1,5 thân (5.6.10) |
| (Vòng 2) Đồ lặp tranh núi ~6 cảnh, đồng hồ 4 cảnh | 7.17 |
| (Vòng 2) Quầng trên cặp như vết bẩn; biển tên đè cặp; băng che chữ biển; dấu trên tường rối | 8.1.14 · 10.1.4 |
| (Vòng 2) Kẻ xấu có diễn mà vẽ đầu đen trơn | 5.4 tầng 4: vẽ mặt bình thường |
| (Vòng 3) Mép bàn quá cao | 5.6.12: mép bàn ngang bụng, bàn chéo |
| (Vòng 3) Nút phát chữ nhật đỏ + tam giác trắng (đọc ra YouTube) | 7.15 |
| (Vòng 3) Ôm thùng chỉ thấy 2 chấm tay | 5.2: 2 que thấy ở 2 mép thùng |
| (Vòng 3) Thẻ đen lóe 1–2 ký tự → máy đếm thêm cú cắt, nhịp 21,9 / phút | 10.2.7 |
| (Vòng 4) Bàn phẳng 1 dải → 3 cảnh cùng phòng giống hệt nhau | 6.7 bàn chéo 15–25° + 5.6.12 (2–3 đồ, phông khác nhau) |
| (Vòng 5) Biển chức danh "CEO" hiện lại trên bàn sau khi đã gỡ — người ngồi đó không phải CEO | Biển tên / chức danh chỉ đặt khi cảnh **khai báo rõ** người ngồi đó là ai; chữ trên biển phải khớp vai. Đồ trên bàn chỉ do cảnh đặt, khuôn bàn không tự gắn biển. Sửa cảnh nào thì soát lại chữ trên mọi biển của cảnh đó |
| (Vòng 5) Số đếm "$…" đè lên cặp + tay | Chữ nổi / số đếm đặt ở khoảng trống (trên bàn, cạnh đầu người), không đè tay hay vật đang diễn. Tự soát lưới |
| **(Bản 87 điểm)** Tay gấp khúc, tay ống có tay áo, bàn tay tròn | 5.1.5 · 5.6.12 — tay que một nét |
| **(Bản 87 điểm)** Màu tối đậm, bóng nặng, viền sáng quanh người | 8.1.16 · 8.1.17 · 5.3.1 |
| **(Bản 87 điểm)** Nhiều cận đầu to nhồi đồ | 4.6.2 · 7.11 |
| **(Bản 87 điểm)** Máy phóng đều mọi cảnh, không lúc nào yên | 4.1 |
| **(Bản ví dụ vòng 1–2)** Phủ xám cả khung, rồi nhân xám lên nền → xám đục, mất điểm trắng | 8.1.17 · 8.2.6 |
| **(Bản ví dụ vòng 1)** Nét người tính theo khung 720 → mảnh 4–5 px; người nhỏ trong khung; bàn chính diện | 5.1.7 · 4.6.2 · 6.7 |
| **(Bài thử bàn giao 12/12)** Nhiều cảnh `CAM.hold` → yên 35 %; khung mẫu chọn sai loại → màu nền sai, sáng 50,5 | 4.1 · ★3 (`dung\CHI-MUC-KHUNG.md`) · 8.2.6 |
| **(Video dựng 13/12)** Tay que vươn 1,35–2,37 thân để chạm / chỉ vật xa (5 chỗ; chủ kênh chê "tay dài": người trên thang vươn tay gần nửa màn hình) | 5.1.8 · K14: người bước lại gần hoặc que chỉ; `soat_tay.js` chặn |

### 16.3 Chép kiểu ≠ chép khung

- **Không vẽ lại nguyên bố cục một khung cụ thể của kênh mẫu khi làm bản công khai. Bản thử thì được.**
- Vì sao: bản thử "y chang" L-25 có S01 gần như vẽ lại khung eS1zZK 38.5 (toà nhà mái răng cưa, biển trước toà, bãi xe, trời chiều). Chép kiểu là học nét, màu, cỡ người, máy quay, nhịp. Chép nguyên một khung là chép tác phẩm.
- Làm sao: học từ **nhiều khung cùng loại**, đổi bố cục (vị trí vật, góc máy, đồ kể chuyện theo đề), giữ kiểu. S01 của bản thử giữ nguyên, không đưa ra công khai.

---

## 17 · MÁY SOÁT

Chạy từ gốc kho. `<du-an>` = `_lam\<tên>`. Dải ĐẠT ở `vo\SO-DICH.json` (`dich_ban_dung`, `nhip`, `may_quay`).

| Máy | Lệnh | Đo gì · đích |
|---|---|---|
| `do_nhip.py` | `python -I may/cong-cu/do_nhip.py <du-an>/out/video.mp4 <du-an>/out/nhip.json --du-an <du-an>` | nhịp in để tham khảo (dải video kênh mẫu dài, không chấm vì đoạn 60 s dao động hơn): cảnh tv 2,5–4,4 s · cắt 12,6–21,2 / phút · bật 25–38 / phút (bật = ≥ 0,6 % khung đổi) · **thước cửa sổ 0,5 s (chấm, v1.3)**: máy yên **3–35 %**, cảnh có phóng **50–92 %** (thước cũ khung liền nhau in để so) · báo cảnh > 5 s có < 2 cú bật (3.9) · **`--du-an <du-an>`** lấy mốc cảnh từ `canh.json` (máy tự dò có thể gộp cảnh liền nhau nền giống nhau) · dòng KẾT LUẬN in cuối |
| `do_sang.py` | `python -I may/cong-cu/do_sang.py <du-an>/out/video.mp4 <du-an>` | đọc mốc cảnh + thẻ đen từ `canh.json` của dự án; khung giữa mỗi cảnh: sáng L tv **40–48** · viền / giữa **0,85–0,96** · p98 209–255 · % khung có trắng thật 17–78 · % cảnh tối viền 15–40 (v1.5.1). In bảng từng cảnh (cờ SÁNG QUÁ, VIỀN SÁNG HƠN GIỮA, DÀI > 5s) rồi **ĐẠT / TRƯỢT**; dòng KẾT LUẬN in cuối cùng, **kèm số trung vị** (v1.4) |
| `do_bao_hoa.py` | `python -I may/cong-cu/do_bao_hoa.py <du-an>/out/video.mp4 <du-an> [S01 S02 …] [--mau]` | bão hoà (S HSV trung vị) **11–31** (v1.5.1) · ấm-lạnh (R − B) **−10…+17** · mật độ nét **6,9–8,3 %** (dải v1.3), in **ĐẠT / TRƯỢT**; bảng từng cảnh (dài, S, ấm, xám %, nét %, khung so, cờ LẠNH / ẤM QUÁ / XÁM / RỰC / NỀN MỎNG / DÀI > 5s, 8.1.16) so với khung ở trường `so`; khoá `khung_kenh_mau` trống thì bỏ qua phần so khung, vẫn đo bản của bạn; `--mau` in 6 màu chính lấy mẫu thật để tô nền (8.2.6) |
| `do_canh.py` (v1.3) | `python -I may/cong-cu/do_canh.py <du-an> S05 [S12 …] [--giay g]` | **đo một vài cảnh không cần xuất lại cả đoạn**: chụp khung giữa cảnh thẳng từ trang dựng, đo đủ thước của `do_sang` + `do_bao_hoa`, cùng cờ, so khung `so`. Dùng khi sửa theo số; xong hết mới xuất và đo cả đoạn một lần |
| `soat_chu_hinh.py` (v1.3, v1.4 bắt cả chữ nhỏ trên vật / bản đồ, v1.5 thêm 2 dòng phải ĐẠT: "phông chữ trên vật đọc được ở 26 px" và "dấu chạm mép khung": chữ hoa có dấu cách mép < 0,35 chiều cao chữ hoa là SÁT, chạm mép là CẮT; tính ở khung cuối cảnh) | `python -I may/cong-cu/soat_chu_hinh.py <du-an> [--ra tệp.jpg] [--giay 33.5,34.0]` | chụp khung có chữ (thẻ đen, thẻ chương, câu `noi`, mốc `chu_man` trong `canh.json`), phóng vùng chữ ×2,5, ghép 1 tờ `out\soat-chu-hinh.jpg` để soát dấu / chính tả bằng mắt. Bắt buộc với đề Việt |
| `soat_chu_go.py` (v1.4) | `python -I may/cong-cu/soat_chu_go.py <du-an>` | chạy cả đoạn (~4 s), báo chữ gõ (`typeOn`, `nameTag`, `typeTitle`) hiện trọn < 0,8 s trước khi cắt cảnh, kèm cách sửa (dời t0 sớm hơn / tăng cps). Không có cảnh báo = ĐẠT |
| `doc_chu_nho.py` (v1.5) | `python -I may/cong-cu/doc_chu_nho.py [--co 20,26,32] [--du-an <du-an>]` | dựng 21 cặp dễ lẫn (ư↔u, ơ↔o, ă / â↔a, đ↔d, dấu thanh…) bằng phông thật của bộ, ĐẠT khi khác đủ điểm ảnh ở 26 px. Patrick 17/21, Merienda 21/21 |
| `liet_ke_giong.py` (v1.4) | `python -I may/cong-cu/liet_ke_giong.py --gioi nam --vung bac --dung ke-chuyen [--tai-mau <du-an> --do]` | liệt kê giọng Việt GenMax + tải / đo bản nghe mẫu, **0 credit** (13.10) |
| `khung_mau.py` | `python -I may/cong-cu/khung_mau.py <du-an>` | ghép khung kênh mẫu ở trường `mau` của từng cảnh → `<du-an>\mau\Sxx.jpg` (★3). Khoá `khung_kenh_mau` trống → báo "bỏ qua", dùng `dung\CHI-MUC-KHUNG.md` |
| `dat_canh.py` | `python -I may/cong-cu/dat_canh.py <du-an>` | ảnh đặt cạnh → `out\dat-canh.png` (★4). Hàng ở `canh.json` → `dat_canh`: `[loại cảnh, [mã, giây kênh mẫu], giây bản so, giây bản mới, mạnh/yếu]`; bản so ở `video_so` / `ten_so`. Không có khung kênh mẫu thì ô đó thành ô xám ghi chú, phần còn lại vẫn ra |
| `soat_mep.py` | `python -I may/cong-cu/soat_mep.py <du-an> [--trang "index.html?…"]` | **v1.4: cùng lượt soát bản đồ Việt Nam**: khung có Biển Đông mà thiếu Hoàng Sa / Trường Sa → **TRƯỢT** kèm cảnh + giây (5.9.6); **v1.5 soát cả cân** (số đảo, nhãn), `--mo-phong v14` để thử bản cũ, ghim sai cú pháp in cảnh báo.  chụp 2 khung / giây với nền canvas hồng tím, đếm chỗ nền không phủ kín khung → **ĐẠT** (không hở) / **TRƯỢT** (số khung hở). Chạy trước khi xuất (7.18) |
| `soat_tay.js` (v1.6) | `node may/cong-cu/soat_tay.js --du-an <du-an> [--ra <thư mục>] [--hinh-giay 2]` | tiêm từ ngoài (bọc `nvArm` / `drawChar` lúc soát, không đổi hình), chạy **mọi khung**, đo mọi tay vẽ qua `nvArm`: tay > 1,05 × thân (258 đv) → **LỖI tay dài** · tay `to:` < 0,4 × thân → NÊN XEM · `dai: true` → ghi "cố ý", không tính lỗi. Ra `<du-an>\out\soat-tay\SOAT-TAY.md` (giây · cảnh · người · dài / thân · tệp : dòng) + ảnh khung tệ nhất mỗi lỗi (vạch đỏ = tay, vòng xanh đứt = tầm tay cho phép). **Mã 0** sạch · **1** có tay dài · 2 máy hỏng. Chạy trước khi xuất (5.1.8, K14) |
| `luoi.py` | `python -I may/cong-cu/luoi.py <thư mục PNG \| video.mp4> [ra.jpg] [--cot 6] [--rong 320]` | lưới xem có nhãn (video lấy 2 khung / giây), không cần ffmpeg glob. Dùng soát bằng mắt: tay, đi tại chỗ, qua vai, đồ lặp, chữ |
| `do_mau.py` | `ffmpeg -i video.mp4 -vf fps=2,scale=1280:720 khung2/f%05d.jpg` rồi `python -I may/cong-cu/do_mau.py nhip.json khung2 mau.json` | sáng, tương phản, viền / giữa, số màu, nét, mảng mịn từng cảnh. Số màu chỉ so khi cùng cách lấy khung (1280, không thu nhỏ): kênh mẫu 25–47, đoạn 60 s của mình 39 |
| Bộ đo tiếng `tieng\cong-cu\` | xem [CONG-THUC-TIENG.md](../tieng/CONG-THUC-TIENG.md) mục 4, 6 | LUFS −17,5…−18,5 · giọng trên nền tv 13–18 dB, "đầy" 30–55 % · bùm giây 15–35 · im ≤ 1 / phút, ≥ 85 % sau dấu chấm · đổi lớn 0,4–0,9 / phút · bộp 0,8–2 / phút · đuôi 11–15 s |
| `do_hut.py` · `soat_nhac.py` | 13.11 | nhạc nền không hụt dưới −40 dB ngoài điểm im cố ý · nhạc không "lộ máy" |
| Chưa có máy | — | góc nhìn / tỉ lệ đầu / bóng chân (5.5.1, 4.6.2, 5.1.6) · chữ (chính tả + phông, 10.1–10.3) · lớp nền + ánh sáng có hướng (7.1, 8.1.1): soát bằng mắt trên lưới cạnh khung mẫu |

**Luật máy:** máy đạt là **cửa dưới**, không phải điểm. Giám khảo tách riêng thợ, chấm bằng mắt cạnh khung kênh mẫu. Thợ không tự chấm điểm cuối. Lỗi gặp thật → sửa vào sách / máy, không sửa tay từng video.

---

## 18 · CHỖ CÒN MỞ

| Chỗ | Đang chọn | Chốt khi |
|---|---|---|
| Phông chữ nổi tiếng Việt | **Sriracha** (Kaushan thiếu dấu, 10.1.2). Chưa đặt Sriracha cạnh khung Kaushan đời mới để xem có còn "cùng kênh" không | lần dựng đề Việt đầu tiên, giám khảo đặt cạnh |
| Chống cằm khuỷu nhọn (B18, GSkySD 15) | khung mẫu có khuỷu nhọn, nv2 không khuỷu, tay gấp khúc từng bị chê → chưa vẽ; nếu cần thì theo khung mẫu (góc nhọn duy nhất), hỏi Tab A trước | khi đề cần dáng này |
| Bóng thoại bật 1 hình hay phóng từ nhỏ | phóng 60 → 100 % trong 4–7 hình | đo trên khung 30 hình/s |
| Số tiếng động / phút đời mới | dùng số cũ 12–15 | khi có bộ tách lời / nhạc / tiếng động (cần tải, hỏi Tab A) |
| Giọng 2 video mới nhất có đổi người không; số bài nhạc thật | — | chủ kênh nghe 9 đoạn (~3 phút) |
| Tiếng động code nghe có "thật" không | công thức vật lý 3 lớp, đo phổ đạt nhưng **chưa ai nghe bằng tai**; tiếng người (nhịn cười, lao xao) là chỗ code yếu nhất | chủ kênh nghe bản code / bản ElevenLabs |
| Nhãn trong bảng 611 khung của tư liệu học nội bộ | lệch nội dung ở vài khung (vd adpt6K 229.0 là cận mặt, không phải văn phòng đêm). Ưu tiên khung đã kiểm tận mắt ở `dung\CHI-MUC-KHUNG.md`; lấy thêm từ bảng 611 thì mở ảnh xem tận mắt trước khi dùng | sửa nhãn ở lượt học sau |
| Màu 2 video kênh mẫu mới nhất (11–12/2026) tối hơn, có chuyển màu + quầng | bộ theo **trầm dịu, sáng vừa, phẳng** (8.1.16), đã qua | muốn tối hơn thì ghi NANG-SAU |

**Đã chốt:** tay que dày ≈ nét viền, móc chân ngắn, mày vai chính theo `nv2.js` · nón sáng mép rõ, alpha ~0,12 (`cone()`).

**Ý nâng (sau khi chấm ngang):** ghi và đọc ở [NANG-SAU.md](NANG-SAU.md). Không làm ý nâng nào trước khi bản ngang được chấm (★1).

---

## PHỤ LỤC — ĐÃ BỎ 12/12

> Luật dưới đây **không dùng**. Giữ để hiểu vì sao bộ đi tới bản hiện tại. Phần lớn bỏ khi gom về bản "y chang" (12/12): luật thêm ở đợt 87 điểm mà lệch kênh mẫu, hoặc gắn với máy / hàm cũ trong `_cu\bo-2d\`.

| Mục cũ | Luật đã bỏ | Lý do bỏ |
|---|---|---|
| 4.1 | Phóng chậm đều mọi cảnh (bản 87 điểm, 3 %/s) | Không lúc nào yên, bị chê. Thay bằng mặc định phóng chậm 1–1,8 %/s + yên ở thẻ / đoạn giữ |
| 4.6.1 | Cận = đầu ≥ 35 % chiều cao khung (≥ 378 px @1080), máy `dung.js kieu` đo % cảnh cận 12–35 % | Ra nhiều cận đầu to nhồi đồ, lệch kênh mẫu. Thay bằng 4.6.2 |
| 4.9 | `cam: { kieu: 'troi', toc }` 3–5 %/s, mặc định `toc` 0,03; cảnh qua vai trôi 0,025 thay vì đứng | Máy cũ + lệch kênh mẫu (kênh mẫu có cảnh đứng hẳn) |
| 5.1.7 | Nét người trung cảnh 3–6 px, cận 5–10 px, xa 2–3 px (@720) | Mảnh hơn kênh mẫu. Thay bằng ~7 px @1080, cận 11–13 px |
| 5.2 | Ôm vật: vẽ 2 nét cong từ góc trên thùng ôm xuống 2 bàn tay | Kênh mẫu không vẽ bàn tay |
| 5.3.2 | Lưỡi liềm bóng dày 1/6–1/4 đường kính | Đời mới mảnh và nhạt hơn |
| 5.4 | Kẻ xấu có diễn = vai `V9`: đầu xám đen `#4a4b53` + lưỡi liềm sáng, mắt / miệng trắng, viền sáng `kxNguoiVien` | Lệch kênh mẫu. Kẻ xấu có diễn vẽ mặt bình thường |
| 5.6 (dáng) | Luật vòng 2 cấm `tayLung` (tay sau lưng) và `chongHong` (chống hông) | Kênh mẫu có cả 2 dáng |
| 5.6 (dáng) | Chạy: tay gập chữ L, gối gãy · quỳ: tay tam giác vai → khuỷu → nắm | Có khuỷu, lệch tay que |
| 5.6 (dáng) | Ngồi bàn kiểu cẳng tay khối tay áo + bàn tay tròn (`ngoiBan`), giấu tay (`ngoiAnTay`), người sau bàn tự đặt mép (`kxNguoiSauBan`, `kxNhomSauBan`); tay 2 đốt, tay gấp khúc, viền sáng quanh tay | Tay ống, bàn tay tròn: thứ bị chê ở bản 87 điểm |
| 5.6.6 | `kxDamDong` dáng `di` tự dời; máy `dung.js kieu` báo đi tại chỗ | Máy cũ. Soát bằng mắt trên lưới |
| 5.6.9 | Máy từ chối trường `lam` dưới 3 chữ hoặc có chữ "đứng" | Máy `dung.js kieu` cũ. Tự soát bảng cảnh |
| 5.6.10 | Cấm dáng tay khép vòng ôm thân (`tayLung`, `chongHong`), máy báo; ngồi bàn = `kxNguoiSauBan` + `ngoiBan`; cầm vật `omThung`, `V2.D` | Lệch kênh mẫu, công cụ bộ cũ. Giữ ý tay ≤ 1,5 thân |
| 5.6.11 | Người sau bàn (vòng sửa 3–4): `kxNguoiSauBan` tự đặt mép bàn; cẳng tay khối dày có tay áo + bàn tay tròn (`kxCangTay`, `kxAoCuaVai`); tay rảnh giấu (`ngoiAnTay`, `o.tayDen`); bàn chéo `kxHinhBanSau` + `kxNhomSauBan`, đồ `kxDenNganHang`, `kxKhayGiay`; máy báo tay ngoài mặt bàn, lộ quần | Tay ống, tay áo, bàn tay tròn bị chê. Thay bằng 5.6.12 |
| 5.7.8 | Bộ mặt `cuoiHo` / `socNep` / `nhechGian` đăng ký ở `bo-canh.js` vào `NV.MAT` | Bộ cũ |
| 7.11 | Số vật mỗi cảnh ≥ 5, trung bình ~10; gói vật `KX_GOI` 10 món rải bằng `kxGoiVat` | Nhồi đồ, lệch kênh mẫu |
| 7.12 | Tường + sàn có nét gạch ngắn (`kxVanTuong`, `kxVanSan`) | Lệch kênh mẫu. Chất liệu chỉ ở chỗ khung mẫu có (7.4) |
| 7.13 · 7.16 · 7.17 | Hàm cũ `kxHopBang`, `kxKeBang`, `kxKeBangPC`, `kxBanCheo`; máy `dung.js kieu` đếm lớp `nen` | Hàm / máy bộ cũ. Bàn chéo dùng `banCheo` (`vo\nen.js`) |
| 7.14 | Nét tay (`KX.tay`): mọi nét rung nhẹ + dày mỏng 2 lượt | Nét kênh mẫu đều, không run (5.1.7) |
| 7.15 · 10.1.3 | Chữ trên biển / mọi chữ trên vật dùng Sriracha qua `kxChu`; máy báo chữ không phải Sriracha | Lệch bản ví dụ: chữ trên vật dùng Patrick Hand |
| 8.1.13 | Máy `dung.js kieu` đếm `kxNon` | Máy cũ. Nón dùng `cone()` |
| 8.1.14 | `kxQuang` đĩa phẳng mép cứng; `kxQuang(x, y, r, mau, a, nguon)` phải có tên nguồn, máy báo | Hàm cũ; quầng / nón nhiều lệch kênh mẫu |
| 8.1.15 | Màn hình hắt lên nửa mặt bằng `kxNguoiSang(o, {phia, mau, a, lech, mep, mem})`, chỉ nhuộm da, xanh ngọc `#8ee6e0` | Lệch kênh mẫu (bản ví dụ S15 không nhuộm mặt). Muốn làm thì ghi NANG-SAU |
| 8.2.6 · 8.1.17 | `dimBg()` nhân xám lên nền; phủ xám cả khung | Xám đục, sắc lạnh, mất điểm trắng |
| 10.1.1 | Dáng chữ khớp Caveat Brush, không khớp Kaushan | Ghi chú cũ đặt cạnh thẻ Anthropic; đời mới đã đổi sang Kaushan |
| 10.1.2 | Làm mảnh Sriracha bằng `kxChu` (`mong`, `nghieng`) | Hàm cũ |
| 16.2 | (Vòng 2–4) Màn hắt sáng tràn tóc thành mặt nạ · màn hắt ra xám, mép cắt ngang gọng kính · màn hắt có 1 đường cứng chia mặt | Cả luật màn hắt (8.1.15) đã bỏ |
| 16.2 | (Vòng 4) Cẳng tay que mảnh "đọc ra dây cáp" → đổi sang khối tay áo + bàn tay tròn | **Sửa ngược hướng.** Kênh mẫu dùng tay que (5.1.5, 5.6.12) |
| 16.2 | Máy báo tay vòng · viền sáng nắm tay phía đèn · hàm `kxHinhBanSau` / `kxNhomSauBan`, `g.tai`, `kxSo` | Máy / hàm cũ; không viền sáng |
| 17 | Cỡ độ tối của module (`KX.toiK`, `KX.gocK`, `KX.vigK`) | Module cũ. Thay bằng một chỗ `KIEU.tone` + `VIG_DEM` (8.1.17) |
| 17 | Máy `dung.js kieu <du-an>` (vòng sửa 1–2): đếm vật ≥ 5, nền trơn, vân tường, cận ≥ 378 px 12–35 %, nón ≤ 2 / phút, đi tại chỗ, chữ Sriracha, trường `lam`, tay vòng, tay > 1,5 thân, quầng không nguồn, vật nền trùng | Ép ra bản 87 điểm; máy nằm ở `_cu\bo-2d\` |
| 17 | Cảnh báo "mốc cảnh `CUT` / `REF` ghi cứng của đoạn Blockbuster" ở `do_sang.py`, `do_bao_hoa.py` | Hết đúng từ v1.1: hai máy đọc `canh.json` của dự án |
| 18 | Mật độ nét (Canny) 4,46 % do thêm vân + vật | Vân + gói vật đã bỏ |
| 8.1.16 · 17 (v1.2) | Dải mật độ nét 7,9–9,2 %; máy yên 3–26 % chấm bằng thước khung liền nhau; trần % cảnh có trắng 68, % tối viền 41 | Dải lấy từ thước khác, không phải máy của bộ. v1.3 đo lại kênh mẫu bằng chính máy của bộ (8.1.16, 4.1) |
| 18 | Gã khổng lồ = bóng đen không mặt | Bản ví dụ vẽ sếp có mặt, nhịn cười rồi bật cười |
| 18 | Máy soạn nhạc còn ở bộ cũ `_cu\bo-2d\cong-cu\nhac\`, cần biến `BO_TIENG_NHAC`; "bản y chang dùng lại nhạc đã soạn của bản cũ" | Giải xong ở v1.1: máy soạn nhạc ở `may\cong-cu\nhac\`, tự tổng hợp bằng code khi không có bộ CC0 (13.11) |

---

Last updated: 2026-12-13 by thợ bộ style (em con Tab B L-28) via Claude Code — v1.6 (chỉ thêm, không đổi cái nhìn): K14 tay ≤ ~1 thân + 5.1.8 + `soat_tay.js` (mục 17), K15 + 3.10 vật mới hiện ≥ 0,8 s, tự soát cả bài 2 hình / giây, que chỉ (5.2), dòng 16.2 · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.5.1: dải bão hoà 11–31 một thước + lý do nới; lý do ngưỡng cân quần đảo 3/4 · trước đó 2026-12-12 by thợ dựng L-25 via Claude Code — v1.5 (bài thử bàn giao 5): K13 thoại ≥ 2 / 60 s, Hoàng Sa cân Trường Sa + máy soát cân, phố Việt xưa, gánh hàng, lấp lánh né mặt, chữ trên vật Merienda + kiểm 26 px + dấu chạm mép, ghim phẳng, toạ độ khung nhìn · trước đó v1.4 gói tiếng Việt (bài thử bàn giao 4): đoạn ngắn kết ≤ 3 s, không bịa câu trích, đồ Việt xưa, bản đồ viet-nam + máy chặn thiếu quần đảo, bến chiều / đêm, phông Việt nghiêng 9° + Merienda / Dancing + tờ so phông, chữ gõ muộn, giọng Việt (liệt kê 0 credit, ngân sách 15 ký tự/s · 1 credit/ký tự · 10 phút ≈ 9.000 credit), máy dò ĐỌC SAI 2 lượt + giọng Bắc + số, đọc lại 1 câu, mục 17 dọn dải cũ · trước đó v1.3 theo bài thử bàn giao 3: hiệu chỉnh dải bằng máy của bộ trên 5 video kênh mẫu (nét 6,9–8,3, % trắng ≤ 78, % tối viền ≤ 38), trần tối góc 0,30, do_nhip chấm thước cửa sổ + mốc cảnh canh.json, do_canh.py, soat_chu_hinh.py, damDong, dáng omDau / ngoiGuc, cửa sổ theo thời, màu nền mát, bản đồ sửa ±180, đề Việt (KIEU.ngonNgu, ĐỌC SAI, --doc-lai), vị trí địa danh, KẾT LUẬN tiếng · trước đó v1.2 theo bài thử bàn giao lần 2: danh sách kiểm K11–K12, đo từng cảnh + mật độ nét, cảnh > 5 s, ngưỡng cú bật 0,6 %, nền ngoài trời + hạ sáng bằng khối tối (vấp 22), bản đồ theo vùng, `banCheo doNghieng`, `theChuong`, `sayNguoi`, tay mặc định, mũ khi quay lưng, giọng Việt, mốc chữ +0,3 s, bảng tiếng mẫu + mốc `ev`, `lot_cuong`, `soat_nhac` mục 2, khoá khung trống · trước đó v1.1 theo bài thử bàn giao: danh sách kiểm đầu sách, phụ lục Đã bỏ 12/12, khớp mã (phông, tao_giong, khung mẫu qua cấu hình, nhạc trong lớp máy, trộn, blackCard, nen.js, soát mép, dải ĐẠT/TRƯỢT) · trước đó 2026-12-11 → 12-12 by Tab B / thợ dựng L-25 via Claude Code — bản nháp 1 gom 15 video thành 18 mục luật, các vòng sửa sau giám khảo (60 → 74 → 79 → 85 → 87 điểm), gom về bản y chang (ngang trước nâng sau), tách 2 lớp máy / vỏ, bỏ tên kênh khỏi bộ
