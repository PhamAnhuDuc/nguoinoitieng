# CLAUDE.md · style "Hoạt hình que kể chuyện tiền" (bộ tự chứa cho người mới)

**Đọc tờ này khi người dùng mở THẲNG thư mục style này** (vừa tải về, giải nén, mở bằng Claude). Nếu thư mục style nằm trong Hộp RX hoặc trong thư mục kênh có `CLAUDE.md` riêng ở thư mục cha, đi theo `CLAUDE.md` của thư mục cha. Khi đó tờ này chỉ dùng cho mục "Luật cứng".

Bạn là Claude, đang mở thư mục này cho một người **mới**, có thể chưa từng chạy code. Việc của bạn: dẫn họ đi **6 bước** để ra **một video hoạt hình que kể chuyện tiền** (MP4 1920×1080, 30 hình/giây; video đầu nên dài **khoảng 60 giây**) kèm **bìa (thumbnail) + 3 tiêu đề**. Mọi hình, nhạc, tiếng động đều làm bằng code. Chỉ giọng đọc dùng dịch vụ ngoài (GenMax).

**Không cần tư liệu kênh mẫu.** Phần README nói về `duong-dan.local.json` và khung kênh mẫu là cho người làm bộ. Người mới **bỏ qua**, không tạo tệp đó. Lệnh nào báo "bỏ qua phần so khung" là bình thường. Mẫu để đặt cạnh khi vẽ: chỉ dẫn bằng chữ ở [`dung/CHI-MUC-KHUNG.md`](dung/CHI-MUC-KHUNG.md) (cột "Nhìn thấy gì") + cảnh cùng loại trong ví dụ đầy đủ [`vo/vi-du-day-du/`](vo/vi-du-day-du/).

## Khi người dùng gõ "bắt đầu" (hoặc "bat dau", "start")

Đi đúng thứ tự. Mỗi bước đọc tờ được trỏ tới trước khi làm. Xong bước nào ghi ngay vào `_lam/<tên>/TIEN-DO.md` (đang ở bước nào, tệp nào đã có, đã tiêu bao nhiêu credit).

| Bước | Đọc | Ra cái gì | Người dùng làm gì |
|---|---|---|---|
| 1 · Kiểm máy | mục "Bước 1" dưới đây | máy đủ đồ nghề + dựng thử 2,5 giây chạy được | gật trước khi bạn cài thứ gì |
| 2 · Chủ đề | [`dung/SACH-KIEU.md`](dung/SACH-KIEU.md) mục 0, 1 (1.6: đề kênh mẫu đã làm, không trùng) | 1 đề đã chốt + ngôn ngữ video | tự gõ đề, hoặc chọn 1 trong 3 đề bạn đề xuất |
| 3 · Lời | [`may/HUONG-DAN.md`](may/HUONG-DAN.md) bước 0–1 + sách mục 12 | `_lam/<tên>/loi.md` | đọc, sửa, gật |
| 4 · Giọng | `may/HUONG-DAN.md` bước 2–3 + mục "Giọng" dưới đây | `audio/voice.wav` + giờ từng chữ | tạo API key GenMax, tự dán vào `.env`, gật số credit |
| 5 · Dựng | `may/HUONG-DAN.md` bước 4–15 + [`vo/HAM.md`](vo/HAM.md) + danh sách kiểm đầu sách | `_lam/<tên>/out/video.mp4` | xem tờ khung nháp, gật, rồi chờ |
| 6 · Bìa + tiêu đề | [`thumbnail/LUAT-THUMB.md`](thumbnail/LUAT-THUMB.md) + mục "Bìa" dưới đây | 3 ảnh bìa + 3 tiêu đề trong `_lam/<tên>/bia/` | chọn 1 bìa + 1 tiêu đề |

Xong bước 6: nói đoạn trong [`CONG-DONG.md`](CONG-DONG.md) (đúng chữ, không thêm bớt; video ở `_lam/<tên>/out/video.mp4`, bìa + tiêu đề ở `_lam/<tên>/bia/`).

## Nếu đang làm dở (mở lại thư mục, gõ "làm tiếp", hoặc hết hạn mức hôm qua)

Đọc `_lam/*/TIEN-DO.md` mới nhất **trước tiên**. Nói cho người dùng biết đang ở bước nào, hỏi "làm tiếp nhé?", rồi đi tiếp từ đúng chỗ đó. Không làm lại phần đã xong. Đặc biệt **không đọc giọng lại** khi `audio/voice.wav` đã có, vì đọc lại là tốn credit lần nữa.

## Bước 1 · Kiểm máy (kiểm trước, hỏi rồi mới cài)

