# -*- coding: utf-8 -*-
"""SOÁT KỊCH BẢN & VISUAL BEAT v3.0 — Chạy ngay cuối Bước 3 trước khi đọc giọng.
  python -I nang-cap/soat_kich_ban.py _lam/<tên> [--nghiem]

Kiểm 6 tiêu chí nội dung & nhịp dựng ngay trên <du-an>/loi.md:
  1. Cold Open 15s đầu (chặn mở đầu tiểu sử lê thê "Tao tên...", "Tôi tên...", "Xin chào...")
  2. Tỷ lệ thoại đa nhân vật [thoại: ...] (đích >= 25%, mục tiêu 30-45%)
  3. Độ dài câu (trung vị <= 16 từ; tỷ lệ câu quá dài > 26 từ <= 18%)
  4. Nhịp giọng & điểm nhấn cảm xúc ([nhanh], [cham], [nghi], [ngat_nhac])
  5. Mật độ & khai báo Visual Beat (có thẻ shot + act: mô tả hành động cụ thể)
  6. Đa dạng cỡ góc máy (không lặp >= 3 shot liền cùng 1 cỡ góc; có can-mat & qua-vai)
"""
import os, re, statistics, sys
sys.stdout.reconfigure(encoding="utf-8")


RE_SHOT = re.compile(r"^<!--\s*(S\d{2,4})\s*\|\s*([^|]+)\|\s*([^|]+)(?:\|\s*(.*))?-->$", re.I)
RE_THOAI = re.compile(r"^\[(thoại|thoai)\s*:\s*([^\]]+)\]\s*(.+)$", re.I)
RE_BIO_OPEN = re.compile(
    r"^(tao|tôi|mình|em|anh|chị)\s+(tên(\s+là)?|là\s+một|năm\s+nay)|^xin\s+chào|^chào\s+(các\s+bạn|mọi\s+người)|^hôm\s+nay\s+(tôi|mình|chúng\s+ta)",
    re.I,
)
RE_NHIP_TAG = re.compile(r"\[(nhanh|rat_nhanh|cham|nghi\s*:\s*[\d.]+|ngat_nhac(?:\s*:\s*[\d.]+)?|\d+(?:\.\d+)?)\]", re.I)


def chuan_hoa_goc(raw_goc):
    g = raw_goc.lower().strip()
    if "can-mat" in g or "cận mặt" in g or "closeup" in g:
        return "can-mat"
    if "qua-vai" in g or "ots" in g:
        return "qua-vai"
    if "can-tay" in g or "can-dao-cu" in g or "can-hanh-dong" in g or "insert" in g:
        return "can-vat"
    if "pov" in g:
        return "pov"
    if "icon" in g or "sodo" in g:
        return "icon"
    if "hanh-dong" in g or "action" in g:
        return "hanh-dong"
    if "hai-nguoi" in g or "trung" in g:
        return "trung"
    if "toan" in g or "wide" in g:
        return "toan"
    return g.split("(")[0].strip() or "khac"


def phan_tich(loi_path):
    raw_lines = open(loi_path, encoding="utf-8-sig").read().splitlines()
    shots = []
    lines = []
    nhip_tags = []
    pending_shots = []

    for ln_no, raw in enumerate(raw_lines, 1):
        s = raw.strip()
        if not s:
            continue
        m_sh = RE_SHOT.match(s)
        if m_sh:
            ma = m_sh.group(1).upper()
            bc = m_sh.group(2).strip()
            goc_raw = m_sh.group(3).strip()
            rest = (m_sh.group(4) or "").strip()
            has_act = bool(re.search(r"\bact\s*:", rest, re.I))
            is_split_only = bool(re.search(r"\bP\d+/\d+\b", rest)) and not has_act
            sh = {
                "line": ln_no, "ma": ma, "bc": bc, "goc_raw": goc_raw,
                "goc": chuan_hoa_goc(goc_raw), "rest": rest,
                "has_act": has_act, "split_no_act": is_split_only,
            }
            shots.append(sh)
            pending_shots.append(sh)
            continue
        if s.startswith("<!--") or s.startswith("#") or s.startswith(">"):
            continue
        # Bỏ dòng tiêu đề chương viết hoa
        if re.match(r"^(ĐÊM\s+ĐẦU\s+TIÊN|NGÀY\s+\d+|CHƯƠNG\s+\d+|PHẦN\s+\d+|HỒI\s+KẾT)\b", s, re.I) and ("—" in s or "–" in s or s.isupper()):
            continue

        tags = RE_NHIP_TAG.findall(s)
        nhip_tags.extend(tags)

        loai, vai = "ke", "ke"
        m_th = RE_THOAI.match(s)
        if m_th:
            vai_raw = m_th.group(2).strip().lower()
            s_text = m_th.group(3).strip()
            if vai_raw not in ("ke", "kể", "nguoi_ke", "người kể"):
                loai, vai = "thoai", vai_raw
        else:
            s_text = s

        s_clean = re.sub(r"\[[^\]]+\]", "", s_text)
        s_clean = re.sub(r"\s{2,}", " ", s_clean).strip()
        if not s_clean:
            continue
        words = s_clean.split()
        lines.append({
            "idx": len(lines), "line": ln_no, "loai": loai, "vai": vai,
            "text": s_clean, "so_tu": len(words), "so_shot": len(pending_shots),
            "co_nhip": len(tags) > 0,
        })
        pending_shots = []

    return lines, shots, nhip_tags


