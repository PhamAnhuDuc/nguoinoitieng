# -*- coding: utf-8 -*-
"""LIỆT KÊ GIỌNG trong thư viện giọng của GenMax (= thư viện giọng ElevenLabs, cùng mã giọng) để chọn giọng kể. v1.4, 12/12/2026.
  python -I may/cong-cu/liet_ke_giong.py [--tim vietnamese] [--so 30] [--gioi nam|nu] [--vung bac|nam|trung] [--tuoi tre|trung-nien|gia]
                                         [--dung ke-chuyen|giao-duc|tro-chuyen] [--trang 3] [--ra <tệp.json>] [--tai-mau <du-an>] [--do] [--env <tệp .env>]
  (cũng gọi được bằng: python -I may/cong-cu/giong.py --liet-ke …)
KHÔNG TỐN CREDIT: chỉ đọc danh sách (GET /v1/shared-voices), không đọc giọng. Bản nghe mẫu (preview) là tệp công khai, tải miễn phí.
  --tim    : chữ tìm (mặc định "vietnamese"). Tham số language=vi của API KHÔNG lọc được (ra 300 giọng, chỉ ~5 giọng Việt);
             tìm "vietnamese" mới ra ~300 giọng Việt. Máy giữ lại giọng có ngôn ngữ vi.
  --so     : in bao nhiêu giọng (mặc định 30, xếp theo lượt dùng giảm dần)
  --gioi / --vung / --tuoi / --dung : lọc nam / nữ · giọng Bắc / Nam / Trung · tuổi · mục đích (kể chuyện = narrative_story)
  --trang  : số trang 100 giọng phải đọc (mặc định 3)
  --ra     : ghi cả danh sách (sau lọc) ra tệp JSON
  --tai-mau <du-an> : tải bản nghe mẫu của các giọng được in vào <du-an>/_nhap/nghe-mau/<mã giọng>.mp3 để nghe
             (đưa thẳng thư mục tên _nhap thì ghi vào <_nhap>/nghe-mau; giọng không có bản mẫu thì bỏ qua, nên số bản đo có thể ít hơn số giọng in)
  --help   : in hướng dẫn này, không gọi mạng
  --do     : (kèm --tai-mau) cho máy nghe small đo từng bản mẫu: ngôn ngữ thật, tiếng / giây, cao độ trung vị (Hz, thấp = trầm).
             Câu trong bản mẫu do người đăng tự chọn, nhiều bản là câu tiếng Anh → chỉ dùng để lọc chất giọng.
API key: đọc qua hop.lay_key / hop.can_key, chỉ giữ trong bộ nhớ, KHÔNG BAO GIỜ in ra; chỉ gửi tới api.genmax.io (như giong.py).
KHÔNG chọn giọng hộ: lệnh chỉ in danh sách + gợi ý cách chọn. Người chọn ghi mã giọng + lý do."""
import json, os, sys, urllib.error, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hop

a = sys.argv[1:]
if "--help" in a or "-h" in a: sys.stdout.reconfigure(encoding="utf-8"); print(__doc__); sys.exit(0)   # v1.5: --help chỉ in hướng dẫn, không gọi mạng
opt = lambda k, md=None: a[a.index(k) + 1] if k in a else md
TIM, SO, TRANG = opt("--tim", "vietnamese"), int(opt("--so", 30)), int(opt("--trang", 3))
GIOI = {"nam": "male", "nu": "female", "nữ": "female"}.get((opt("--gioi") or "").lower())
VUNG = {"bac": "northern", "bắc": "northern", "nam": "southern", "trung": "central"}.get((opt("--vung") or "").lower())
TUOI = {"tre": "young", "trẻ": "young", "trung-nien": "middle_aged", "trung-niên": "middle_aged", "gia": "old", "già": "old"}.get((opt("--tuoi") or "").lower())
DUNG = {"ke-chuyen": "narrative_story", "kể-chuyện": "narrative_story", "giao-duc": "informative_educational",
        "tro-chuyen": "conversational"}.get((opt("--dung") or "").lower(), opt("--dung"))