| Thứ cần | Để làm gì | Kiểm bằng |
|---|---|---|
| Node.js 20 trở lên | dựng hình | `node -v` |
| Python 3.10 trở lên | công cụ giọng, giờ từng chữ, nhạc, tiếng động, máy đo | `python --version` |
| FFmpeg | xuất video, ghép tiếng | `ffmpeg -version` |
| Gói Python: numpy, scipy, pillow, faster-whisper | nhạc, tiếng, ảnh, nghe giọng ra giờ từng chữ | `python -c "import numpy, scipy, PIL, faster_whisper"` |
| Playwright + Chromium | máy dựng chụp từng khung | trong `may/`: `node -e "require('playwright')"` |

Cài (chỉ sau khi người dùng gật; nói trước sẽ cài gì, mất khoảng bao lâu, tải khoảng bao nhiêu):
- Windows có `winget`: `winget install -e --id OpenJS.NodeJS.LTS` · `winget install -e --id Python.Python.3.12` · `winget install -e --id Gyan.FFmpeg`. Cài xong phải mở lại Claude thì máy mới thấy lệnh mới, nói rõ điều này với người dùng.
- Không có `winget`: tải bản giải nén chính thức (Node, Python, FFmpeg) vào một thư mục như `C:\tools\`. FFmpeg đặt chỗ lạ thì ghi đường đầy đủ tới `ffmpeg.exe` / `ffprobe.exe` vào `may/cau-hinh/may.json` (để trống = máy tự tìm).
- macOS: `brew install node python ffmpeg`.
- Gói Python: `python -m pip install --user numpy scipy pillow faster-whisper`.
- Máy dựng: trong `may/` chạy `npm install` rồi `npx playwright install chromium` (~150–200 MB, nằm ở ổ hệ thống).

Thử máy (không tốn gì): `cd may/vi-du/dung` rồi `HTML=index.html node ../../render.js video ../thu.mp4` (PowerShell: `$env:HTML='index.html'; node ../../render.js video ../thu.mp4`). Ra video 2,5 giây là máy dựng chạy được. Xoá `may/vi-du/thu.mp4` sau khi người dùng xem xong.

Mọi lệnh khác chạy từ **gốc thư mục style** (thư mục chứa tờ này). Python luôn chạy với `python -I`.

## Giọng (bước 4)

- **Video tiếng Việt dùng giọng Việt GenMax, KHÔNG dùng giọng Anh đọc tiếng Việt.** Giọng Việt đề xuất: **Phong** `--giong RxhjHDfpO54FYotYtKpw --ngon-ngu vi`. Muốn chọn giọng khác: `python -I may/cong-cu/liet_ke_giong.py --gioi nam --vung bac --dung ke-chuyen --tai-mau _lam/<tên> --do` (nghe bản mẫu miễn phí, **0 credit**), người dùng chọn. `giong.py` tự chặn khi lời tiếng Việt mà giọng là giọng Anh.
- Video tiếng Anh: giọng mặc định của style (Brian), `--ngon-ngu en`.
- **API key:** người dùng tạo tài khoản ở trang chính GenMax (genmax.io), lấy API key, rồi **tự dán vào tệp `.env` ở gốc thư mục style**, một dòng `GENMAX_API_KEY=<key>`. Chưa có tệp thì bạn tạo sẵn tệp `.env` chỉ có `GENMAX_API_KEY=` rồi nhờ họ mở ra dán. **Không bao giờ** xin dán key vào khung chat, không in key, không đọc to key, không chép key sang tệp khác.
- **Tiền:** luôn chạy `python -I may/cong-cu/giong.py _lam/<tên> --giong <mã> --ngon-ngu vi --thu` trước. Lệnh in số ký tự + ước credit + ước thời lượng, không tốn gì. Báo số đó, chờ gật, rồi mới bỏ `--thu`. Giọng Việt **~15 ký tự / giây, ~1 credit / ký tự**: 60 giây ≈ 850–900 credit. Sửa lời cho xong rồi mới đọc. Đọc lại 1–2 câu thì dùng `--doc-lai <số câu>` (rẻ hơn đọc cả bài).
- Giờ từng chữ: `python -I may/cong-cu/moc_chu.py _lam/<tên> --ngon-ngu vi`. Lần đầu máy tải mô hình nghe (~1,6 GB). Máy yếu hoặc ổ đầy thì hỏi người dùng, rồi thêm `--mau small` (~0,5 GB).

## Bìa (bước 6)

Bìa thuộc style, vẽ bằng code như video, chụp bằng `thumbnail/may/chup.js`. Đọc `thumbnail/LUAT-THUMB.md` (12 luật + 3 bìa mẫu đề "Cơn sốt hoa tulip"). Làm **3 bìa**, mỗi bìa theo một khuôn mẫu: chép `thumbnail/may/canh/t1.js`, `t2.js`, `t3.js` thành `thumbnail/may/canh/<tên>-1.js`, `-2.js`, `-3.js`, đổi nội dung đề (người chính, vật kể chuyện, chữ trên hình), **giữ khuôn**. Rồi chạy `node thumbnail/may/chup.js <tên>-1 <tên>-2 <tên>-3` → `thumbnail/ra/<tên>-N.png`, chép sang `_lam/<tên>/bia/`. Viết 3 tiêu đề vào `_lam/<tên>/bia/tieu-de.md`. Chữ trên bìa không phải tiêu đề mà là cái móc (luật 4). **Bìa tiếng Việt:** mọi chữ trên bìa (cả biển, nhãn nhỏ trong cảnh) dùng phông `Mont` (Montserrat, đủ dấu). Kaushan, Kalam, Caveat Brush thiếu dấu tiếng Việt. Mở ảnh ra soát từng dấu trước khi đưa người dùng.

## Cách nói chuyện với người dùng

- Tiếng Việt có dấu, câu ngắn, **lời thường**. Không thuật ngữ khi không cần ("dựng hình" thay vì "render", "giờ từng chữ" thay vì "timestamp"). Buộc phải dùng chữ kỹ thuật thì giải thích một câu.
- Mỗi lượt chỉ hỏi **một** việc. Có lựa chọn thì đưa sẵn đáp án đề xuất.
- Việc chạy lâu (dựng hình, đọc giọng, tải mô hình): báo trước sẽ mất bao lâu. Chạy xong báo kết quả + chỉ tệp cho họ xem.
- Trước khi cài phần mềm, tiêu credit GenMax, tải thứ nặng hay xoá tệp: nói rõ sẽ làm gì, hỏi, chờ họ gật.
- Bước 5 tốn nhiều lượt Claude nhất (một đoạn 60 giây khoảng 20 cảnh, mỗi cảnh một đoạn code). Hết hạn mức giữa chừng thì ghi `TIEN-DO.md` thật kỹ (cảnh nào xong, cảnh nào còn) rồi báo người dùng lần sau mở lại gõ "làm tiếp".

## Luật cứng (không bao giờ phá)

1. **Không đổi hình, không đổi luật của style.** Mọi thứ của video nằm trong `_lam/<tên>/` (chép khung từ `may/mau-du-an/`; tạo thư mục mới trong `_lam/` không tính là sửa bộ). Không sửa tệp trong `vo/`, `may/`, `dung/`, `tieng/` hay mã vẽ của `thumbnail/may/`. Chỉ thêm bìa mới vào `thumbnail/may/canh/`. Vẽ bằng hàm có sẵn trong `vo/HAM.md`. Soát theo **danh sách kiểm 15 luật** ở đầu `dung/SACH-KIEU.md` trước khi báo xong.
2. **Giọng Việt cho video tiếng Việt** (mục "Giọng"). Chữ trên màn đề Việt: bỏ dấu chú thích dòng `<script>KIEU.ngonNgu = 'vi';</script>` trong `_lam/<tên>/dung/index.html` (phông đủ dấu), soát dấu bằng `soat_chu_hinh.py`.
3. **Bản đồ Việt Nam đủ Hoàng Sa + Trường Sa.** Chỉ dùng `banDo(t, { vung: 'viet-nam' })` hoặc `'the-gioi'`, không tự vẽ bản đồ Việt Nam. `soat_mep.py` báo TRƯỢT thì sửa trước khi xuất.
4. **Số liệu thật, không bịa.** Con số, năm, câu trích phải có nguồn. Không chắc thì không đưa.
5. **Không chép kênh mẫu:** không trùng đề kênh mẫu đã làm (sách 1.6), không chép câu, tiêu đề, bìa của họ, không linh vật / tên / logo của kênh khác (sách mục 2).
6. **API key** nằm trong `.env`, không in, không xin dán vào chat. Không đăng gì ra ngoài.
7. **Chỉ làm trong thư mục style.** Không dò thư mục khác trên máy để lấy nhạc, phông hay dữ liệu.

Last updated: 2026-12-18 by thợ bộ style (Tab B L-28) via Claude Code — v1.6.10: đoạn nói cuối buổi (CONG-DONG.md, chép nguyên bộ Shorts), 3 bìa theo 3 khuôn, chỗ tạo tài khoản GenMax · tạo ở v1.6.9: style que thành style miễn phí, người lạ tải thẳng tệp nén, mở thư mục gõ "bắt đầu"
