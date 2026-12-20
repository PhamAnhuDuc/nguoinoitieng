# -*- coding: utf-8 -*-
"""ĐỌC GIỌNG bằng VieNeu-TTS (chạy trên máy, 0 đồng) — thay cho may/cong-cu/giong.py (GenMax).
  python -I may/../giong-vieneu/doc_giong.py <du-an> [--giong "Giọng Thầy"] [--thu] [--cau 3,7] [--mo v3turbo|v3nano]
                                              [--khe 0.30] [--lang-chuong 1.9] [--lam-lai]

Vào : <du-an>/loi.md  (1 dòng = 1 câu; '## Tên chương' = thẻ chương, không đọc lên)
Ra  : <du-an>/audio/voice.wav          48 kHz mono — ĐÚNG hợp đồng mà moc_chu.py và cả bộ đang chờ
      <du-an>/audio/giong-vieneu/cau-NNN.wav   từng câu, giữ lại để đọc lại lẻ
      <du-an>/audio/giong-vieneu/moc-cau.json  mốc đầu/cuối CHÍNH XÁC của từng câu trong voice.wav

Khác giong.py (GenMax):
  · Đọc TỪNG CÂU rồi ghép, nên mỗi câu có khe lặng thật (--khe, mặc định 0,30 s) → silencedetect và
    moc_chu.py bắt mốc chuẩn, và đọc lại 1 câu chỉ là render lại đúng tệp đó (`--cau 7`), không đụng câu khác.
  · Thẻ chương: chèn --lang-chuong (1,9 s) TRƯỚC câu mở chương, y như giong.py.
  · Không tốn credit, không cần API key, không gọi mạng (model đã nằm trong cache HuggingFace).
Bước sau vẫn như cũ: python -I may/cong-cu/moc_chu.py <du-an> --ngon-ngu vi
"""
import importlib.util, json, os, re, subprocess, sys, wave

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # gốc kho style
_s = importlib.util.spec_from_file_location("hop", os.path.join(GOC, "may", "cong-cu", "hop.py"))
hop = importlib.util.module_from_spec(_s); _s.loader.exec_module(hop)   # dùng lại doc_loi / ff / dai của bộ

def thu_muc_model():
    """onnxruntime từ chối tệp .onnx là symlink trong cache HuggingFace ("External data path escapes
    model directory"). Dựng một thư mục model THẬT bằng hardlink (cùng ổ đĩa → không tốn thêm dung lượng),
    rồi trả đường dẫn để truyền vào onnx_dir."""
    import shutil
    from huggingface_hub import snapshot_download
    dich = os.path.join(GOC, "giong-vieneu", "model", "onnx_update")
    os.makedirs(dich, exist_ok=True)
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


a = sys.argv[1:]
if not a or not os.path.isdir(a[0]):
    sys.exit('dùng: python -I giong-vieneu/doc_giong.py <thư mục dự án> [--giong "Giọng Thầy"] [--thu]')


def opt(c, md=None):
    return a[a.index(c) + 1] if c in a else md


DA = os.path.abspath(a[0])
AU = os.path.join(DA, "audio"); KH = os.path.join(AU, "giong-vieneu")
os.makedirs(KH, exist_ok=True)
GIONG = opt("--giong", "Giọng Thầy")
MO = opt("--mo", "v3turbo")
KHE = float(opt("--khe", 0.30))
LANG_CHUONG = float(opt("--lang-chuong", hop.cau_hinh("lang_chuong_giay", 1.9)))
SR = 48000 if MO == "v3turbo" else 24000
CHON = [int(x) for x in re.split(r"[,\s]+", opt("--cau", "").strip()) if x != ""] if opt("--cau") else None

L = hop.doc_loi(DA)
if not L:
    sys.exit("loi.md chưa có câu nào")
tong_kt = sum(len(d["text"]) for d in L)
n_the = sum(1 for d in L if d.get("the") and d["i"] > 0)
uoc_s = tong_kt / 15.0 + KHE * (len(L) - 1) + LANG_CHUONG * n_the