if opt("--env"): os.environ["HOP_ENV"] = os.path.abspath(opt("--env"))
elif not os.environ.get("HOP_ENV"):
    import duong_dan; _e = duong_dan.lay("env", bat_buoc=False)
    if _e: os.environ["HOP_ENV"] = _e
KEY = hop.can_key("GENMAX", "liệt kê giọng")
GM, UA = "https://api.genmax.io", "kho-kieu/1.0"


def che(s):
    return str(s).replace(KEY, "***")


tat = []
for page in range(TRANG):
    q = urllib.parse.urlencode({"page_size": 100, "page": page, "search": TIM})
    r = urllib.request.Request(f"{GM}/v1/shared-voices?{q}", headers={"xi-api-key": KEY, "User-Agent": UA})   # khoá chỉ đi tới api.genmax.io
    try:
        js = json.loads(urllib.request.urlopen(r, timeout=60).read())
    except urllib.error.HTTPError as x:
        sys.exit(f"GenMax không trả danh sách (mã {x.code}): {che((x.read() or b'')[:200])}")
    except Exception as x:
        sys.exit("Không gọi được GenMax: " + che(x)[:200])
    js = js.get("data", js)
    tat += js.get("voices") or []
    if not js.get("has_more"): break


def co_vi(v):
    return v.get("language") == "vi" or any((l or {}).get("language") == "vi" for l in v.get("verified_languages") or [])


ds = [v for v in tat if (TIM.lower() != "vietnamese" or co_vi(v))
      and (not GIOI or v.get("gender") == GIOI) and (not VUNG or v.get("accent") == VUNG)
      and (not TUOI or v.get("age") == TUOI) and (not DUNG or v.get("use_case") == DUNG)]
ds.sort(key=lambda v: -(v.get("cloned_by_count") or 0))
VN = {"northern": "Bắc", "southern": "Nam", "central": "Trung", "standard": "chuẩn"}
GT = {"male": "nam", "female": "nữ", "neutral": "trung tính"}
TU = {"young": "trẻ", "middle_aged": "trung niên", "old": "già"}
print(f"thư viện giọng GenMax · tìm '{TIM}' · đọc {len(tat)} giọng ({sum(map(co_vi, tat))} giọng tiếng Việt) · sau lọc còn {len(ds)} · in {min(SO, len(ds))} (xếp theo lượt dùng) · không tốn credit")
for n, v in enumerate(ds[:SO], 1):
    print(f"{n:>3}. {v.get('voice_id')}  {v.get('name', '')[:60]}")
    print(f"     {GT.get(v.get('gender'), v.get('gender'))} · {TU.get(v.get('age'), v.get('age'))} · giọng {VN.get(v.get('accent'), v.get('accent'))}"
          f" · {v.get('use_case') or '-'} · {v.get('cloned_by_count') or 0:,} lượt dùng · {v.get('usage_character_count_1y') or 0:,} ký tự đã đọc / năm")
    if v.get("description"): print(f"     {' '.join(str(v['description']).split())[:150]}")
    print(f"     nghe mẫu (miễn phí): {v.get('preview_url') or '-'}")
