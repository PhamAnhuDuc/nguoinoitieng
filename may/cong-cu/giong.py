# -*- coding: utf-8 -*-
"""ĐỌC GIỌNG cho 1 video: loi.md → từng khúc (≤ ~1.800 ký tự, cắt ở chương / đổi vai) → GenMax → ghép <du-an>/audio/voice.wav.
Bản kho kiểu (L-25, v1.4 12/12/2026): CHỈ GenMax, không tự chuyển sang nhà giọng khác (không tốn tiền ngoài ý), không cần Hộp.
  python cong-cu/giong.py <du-an> --giong <mã giọng> [--mo eleven_v3] [--ngon-ngu en] [--toc 1.0] [--on 0.5] [--vai "Lan=<mã>"] [--env <tệp .env>] [--doc-lai 3,7] [--thu]
  python cong-cu/giong.py --liet-ke [--tim vietnamese] [--so 30] [--gioi nam] [--vung bac] …   (= liet_ke_giong.py: xem giọng, KHÔNG tốn credit)
  --giong : mã giọng (voice id). Kiểu hoạt hình que kể chuyện tiền dùng 1 giọng nam trầm, nhanh, khô (sách tiếng T7)
  --mo    : mô hình đọc (mặc định eleven_v3; eleven_v4 hay chậm / treo trên GenMax → đổi về v3 hoặc eleven_multilingual_v2)
  --env   : tệp .env chứa dòng GENMAX=… hoặc GENMAX_API_KEY=… (không ghi → .env ở gốc Hộp, rồi biến HOP_ENV)
  --thu   : chỉ in các khúc sẽ đọc + số ký tự + ƯỚC CREDIT + ƯỚC THỜI LƯỢNG (không gọi GenMax, không đọc API key, không tốn credit)
            — chạy trước để báo chi phí. Mã: nhánh --thu thoát (sys.exit) TRƯỚC khi đọc key và trước mọi lệnh gọi mạng.
            Ước (v1.4): tiếng Anh ~13,5 ký tự / giây, 0,8–1 credit / ký tự (đo thật 876 ký tự ≈ 65 s = 701 credit);
            tiếng Việt ~15 ký tự / giây, 1 credit / ký tự (đo thật giọng Việt eleven_v3, bài thử bàn giao 4: 638 ký tự ≈ 41 s
            ≈ 3,8 tiếng / giây, trừ đúng 638 credit); cộng 0,45 s mỗi chỗ nối khúc + khoảng lặng thẻ chương.
            Ngân sách tiếng Việt: 60 s ≈ 850–900 ký tự · 10 phút ≈ 9.000 ký tự ≈ 9.000 credit.
  --doc-lai 3,7 : (v1.4) ĐỌC LẠI ĐÚNG câu số 3 và 7 (số câu trong audio/soat-chu.json / lời moc_chu.py in, đếm từ 0 như
            audio/lines.json), KHÔNG đọc lại cả khúc: gửi riêng từng câu (lấy chữ mới nhất trong loi.md — sửa chữ trước nếu giọng
            vấp), nhận tệp audio/giong/cau-NNN.mp3, cắt câu cũ khỏi audio/voice.wav theo mốc câu (audio/lines-timed.json; không có
            thì ước theo số ký tự rồi dò chỗ nghỉ), chèn câu mới vào đúng chỗ (giữ nguyên khoảng nghỉ hai bên, vào / ra mềm, chỉnh
            độ to theo câu cũ). Bản trước lần đọc lại đầu tiên giữ ở audio/voice-goc.wav. Xong chạy lại moc_chu.py.
            Thêm --thu: chỉ in số ký tự + credit + giây của đúng các câu đó, không gọi GenMax.
            --cau-moi <tệp> : dùng tệp tiếng có sẵn làm câu mới (1 câu), không gọi GenMax (thử phần ghép / câu đọc ở nơi khác).
  --ghep-lai : sau khi đã --doc-lai, chạy đọc thường sẽ ghép lại voice.wav từ khúc cũ (mất các câu đọc lại) → máy dừng, trừ khi thêm cờ này.
  NGHE THỬ GIỌNG VIỆT GENMAX cho khỏi tốn credit (không tự chọn giọng hộ chủ kênh):
    · liet_ke_giong.py (hoặc --liet-ke): danh sách giọng Việt (tìm "vietnamese"; language=vi không lọc được) + bản nghe mẫu miễn phí,
      lọc nam / vùng / kể chuyện, --tai-mau <du-an> --do tải + đo cao độ, tốc độ. KHÔNG tốn credit. Câu trong bản mẫu do người đăng
      tự chọn (nhiều bản tiếng Anh) → bản mẫu chỉ dùng để lọc chất giọng (trầm, đều, nam / nữ).
    · Muốn nghe giọng đó đọc CHÍNH câu Việt của mình thì phải đọc thật: 1 credit / ký tự — đọc thử 1 câu ~50 ký tự với 1–2 giọng cuối.
  Mặc định của kiểu (may/cau-hinh/may.json): --giong = giọng Brian (nPczCjzI2devNBz1zQrb), --mo eleven_v3, --ngon-ngu en.
  --env mặc định = khoá "env" trong may/cau-hinh/duong-dan.local.json (kho kiểu không nằm trong Hộp nên không tự thấy .env của Hộp).
  Thẻ chương: dòng '## Tên chương' trong loi.md → tự chèn khoảng lặng lang_chuong_giay (1,9 s, chỗ cho bùm cuối móc + thẻ chương) TRƯỚC câu mở chương.
Khúc đã đọc (audio/giong/khuc-NN.mp3 còn đó) thì không đọc lại → hết credit / mạng đứt giữa chừng thì chạy lại là đi tiếp.
Đổi lời nhiều câu của một khúc thì xoá đúng tệp khuc-NN.mp3 đó rồi chạy lại; đổi 1–2 câu thì dùng --doc-lai (rẻ hơn).
API key: công cụ đọc key trong bộ nhớ, KHÔNG BAO GIỜ in / ghi key ra đâu. Lỗi trả về được che key trước khi in."""
import json, os, re, sys, time, urllib.error, urllib.request
from pathlib import Path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hop

