# -*- coding: utf-8 -*-
"""CĂN CHỮ THEO GIỌNG: máy nghe (faster-whisper) lấy giờ từng chữ của giọng đọc → khớp vào đúng chữ của loi.md.
  python -I may/cong-cu/moc_chu.py <du-an> [--mau large-v3-turbo|medium|small] [--mau2 medium|small] [--ngon-ngu en|vi]  (mặc định en, theo may/cau-hinh/may.json)
Cần: <du-an>/loi.md + <du-an>/audio/voice.wav (hoặc voice.mp3 — tự đổi sang wav).
Ra: audio/lines.json · audio/words.json [{chu, bat_dau, ket_thuc, i_dong}] · audio/lines-timed.json · audio/soat-chu.json
    (chỗ máy nghe ra chữ KHÁC lời → nghi giọng đọc sai, mở nghe lại đúng giây đó).
TIẾNG VIỆT (v1.4, luật RX "máy nghe ra chữ Việt khác = ĐỌC SAI", nhưng không báo oan):
    · so từng tiếng, GIỮ DẤU ("mua" ≠ "múa"), qua chu_viet.py:
      (a) giọng Bắc gộp phụ âm đầu tr/ch, s/x, d/gi/r là giọng chuẩn → chỉ khác ở mấy cặp đó thì KHÔNG báo ("Trắc/Chắc", "dồn/rồn", "xưởng/sưởng");
      (b) số chuẩn hoá trước khi so: "hai mươi" = "20", "một nghìn chín trăm" = "1900", "mười lăm" = "15", "năm 1874"…
    · (c) HAI LƯỢT NGHE: câu bị nghi ở lượt 1 (mô hình --mau, cả bài) được cắt riêng (đệm 0,3 s trước, 0,6 s sau vì máy nghe
      sớm ~0,3 s) và nghe lại bằng mô hình thứ hai (--mau2; mặc định medium, không có thì small — chọn mô hình đã có sẵn trên máy).
      Chỉ khi lượt 2 cũng nghe ra CÙNG chữ sai mới ghi "ĐỌC SAI"; lệch một lượt thì ghi "nghi, không báo".
    · Cuối lượt in danh sách ĐỌC SAI + lệnh đọc lại ĐÚNG CÂU ĐÓ (không đọc lại cả khúc):
      python -I may/cong-cu/giong.py <du-an> --doc-lai <số câu> --thu   (xem tốn bao nhiêu credit) → bỏ --thu để đọc lại → chạy lại tệp này.
    · Mỗi mục trong soat-chu.json có "loai": "ĐỌC SAI" / "nghi, không báo" (đề Việt) / "nghi đọc sai" (đề Anh), kèm "luot2" (lượt 2 nghe ra gì).
Máy không có CUDA (card NVIDIA + thư viện cublas): chạy CPU, không phải lỗi — chỉ chậm hơn.
Lần đầu tải mô hình nghe (~1,6 GB với large-v3-turbo, ~0,5 GB với small) — máy yếu dùng --mau small."""
import difflib, json, os, re, sys, time, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hop, chu_viet

