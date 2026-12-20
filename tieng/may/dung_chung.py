# -*- coding: utf-8 -*-
"""Lớp đỡ cho tieng_dong.py (chép NGUYÊN từ Hộp RX 0.5.2, không sửa) chạy được trong kho kiểu kênh mẫu.
Hộp gốc có may/dung_chung.py lớn (kênh / video / khoá / ffmpeg); kho kiểu chỉ cần đúng các hàm tieng_dong.py gọi.

Cách hiểu đường dẫn: `python tieng_dong.py tao <thư mục cha> <tên dự án>` → dự án = <cha>/<tên>
  (vd chạy từ thư mục gốc kho: `python tieng/may/tieng_dong.py tao _cu doan-60s --uoc`).
Khoá ElevenLabs: biến môi trường HOP_RX_ELEVENLABS_KEY → nếu không có thì đọc dòng ELEVENLABS_API_KEY trong tệp .env
  tìm theo _tep_env() (KIEU_ENV → "env" trong may/cau-hinh/duong-dan.local.json → .env ở thư mục gốc có CLAUDE.md chứa bộ). Không in, không ghi khoá ra đâu.
Trần credit mỗi dự án: <dự án>/tieng/cai-dat.json → {"tran_credit_tieng_dong": 1500} (không có → 4.000 như Hộp)."""
import hashlib, json, os, re, shutil, subprocess, sys

UA = 'KhoKieukênh mẫu/1.0 python-urllib'
def _tep_env():
    """Tệp .env để đọc khoá (v1.6.4 — bỏ đường mặc định nội bộ của RX: máy thành viên không có, máy RX thì dùng nhầm khoá RX):
    1) biến KIEU_ENV · 2) khoá "env" trong may/cau-hinh/duong-dan.local.json của bộ (Hộp ghi khi lắp style vào kênh) ·
    3) .env ở thư mục gốc chứa bộ: đi ngược từ thư mục CHA của bộ lên, dừng ở thư mục đầu tiên có CLAUDE.md — gốc Hộp (<Hộp>\\kieu\\<bộ>)
       hoặc thư mục kênh chỉ dùng connector (<kênh>\\kieu\\<mã>-<bản>, v1.6.5). Thư mục đó không có .env → ''. Không lùi về đường nội bộ."""
    if os.environ.get('KIEU_ENV'): return os.environ['KIEU_ENV']
    bo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))   # tieng/may/dung_chung.py → thư mục bộ
    try:
        with open(os.path.join(bo, 'may', 'cau-hinh', 'duong-dan.local.json'), encoding='utf-8-sig') as f: v = json.load(f).get('env')
        if v and not v.startswith('<') and os.path.isfile(v): return v
    except (OSError, ValueError, AttributeError): pass
    p = os.path.join(bo, '.env')   # v1.6.9: người mới mở thẳng style (không Hộp, không connector) → .env ở gốc style
    if os.path.isfile(p): return p
    d = os.path.dirname(bo)
    for _ in range(8):
        if os.path.isfile(os.path.join(d, 'CLAUDE.md')):
            p = os.path.join(d, '.env')
            return p if os.path.isfile(p) else ''
        nd = os.path.dirname(d)
        if nd == d: break
        d = nd
    return ''


ENV_TEP = _tep_env()


def utf8():
    for s in (sys.stdout, sys.stderr):
        try: s.reconfigure(encoding='utf-8')
        except Exception: pass


def doc(p, mac=None):
    try:
        with open(p, encoding='utf-8-sig') as f: return json.load(f)
    except (OSError, ValueError): return mac


def ghi(p, x):
    os.makedirs(os.path.dirname(os.path.abspath(p)), exist_ok=True)
    with open(p + '.tam', 'w', encoding='utf-8') as f: json.dump(x, f, ensure_ascii=False, indent=1)
    os.replace(p + '.tam', p)


def bam(*x):
    return hashlib.sha1(json.dumps(x, ensure_ascii=False, sort_keys=True).encode('utf-8')).hexdigest()[:16]


def bo_dau(s):
    bang = str.maketrans('àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ',
                         'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd')
    return str(s or '').lower().translate(bang)


def chu_tron(s):
    return ' '.join(re.findall(r"[\wÀ-ỹ'’]+", str(s or '').lower()))


def thu_muc_video(kenh, video):
    return os.path.abspath(os.path.join(kenh, video))


def cai_dat_dung(kenh):
    # trần đặt theo dự án (tieng/cai-dat.json); tieng_dong.tran() chỉ truyền <cha> nên đọc qua biến KIEU_DU_AN do lệnh đặt
    p = os.environ.get('KIEU_DU_AN')
    return (doc(os.path.join(p, 'tieng', 'cai-dat.json'), {}) or {}) if p else {}


def nhat_ky(kenh, video, dong):
    try:
        with open(os.path.join(thu_muc_video(kenh, video), 'tieng', 'nhat-ky.txt'), 'a', encoding='utf-8') as f: f.write(dong + '\n')
    except OSError: pass


def _khoa_env(ten):
    bien = {'genmax': 'GENMAX_API_KEY', 'elevenlabs': 'ELEVENLABS_API_KEY'}.get(ten)
    try:
        with open(ENV_TEP, encoding='utf-8-sig') as f:
            for l in f:
                a, _, b = l.strip().partition('=')
                if bien and a.strip() == bien: return b.strip().strip('"' + "'")
    except OSError: pass
    return ''


def khoa(ten):
    v = os.environ.get({'genmax': 'HOP_RX_GENMAX_KEY', 'elevenlabs': 'HOP_RX_ELEVENLABS_KEY'}.get(ten, '_'))
    return v.strip() if v else _khoa_env(ten)


def ff():
    """v1.6.8: biến FFMPEG → may/cau-hinh/may.json khoá "ffmpeg" → PATH → chỗ winget / C:\\ffmpeg / C:\\tools → 'ffmpeg'."""
    import glob
    p = os.environ.get('FFMPEG')
    if p and os.path.isfile(p): return p
    try:
        p = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'may', 'cau-hinh', 'may.json'), encoding='utf-8-sig')).get('ffmpeg')
        if p and os.path.isfile(p): return p
    except Exception:
        pass
    p = shutil.which('ffmpeg')
    if p: return p
    la = os.environ.get('LOCALAPPDATA', '')
    for g in [os.path.join(la, 'Microsoft', 'WinGet', 'Links', 'ffmpeg.exe'), os.path.join(la, 'Microsoft', 'WinGet', 'Packages', 'Gyan.FFmpeg*', 'ffmpeg-*', 'bin', 'ffmpeg.exe'),
              r'C:\ffmpeg\bin\ffmpeg.exe', r'C:\tools\ffmpeg*\bin\ffmpeg.exe', r'C:\tools\ffmpeg*\*\bin\ffmpeg.exe']:
        f = sorted(glob.glob(g))
        if f: return f[-1]
    return 'ffmpeg'


def chay(args, cwd=None, bao_loi='FFmpeg lỗi'):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0: raise RuntimeError(bao_loi + ': ' + (r.stderr or '')[-300:])
    return r