if "--liet-ke" in sys.argv:   # xem danh sách giọng (không tốn credit) → chuyển sang liet_ke_giong.py
    import runpy
    sys.argv = [os.path.join(os.path.dirname(os.path.abspath(__file__)), "liet_ke_giong.py")] + [x for x in sys.argv[1:] if x != "--liet-ke"]
    runpy.run_path(sys.argv[0], run_name="__main__"); sys.exit(0)

a = sys.argv[1:]
if not a or not os.path.isdir(a[0]): sys.exit("dùng: python cong-cu/giong.py <thư mục dự án> --giong <mã> [--thu]   ·   xem giọng: python cong-cu/giong.py --liet-ke")
DA = os.path.abspath(a[0]); AU = Path(DA) / "audio"; KH = AU / "giong"   # --thu không tạo thư mục nào
opt = lambda k, md=None: a[a.index(k) + 1] if k in a else md
GIONG, TOC, NN, THU, MO = opt("--giong", hop.cau_hinh("giong_mac_dinh")), float(opt("--toc", 1.0)), opt("--ngon-ngu", hop.cau_hinh("ngon_ngu", "en")), "--thu" in a, opt("--mo", hop.cau_hinh("mo_giong", "eleven_v3"))
LANG_CHUONG = float(opt("--lang-chuong", hop.cau_hinh("lang_chuong_giay", 1.9)))
ON = float(opt("--on", 0.5))
DOC_LAI = sorted({int(x) for x in (opt("--doc-lai", "") or "").split(",") if x.strip().isdigit()})
CAU_MOI = opt("--cau-moi")
VAI = dict(x.split("=", 1) for x in (opt("--vai", "") or "").split(",") if "=" in x)
if opt("--env"): os.environ["HOP_ENV"] = os.path.abspath(opt("--env"))
elif not os.environ.get("HOP_ENV"):
    import duong_dan; _e = duong_dan.lay("env", bat_buoc=False)
    if _e: os.environ["HOP_ENV"] = _e
if not GIONG: sys.exit("Thiếu --giong (mã giọng)")
L = hop.doc_loi(DA)
# v1.6.9 (style miễn phí cho người mới, chép từ bản đồ v1.3.6) — VIDEO TIẾNG VIỆT DÙNG GIỌNG VIỆT GenMax, KHÔNG dùng giọng Anh đọc tiếng Việt
GIONG_VIET = {"RxhjHDfpO54FYotYtKpw": "Phong (giọng Việt các kiểu RX đang dùng)"}
GIONG_ANH = {"nPczCjzI2devNBz1zQrb": "Brian", "JBFqnCBsd6RMkjVDRZzb": "George", "pNInz6obpgDQGcFmaJgB": "Adam", "21m00Tcm4TlvDq8ikWAM": "Rachel",
             "EXAVITQu4vr4xnSDxMaL": "Sarah", "TX3LPaxmHKxFdv7VOQHJ": "Liam", "onwK4e9ZLuTAKqWW03F9": "Daniel", "IKne3meq5aSn9XLyUdCD": "Charlie",
             "N2lVS1w4EtoT3dr4eOWO": "Callum", "XB0fDUnXU5powFXDhCwa": "Charlotte", "Xb7hH8MSUJpSbSDYk0k2": "Alice", "pFZP5JQG7iQjIQuC4Bku": "Lily"}