def danh_gia(da_path):
    loi_path = os.path.join(da_path, "loi.md")
    if not os.path.isfile(loi_path):
        sys.exit(f"Không tìm thấy {loi_path}")

    lines, shots, nhip_tags = phan_tich(loi_path)
    if not lines:
        sys.exit("loi.md chưa có câu lời nào.")

    diem = 100
    loi = []
    canh_bao = []

    # 1. Cold Open 15s đầu (3 câu đầu tiên)
    dau_3 = " ".join(l["text"] for l in lines[:3])
    bio_hit = RE_BIO_OPEN.search(lines[0]["text"]) is not None
    co_hook_som = any(l["loai"] == "thoai" for l in lines[:4]) or ("?" in dau_3) or ("!" in dau_3) or any(
        k in dau_3.lower() for k in ("phút", "giây", "đếm ngược", "cửa", "máu", "chết", "chạy", "kẹt", "vỡ", "rầm", "bỗng", "mất tích", "không thấy")
    )
    if bio_hit:
        diem -= 18
        loi.append(f"COLD OPEN TRƯỢT: Câu mở đầu kể tiểu sử/chào hỏi (\"{lines[0]['text'][:60]}...\"). Hãy vào thẳng biến cố trong 10-15s đầu!")
    elif not co_hook_som:
        diem -= 8
        canh_bao.append("3 câu mở đầu hơi phẳng — nên thêm câu hỏi mở, tình huống gấp hoặc câu thoại kéo sự chú ý ngay 10s đầu.")

    # 2. Tỷ lệ thoại đa nhân vật
    so_thoai = sum(1 for l in lines if l["loai"] == "thoai")
    ty_le_thoai = so_thoai / len(lines) * 100.0
    so_vai = len({l["vai"] for l in lines if l["loai"] == "thoai"})
    if ty_le_thoai < 18:
        diem -= 20
        loi.append(f"QUÁ ÍT THOẠI: Chỉ {so_thoai}/{len(lines)} câu ({ty_le_thoai:.1f}%, đích >= 25%). Quá nặng kể tuột 1 giọng!")
    elif ty_le_thoai < 25:
        diem -= 10
        canh_bao.append(f"Tỷ lệ thoại hơi thấp: {so_thoai}/{len(lines)} ({ty_le_thoai:.1f}%, mục tiêu 30-45%, hiện có {so_vai} vai thoại).")

    # 3. Độ dài câu (nhịp đọc & độ gọn)
    lens = [l["so_tu"] for l in lines]
    tv_tu = statistics.median(lens)
    cau_dai = [l for l in lines if l["so_tu"] > 26]
    ty_le_dai = len(cau_dai) / len(lines) * 100.0
    if tv_tu > 18:
        diem -= 12
        loi.append(f"CÂU QUÁ DÀI: Trung vị {tv_tu:.1f} từ/câu (đích <= 16 từ). Hãy tách câu ngắn để đổi hình sắc hơn!")
    elif tv_tu > 16:
        diem -= 5
        canh_bao.append(f"Trung vị độ dài câu {tv_tu:.1f} từ (nên <= 16 từ).")
    if ty_le_dai > 20:
        diem -= 10
        loi.append(f"NHIỀU CÂU LÊ THÊ: {len(cau_dai)} câu > 26 từ ({ty_le_dai:.1f}%, đích <= 18%).")

    # 4. Thẻ nhịp giọng & ngắt nhạc
    if len(nhip_tags) < 2:
        diem -= 8
        canh_bao.append(f"Ít điều khiển nhịp giọng ({len(nhip_tags)} thẻ). Nên gắn [nhanh], [cham], [nghi: 0.6], [ngat_nhac: 0.8] ở cao trào!")

    # 5. Khai báo Visual Beat (shot + act:)
    if not shots:
        diem -= 18
        loi.append("CHƯA CÓ THẺ VISUAL BEAT (<!-- S001 | boi_canh | goc | 2.5s | act: ... -->). Dễ bị 1 cảnh đứng yên dài >10s!")
    else:
        co_act = sum(1 for sh in shots if sh["has_act"])
        ty_le_act = co_act / len(shots) * 100.0
        split_no_act = sum(1 for sh in shots if sh["split_no_act"])
        if split_no_act > 0:
            diem -= min(18, 6 + split_no_act // 4)
            loi.append(f"NGUY CƠ CẮT GIẢ: Có {split_no_act}/{len(shots)} shot chia kiểu P1/2, P2/2 nhưng KHÔNG ghi `act:` hành động riêng!")
        elif ty_le_act < 75:
            diem -= 10
            canh_bao.append(f"Mới {co_act}/{len(shots)} shot ({ty_le_act:.0f}%) có mô tả hành động `act:`. Đích >= 85%.")

        # 6. Đa dạng cỡ góc máy
        gocs = [sh["goc"] for sh in shots]
        co_can_mat = gocs.count("can-mat")
        co_qua_vai = gocs.count("qua-vai")
        lap_goc = []
        run = 1
        for i in range(1, len(gocs)):
            if gocs[i] == gocs[i - 1] and gocs[i] != "icon":
                run += 1
                if run == 3:
                    lap_goc.append((shots[i - 2]["ma"], shots[i]["ma"], gocs[i]))
            else:
                run = 1
        if co_qua_vai == 0:
            diem -= 8
            loi.append("THIẾU GÓC QUA VAI (qua-vai / OTS): 0 shot. Hội thoại & đối mặt sẽ bị phẳng 2D!")
        if co_can_mat / len(shots) < 0.12:
            diem -= 6
            canh_bao.append(f"Ít cảnh cận mặt ({co_can_mat}/{len(shots)}, nên 15-25% để rõ biểu cảm).")
        if len(lap_goc) >= 3:
            diem -= 8
            canh_bao.append(f"Có {len(lap_goc)} đoạn lặp >= 3 shot liên tiếp cùng cỡ góc (vd: {lap_goc[0][0]}-{lap_goc[0][1]} cùng '{lap_goc[0][2]}').")

    diem = max(0, diem)
    dat = (diem >= 75) and (len(loi) == 0)

    print(f"=== SOÁT KỊCH BẢN & VISUAL BEAT v3.0 · {os.path.basename(os.path.abspath(da_path))} ===")
    print(f"  Tổng câu: {len(lines)} | Thoại: {so_thoai} ({ty_le_thoai:.1f}%, {so_vai} vai) | Trung vị: {tv_tu:.1f} từ/câu | Câu >26 từ: {len(cau_dai)}")
    print(f"  Tổng thẻ shot: {len(shots)} | Thẻ nhịp ([nhanh]/[cham]/[nghi]/[ngat_nhac]): {len(nhip_tags)}")
    if shots:
        co_act = sum(1 for sh in shots if sh["has_act"])
        g_cnt = {}
        for sh in shots:
            g_cnt[sh["goc"]] = g_cnt.get(sh["goc"], 0) + 1
        print(f"  Có act: {co_act}/{len(shots)} | Phân bố góc: {g_cnt}")
    print(f"  ĐIỂM KỊCH BẢN: {diem}/100  →  {'ĐẠT' if dat else 'TRƯỢT'}")
    if loi:
        print("  [LỖI PHẢI SỬA]")
        for x in loi:
            print(f"   - {x}")
    if canh_bao:
        print("  [CẢNH BÁO NÊN TỐI ƯU]")
        for x in canh_bao:
            print(f"   - {x}")
    return 0 if dat else 1


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("dùng: python -I nang-cap/soat_kich_ban.py _lam/<tên> [--nghiem]")
    rc = danh_gia(sys.argv[1])
    sys.exit(rc if "--nghiem" in sys.argv else 0)
