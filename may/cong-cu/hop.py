# -*- coding: utf-8 -*-
"""(Lớp máy kênh mẫu, chép từ _cu/bo-2d 12/12 — BO = thư mục may/) Phần dùng chung của các công cụ trong bộ: tìm thư mục Hộp, đọc API key, tìm ffmpeg, đọc lời (loi.md).
API key nằm trong tệp .env ở GỐC HỘP (dòng GENMAX=… / ELEVENLABS=…) — thành viên tự dán qua lệnh `thêm API key` của Hộp.
KHÔNG BAO GIỜ in, đọc to hay chép API key."""
import glob, json, os, re, shutil, subprocess, sys

BO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # thư mục bộ (chứa README.md, do-nghe/, cong-cu/)
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass


def goc_hop():
    """Đi ngược lên từ thư mục bộ tới thư mục có quy-trinh/cong-cu/giong.py (gốc Hộp). Không thấy → None."""
    d = BO
    for _ in range(8):
        if os.path.isfile(os.path.join(d, "quy-trinh", "cong-cu", "giong.py")):
            return d
        n = os.path.dirname(d)
        if n == d: break
        d = n
    return None


def _doc_env(p):
    d = {}
    if p and os.path.isfile(p):
        for l in open(p, encoding="utf-8-sig", errors="ignore").read().splitlines():
            if "=" in l and not l.strip().startswith("#"):
                k, v = l.split("=", 1)
                d[k.strip().upper()] = v.strip().strip('"').strip("'")
    return d


def lay_key(ten):
    """ten: 'GENMAX' | 'ELEVENLABS' → key hoặc None. Thứ tự: .env ở gốc Hộp → tệp .env do biến HOP_ENV trỏ tới →
    .env ở gốc thư mục style (v1.6.9: người mới mở thẳng style, không Hộp) → biến môi trường <TEN>_API_KEY."""
    h = goc_hop()
    for p in [os.path.join(h, ".env") if h else None, os.environ.get("HOP_ENV"), os.path.join(os.path.dirname(BO), ".env")]:
        d = _doc_env(p)
        v = d.get(ten) or d.get(ten + "_API_KEY")
        if v and len(v) > 8 and " " not in v: return v
    v = os.environ.get(ten + "_API_KEY")
    return v if v and len(v) > 8 and " " not in v else None


def can_key(ten, viec):
    v = lay_key(ten)
    if not v:
        print(f"Chưa có API key {ten.title()} để {viec}. Có Hộp RX: gõ \"thêm API key\". Dùng riêng style: dán key vào tệp .env ở gốc thư mục style, "
              f"dòng {ten}_API_KEY=<key> (tự dán trong tệp, không dán vào khung chat)"); sys.exit(2)
    return v


def tim(ten, bat_buoc=True):
    """ffmpeg / ffprobe / python: biến FFMPEG / FFPROBE → cau-hinh/may.json (để trống = tự tìm) → PATH → chỗ winget hay cài → C:\\ffmpeg, C:\\tools\\ffmpeg (v1.6.8: không còn ghi cứng một đường)."""
    p = os.environ.get(ten.upper())
    if p and os.path.exists(p): return p
    try:
        p = json.load(open(os.path.join(BO, "cau-hinh", "may.json"), encoding="utf-8-sig")).get(ten)
        if p and os.path.exists(p): return p
    except Exception:
        pass
    p = shutil.which(ten)
    if p: return p
    la = os.environ.get("LOCALAPPDATA", "")
    for g in [os.path.join(la, "Microsoft", "WinGet", "Links", ten + ".exe"),
              os.path.join(la, "Microsoft", "WinGet", "Packages", "Gyan.FFmpeg*", "ffmpeg-*", "bin", ten + ".exe"),
              os.path.join("C:\\", "ffmpeg", "bin", ten + ".exe"), os.path.join("C:\\", "tools", "ffmpeg*", "bin", ten + ".exe"),
              os.path.join("C:\\", "tools", "ffmpeg*", "*", "bin", ten + ".exe")]:
        f = sorted(glob.glob(g))
        if f: return f[-1]
    if not bat_buoc: return None
    print(f"Không thấy {ten}. Cài FFmpeg (winget install -e --id Gyan.FFmpeg, hoặc tải bản giải nén) rồi ghi đường đầy đủ vào may/cau-hinh/may.json khoá \"{ten}\"."); sys.exit(2)


def ff(*a):
    subprocess.run([tim("ffmpeg"), "-v", "error", "-y", *a], check=True)


def dai(f):
    return float(subprocess.run([tim("ffprobe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip())


def doc_loi(du_an):
    """<du-an>/loi.md → danh sách dòng [{i, loai, vai, nhan_vat, text, the}].
    Luật viết loi.md: mỗi dòng 1 câu (= 1 dòng lời) · '## Tên chương' = câu sau mở chương đó (chương đầu không có thẻ)
    · '[thoại: Lan] Câu…' = nhân vật nói · '[thẻ] Câu…' = câu chốt lên thẻ đen · dòng trống, '# …', '> …' bỏ qua."""
    p = os.path.join(du_an, "loi.md")
    if not os.path.isfile(p):
        print(f"Chưa có {p} (lời của video, mỗi dòng 1 câu)"); sys.exit(2)
    L, the = [], ""
    for raw in open(p, encoding="utf-8-sig").read().splitlines():
        s = raw.strip()
        if not s or s.startswith(">") or (s.startswith("#") and not s.startswith("##")): continue
        if s.startswith("##"):
            the = s.lstrip("#").strip(); continue
        loai, ai = "ke", "người kể"
        m = re.match(r"^\[(thoại|thoai)\s*:\s*([^\]]+)\]\s*(.+)$", s, re.I)
        if m: loai, ai, s = "thoại", m.group(2).strip(), m.group(3).strip()
        m = re.match(r"^\[(thẻ|the)\]\s*(.+)$", s, re.I)
        if m: loai, s = "thẻ", m.group(2).strip()
        d = {"i": len(L), "loai": loai, "vai": ai, "nhan_vat": ai, "text": s}
        if the: d["the"] = the; the = ""
        L.append(d)
    if not L:
        print("loi.md chưa có câu nào"); sys.exit(2)
    return L


def cau_hinh(khoa, md=None):
    """Đọc 1 khoá trong may/cau-hinh/may.json (giọng mặc định, ngôn ngữ, khoảng lặng thẻ chương…)."""
    try: return json.load(open(os.path.join(BO, "cau-hinh", "may.json"), encoding="utf-8-sig")).get(khoa, md)
    except Exception: return md
