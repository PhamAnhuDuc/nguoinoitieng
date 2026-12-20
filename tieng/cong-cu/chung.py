"""CÔNG THỨC TIẾNG KÊNH MẪU (L-25) — phần dùng chung.
Đọc wav, ebur128, giờ từng chữ, cú cắt / cú bật hình. Mọi đường dẫn gom ở đây để dùng lại cho video mình dựng.
Chạy bằng python có numpy/scipy/librosa (venv riêng nếu cần)."""
import json, re, subprocess, os, sys
sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path
import numpy as np
from scipy.io import wavfile

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "may" / "cong-cu")); import duong_dan   # đường dẫn tư liệu ngoài kho: may/cau-hinh/duong-dan.local.json
GOC = Path(os.environ.get("TIENG_GOC") or duong_dan.lay("tieng_kenh_mau", bat_buoc=False) or ".")
DO = Path(os.environ.get("TIENG_DO") or duong_dan.lay("do_kenh_mau", bat_buoc=False) or ".")      # <mã>-tu.json · <mã>-nhip.json
WAV = GOC / "wav"
TACH = GOC / "tach" / "htdemucs"
RA = GOC / "ra"
RA.mkdir(parents=True, exist_ok=True)

# mã → (tên, tháng đăng, đời). Đời mới = từ Rockefeller 02/2026 trở đi (theo đề L-25).
VID = {
    "KE-WJevx-7c": ("2008", "2025-06", "cu"),
    "LuEcoqizj0o": ("Depression", "2025-08", "cu"),
    "HawmGu7oNrc": ("Wolf", "2025-10", "cu"),
    "y51JjcymEAY": ("Singapore", "2025-12", "giua"),
    "GSkySDNmjV8": ("Palantir", "2026-01", "giua"),
    "sMH8WchxQR8": ("Rockefeller", "2026-02", "moi"),
    "adpt6KW4Jb4": ("Margin Call", "2026-03", "moi"),
    "1GowFTjbUnk": ("NVIDIA", "2026-07", "moi"),
    "AKrjI9m6fpk": ("Epstein", "2026-07", "moi"),
    "npoPedEq3hs": ("Elon", "2026-08", "moi"),
    "H5GYXhpE5yI": ("Anthropic", "2026-10", "moi"),
    "rkJ9v-GJzLw": ("Jobs", "2026-10", "moi"),
    "tsZIyy18qIo": ("JP Morgan", "2026-11", "moi"),
    "eS1zZKHFzwE": ("NVIDIA Scandal", "2026-11", "moi"),
    "PJ4QiFvgr6E": ("Escobar", "2026-12", "moi"),
}
FF = "ffmpeg"


def ten(ma):
    return VID.get(ma, (ma, "", ""))[0]


def doc_wav(p, mono=False):
    sr, x = wavfile.read(str(p))
    if x.dtype == np.int16:
        x = x.astype(np.float32) / 32768.0
    elif x.dtype == np.int32:
        x = x.astype(np.float32) / 2147483648.0
    else:
        x = x.astype(np.float32)
    if x.ndim == 1:
        x = x[:, None]
    if mono:
        x = x.mean(axis=1)
    return sr, x


def db(x):
    return 10 * np.log10(np.maximum(x, 1e-12))


def rms_khung(x, sr, hop=0.05, win=None):
    """dB RMS mỗi khung hop giây (cửa sổ win, mặc định = hop)."""
    win = win or hop
    h, w = int(hop * sr), int(win * sr)
    n = max(0, (len(x) - w) // h + 1)
    if n == 0:
        return np.array([])
    idx = np.arange(w)[None, :] + h * np.arange(n)[:, None]
    # tránh mảng khổng lồ: làm theo khối
    out = np.empty(n, np.float32)
    B = 20000
    for i in range(0, n, B):
        seg = x[idx[i:i + B]]
        out[i:i + B] = db((seg ** 2).mean(1))
    return out


def ebur(p, start=None, dur=None):
    """[(t, M, S)] mỗi 100 ms + tóm tắt (I, LRA, đỉnh thật dBTP)."""
    cmd = [FF, "-hide_banner", "-nostats"]
    if start is not None:
        cmd += ["-ss", str(start)]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += ["-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"]
    o = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    rows = []
    for m in re.finditer(r"t:\s*([\d.]+)\s+TARGET:.*?M:\s*(-?[\d.]+)\s+S:\s*(-?[\d.]+)", o):
        rows.append((float(m.group(1)), float(m.group(2)), float(m.group(3))))
    tom = {}
    s = o[o.rfind("Summary"):]
    for k, pat in [("I", r"I:\s+(-?[\d.]+) LUFS"), ("LRA", r"LRA:\s+(-?[\d.]+) LU"), ("dinh", r"Peak:\s+(-?[\d.inf]+) dBFS")]:
        m = re.search(pat, s)
        tom[k] = float(m.group(1)) if m else None
    return np.array(rows), tom


def doc_tu(ma):
    p = DO / f"{ma}-tu.json"
    if not p.exists():
        return None
    return [(float(a), float(b), str(w)) for a, b, w in json.loads(p.read_text(encoding="utf-8"))]


def doc_nhip(ma):
    """(cú cắt [giây], cú bật [giây]) hoặc (None, None) nếu chưa có."""
    p = DO / f"{ma}-nhip.json"
    if not p.exists():
        return None, None
    d = json.loads(p.read_text(encoding="utf-8"))
    cat = [c["t0"] for c in d["canh"][1:]]
    bat = sorted(t for c in d["canh"] for t in c.get("bat_giay", []))
    return np.array(cat), np.array(bat)


def mat_noi(tu, n, hop=0.05, pad=0.0):
    m = np.zeros(n, bool)
    for s, e, _ in tu:
        a, b = int(max(0, s - pad) / hop), int((e + pad) / hop) + 1
        m[a:min(b, n)] = True
    return m


def cau(tu):
    """Gom chữ thành câu theo dấu . ? ! ở cuối chữ → [(t0, t1, câu)]."""
    out, cur = [], []
    for s, e, w in tu:
        cur.append((s, e, w))
        if re.search(r"[.?!][\"')\]]*$", w.strip()):
            out.append((cur[0][0], cur[-1][1], " ".join(x[2] for x in cur)))
            cur = []
    if cur:
        out.append((cur[0][0], cur[-1][1], " ".join(x[2] for x in cur)))
    return out


def nen(ma):
    """lớp nền = drums + bass + other (mọi thứ không phải giọng), mono; trả (sr, giọng mono, nền mono, nền stereo)."""
    d = TACH / ma
    sr, vo = doc_wav(d / "vocals.wav")
    tong = None
    for s in ("drums", "bass", "other"):
        _, z = doc_wav(d / f"{s}.wav")
        tong = z if tong is None else tong + z
    return sr, vo.mean(1), tong.mean(1), tong


def ghi(p, obj):
    Path(p).write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")


def phan_vi(x, q=(10, 50, 90), nd=1):
    x = np.asarray(x, float)
    x = x[np.isfinite(x)]
    if len(x) == 0:
        return [None] * len(q)
    return [round(float(np.percentile(x, a)), nd) for a in q]
