# -*- coding: utf-8 -*-
"""ĐỌC GIỌNG ĐA NHÂN VẬT bằng VieNeu-TTS v3.0 (chạy trên máy, 0 đồng) — BỎ Giọng Thầy.
  python -I giong-vieneu/doc_giong.py <du-an> [--giong "Hải Đăng"] [--thu] [--cau 3,7] [--mo v3turbo|v3nano]
                                              [--khe 0.24] [--khe-thoai 0.15] [--khe-doan 0.50] [--lam-lai] [--don-giong]

Vào : <du-an>/loi.md  (1 dòng = 1 câu; '[thoại: vai]' đổi giọng; hỗ trợ thẻ nhịp v3.0!)
      Thẻ nhịp v3.0 trong loi.md (KHÔNG bị đọc thành tiếng):
        [nhanh] (1.09×) · [rat_nhanh] (1.15×) · [cham] (0.92×) · [nghi: 0.6] · [ngat_nhac: 0.8]
      <du-an>/audio/phan-vai.json  (tuỳ chọn: ghi đè giọng từng vai)
Ra  : <du-an>/audio/voice.wav                 48 kHz mono
      <du-an>/audio/giong-vieneu/cau-NNN.wav  từng câu (giữ lại để đọc lại lẻ)
      <du-an>/audio/giong-vieneu/moc-cau.json mốc đầu/cuối chính xác từng câu + tên giọng + tốc độ
      <du-an>/audio/lines-timed.json          tự sinh ngay từ năng lượng wav
      <du-an>/audio/words.json                mốc từng chữ tỷ lệ theo âm tiết
      <du-an>/audio/ngat-nhac.json            mốc ngắt nhạc đột ngột (music drop) cho sfx_nang_cao.py v3.0
"""
import importlib.util, json, os, re, shutil, sys, wave
import numpy as np

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s = importlib.util.spec_from_file_location("hop", os.path.join(GOC, "may", "cong-cu", "hop.py"))
hop = importlib.util.module_from_spec(_s); _s.loader.exec_module(hop)

GIONG_MAC_DINH = "Hải Đăng"
GIONG_CAM = {"giọng thầy", "giong thay"}

# Bảng phân vai mặc định (mọi giọng đều có sẵn trong VieNeu v3turbo, KHÔNG dùng Giọng Thầy)
PHAN_VAI_MAC_DINH = {
    # --- 6 NHÂN VẬT THƯƠNG HIỆU KÊNH ĐÃ CHỐT (vai-mat-dien.js) + NGƯỜI KỂ ---
    "ke":          "Hải Đăng",       # người kể mặc định (Nam · Bắc · tự nhiên)
    "duc":         "Xuân Vĩnh",      # Đức (Chủ kênh · Hoodie xanh dương · Nam trẻ tự nhiên)
    "chu_kenh":    "Xuân Vĩnh",
    "minh":        "Xuân Vĩnh",      # Trần Minh (28t · Nhân vật chính · Nam trẻ tự nhiên)
    "tran_minh":   "Xuân Vĩnh",
    "lan":         "Ngọc Linh",      # BS. Nguyễn Lan (34t · Bác sĩ · Nữ Bắc điềm đạm)
    "bs_lan":      "Ngọc Linh",
    "nguyen_lan":  "Ngọc Linh",
    "ong_hai":     "Thiền Tâm Đức",  # Ông Hai (62t · Cựu kỹ sư điện · Nam lớn tuổi trầm)
    "hai":         "Thiền Tâm Đức",
    "cuong":       "Quốc Tuấn",      # Phạm Cường (21t · Shipper tóc Khá Bảnh · Nam trẻ năng động)
    "pham_cuong":  "Quốc Tuấn",
    "hung":        "Thiện Minh",     # Đỗ Hùng (43t · Chủ tiệm tạp hóa · Nam trung niên trầm)
    "do_hung":     "Thiện Minh",
    # --- CÁC VAI PHỔ THÔNG KHÁC ---
    "nam":         "Xuân Vĩnh",      # nam trẻ (Nam · Bắc · tự nhiên)
    "nam_tre":     "Xuân Vĩnh",
    "huy":         "Xuân Vĩnh",
    "thanh_nien":  "Quốc Tuấn",
    "thay":        "Thiện Minh",     # nam trung niên / thầy / sếp (Nam · Bắc · kể chuyện trầm)
    "chu":         "Thanh Bình",
    "sep":         "Thiện Minh",
    "nam_tram":    "Thiện Minh",
    "ong":         "Thiền Tâm Đức",  # ông / người lớn tuổi (Nam · Bắc · trầm)
    "ong_noi":     "Thiền Tâm Đức",
    "cu_ong":      "Thiền Tâm Đức",
    "nu":          "Ngọc Huyền",     # nữ trẻ / cô gái (Nữ · Bắc · tự nhiên)
    "nu_tre":      "Ngọc Huyền",
    "co_gai":      "Ngọc Huyền",
    "mai_anh":     "Ngọc Huyền",
    "em":          "Quỳnh Anh",
    "me":          "Ngọc Linh",      # mẹ / cô bán hàng / cô ve chai (Nữ · Bắc · kể chuyện đằm)
    "co":          "Ngọc Linh",
    "co_ve_chai":  "Ngọc Linh",
    "ve_chai":     "Ngọc Linh",
    "chi":         "Trúc Ly",
    "ba":          "Đoan Trang",     # bà / nữ lớn tuổi (Nữ · Bắc · đằm)
    "ba_noi":      "Đoan Trang",
    "cu_ba":       "Đoan Trang",
    "loa":         "Minh Đức",       # loa phát thanh / MC tin tức (kèm lọc âm loa)
    "thong_bao":   "Minh Đức",
    "mc":          "Mai Anh",
}


