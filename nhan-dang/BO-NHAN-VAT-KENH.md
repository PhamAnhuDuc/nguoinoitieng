# BỘ 6 NHÂN VẬT THƯƠNG HIỆU KÊNH (ĐÃ CHỐT — HÌNH + GIỌNG + SFX)

> **Trạng thái:** ĐÃ CHỐT ngày 22/12/2026 (Lớp kênh v2.5) — dùng cố định cho mọi video YouTube dựng bằng skill `/rx-style-que-chuyen-tien` để tạo sự đồng nhất tuyệt đối cả **hình ảnh**, **giọng đọc phân vai**, lẫn **âm thanh SFX**.
> **Mã nguồn nhân vật:** [`nhan-dang/vai-mat-dien.js`](vai-mat-dien.js) · **Chế độ phim v2.5:** [`nhan-dang/phim-que.js`](phim-que.js) · **Chân tay 2 đốt:** [`nhan-dang/chan-tay.js`](chan-tay.js) · **Giọng đọc phân vai:** [`giong-vieneu/doc_giong.py`](../giong-vieneu/doc_giong.py) · **Kho 34 SFX:** [`nang-cap/sfx_nang_cao.py`](../nang-cap/sfx_nang_cao.py)
> **Ảnh mẫu đối chiếu:** `_lam/nhan-vat-chu-kenh/out/duyet-hoodie.png` (`DUC` Hoodie) · `_lam/nhan-vat-mat-dien/out/xem/` (`MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG`)

---

## 1. Quy tắc giữ đồng nhất thương hiệu (BẮT BUỘC)

1. **Đồng nhất hình ảnh:** Dùng lại đúng 6 hằng số vai `DUC`, `MINH`, `LAN`, `ONG_HAI`, `CUONG`, `HUNG` từ `nhan-dang/vai-mat-dien.js`. Không tự ý đổi tông da (`DA_VIET`), kiểu tóc, kính, râu, hay màu trang phục cố định giữa các tập. Chỉ đổi biểu cảm (`eyes`, `mouth`, `brows`), góc nhìn (`facing`, `look`, `back`), và cử động (`t`, `tuThe`, `arms`, `walk`, `run`, `chan: false`).
2. **Đồng nhất giọng đọc phân vai (VieNeu-TTS v2.0 — BỎ `Giọng Thầy`):** Khi viết kịch bản `loi.md`, dùng đúng thẻ `[thoại: <mã>]` ở bảng dưới để `doc_giong.py` tự gán **đúng giọng cố định** cho từng nhân vật xuyên suốt mọi tập YouTube.
3. **Đồng nhất âm thanh & chuyển cảnh:** Dùng kho **34 SFX** trong `nang-cap/sfx_nang_cao.py` (trộn chuẩn −18 LUFS) và hiệu ứng chuyển cảnh lồng trực tiếp (`theDiaDiem`, `chuyenCanhMo`, `chuHieuUng`, `quangSang` trong `nang-cap/chuyen-canh.js`) — **tuyệt đối không dùng thẻ đen màn hình đen**.
4. **Nhãn tên (`nameTag`)** vẫn gắn ở lần xuất hiện đầu của mỗi tập theo luật N5.
5. **Dáng đứng / đi / chạy / nói chuyện / ngồi bàn:** luôn gọi qua `NGUOI(VAI, { ..., t, tuThe })` (IK 2 đốt mềm mại + bàn tay 6 dáng sắc nét). Riêng dáng ngồi gục: gọi `P(VAI, { ..., dang: 'ngoiGuc', guc: 0 })`.

---

## 2. Hồ sơ 6 nhân vật chính (Hình ảnh + Giọng đọc cố định)