_viet = sum(ch in "ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ" for d in L for ch in d["text"].lower())
if _viet > 20 and NN != "vi":
    print(f"⚠ CẢNH BÁO: lời có {_viet} chữ có dấu tiếng Việt mà --ngon-ngu {NN} → coi là tiếng Việt (thêm --ngon-ngu vi)"); NN = "vi"
for g in {GIONG, *VAI.values()}:
    if NN == "vi" and g in GIONG_ANH and "--van-dung-giong-anh" not in a:
        sys.exit(f"⛔ Lời tiếng VIỆT mà giọng {g} là giọng ANH ({GIONG_ANH[g]}) — video tiếng Việt dùng giọng Việt GenMax, KHÔNG dùng giọng Anh đọc tiếng Việt.\n"
                 f"   Giọng Việt đang dùng ở các kiểu RX: Phong --giong RxhjHDfpO54FYotYtKpw --ngon-ngu vi (chọn giọng Việt khác trong thư viện GenMax cũng được).\n"
                 f"   Chỉ khi chủ kênh muốn đúng như vậy: thêm --van-dung-giong-anh")
    if NN == "vi" and g not in GIONG_VIET and g not in GIONG_ANH:
        print(f"⚠ CẢNH BÁO: giọng {g} không nằm trong danh sách giọng Việt đã kiểm — nghe thử trước (--thu rồi đọc 1 khúc), chắc chắn là giọng VIỆT trước khi đọc cả bài")
VI = NN == "vi"
so = lambda n: f"{n:,}".replace(",", ".")   # 9000 → 9.000
KTS = 15.0 if VI else 13.5                   # ký tự / giây


def credit(n):   # chuỗi ước credit cho n ký tự
    return f"~{so(n)} credit (1 credit / ký tự, đo thật giọng Việt eleven_v3)" if VI else f"~{so(round(n * 0.8))}–{so(n)} credit (0,8–1 credit / ký tự; đo thật 876 ký tự = 701 credit)"


khuc, cur, the_dau, khuc_cua = [], None, [], {}   # [(giọng, [câu])] · the_dau[k] = khúc k mở chương mới · khuc_cua[i câu] = số khúc (từ 1)
for d in L:
    g = VAI.get(d["nhan_vat"], GIONG) if d["loai"] == "thoại" else GIONG
    moi = cur is None or cur[0] != g or d.get("the") or sum(len(x) for x in cur[1]) + len(d["text"]) > 1800
    if moi: cur = (g, []); khuc.append(cur); the_dau.append(bool(d.get("the")))
    cur[1].append(d["text"]); khuc_cua[d["i"]] = len(khuc)
giong_cau = {d["i"]: (VAI.get(d["nhan_vat"], GIONG) if d["loai"] == "thoại" else GIONG) for d in L}
tong = sum(len(" ".join(c)) for _, c in khuc)
lang = 0.45 * max(0, len(khuc) - 1 - sum(the_dau[1:])) + LANG_CHUONG * sum(the_dau[1:])
uoc_s = tong / KTS + lang
if VI:
    cach_uoc = f"{so(tong)} ký tự ÷ 15 ký tự/giây (đo thật giọng Việt: 638 ký tự ≈ 41 s, ~3,8 tiếng/giây)"
    ngan_sach = "ngân sách tiếng Việt: 60 s ≈ 850–900 ký tự · 10 phút ≈ 9.000 ký tự ≈ 9.000 credit"
else:
    cach_uoc = f"{so(tong)} ký tự ÷ 13,5 ký tự/giây (đo thật 876 ký tự ≈ 65 s)"
    ngan_sach = "ngân sách tiếng Anh: 60 s ≈ 800 ký tự ≈ 650–800 credit · 10 phút ≈ 8.100 ký tự"