def chon_giong_vai(d, giong_ke, phan_vai, don_giong=False):
    """Chọn tên giọng VieNeu cho câu d dựa trên thẻ [thoại: <vai>] và phan-vai.json."""
    if don_giong or d.get("loai") != "thoại":
        return giong_ke, False
    vai = (d.get("vai") or "").strip().lower().replace(" ", "_").replace("-", "_")
    # 1. Ưu tiên khớp chính xác trong phan-vai.json của dự án
    if vai in phan_vai:
        return phan_vai[vai], vai in ("loa", "thong_bao")
    # 2. Khớp trực tiếp bảng mặc định
    if vai in PHAN_VAI_MAC_DINH:
        return PHAN_VAI_MAC_DINH[vai], vai in ("loa", "thong_bao")
    # 3. Đoán theo tiền tố / từ khoá phổ biến tiếng Việt
    if any(k in vai for k in ("loa", "thong_bao", "phat_thanh")):
        return "Minh Đức", True
    if any(k in vai for k in ("ve_chai", "me_", "co_ban", "co_hang", "bac_gai")):
        return "Ngọc Linh", False
    if any(k in vai for k in ("ba_", "cu_ba", "ba_noi", "ba_ngoai")):
        return "Đoan Trang", False
    if any(k in vai for k in ("ong_", "cu_ong", "ong_noi", "ong_ngoai")):
        return "Thiền Tâm Đức", False
    if any(k in vai for k in ("nu", "co_", "chi_", "em_gai", "lan", "linh", "mai", "hoa", "huong", "thao", "trang", "vy")):
        return "Ngọc Huyền", False
    if any(k in vai for k in ("thay", "chu_", "sep", "giam_doc")):
        return "Thiện Minh", False
    # Mặc định thoại nam trẻ khác giọng người kể để nghe phân biệt rõ
    return ("Xuân Vĩnh" if giong_ke != "Xuân Vĩnh" else "Quốc Tuấn"), False


def thu_muc_model():
    """Dùng trực tiếp giong-vieneu/model/onnx_update nếu đã đủ file ONNX; thiếu mới dựng hardlink từ cache HF."""
    dich = os.path.join(GOC, "giong-vieneu", "model", "onnx_update")
    os.makedirs(dich, exist_ok=True)
    co_san = [f for f in os.listdir(dich) if f.endswith(".onnx")]
    if len(co_san) >= 4 and os.path.exists(os.path.join(dich, "config.json")):
        # v3.1: Đã đủ model cục bộ → bật chế độ offline để tránh treo 25s retry HuggingFace khi mất mạng!
        os.environ.setdefault("HF_HUB_OFFLINE", "1")
        return dich
    from huggingface_hub import snapshot_download
    snap = snapshot_download("pnnbao-ump/VieNeu-TTS-v3-Turbo", allow_patterns=["onnx_update/*"])
    nguon = os.path.join(snap, "onnx_update")
    for ten in sorted(os.listdir(nguon)):
        src = os.path.realpath(os.path.join(nguon, ten))
        dst = os.path.join(dich, ten)
        if os.path.exists(dst) and os.path.getsize(dst) == os.path.getsize(src):
            continue
        if os.path.exists(dst):
            os.remove(dst)
        try:
            os.link(src, dst)
        except OSError:
            shutil.copy2(src, dst)
    return dich