| Mã vai JS | Thẻ `[thoại: ...]` | Giọng VieNeu cố định | Tên & tuổi | Vai trò thương hiệu | Tông da (`DA_VIET`) | Kiểu tóc & mặt | Trang phục cố định | Đạo cụ gợi ý (`hold`) |
|---|---|---|---|---|---|---|---|---|
| *(Người kể)* | *(không gắn thẻ / `ke`)* | **`Hải Đăng`** | Người kể chuyện | Dẫn chuyện toàn kênh | — | — | — | — |
| `DUC` (`CHU_KENH`) | `duc` / `chu_kenh` | **`Xuân Vĩnh`** | **Đức (Chủ kênh)** | Nhân vật chính thương hiệu kênh | Sáng vàng hồng ấm (`#f5d7b8`) | Tóc đen cắt ngắn ôm 2 bên, trán cao + lọn mái mảnh · Mặt tròn phúc hậu không kính, bọng mắt cười + râu cằm lún phún chấm mềm | **Áo Hoodie xanh dương `#2378c8`** (có mũ sau gáy, dây rút, túi bụng; dễ đổi màu theo tập) + jogger xám than + sneaker trắng | `doDenPin(true)` |
| `MINH` | `minh` / `tran_minh` | **`Xuân Vĩnh`** | **Trần Minh (28t)** | Nhân vật chính · Người dẫn dắt | Trắng sáng (`trangSang`) | Tóc **Undercut** fade 2 bên · Kính vuông mảnh · Bọng mắt nhẹ | Jacket be mở khóa + thun trắng + **túi đeo chéo đen** (hiện cả sau lưng) + quần xám + sneaker trắng | `doDenPin(true)` |
| `LAN` | `lan` / `bs_lan` | **`Ngọc Linh`** | **BS. Nguyễn Lan (34t)** | Bác sĩ cấp cứu · Trụ cột y tế | Trắng sáng (`trangSang`) | Tóc nữ **mái bay buộc đuôi ngựa** · 1 chân chim nhẹ | Blouse trắng ngà dáng gọn + áo xanh mint y tế + ống nghe mảnh + bảng tên + quần xanh than + sneaker kem | `doHopYTe()` |
| `ONG_HAI` | `ong_hai` / `hai` | **`Thiền Tâm Đức`** | **Ông Hai (62t)** | Cựu kỹ sư điện · Bộ não kỹ thuật | Vàng ngăm nắng (`vangNgam`) | Tóc bạc chải gọn trán cao · 3 nếp nhăn trán · Kính tròn + ria bạc | Sơ mi xanh dương nhạt cài 2 bút kỹ thuật + thắt lưng da + vạch phản quang sau vai + kaki + giày da tối | `doCoLe()` hoặc `que` |
| `CUONG` | `cuong` / `pham_cuong` | **`Quốc Tuấn`** | **Phạm Cường (21t)** | Shipper công nghệ · Trinh sát | Trắng nhẹ (`trangNhe`) | Tóc **Khá Bảnh** (mullet đầu moi, đuôi gáy dài rủ cả sau lưng) · Mày gọn | Áo khoác gió thể thao xanh công nghệ phối viền trắng + quần jogger đen + sneaker trắng | `doBinhNuoc()` |
| `HUNG` | `hung` / `do_hung` | **`Thiện Minh`** | **Đỗ Hùng (43t)** | Chủ tiệm tạp hóa · Đối trọng thực dụng | Vàng sáng (`vangSang`) | Tóc **Side Part 7/3** gọn · Râu cằm ngắn + quai hàm vuông + mày rậm | Áo polo xanh than cổ bẻ viền trắng + quần kaki nâu + giày lười nâu sẫm | `doSoTay()` (`holdTruoc: true`) |

---

## 3. Cách dùng chuẩn trong mọi tập video mới

### A. Trong `loi.md` (tự động phân đúng 6 giọng)
```markdown
## Ngày 1 · Thành phố tối đen
Đúng 7 giờ tối, cả thành phố đột ngột mất điện toàn phần.
[thoại: minh] Khoan đã, thang máy dừng rồi, đèn hành lang cũng tắt hết!
[thoại: lan] Mọi người giữ bình tĩnh, đừng chen lấn, bật đèn điện thoại lên.
[thoại: ong_hai] Không phải nhảy cầu dao khu mình đâu, nhìn ra ngoài kia kìa, cả thành phố tối om rồi.
[thoại: cuong] Em vừa chạy từ ngã tư về, cột đèn giao thông tắt sạch, điện thoại cũng mất sóng luôn!
[thoại: hung] Tôi khóa kho rồi, tình hình này chưa biết bao giờ mới có điện lại đâu.
```
Chạy đọc giọng & sinh mốc chữ:
```bash
python -I giong-vieneu/doc_giong.py _lam/<tên> --thu
python -I giong-vieneu/doc_giong.py _lam/<tên>
```

### B. Trong `_lam/<tên>/dung/index.html` (ngay sau `vo/kieu.js`)
```html
<script>KIEU.ngonNgu = 'vi';</script>
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/toc-vn.js"></script>
<script src="../../../nhan-dang/vai-mat-dien.js"></script>
<script src="../../../nang-cap/chuyen-canh.js"></script>
```

### C. Tạo & trộn 34 Sound Effects (`nang-cap/sfx_nang_cao.py`)
```bash
python -I nang-cap/sfx_nang_cao.py kieu
python -I nang-cap/sfx_nang_cao.py tao  _lam/<tên>
python -I nang-cap/sfx_nang_cao.py tron _lam/<tên> --lop code --ra _lam/<tên>/audio/tron.wav --nhac _lam/<tên>/out/nhac-nen.wav
```

### D. 6 dáng bàn tay (`ban:`) & 7 tư thế IK 2 đốt (`tuThe:`)
- **6 dáng bàn tay sắc nét:** `'buong'` · `'xoe'` · `'nam'` · `'chi'` · `'like'` 👍 · `'hi'` ✌️ · `false`
- **7 tư thế mềm có sẵn (luôn truyền `t`):** `'noiChuyen'` · `'diBo'` · `'chay'` · `'dam'` · `'cuiNhat'` / `'dayXe'` · `'ngoi'` · `'vayTay'`