T_BAT_DAU = time.time()
a = sys.argv[1:]
if not a or not os.path.isdir(a[0]): sys.exit("dùng: python cong-cu/moc_chu.py <thư mục dự án> [--mau small] [--ngon-ngu vi]")
DA = os.path.abspath(a[0]); AU = os.path.join(DA, "audio"); os.makedirs(AU, exist_ok=True)
MAU = a[a.index("--mau") + 1] if "--mau" in a else "large-v3-turbo"
MAU2 = a[a.index("--mau2") + 1] if "--mau2" in a else None
NN = a[a.index("--ngon-ngu") + 1] if "--ngon-ngu" in a else hop.cau_hinh("ngon_ngu", "en")   # mặc định của kiểu: en (may/cau-hinh/may.json)
VI = NN == "vi"
L = hop.doc_loi(DA)
json.dump(L, open(os.path.join(AU, "lines.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
voice = os.path.join(AU, "voice.wav")
if not os.path.exists(voice) and os.path.exists(os.path.join(AU, "voice.mp3")):
    hop.ff("-i", os.path.join(AU, "voice.mp3"), "-ar", "48000", "-ac", "1", voice)
if not os.path.exists(voice): sys.exit(f"Chưa có giọng {voice} — đọc giọng trước (python cong-cu/giong.py <du-an> …)")

_PCM = []


def pcm16k():   # tự giải mã bằng ffmpeg → 16 kHz mono (tránh lỗi thư viện đọc tiếng av khác phiên bản)
    if not _PCM:
        import subprocess, numpy as np
        _PCM.append(np.frombuffer(subprocess.run([hop.tim("ffmpeg"), "-v", "error", "-i", voice, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout, np.float32))
    return _PCM[0]


_CUDA = []


def co_cuda():
    if _CUDA: return _CUDA[0]
    try:
        import ctranslate2; return ctranslate2.get_cuda_device_count() > 0
    except Exception:
        return True   # không hỏi được thì cứ thử, hỏng sẽ tự chuyển CPU


_MO = {}


def mo_hinh(ten, chi_may=False):
    """Mở mô hình nghe `ten` (giữ lại cho lần sau). Thử card NVIDIA trước, hỏng thì CPU. chi_may: chỉ dùng mô hình đã có trên máy (không tải).
    Trả (mô hình, thiết bị) hoặc (None, lý do)."""
    if ten in _MO: return _MO[ten]
    import numpy as np
    from faster_whisper import WhisperModel
    ly_do = ""
    for dev, ct in ((("cuda", "float16"), ("cpu", "int8")) if co_cuda() else (("cpu", "int8"),)):
        try:
            m = WhisperModel(ten, device=dev, compute_type=ct, local_files_only=chi_may)
            if dev == "cuda": list(m.transcribe(np.zeros(8000, np.float32), language=NN)[0])   # thiếu cublas chỉ lộ ra lúc nghe
            _MO[ten] = (m, dev); return _MO[ten]
        except Exception as e:
            ly_do = str(e)[:90]
            if dev == "cuda":
                _CUDA[:] = [False]; m = None   # nhớ: lần sau (lượt 2) khỏi thử card nữa
                print(f"  không chạy được CUDA ({ly_do[:70]}) → chạy CPU, không phải lỗi (chậm hơn, vẫn được)", flush=True)
    return None, ly_do


def nghe(ten, x, **kw):
    m, dev = mo_hinh(ten)
    if m is None: return None, dev
    return list(m.transcribe(x, language=NN, beam_size=5, **kw)[0]), dev


nj = os.path.join(AU, "nghe.json")
giay_luot1 = 0
if not os.path.exists(nj) or os.path.getmtime(nj) < os.path.getmtime(voice) or json.load(open(nj, encoding="utf-8")).get("mau") != MAU:
    try:
        import faster_whisper  # noqa: F401
    except ImportError:
        sys.exit("Thiếu máy nghe faster-whisper. Cài: python -m pip install faster-whisper")
    x = pcm16k(); t0 = time.time()
    if not co_cuda(): print("máy không có CUDA (card NVIDIA) → chạy CPU, không phải lỗi (chậm hơn, vẫn được)", flush=True)
    print(f"máy nghe {MAU} — đang nghe {len(x) / 16000:.0f} giây giọng…", flush=True)
    segs, dev = nghe(MAU, x, vad_filter=True, word_timestamps=True, condition_on_previous_text=True)   # KHÔNG đưa lời làm gợi ý: máy nghe sẽ bỏ qua đoạn đã "thấy"
    if segs is None: sys.exit(f"Không chạy được máy nghe ({dev}) — thử --mau small")
    H = [[round(w.start, 2), round(w.end, 2), unicodedata.normalize("NFC", w.word.strip())] for s in segs for w in (s.words or []) if w.word.strip()]
    giay_luot1 = round(time.time() - t0)
    json.dump({"mau": MAU, "chu": H, "giay_nghe": giay_luot1}, open(nj, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"  nghe xong {len(H)} chữ trong {giay_luot1} giây (trên {dev})")
H = json.load(open(nj, encoding="utf-8"))["chu"]
for k in range(len(H) - 1, 0, -1):   # máy nghe hay tách số "29.000" thành "29" + ".000": ghép lại trước khi so
    if re.match(r"^[.,]\d", H[k][2]) and re.search(r"\d$", H[k - 1][2]):
        H[k - 1] = [H[k - 1][0], H[k][1], H[k - 1][2] + H[k][2]]; del H[k]

# --- khoá so: mỗi chữ lời / chữ nghe → 1 hay nhiều khoá (số đổi ra chữ đọc; đề Việt gộp phụ âm giọng Bắc) — chu_viet.py
CHU = [(unicodedata.normalize("NFC", w), d["i"]) for d in L for w in d["text"].split()]   # chữ của lời, theo thứ tự
sk, sgoc = chu_viet.khoa_day([w for w, _ in CHU], VI)
S = [{"n": sk[k], "w": sgoc[k], "i_dong": CHU[sgoc[k]][1]} for k in range(len(sk))]   # S = khoá của lời, w = số chữ gốc
hk, hgoc = chu_viet.khoa_day([h[2] for h in H], VI)
HE = []   # khoá của chữ nghe, chia đều giờ của chữ gốc ("20" → "hai" + "mươi")
for k in range(len(hk)):
    j = hgoc[k]; n = hgoc.count(j); m = k - hgoc.index(j)
    s0, e0 = H[j][0], H[j][1]
    HE.append([s0 + (e0 - s0) * m / n, s0 + (e0 - s0) * (m + 1) / n, hk[k], j])


def chu_goc(idx, nguon):   # khoá → chữ gốc (bỏ trùng, giữ thứ tự) để in
    seen, out = set(), []
    for i in idx:
        if i not in seen: seen.add(i); out.append(nguon[i])
    return " ".join(out)


sm = difflib.SequenceMatcher(None, [x["n"] for x in S], [h[2] for h in HE], autojunk=False)
t = [None] * len(S); lech = []
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): t[i1 + k] = (HE[j1 + k][0], HE[j1 + k][1])
        continue
    if tag == "insert": continue
    if tag == "replace" and (i2 - i1) == (j2 - j1):
        for k in range(i2 - i1): t[i1 + k] = (HE[j1 + k][0], HE[j1 + k][1])
        s0 = HE[j1][0]
    else:
        s0 = HE[j1][0] if j1 < len(HE) else (HE[-1][1] if HE else 0)
        e0 = HE[j2 - 1][1] if j2 > j1 else s0
        if tag == "delete" and j1 > 0:   # máy nghe bỏ sót cả cụm: rải chữ vào khoảng giữa chữ nghe được trước và sau
            s0 = HE[j1 - 1][1] + 0.15; e0 = max(s0 + 0.25 * (i2 - i1), (HE[j1][0] - 0.15) if j1 < len(HE) else s0 + 0.3 * (i2 - i1))
        n = i2 - i1
        for k in range(n): t[i1 + k] = (s0 + (e0 - s0) * k / n, s0 + (e0 - s0) * (k + 1) / n)
    lech.append({"chu_loi": chu_goc([S[k]["w"] for k in range(i1, i2)], [w for w, _ in CHU]),
                 "may_nghe": chu_goc([HE[k][3] for k in range(j1, j2)], [h[2] for h in H]),
                 "giay": round(s0, 2), "i_dong": S[i1]["i_dong"], "_i": [i1, i2],
                 "_nghe": {h[2] for h in HE[j1:j2]} - {S[k]["n"] for k in range(i1, i2)}})   # chữ nghe ra mà lời không có
for k in range(len(S)):   # chỗ trống còn lại: nội suy giữa 2 chữ đã có mốc
    if t[k] is None:
        p = next((t[j] for j in range(k - 1, -1, -1) if t[j]), (0, 0)); q = next((t[j] for j in range(k + 1, len(S)) if t[j]), (p[1], p[1]))
        t[k] = (p[1], q[0] if q[0] > p[1] else p[1] + 0.2)
W = []   # 1 mục / chữ của lời (chữ số "1874" là 1 chữ dù đọc ra 5 tiếng)
for k in range(len(S)):
    if W and W[-1]["_w"] == S[k]["w"]:
        W[-1]["ket_thuc"] = round(max(W[-1]["ket_thuc"], t[k][1]), 2)
    else:
        W.append({"chu": CHU[S[k]["w"]][0], "bat_dau": round(t[k][0], 2), "ket_thuc": round(t[k][1], 2), "i_dong": S[k]["i_dong"], "_w": S[k]["w"]})
for w in W: del w["_w"]
json.dump(W, open(os.path.join(AU, "words.json"), "w", encoding="utf-8"), ensure_ascii=False)
for d in L:
    ws = [w for w in W if w["i_dong"] == d["i"]]
    d["bat_dau"], d["ket_thuc"], d["so_chu"] = ws[0]["bat_dau"], ws[-1]["ket_thuc"], len(ws)
json.dump(L, open(os.path.join(AU, "lines-timed.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(L)} dòng · {len(W)} chữ lời · {len(H)} chữ máy nghe · lượt 1 lệch {len(lech)} chỗ → audio/words.json, lines-timed.json, soat-chu.json")

# --- lượt 2 (đề Việt): nghe lại riêng từng câu bị nghi bằng mô hình thứ hai; chỉ báo khi 2 lượt nghe CÙNG chữ sai
giay_luot2, mau2_dung = 0, None
if VI and lech:
    nghi = sorted({x["i_dong"] for x in lech})
    ung = [MAU2] if MAU2 else [m for m in ("medium", "small", "large-v3-turbo", "large-v3") if m != MAU]
    t0 = time.time(); x = pcm16k(); ket = {}
    for ten in ung:   # chỉ dùng mô hình đã có trên máy; không có cái nào thì mới tải small (~0,5 GB)
        if mo_hinh(ten, chi_may=True)[0] is not None: mau2_dung = ten; break
    if mau2_dung is None:
        mau2_dung = MAU2 or "small"
        print(f"  máy chưa có mô hình nghe thứ hai ({mau2_dung}) → tải một lần (small ~0,5 GB, medium ~1,5 GB)", flush=True)
    print(f"lượt 2: nghe lại riêng {len(nghi)} câu bị nghi bằng mô hình {mau2_dung}…", flush=True)
    for i in nghi:
        d = L[i]; doan = x[int(max(0, d["bat_dau"] - 0.3) * 16000):int((d["ket_thuc"] + 0.6) * 16000)]
        segs, dev = nghe(mau2_dung, doan, vad_filter=False, condition_on_previous_text=False)
        if segs is None: ket[i] = None; continue
        chu2 = " ".join(s.text.strip() for s in segs).split()
        k2, g2 = chu_viet.khoa_day(chu2, VI)
        a0 = min(k for k in range(len(S)) if S[k]["i_dong"] == i); b0 = max(k for k in range(len(S)) if S[k]["i_dong"] == i) + 1
        sai2 = {}   # chỉ số khoá lời bị lệch ở lượt 2 → khối lệch (j1, j2) trong chữ nghe lượt 2
        for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [S[k]["n"] for k in range(a0, b0)], k2, autojunk=False).get_opcodes():
            if tag in ("replace", "delete"):
                for k in range(i1, i2): sai2[a0 + k] = (j1, j2, i1 + a0, i2 + a0)
        ket[i] = (sai2, k2, g2, chu2)
    giay_luot2 = round(time.time() - t0)
    for x_ in lech:
        i = x_["i_dong"]; r = ket.get(i)
        if r is None:
            x_["loai"], x_["luot2"] = "ĐỌC SAI", "(không chạy được lượt 2 — báo theo lượt 1)"; continue
        sai2, k2, g2, chu2 = r
        idx = [k for k in range(*x_["_i"]) if S[k]["i_dong"] == i]
        khoi = sorted({sai2[k] for k in idx if k in sai2})
        if not khoi:
            x_["loai"], x_["luot2"] = "nghi, không báo", "đúng lời"; continue
        # chữ sai lượt 2 = chữ nghe ra trong khối lệch mà lời không có; CÙNG chữ sai = hai lượt có chung ít nhất một chữ sai ở cùng chỗ
        # (hai lượt cùng bỏ sót chữ, không nghe ra gì = giọng bỏ chữ, cũng tính cùng sai)
        nghe2 = set().union(*({k2[j] for j in range(j1, j2)} - {S[k]["n"] for k in range(c1, c2)} for j1, j2, c1, c2 in khoi))
        x_["luot2"] = chu_goc([g2[j] for j1, j2, _, _ in khoi for j in range(j1, j2)], chu2) or "(bỏ sót)"
        cung = (x_["_nghe"] & nghe2) if x_["_nghe"] else not nghe2
        x_["loai"] = "ĐỌC SAI" if cung else "nghi, không báo"
for x_ in lech:
    x_.setdefault("loai", "nghi đọc sai" if not VI else "ĐỌC SAI")
    x_.pop("_i", None); x_.pop("_nghe", None)
json.dump(lech, open(os.path.join(AU, "soat-chu.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for x_ in lech[:25]:
    print(f"  {x_['giay']:7.2f}s  câu {x_['i_dong']:>3}  lời: {x_['chu_loi']!r:28}  nghe: {x_['may_nghe']!r:20}"
          + (f"  lượt 2: {x_.get('luot2', '')!r:16} ← {x_['loai']}" if VI else ""))
if VI:
    sai = sorted({x_["i_dong"] for x_ in lech if x_["loai"] == "ĐỌC SAI"})
    nghi_kb = sorted({x_["i_dong"] for x_ in lech if x_["loai"] != "ĐỌC SAI"} - set(sai))
    if nghi_kb: print(f"nghi, không báo: câu {', '.join(map(str, nghi_kb))} (hai lượt nghe không cùng ra một chữ sai → coi là máy nghe lệch, không đọc lại)")
    if not sai:
        print("ĐỌC SAI: 0 câu — hai lượt nghe không cùng ra chữ sai nào (đã tính giọng Bắc tr/ch, s/x, d/gi/r và số viết bằng chữ / chữ số).")
    else:
        print(f"ĐỌC SAI: {len(sai)} câu (hai lượt nghe cùng ra một chữ khác lời = giọng đọc sai, không phải máy nghe sai):")
        for i in sai:
            d = L[i]; xs = [x_ for x_ in lech if x_["i_dong"] == i and x_["loai"] == "ĐỌC SAI"]
            print(f"  câu {i:>3} · {d.get('bat_dau', 0):6.2f}s · {d['text'][:70]}")
            print("            " + " · ".join(f"lời '{x_['chu_loi']}' → nghe '{x_['may_nghe']}'" for x_ in xs)[:160])
        print("  xử lý: mở voice.wav nghe đúng giây đó. Đọc sai thật → đọc lại ĐÚNG CÂU ĐÓ (không đọc lại cả khúc):")
        print(f"    python -I may/cong-cu/giong.py {DA} --doc-lai {','.join(map(str, sai))} --ngon-ngu vi --thu   (in số ký tự + credit của đúng các câu đó)")
        print("    duyệt credit xong bỏ --thu để đọc lại, rồi chạy lại moc_chu.py. Giọng vấp mãi một chữ: đổi chữ trong loi.md")
        print("    (vd. 'mồ côi cha' → 'cha mất sớm'), tên nước ngoài viết theo cách đọc.")
print(f"xong trong {time.time() - T_BAT_DAU:.0f} giây" + (f" (lượt 1 nghe cả bài: {giay_luot1} s" if giay_luot1 else " (lượt 1: dùng lại nghe.json")
      + (f" · lượt 2 {mau2_dung}: {giay_luot2} s)" if mau2_dung else ")"))
sys.stdout.flush(); sys.stderr.flush()
os._exit(0)   # thoát thẳng: thư viện máy nghe đôi khi treo lúc dọn dẹp khi thoát trên Windows (đã gặp 12/12)