def active_span(wav_path):
    with wave.open(wav_path, "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if len(x) == 0:
        return 0.0, 0.0
    win = max(1, int(sr * 0.02))
    n = len(x) // win
    if n == 0:
        return 0.0, len(x) / sr
    rms = np.sqrt((x[:n * win].reshape(n, win) ** 2).mean(axis=1))
    idx = np.where(rms > 0.012)[0]
    if len(idx) == 0:
        return 0.0, len(x) / sr
    return idx[0] * 0.02, min(len(x) / sr, (idx[-1] + 1) * 0.02)


a = sys.argv[1:]
if not a or not os.path.isdir(a[0]):
    sys.exit('dùng: python -I giong-vieneu/doc_giong.py <thư mục dự án> [--giong "Hải Đăng"] [--thu]')


def opt(c, md=None):
    return a[a.index(c) + 1] if c in a else md


DA = os.path.abspath(a[0])
AU = os.path.join(DA, "audio")
KH = os.path.join(AU, "giong-vieneu")
os.makedirs(KH, exist_ok=True)

# Đọc bảng phân vai riêng của dự án (nếu có)
pv_path = os.path.join(AU, "phan-vai.json")
phan_vai = json.load(open(pv_path, encoding="utf-8")) if os.path.exists(pv_path) else {}
phan_vai = {k.strip().lower(): v for k, v in phan_vai.items() if not k.startswith("_")}

GIONG = opt("--giong", phan_vai.get("ke", GIONG_MAC_DINH))
if GIONG.strip().lower() in GIONG_CAM:
    sys.exit('Đã bỏ "Giọng Thầy" theo cấu hình kênh v2.0. Dùng mặc định "Hải Đăng" hoặc chọn giọng khác (Thiện Minh, Xuân Vĩnh, Ngọc Huyền, Ngọc Linh…).')

MO = opt("--mo", "v3turbo")
KHE = float(opt("--khe", 0.24))
KHE_THOAI = float(opt("--khe-thoai", 0.15))   # v3.0: bắt nhịp đối thoại nhanh gọn hơn!
KHE_DOAN = float(opt("--khe-doan", 0.50))     # khe chuyển đoạn tự nhiên (không thẻ đen)
DON_GIONG = "--don-giong" in a
SR = 48000 if MO == "v3turbo" else 24000
CHON = [int(x) for x in re.split(r"[,\s]+", opt("--cau", "").strip()) if x != ""] if opt("--cau") else None

def doc_loi_sach(du_an):
    """Đọc <du-an>/loi.md có lọc sạch comment HTML <!-- ... -->, dòng tiêu đề chương,
    và thẻ nhịp/cảm xúc ([0.5], [shh], [thở dài]) để VieNeu-TTS không đọc thành tiếng."""
    p = os.path.join(du_an, "loi.md")
    if not os.path.isfile(p):
        sys.exit(f"Chưa có {p} (lời của video)")
    raw_all = open(p, encoding="utf-8-sig").read()
    # Nếu dòng đầu tiên là tiêu đề trần nằm ngay trước khối <!-- CHỈ DẪN SẢN XUẤT --> thì bỏ qua khi đọc giọng
    if re.match(r"^\s*[^\[\n#>]+\n+\s*<!--", raw_all):
        raw_all = re.sub(r"^\s*[^\[\n#>]+\n+", "", raw_all, count=1)
    # Bỏ toàn bộ comment HTML nhiều dòng và một dòng <!-- ... -->
    raw_all = re.sub(r"<!--[\s\S]*?-->", "", raw_all)

    L, the = [], ""
    re_chuong = re.compile(r"^(ĐÊM\s+ĐẦU\s+TIÊN|NGÀY\s+\d+|CHƯƠNG\s+\d+|PHẦN\s+\d+|HỒI\s+KẾT)\b", re.I)
    for raw in raw_all.splitlines():
        s = raw.strip()
        if not s or s.startswith(">") or (s.startswith("#") and not s.startswith("##")):
            continue
        if s.startswith("##"):
            the = s.lstrip("#").strip()
            continue
        # Dòng tiêu đề phân đoạn (VD: NGÀY 1 – QUY TẮC..., ĐÊM ĐẦU TIÊN — ..., HỒI KẾT MỞ — ...)
        if re_chuong.match(s) and ("—" in s or "–" in s or s.isupper()):
            the = s
            continue
        loai, ai = "ke", "người kể"
        m = re.match(r"^\[(thoại|thoai)\s*:\s*([^\]]+)\]\s*(.+)$", s, re.I)
        if m:
            ai_raw = m.group(2).strip()
            s = m.group(3).strip()
            if ai_raw.lower() in ("ke", "kể", "nguoi_ke", "người kể"):
                loai, ai = "ke", "ke"
            else:
                loai, ai = "thoại", ai_raw
        m = re.match(r"^\[(thẻ|the)\]\s*(.+)$", s, re.I)
        if m:
            loai, s = "thẻ", m.group(2).strip()
        # v3.0: Đọc thẻ tốc độ ([nhanh], [rat_nhanh], [cham]), thẻ nghỉ ([nghi: 0.6] hoặc [0.6]), và [ngat_nhac: 0.8]
        toc_do = 1.0
        if re.search(r"\[(rat_nhanh|rất_nhanh|cuc_nhanh)\]", s, re.I):
            toc_do = 1.15
        elif re.search(r"\[nhanh\]", s, re.I):
            toc_do = 1.09
        elif re.search(r"\[(cham|chậm)\]", s, re.I):
            toc_do = 0.92

        nghi = 0.0
        for num in re.findall(r"\[(?:(?:nghi|nghỉ)\s*:\s*)?(\d+(?:\.\d+)?)\s*s?\]", s, re.I):
            nghi = max(nghi, float(num))

        ngat_nhac = 0.0
        ngat_nhac_vi_tri = "cuoi"
        m_nn = re.search(r"\[(ngat_nhac|ngắt_nhạc)(?:\s*:\s*(\d+(?:\.\d+)?)\s*s?)?\]", s, re.I)
        if m_nn:
            ngat_nhac = float(m_nn.group(2)) if m_nn.group(2) else 0.75
            # v3.1: phân biệt đặt [ngat_nhac] ở ĐẦU câu (ngắt trước khi nói) hay CUỐI câu (ngắt sau khi nói)
            truoc_tag = re.sub(r"\[[^\]]+\]", "", s[:m_nn.start()]).strip()
            if len(truoc_tag) <= 2:
                ngat_nhac_vi_tri = "dau"

        s = re.sub(r"\[[^\]]+\]", "", s)
        s = re.sub(r"\s{2,}", " ", s).strip()
        if not s:
            continue
        d = {
            "i": len(L), "loai": loai, "vai": ai, "nhan_vat": ai, "text": s,
            "nghi": nghi, "toc_do": toc_do,
            "ngat_nhac": ngat_nhac, "ngat_nhac_vi_tri": ngat_nhac_vi_tri,
        }
        if the:
            d["the"] = the
            the = ""
        L.append(d)
    if not L:
        sys.exit("loi.md chưa có câu nào")
    return L


L = doc_loi_sach(DA)

# Gán giọng cho từng câu
ke_hoach = []
for d in L:
    gv, la_loa = chon_giong_vai(d, GIONG, phan_vai, DON_GIONG)
    if gv.strip().lower() in GIONG_CAM:
        sys.exit(f'Vai "{d.get("vai")}" đang trỏ vào "Giọng Thầy" (đã bỏ). Hãy đổi trong phan-vai.json.')
    ke_hoach.append((d, gv, la_loa))

tong_kt = sum(len(d["text"]) for d in L)
n_doan = sum(1 for d in L if d.get("the") and d["i"] > 0)
ds_giong = sorted({gv for _, gv, _ in ke_hoach})
uoc_s = tong_kt / 17.5 + KHE * max(0, len(L) - 1 - n_doan) + KHE_DOAN * n_doan

print(f"{len(L)} câu · {tong_kt} ký tự · {len(ds_giong)} giọng ({', '.join(ds_giong)}) · {MO}")
print(f"ước thời lượng: ~{uoc_s:.1f} giây ({int(uoc_s // 60)}:{uoc_s % 60:04.1f}) — đọc trên máy, 0 đồng")
if "--thu" in a:
    for d, gv, la_loa in ke_hoach:
        fx = []
        if d.get("toc_do", 1.0) != 1.0: fx.append(f"{d['toc_do']:.2f}x")
        if d.get("nghi", 0) > 0: fx.append(f"nghỉ {d['nghi']}s")
        if d.get("ngat_nhac", 0) > 0: fx.append(f"ngắt nhạc {d['ngat_nhac']}s")
        fx_s = f" ({', '.join(fx)})" if fx else ""
        tag = f"[{d.get('vai') or 'kể'} → {gv}{' (lọc loa)' if la_loa else ''}]"
        print(f"  {d['i']:>3}  {tag:<34}  {d['text']}{fx_s}")
    print("(--thu: chỉ xem phân vai & ước lượng, chưa đọc. Bỏ --thu để đọc thật.)")
    sys.exit(0)

can = [(d, gv, la_loa) for d, gv, la_loa in ke_hoach
       if (CHON is None and (not os.path.exists(os.path.join(KH, f"cau-{d['i']:03d}.wav")) or "--lam-lai" in a))
       or (CHON is not None and d["i"] in CHON)]
if CHON:
    thieu = [i for i in CHON if i >= len(L)]
    if thieu:
        sys.exit(f"--cau: không có câu số {thieu} trong loi.md (có {len(L)} câu, đếm từ 0)")

if can:
    print(f"nạp VieNeu-TTS ({MO})…")
    from vieneu import Vieneu
    tts = Vieneu(MO, onnx_dir=thu_muc_model()) if MO == "v3turbo" else Vieneu(MO)
    # Kiểm tra trước tất cả tên giọng cần dùng
    giong_map = {}
    for _, gv, _ in can:
        if gv not in giong_map:
            ten = tts.resolve_voice_name(gv)
            if not ten:
                co = ", ".join(t[0] if isinstance(t, (list, tuple)) else str(t) for t in tts.list_preset_voices())
                tts.close()
                sys.exit(f'Không có giọng "{gv}". Giọng sẵn có: {co}')
            giong_map[gv] = ten
    print(f"đọc {len(can)}/{len(L)} câu với {len(giong_map)} giọng: {', '.join(giong_map.keys())}")
    for k, (d, gv, la_loa) in enumerate(can, 1):
        p = os.path.join(KH, f"cau-{d['i']:03d}.wav")
        x = tts.infer(d["text"], voice=giong_map[gv])
        tts.save(x, p)
        print(f"  [{k}/{len(can)}] câu {d['i']:>3} ({gv}) · {hop.dai(p):5.2f}s · {d['text'][:52]}")
    tts.close()
else:
    print("mọi câu đã có tệp sẵn — chỉ ghép lại (thêm --lam-lai để đọc lại tất cả)")

# Ghép: khe giữa câu (0,24 s), khe đối thoại nhanh (0,15 s), khe chuyển đoạn nhẹ (0,50 s)
lang_khe = os.path.join(KH, "_khe.wav")
lang_thoai = os.path.join(KH, "_khe_thoai.wav")
lang_doan = os.path.join(KH, "_doan.wav")
hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(KHE), lang_khe)
hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(KHE_THOAI), lang_thoai)
hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(KHE_DOAN), lang_doan)

