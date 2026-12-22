# BỘ 5 NHÂN VẬT THƯƠNG HIỆU KÊNH (ĐÃ CHỐT)

> **Trạng thái:** ĐÃ CHỐT ngày 22/12/2026 — dùng cố định cho mọi video YouTube dựng bằng skill `/rx-style-que-chuyen-tien` để tạo độ nhận diện và đồng nhất thương hiệu kênh.
> **Mã nguồn chuẩn:** [`nhan-dang/vai-mat-dien.js`](vai-mat-dien.js) · **Chân tay dày tự nhiên:** [`nhan-dang/chan-tay.js`](chan-tay.js)
> **Ảnh mẫu đối chiếu:** `_lam/nhan-vat-mat-dien/out/xem/` (`f0030.png` toàn thân · `f0090.png` cận mặt · `f0150.png` quay lưng · `f0210.png` hành động · `f0275.png` & `f0335.png` cảnh mẫu)

---

## 1. Quy tắc giữ đồng nhất thương hiệu (BẮT BUỘC)

1. **Dùng lại đúng 5 hằng số vai** `MINH`, `LAN`, `ONG_HAI`, `LINH`, `HUNG` từ `nhan-dang/vai-mat-dien.js`. Không tự viết lại đối tượng nhân vật mới cho 5 nhân vật này trong từng tập video.
2. **Không tự ý đổi** tông da (`DA_VIET`), kiểu tóc, kính, râu, hay màu trang phục đặc trưng của 5 vai giữa các tập. Chỉ thay đổi biểu cảm (`eyes`, `mouth`, `brows`), góc nhìn (`facing`, `look`, `back`), và tư thế (`arms`, `walk`, `chan: false`).
3. **Nhãn tên (`nameTag`)** vẫn gắn ở lần xuất hiện đầu của mỗi tập theo luật N5 để khán giả mới nhận diện ngay.
4. **Dáng đứng / đi / ngồi sau bàn:** luôn gọi qua `NGUOI(VAI, { ... })` để có chân tay dày gọn và máy soát `soat_tay.js` đếm đủ lượt vẽ tay.
5. **Dáng ngồi gục:** gọi qua `P(VAI, { ..., dang: 'ngoiGuc', guc: 0 })` (truyền `guc: 0` để các nét mặt gắn qua `after` khớp đúng vị trí đầu).
6. **Quy ước độ cong tay `b` tự nhiên (không cong ngược):**
   - Tay trái buông (`SH_L`, `a` ≈ 96°–105°): `b` **dương** (`+0.08` đến `+0.12`).
   - Tay phải buông (`SH_R`, `a` ≈ 75°–84°): `b` **âm** (`-0.08` đến `-0.12`).
   - Tay phải giơ / cầm đồ sang phải (`SH_R`, `a` ≈ -35°..55°): `b` **dương** (`+0.18` đến `+0.26`, khuỷu hạ xuống).
   - Tay trái giơ / cầm đồ sang trái (`SH_L`, `a` ≈ 125°..215°): `b` **âm** (`-0.18` đến `-0.26`, khuỷu hạ xuống).

---

## 2. Hồ sơ 5 nhân vật chính