if DOC_LAI:   # ===== ĐỌC LẠI ĐÚNG CÂU (không đọc lại cả khúc) =====
    sai = [i for i in DOC_LAI if i >= len(L)]
    if sai: sys.exit(f"--doc-lai: không có câu số {sai} trong loi.md (có {len(L)} câu, đếm từ 0)")
    if CAU_MOI and len(DOC_LAI) != 1: sys.exit("--cau-moi chỉ dùng cho đúng 1 câu")
    n = sum(len(L[i]["text"]) for i in DOC_LAI)
    print(f"ĐỌC LẠI {len(DOC_LAI)} câu (chỉ đúng các câu này, không đọc lại cả khúc) · mô hình {MO} · ngôn ngữ {NN}")
    for i in DOC_LAI:
        print(f"  câu {i:>3} · {len(L[i]['text'])} ký tự · ~{len(L[i]['text']) / KTS:.1f} s · {L[i]['text'][:70]}")
    print(f"tổng {so(n)} ký tự · ước {credit(n)}" + (" · --cau-moi: dùng tệp có sẵn, 0 credit" if CAU_MOI else ""))
    if THU: sys.exit(0)
    voice = AU / "voice.wav"
    if not voice.exists(): sys.exit(f"Chưa có {voice} — đọc cả lời trước (bỏ --doc-lai)")
else:
    print(f"{len(L)} câu · {len(khuc)} khúc · {so(tong)} ký tự · mô hình {MO} · ngôn ngữ {NN}")
    print(f"ước credit GenMax: {credit(tong)} · thẻ chương: {sum(the_dau)} chỗ lặng {LANG_CHUONG} s")
    print(f"ước thời lượng: ~{uoc_s:.0f} giây ({int(uoc_s // 60)}:{uoc_s % 60:04.1f}) = {cach_uoc} + {lang:.1f} s lặng nối khúc / thẻ chương")
    print(ngan_sach)
    if THU:
        for k, (g, c) in enumerate(khuc, 1): print(f"  khúc {k:02d} · giọng {g[:12]} · {len(' '.join(c))} ký tự · {c[0][:60]}…")
        sys.exit(0)

GM, UA = "https://api.genmax.io", "kho-kieu/1.0"
_KEY = []


def key():   # đọc khoá lúc cần gửi thật (tệp câu / khúc có sẵn thì không đọc khoá)
    if not _KEY: _KEY.append(hop.can_key("GENMAX", "đọc giọng"))
    return _KEY[0]


def che(s):
    return str(s).replace(_KEY[0], "***") if _KEY else str(s)


def goi(url, method="GET", body=None, tho=False, han=90):
    h = {"xi-api-key": key(), "User-Agent": UA}
    if body is not None: h["Content-Type"] = "application/json"
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, method=method, headers=h)
    with urllib.request.urlopen(r, timeout=han) as resp:
        b = resp.read()
        return b if tho else json.loads(b or b"{}")


def gui(vid, text):
    body = {"text": text, "model_id": MO, "provider": "elevenlabs", "language_code": NN,
            "voice_settings": {"stability": ON, "similarity_boost": 0.75, "style": 0.0, "speed": TOC}}
    for k in range(6):
        try:
            js = goi(f"{GM}/v1/text-to-speech/{vid}", "POST", body); break
        except urllib.error.HTTPError as x:
            nd = che((x.read() or b"")[:300])
            if x.code in (400, 402, 403, 422): sys.exit(f"GenMax không nhận (mã {x.code}) — hết credit / mã giọng sai / mô hình sai: {nd}")
            print(f"  GenMax mã {x.code} lúc gửi (lần {k + 1}) → chờ 20 s rồi gửi lại", flush=True); time.sleep(20)
    else:
        sys.exit("GenMax không nhận sau 6 lần — chạy lại sau")
    js = js.get("data", js)
    jid = js.get("id") or js.get("history_id") or js.get("job_id")
    if not jid: sys.exit("GenMax không trả mã lượt đọc: " + che(json.dumps(js)[:200]))
    return jid


def cho(jid, out, han):
    loi = 0
    while time.time() < han:
        try:
            h = goi(f"{GM}/v1/history/{jid}"); loi = 0
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError):   # GenMax hay báo 401 / 5xx giả lúc đang đọc → hỏi lại, KHÔNG gửi lại (mất credit 2 lần)
            loi += 1
            if loi > 40: return False
            time.sleep(6); continue
        h = h.get("data", h)
        if h.get("status") == "completed":
            u = (h.get("result") or {}).get("audio_url")
            out.write_bytes(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=120).read())
            print(f"  xong {out.name} · credit trừ {h.get('credits_deducted', '?')}", flush=True)
            return True
        if h.get("status") in ("failed", "error"): return None
        time.sleep(3)
    return False