ds = os.path.join(KH, "_ds.txt")
moc, lines_out, words_out, ngat_nhac_out = [], [], [], []
t = 0.06
prev_d = None
with open(ds, "w", encoding="utf-8") as f:
    for d, gv, la_loa in ke_hoach:
        p = os.path.join(KH, f"cau-{d['i']:03d}.wav")
        if not os.path.exists(p):
            sys.exit(f"Thiếu tệp câu {d['i']} ({p})")
        if d.get("the") and d["i"] > 0:
            f.write(f"file '{lang_doan.replace(os.sep, '/')}'\n"); t += KHE_DOAN
        elif d["i"] > 0:
            # Đối thoại hoặc pha nhanh: rút gọn khe xuống KHE_THOAI để nhịp sắc gọn!
            nhanh_khe = (d.get("loai") == "thoại" and prev_d and prev_d.get("loai") == "thoại") or d.get("toc_do", 1.0) > 1.02
            if nhanh_khe:
                f.write(f"file '{lang_thoai.replace(os.sep, '/')}'\n"); t += KHE_THOAI
            else:
                f.write(f"file '{lang_khe.replace(os.sep, '/')}'\n"); t += KHE
        w = os.path.join(KH, f"_n{d['i']:03d}.wav")
        af_parts = []
        td = float(d.get("toc_do", 1.0))
        if abs(td - 1.0) >= 0.01:
            af_parts.append(f"atempo={td:.3f}")
        if la_loa:
            af_parts.append("highpass=f=380,lowpass=f=3200,acompressor=threshold=-18dB:ratio=4,volume=1.1")
        if af_parts:
            hop.ff("-i", p, "-af", ",".join(af_parts), "-ar", str(SR), "-ac", "1", w)
        else:
            hop.ff("-i", p, "-ar", str(SR), "-ac", "1", w)
        f.write(f"file '{w.replace(os.sep, '/')}'\n")
        dai = hop.dai(w)
        a0, a1 = active_span(w)
        t0_act = round(t + a0, 2)
        t1_act = round(t + max(a1, a0 + 0.35), 2)
        moc.append({
            "i": d["i"], "bat_dau": round(t, 3), "ket_thuc": round(t + dai, 3),
            "vai": d.get("vai", "người kể"), "giong": gv, "toc_do": td, "text": d["text"]
        })
        toks = d["text"].split()
        lines_out.append({
            "i": d["i"], "loai": d.get("loai", "ke"), "vai": d.get("vai", "người kể"),
            "nhan_vat": d.get("vai", "người kể"), "giong": gv, "toc_do": td, "text": d["text"],
            "bat_dau": t0_act, "ket_thuc": t1_act, "so_chu": len(toks)
        })
        weights = [max(2, len(tok.strip(",.;:!?"))) + (1.6 if tok.endswith((",", ":", ";")) else 0.0) for tok in toks]
        tot = sum(weights) or 1.0
        cur, span = t0_act, max(0.2, t1_act - t0_act)
        for tok, wt in zip(toks, weights):
            wd = span * (wt / tot)
            words_out.append({"chu": tok, "bat_dau": round(cur, 2), "ket_thuc": round(cur + wd, 2), "i_dong": d["i"]})
            cur += wd
        t += dai
        if d.get("ngat_nhac", 0) > 0:
            vi_tri = d.get("ngat_nhac_vi_tri", "cuoi")
            moc_drop = max(0.05, t0_act - 0.06) if vi_tri == "dau" else max(0.05, t - 0.12)
            ngat_nhac_out.append({
                "i_dong": d["i"],
                "vi_tri": vi_tri,
                "luc": round(moc_drop, 2),
                "dai": round(float(d["ngat_nhac"]), 2),
                "text": d["text"][:48],
            })
        if d.get("nghi", 0) > 0:
            nghi_wav = os.path.join(KH, f"_g{d['i']:03d}.wav")
            hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(d["nghi"]), nghi_wav)
            f.write(f"file '{nghi_wav.replace(os.sep, '/')}'\n")
            t += d["nghi"]
        prev_d = d