| Mã vai | Tên & tuổi | Vai trò thương hiệu | Tông da (`DA_VIET`) | Kiểu tóc & mặt | Trang phục cố định | Đạo cụ gợi ý (`hold`) |
|---|---|---|---|---|---|---|
| `MINH` | **Trần Minh (28t)** | Nhân vật chính · Nhân viên văn phòng / Người dẫn dắt | Trắng sáng (`trangSang`) | Tóc **Undercut** fade 2 bên · Kính vuông mảnh · Bọng mắt nhẹ | Áo jacket be mở khóa + áo thun trắng + **túi đeo chéo đen** (hiện cả sau lưng) + quần tây xám + sneaker trắng | `doDenPin(true)` |
| `LAN` | **BS. Nguyễn Lan (34t)** | Bác sĩ cấp cứu · Trụ cột y tế | Trắng sáng (`trangSang`) | Tóc nữ **mái bay buộc đuôi ngựa** · 1 chân chim nhẹ | Áo blouse trắng ngà dáng gọn + áo xanh mint y tế + ống nghe mảnh + bảng tên + quần xanh than + sneaker kem | `doHopYTe()` |
| `ONG_HAI` | **Ông Hai (62t)** | Cựu kỹ sư điện · Bộ não kỹ thuật | Vàng ngăm nắng (`vangNgam`) | Tóc bạc chải gọn trán cao · 3 nếp nhăn trán · Kính tròn + ria bạc | Sơ mi xanh dương nhạt cài 2 bút kỹ thuật + thắt lưng da + vạch phản quang sau vai + quần kaki + giày da tối | `doCoLe()` hoặc `que` |
| `LINH` | **Phạm Linh (21t)** | Shipper công nghệ · Trinh sát nhanh nhẹn | Trắng nhẹ (`trangNhe`) | Tóc **Khá Bảnh** (đầu moi / mullet mái bằng + đuôi gáy dài rủ cả sau lưng) · Mày gọn | Áo khoác gió thể thao xanh công nghệ phối viền trắng + quần jogger đen + sneaker trắng | `doBinhNuoc()` |
| `HUNG` | **Đỗ Hùng (43t)** | Chủ tiệm tạp hóa · Đối trọng thực dụng | Vàng sáng (`vangSang`) | Tóc **Side Part 7/3** gọn · Râu cằm ngắn + quai hàm vuông + mày rậm | Áo polo xanh than cổ bẻ viền trắng + quần kaki nâu + giày lười nâu sẫm | `doSoTay()` (`holdTruoc: true`) |

---

## 3. Cách nạp chuẩn vào mọi dự án video mới (`_lam/<tên>/dung/index.html`)

Đặt ngay sau dòng `<script src="../../../vo/kieu.js"></script>`:

```html
<script>KIEU.ngonNgu = 'vi';</script>
<script src="../../../nhan-dang/net-mat.js"></script>
<script src="../../../nhan-dang/chan-tay.js"></script>
<script src="../../../nhan-dang/vai-mat-dien.js"></script>
```

Ví dụ gọi trong cảnh (`shots-*.js`):

```js
// Đứng nói chuyện bình thường (tay buông tự nhiên mặc định)
drawChar(NGUOI(MINH, { x: 400, y: 650, s: 0.85, facing: 1, look: 0.35, mouth: lip('01', 'line') }));

// Giơ tay giải thích (5 ngón rõ) hoặc cầm đạo cụ (tay nắm đè trước cán đồ)
drawChar(NGUOI(LAN, {
  x: 880, y: 650, s: 0.85, facing: -1, look: 0.4, mouth: 'line',
  arms: [
    { from: SH_L, a: 162, L: 164, b: -0.24, ban: 'xoe' },
    { from: SH_R, a: 82, L: 174, b: -0.09, ban: 'nam', hold: () => doHopYTe() },
  ],
}));
```

### 6 dáng bàn tay có sẵn (`ban:`)
- `'buong'` (thả lỏng gọn, mặc định) · `'xoe'` (xoè 5 ngón rõ) · `'nam'` (nắm gọn / ôm cán đạo cụ) · `'chi'` (chỉ ngón trỏ) · `'like'` (giơ ngón cái 👍) · `'hi'` (giơ chữ V ✌️) · `false` (ẩn bàn tay).

### Thư viện tóc & da Việt tái sử dụng cho nhân vật phụ mới
Nếu kịch bản cần thêm nhân vật phụ (hàng xóm, khách, đồng nghiệp...), tái sử dụng các hàm đã có sẵn trong `vai-mat-dien.js` để giữ cùng ngôn ngữ đồ họa:
- **Da (`DA_VIET`):** `DA_VIET.trangSang`, `DA_VIET.trangNhe`, `DA_VIET.vangSang`, `DA_VIET.vangNgam`
- **Tóc:** `tocUndercut()`, `tocKhaBanh()`, `tocTreTrau()`, `tocSidePart()`, `tocNuHienDai()`
- **Độ dày tay chân gọn:** `chiDay: CHI_GON`