def doc_het(viec):
    """viec = [(mã giọng, chữ, tệp ra)] → đọc những tệp chưa có. Đã gửi mà chưa lấy được (.id còn) → chỉ hỏi lại, không gửi lại."""
    luot = {}
    for vid, text, out in viec:
        if out.exists(): continue
        idf = out.with_suffix(".id")
        luot[out] = idf.read_text().strip() if idf.exists() else gui(vid, text)
        idf.write_text(str(luot[out]))
    han = time.time() + 15 * 60
    for out, jid in luot.items():
        r = cho(jid, out, han)
        if r is None: out.with_suffix(".id").unlink(missing_ok=True); sys.exit(f"GenMax báo đọc hỏng {out.name} — chạy lại (sẽ gửi lại tệp này), hoặc đổi --mo")
        if r is False: sys.exit("GenMax đang chậm — chờ vài phút rồi chạy lại (tệp đã gửi chỉ hỏi lại, không gửi lại)")
        out.with_suffix(".id").unlink(missing_ok=True)


KH.mkdir(parents=True, exist_ok=True)
NHAT_KY = KH / "doc-lai.json"   # các câu đã đọc lại riêng (để khỏi ghép đè mất)

if DOC_LAI:
    import shutil, subprocess
    import numpy as np
    SR = 48000

    def doc_wav(p):
        return np.frombuffer(subprocess.run([hop.tim("ffmpeg"), "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                            capture_output=True, check=True).stdout, np.float32).copy()

    def ghi_wav(x, p):
        subprocess.run([hop.tim("ffmpeg"), "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", str(p)],
                       input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)

    def db_khung(x):   # độ to từng khung 10 ms (dB)
        n = len(x) // 480
        return 20 * np.log10(np.sqrt(np.mean(x[:n * 480].reshape(n, 480) ** 2, axis=1)) + 1e-9)

    def cac_khoang_lang(db, nguong=-40.0, toi_thieu=0.12):
        im, out, k = db < nguong, [], 0
        while k < len(im):
            if im[k]:
                j = k
                while j < len(im) and im[j]: j += 1
                if (j - k) / 100 >= toi_thieu: out.append((k / 100, j / 100))
                k = j
            else: k += 1
        return out

    def cac_ung_vien(lang_ds, db, t_a, t_b, uoc=None):   # v1.6.2 thay chon_lang (v1.6 / v1.6.1)
        """mọi khoảng lặng thật chạm cửa sổ [t_a, t_b], xếp từ tốt nhất: [(điểm, (đầu, cuối)), …]. KHÔNG BAO GIỜ có khung giữa tiếng nói.
        Sửa 13/12 (lỗi reel D2 giây 31 lặp "Muốn đủ sáu"): bản cũ, khi cửa sổ hẹp không chạm khoảng lặng thật, lùi sang
        "khung khẽ nhất" — khung đó nằm GIỮA câu cũ → cắt sót đầu câu cũ rồi chèn câu mới = đọc lặp. Giờ: dò 3 tầng
        (cửa sổ hẹp ngưỡng thường → cửa sổ hẹp ngưỡng nhạy −35 dB ≥ 80 ms → nới ±1,2 s ngưỡng nhạy); không có thì danh sách rỗng
        → người gọi DỪNG, không ghép bừa.
        Điểm = độ dài lặng (chỉ tính tới 0,3 s: khoảng lặng dài ở xa như đuôi bài không thắng) − 0,5 × cách mốc − 2 × tầng
        (tầng trước luôn xếp trên tầng sau, giữ thứ tự v1.6.1). v1.6.2: trả CẢ danh sách để người gọi chọn cặp đầu–cuối
        khớp độ dài câu mới (reel D2 câu 6: khe giữa câu điểm cao hơn khe thật → v1.6.1 chọn nhầm rồi dừng)."""
        nhay = cac_khoang_lang(db, -35.0, 0.08)   # ngưỡng nhạy: thấy cả khe nghỉ ngắn của giọng Việt đọc liền
        u = uoc if uoc is not None else (t_a + t_b) / 2
        da, ra = set(), []
        for tang, (ta, tb, ds) in enumerate(((t_a, t_b, lang_ds), (t_a, t_b, nhay), (t_a - 1.2, t_b + 1.2, nhay))):
            for r in ds:
                if r[1] > ta and r[0] < tb and r not in da:
                    da.add(r); ra.append((min(r[1] - r[0], 0.3) - 0.5 * abs((r[0] + r[1]) / 2 - u) - 2 * tang, r))
        return sorted(ra, key=lambda z: -z[0])

    # 1) lấy câu mới: --cau-moi, hoặc tệp đã đọc (cùng chữ) còn đó, hoặc gửi GenMax đúng câu đó
    nguon = {}
    if CAU_MOI:
        if not os.path.isfile(CAU_MOI): sys.exit(f"Không thấy tệp {CAU_MOI}")
        nguon[DOC_LAI[0]] = Path(CAU_MOI); print(f"  câu {DOC_LAI[0]}: dùng tệp có sẵn {CAU_MOI} (không gọi GenMax)")
    else:
        viec = []
        for i in DOC_LAI:
            out, txt = KH / f"cau-{i:03d}.mp3", KH / f"cau-{i:03d}.txt"
            if out.exists() and (not txt.exists() or txt.read_text(encoding="utf-8") != L[i]["text"]):
                out.unlink()   # chữ câu đã đổi → đọc lại theo chữ mới
            txt.write_text(L[i]["text"], encoding="utf-8")
            viec.append((giong_cau[i], L[i]["text"], out)); nguon[i] = out
        doc_het(viec)

    # 2) chỗ từng câu trong voice.wav
    voice = AU / "voice.wav"; goc = AU / "voice-goc.wav"
    x = doc_wav(voice); dur = len(x) / SR; db = db_khung(x); lang_ds = cac_khoang_lang(db)
    lt = AU / "lines-timed.json"; LT = None
    if lt.exists():
        if lt.stat().st_mtime < voice.stat().st_mtime:
            sys.exit("audio/lines-timed.json cũ hơn voice.wav (đã ghép / đọc lại mà chưa chạy lại moc_chu.py) → chạy moc_chu.py trước rồi --doc-lai")
        LT = json.load(open(lt, encoding="utf-8"))
        if len(LT) != len(L) or any(LT[k]["text"] != L[k]["text"] for k in range(len(L)) if k not in DOC_LAI):
            sys.exit("audio/lines-timed.json không khớp loi.md (đã thêm / bớt / sửa câu khác) → chạy moc_chu.py trước rồi --doc-lai")
    else:
        print("  không có audio/lines-timed.json → ước chỗ câu theo số ký tự rồi dò chỗ nghỉ (nên chạy moc_chu.py trước cho chắc)")
        nang = [len(d["text"]) + 6 for d in L]; lang_t = [LANG_CHUONG if (d.get("the") and d["i"] > 0) else 0 for d in L]
        toc = (dur - 0.9 - sum(lang_t)) / sum(nang); moc, t = [], 0.06
        for k in range(len(L)): t += lang_t[k]; moc.append(t); t += nang[k] * toc
        moc.append(dur - 0.8)

    # 3) ghép, từ câu cuối lên câu đầu (mốc các câu phía trước không đổi)
    if not goc.exists(): shutil.copy2(voice, goc)
    nk = json.load(open(NHAT_KY, encoding="utf-8")) if NHAT_KY.exists() else []
    for i in sorted(DOC_LAI, reverse=True):
        y = doc_wav(nguon[i]); dy = db_khung(y); co = np.where(dy > -45)[0]
        if not len(co): sys.exit(f"Tệp câu mới {nguon[i]} im lặng")
        y = y[max(0, co[0] * 480 - 960):min(len(y), (co[-1] + 1) * 480 + 960)].copy()   # bỏ lặng đầu / cuối, chừa 20 ms
        if LT:
            d = LT[i]
            tr = LT[i - 1]["ket_thuc"] if i > 0 else 0.0
            sa = LT[i + 1]["bat_dau"] if i + 1 < len(LT) else dur
            # mốc máy nghe có thể lệch ±0,8 s (bản D2: câu 6 nghe ra bắt đầu 30,21 s, thật 29,43 s) → ước ranh giới = giữa câu trước kết thúc và câu này bắt đầu
            uv1 = cac_ung_vien(lang_ds, db, max(0.0, tr - 0.6), d["bat_dau"] + 0.35, (tr + d["bat_dau"]) / 2) if i > 0 else (cac_ung_vien(lang_ds, db, 0.0, 0.6) or [(0.0, (0.0, 0.0))])
            uv2 = cac_ung_vien(lang_ds, db, d["ket_thuc"] - 0.35, (sa + 0.35) if i + 1 < len(LT) else dur, (d["ket_thuc"] + sa) / 2 if i + 1 < len(LT) else None)
        else:
            w = max(1.0, 0.04 * dur)
            uv1 = cac_ung_vien(lang_ds, db, moc[i] - w, moc[i] + w, moc[i]) if i > 0 else cac_ung_vien(lang_ds, db, 0.0, 0.5)
            uv2 = cac_ung_vien(lang_ds, db, moc[i + 1] - w, moc[i + 1] + w, moc[i + 1]) if i + 1 < len(L) else cac_ung_vien(lang_ds, db, dur - 1.2, dur)
        # v1.6.3 (13/12, B-62: đọc lại câu 0 lần 2 → đầu tệp hết khoảng lặng, máy lấy khe giữa "Gõ | gạch" → sót "Gõ" = lặp, tỉ lệ vẫn 0,92):
        # câu ĐẦU luôn cắt từ đầu tệp, câu CUỐI luôn cắt tới hết tệp — không đi tìm khe lặng ở phía đó (khoảng lặng đầu / đuôi cũ giữ nguyên độ dài)
        co_tieng = np.where(db > -45)[0]
        if i == 0: uv1 = [(0.0, (0.0, co_tieng[0] / 100 if len(co_tieng) else 0.0))]
        if i == len(L) - 1: uv2 = [(0.0, (min(dur, (co_tieng[-1] + 1) / 100) if len(co_tieng) else dur, dur))]
        if not uv1 or not uv2: sys.exit(f"Câu {i}: không thấy khoảng lặng thật ở {'đầu' if not uv1 else 'cuối'} câu trong voice.wav → DỪNG, không ghép (ghép bừa sẽ cắt giữa tiếng và đọc lặp). Đọc lại cả khúc chứa câu này.")
        # chặn lặp (13/12): câu cũ bị cắt ra và câu mới là CÙNG một câu, cùng giọng → dài xấp xỉ nhau (tỉ lệ 0,82–1,3).
        # Câu cũ ngắn hơn hẳn = cắt sót đầu / cuối câu cũ (bản D2: cũ 3,20 s · mới 4,18 s → lặp "Muốn đủ sáu"); dài hơn hẳn = cắt lấn sang câu bên cạnh.
        # v1.6.2: lấy cặp (đầu, cuối) điểm cao nhất MÀ khớp độ dài; cặp tốt nhất khớp thì y như v1.6.1.
        dai_moi = len(y) / SR
        # v1.6.7 (17/12, B-62 reel page B câu 5): đọc lại có ĐỔI CHỮ ("nâng quá sớm" → "thêm chất riêng quá sớm") thì câu mới dài hơn câu cũ
        # → độ dài kỳ vọng của đoạn cũ = câu mới × (số chữ cũ / số chữ mới); chữ cũ lấy ở lines-timed.json (chưa có thì coi như không đổi chữ)
        def so_chu(t): return max(1, len(re.sub(r"[\W_]", "", t or "")))
        he = min(2.0, max(0.5, so_chu(LT[i]["text"] if LT else L[i]["text"]) / so_chu(L[i]["text"])))
        dai_cu_uoc = dai_moi * he
        cap = sorted(((d1 + d2, a1, a2) for d1, a1 in uv1 for d2, a2 in uv2 if a2[0] > a1[1]), key=lambda z: -z[0])
        # v1.6.7: bỏ khoảng lặng gần mốc nhất thì chỉ lùi sang khoảng lặng DÀI BẰNG HOẶC HƠN nó — ranh giới câu thường dài hơn chỗ ngắt dấu phẩy;
        # lùi sang khe ngắn hơn = ăn sang câu bên cạnh (reel page B: lấy khe sau "quay," làm đầu câu 5 → mất "nhịp cắt." của câu 4)
        def dai(r): return r[1] - r[0]
        dau1, dau2 = (cap[0][1], cap[0][2]) if cap else (None, None)
        hop_le = [c for c in cap if (c[1] == dau1 or dai(c[1]) >= dai(dau1) - 0.005) and (c[2] == dau2 or dai(c[2]) >= dai(dau2) - 0.005)]
        khop = [c for c in hop_le if 0.82 <= (c[2][0] - c[1][1]) / max(0.01, dai_cu_uoc) <= 1.3]
        if not khop:
            _, r1, r2 = cap[0] if cap else (0, uv1[0][1], uv2[0][1])
            ti_le = (r2[0] - r1[1]) / max(0.01, dai_cu_uoc)
            sys.exit(f"Câu {i}: đoạn câu cũ sẽ cắt {r2[0] - r1[1]:.2f} s nhưng câu mới dài {dai_moi:.2f} s"
                     + (f" (đổi chữ: đoạn cũ ước {dai_cu_uoc:.2f} s)" if abs(he - 1) > 0.02 else "")
                     + f" (tỉ lệ {ti_le:.2f}, cần 0,82–1,3; đã thử {len(hop_le)} cặp khoảng lặng, không cặp nào khớp) → nghi cắt "
                     + ("sót một phần câu cũ (sẽ đọc lặp)" if ti_le < 0.82 else "lấn sang câu bên cạnh") + ". DỪNG, không ghép, voice.wav giữ nguyên.")
        _, r1, r2 = khop[0]
        if khop[0] is not cap[0]: print(f"  câu {i:>3}: cặp khoảng lặng gần mốc nhất không khớp độ dài câu mới → dùng cặp khớp ({r1[0]:.2f}–{r1[1]:.2f} s · {r2[0]:.2f}–{r2[1]:.2f} s)")
        A, B = int((r1[0] + r1[1]) / 2 * SR), int((r2[0] + r2[1]) / 2 * SR)   # cắt ở giữa khoảng lặng hai bên câu
        if B <= A: sys.exit(f"Không tìm được chỗ câu {i} trong voice.wav — chạy moc_chu.py rồi thử lại")
        dem_truoc, dem_sau = max(0, int(r1[1] * SR) - A), max(0, B - int(r2[0] * SR))   # giữ nguyên khoảng nghỉ cũ hai bên
        cu = x[int(r1[1] * SR):int(r2[0] * SR)]
        def to(z):
            dz = db_khung(z); dz = dz[dz > -40]
            return float(np.mean(dz)) if len(dz) else None
        if to(cu) is not None and to(y) is not None:
            y *= float(np.clip(10 ** ((to(cu) - to(y)) / 20), 0.5, 2.0))   # độ to theo câu cũ (±6 dB)
        f = 480; y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)   # vào / ra mềm 10 ms
        dau, duoi = x[:A].copy(), x[B:].copy()
        g = min(240, len(dau)); dau[len(dau) - g:] *= np.linspace(1, 0, g)
        g = min(240, len(duoi)); duoi[:g] *= np.linspace(0, 1, g)
        x = np.concatenate([dau, np.zeros(dem_truoc, np.float32), y, np.zeros(dem_sau, np.float32), duoi])
        print(f"  câu {i:>3}: thay {A / SR:6.2f}–{B / SR:6.2f} s (câu cũ {(r2[0] - r1[1]):.2f} s → câu mới {len(y) / SR:.2f} s, nghỉ hai bên giữ {dem_truoc / SR:.2f} / {dem_sau / SR:.2f} s)")
        nk.append({"cau": i, "chu": L[i]["text"], "tep": str(nguon[i]), "luc": time.strftime("%Y-%m-%d %H:%M")})
    ghi_wav(x, voice)
    json.dump(nk, open(NHAT_KY, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"→ audio/voice.wav · {len(x) / SR:.1f} giây (trước {dur:.1f}) · bản gốc giữ ở audio/voice-goc.wav")
    print(f"  bước sau (bắt buộc, mốc câu đã dời): python -I may/cong-cu/moc_chu.py {DA} --ngon-ngu {NN}")
    sys.exit(0)

# ===== ĐỌC CẢ LỜI theo khúc =====
viec = [(g, "\n".join(c), KH / f"khuc-{k:02d}.mp3") for k, (g, c) in enumerate(khuc, 1)]
if NHAT_KY.exists() and "--ghep-lai" not in a:   # kiểm TRƯỚC khi gửi gì
    sys.exit(f"audio/voice.wav đang có câu đọc lại riêng (audio/giong/doc-lai.json). Ghép lại từ khúc sẽ MẤT các câu đó.\n"
             f"  Chắc chắn muốn ghép lại thì thêm --ghep-lai, rồi --doc-lai lại các câu cần sửa.")
doc_het(viec)
# ghép: mỗi khúc cách nhau 0,45 giây lặng (khe câu kiểu này 0,44–0,52 s, sách tiếng T7)
lst = KH / "_ds.txt"; lang_f = KH / "_lang.wav"
hop.ff("-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", "0.45", str(lang_f))
lang_ch = KH / "_lang_chuong.wav"; hop.ff("-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", str(LANG_CHUONG), str(lang_ch))
with open(lst, "w", encoding="utf-8") as f:
    for k, (_, _, p) in enumerate(viec):
        w = KH / f"_k{k:02d}.wav"; hop.ff("-i", str(p), "-ar", "48000", "-ac", "1", str(w))
        f.write(f"file '{w.as_posix()}'\n" + (f"file '{(lang_ch if the_dau[k + 1] else lang_f).as_posix()}'\n" if k + 1 < len(viec) else ""))
hop.ff("-f", "concat", "-safe", "0", "-i", str(lst), "-af", "silenceremove=start_periods=1:start_threshold=-50dB,adelay=60,apad=pad_dur=0.8", str(AU / "voice.wav"))
for p in KH.glob("_*"): p.unlink()
NHAT_KY.unlink(missing_ok=True)
print(f"→ audio/voice.wav · {hop.dai(str(AU / 'voice.wav')):.1f} giây · bước sau: python -I may/cong-cu/moc_chu.py {DA} --ngon-ngu {NN}")