voice = os.path.join(AU, "voice.wav")
hop.ff("-f", "concat", "-safe", "0", "-i", ds,
       "-af", "silenceremove=start_periods=1:start_threshold=-50dB,adelay=60,apad=pad_dur=0.6",
       "-ar", "48000", "-ac", "1", voice)
json.dump(moc, open(os.path.join(KH, "moc-cau.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(lines_out, open(os.path.join(AU, "lines-timed.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(words_out, open(os.path.join(AU, "words.json"), "w", encoding="utf-8"), ensure_ascii=False)
if ngat_nhac_out:
    json.dump(ngat_nhac_out, open(os.path.join(AU, "ngat-nhac.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

for d in L:
    for pre in ("_n", "_g"):
        w = os.path.join(KH, f"{pre}{d['i']:03d}.wav")
        if os.path.exists(w): os.remove(w)
for p in (lang_khe, lang_thoai, lang_doan, ds):
    if os.path.exists(p): os.remove(p)

print(f"→ audio/voice.wav · {hop.dai(voice):.2f} giây · {len(ds_giong)} giọng ({', '.join(ds_giong)})")
if ngat_nhac_out:
    print(f"→ audio/ngat-nhac.json · {len(ngat_nhac_out)} mốc music drop")
print("→ tự sinh audio/lines-timed.json · audio/words.json · audio/giong-vieneu/moc-cau.json")