if opt("--ra"):
    keep = ["voice_id", "name", "gender", "age", "accent", "language", "use_case", "descriptive", "description", "preview_url", "cloned_by_count", "usage_character_count_1y"]
    json.dump([{k: v.get(k) for k in keep} for v in ds], open(opt("--ra"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"→ ghi {len(ds)} giọng vào {opt('--ra')}")

tai = []
if opt("--tai-mau"):
    da = os.path.abspath(opt("--tai-mau"))
    thu = os.path.join(da, "nghe-mau") if os.path.basename(da).lower() == "_nhap" else os.path.join(da, "_nhap", "nghe-mau")   # v1.5: đưa thẳng thư mục _nhap thì không lồng _nhap/_nhap
    os.makedirs(thu, exist_ok=True)
    for v in ds[:SO]:
        u = v.get("preview_url") or ""
        if not u.startswith("https://"): continue
        p = os.path.join(thu, f"{v['voice_id']}.mp3")
        if not os.path.exists(p):
            try:   # tệp công khai: KHÔNG gửi khoá
                open(p, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60).read())
            except Exception as x:
                print(f"  không tải được bản mẫu {v['voice_id']}: {str(x)[:80]}"); continue
        tai.append((v, p))
    print(f"→ tải {len(tai)} bản nghe mẫu vào {thu} (giọng không có bản nghe mẫu thì bỏ qua)")

if opt("--tai-mau") and "--do" in a and tai:
    try:
        import subprocess, numpy as np
        from faster_whisper import WhisperModel
        m = WhisperModel("small", device="cpu", compute_type="int8", local_files_only=True)
    except Exception as x:
        m = None; print(f"  bỏ qua --do: chưa có máy nghe small trên máy ({str(x)[:60]})")
    if m is not None:
        print("đo bản mẫu (máy nghe small): ngôn ngữ · tiếng / giây · cao độ trung vị (thấp = trầm; giọng nam kể chuyện thường 100–140 Hz)")
        for v, p in tai:
            x = np.frombuffer(subprocess.run([hop.tim("ffmpeg"), "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout, np.float32)
            segs, info = m.transcribe(x, vad_filter=True, word_timestamps=True); segs = list(segs)
            ws = [w for s in segs for w in (s.words or [])]
            dai = (ws[-1].end - ws[0].start) if len(ws) > 1 else 0
            f0 = []
            for i in range(0, len(x) - 640, 320):   # cao độ: tự tương quan khung 40 ms trên đoạn có tiếng
                fr = x[i:i + 640]
                if np.sqrt(np.mean(fr ** 2)) < 0.02: continue
                fr = fr - fr.mean(); ac = np.correlate(fr, fr, "full")[639:]
                k = 53 + int(np.argmax(ac[53:266]))
                if ac[k] > 0.4 * ac[0]: f0.append(16000 / k)
            print(f"  {v['voice_id']}  {v.get('name', '')[:34]:34} · {info.language} ({info.language_probability:.2f}) · "
                  + (f"{len(ws) / dai:.1f} tiếng/s" if dai > 2 else "mẫu quá ngắn") + f" · {np.median(f0) if f0 else 0:.0f} Hz · {len(x) / 16000:.0f} s")

print("""
CÁCH CHỌN GIỌNG (máy không chọn hộ; chọn xong ghi mã giọng + lý do vào ghi chép dự án):
  1. Vùng theo đề: chuyện ở miền Bắc → giọng Bắc (--vung bac); miền Nam → giọng Nam (--vung nam); đề nước ngoài → vùng nào cũng được
     (giọng Bắc phân biệt rõ thanh hỏi / ngã). Giữ MỘT giọng cho cả kênh.
  2. Kiểu kênh này cần 1 giọng nam, trầm, đều, kể chuyện: --gioi nam --dung ke-chuyen, tuổi trung niên; mô tả có storyteller /
     documentary / narration / deep / warm. Bỏ giọng quảng cáo, đọc thơ, diễn kịch, trẻ con.
  3. Ưu tiên giọng nhiều lượt dùng (đã nhiều người đọc thật, ít lỗi). Nghe / đo bản mẫu (--tai-mau <du-an> --do): chọn giọng cao độ
     thấp, tốc độ ~4–5 tiếng/giây, không nhạc nền, không vang phòng.
  4. Đọc thử MỘT câu Việt ngắn của đề (~50 ký tự ≈ 50 credit) với 1–2 giọng cuối rồi mới đọc cả lời.
  Có chủ kênh: đưa 2–3 giọng cuối cho chủ kênh chọn. Làm một mình không có chủ kênh: tự chọn theo 4 tiêu chí trên và ghi lý do.""")
sys.stdout.flush(); os._exit(0)