print(f"{len(L)} câu · {tong_kt} ký tự · {n_the} thẻ chương · giọng: {GIONG} · {MO}")
print(f"ước thời lượng: ~{uoc_s:.0f} giây ({int(uoc_s // 60)}:{uoc_s % 60:04.1f}) — đọc trên máy, 0 đồng, 0 credit")
if "--thu" in a:
    print("(--thu: chỉ ước lượng, chưa đọc. Bỏ --thu để đọc thật.)")
    sys.exit(0)

can = [d for d in L if (CHON is None and (not os.path.exists(os.path.join(KH, f"cau-{d['i']:03d}.wav")) or "--lam-lai" in a))
        or (CHON is not None and d["i"] in CHON)]
if CHON:
    thieu = [i for i in CHON if i >= len(L)]
    if thieu:
        sys.exit(f"--cau: không có câu số {thieu} trong loi.md (có {len(L)} câu, đếm từ 0)")

if can:
    print(f"nạp VieNeu-TTS ({MO})… lần đầu trong phiên mất ~20–60 giây")
    from vieneu import Vieneu
    tts = Vieneu(MO, onnx_dir=thu_muc_model()) if MO == "v3turbo" else Vieneu(MO)
    ten = tts.resolve_voice_name(GIONG)
    if not ten:
        co = ", ".join(t[0] if isinstance(t, (list, tuple)) else str(t) for t in tts.list_preset_voices())
        sys.exit(f'Không có giọng "{GIONG}". Giọng sẵn có: {co}')
    print(f"đọc {len(can)}/{len(L)} câu bằng giọng {ten}")
    for k, d in enumerate(can, 1):
        p = os.path.join(KH, f"cau-{d['i']:03d}.wav")
        x = tts.infer(d["text"], voice=ten)
        tts.save(x, p)
        print(f"  [{k}/{len(can)}] câu {d['i']:>3} · {hop.dai(p):5.2f}s · {d['text'][:58]}")
    tts.close()
else:
    print("mọi câu đã có tệp sẵn — chỉ ghép lại (thêm --lam-lai để đọc lại tất cả)")

# ghép: khe giữa câu, 1,9 s trước câu mở chương
lang_khe = os.path.join(KH, "_khe.wav"); lang_ch = os.path.join(KH, "_chuong.wav")
hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(KHE), lang_khe)
hop.ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(LANG_CHUONG), lang_ch)

ds = os.path.join(KH, "_ds.txt"); moc = []; t = 0.06
with open(ds, "w", encoding="utf-8") as f:
    for d in L:
        p = os.path.join(KH, f"cau-{d['i']:03d}.wav")
        if not os.path.exists(p):
            sys.exit(f"Thiếu tệp câu {d['i']} ({p}) — chạy lại không có --cau để đọc nốt")
        if d.get("the") and d["i"] > 0:
            f.write(f"file '{lang_ch.replace(os.sep, '/')}'\n"); t += LANG_CHUONG
        elif d["i"] > 0:
            f.write(f"file '{lang_khe.replace(os.sep, '/')}'\n"); t += KHE
        w = os.path.join(KH, f"_n{d['i']:03d}.wav")
        hop.ff("-i", p, "-ar", str(SR), "-ac", "1", w)
        f.write(f"file '{w.replace(os.sep, '/')}'\n")
        dai = hop.dai(w)
        moc.append({"i": d["i"], "bat_dau": round(t, 3), "ket_thuc": round(t + dai, 3), "text": d["text"]})
        t += dai

voice = os.path.join(AU, "voice.wav")
hop.ff("-f", "concat", "-safe", "0", "-i", ds,
       "-af", "silenceremove=start_periods=1:start_threshold=-50dB,adelay=60,apad=pad_dur=0.8",
       "-ar", "48000", "-ac", "1", voice)
json.dump(moc, open(os.path.join(KH, "moc-cau.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for d in L:
    w = os.path.join(KH, f"_n{d['i']:03d}.wav")
    if os.path.exists(w): os.remove(w)
for p in (lang_khe, lang_ch, ds):
    if os.path.exists(p): os.remove(p)

print(f"→ audio/voice.wav · {hop.dai(voice):.1f} giây · mốc câu ở audio/giong-vieneu/moc-cau.json")
print(f"bước sau: python -I may/cong-cu/moc_chu.py {a[0]} --ngon-ngu vi")
