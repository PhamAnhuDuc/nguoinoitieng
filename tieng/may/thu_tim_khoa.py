# -*- coding: utf-8 -*-
"""BÀI THỬ phần tiếng tìm đúng tệp .env (v1.6.4 · ca 5–6 ở v1.6.5, 17/12/2026). Khoá GIẢ, không gọi mạng. Không bao giờ in giá trị khoá (khoá lạ in là <khoá khác>).
Đừng chạy bài này với dung_chung.py bản ≤ v1.6.3 trên máy RX: bản cũ đọc tệp khoá nội bộ.

Lỗi cũ: dung_chung.py mặc định đọc một tệp .env nội bộ của RX → máy thành viên không có (tiếng động ElevenLabs báo thiếu khoá
dù khoá nằm trong .env của Hộp), máy RX thì lặng lẽ dùng khoá của RX.
6 ca: (1) bộ nằm trong Hộp (<Hộp>\\kieu\\<bộ>), .env ở gốc Hộp → đọc được · (2) duong-dan.local.json "env" trỏ tệp khác → dùng tệp đó ·
(3) KIEU_ENV đè cả hai · (4) bộ nằm ngoài Hộp, không cấu hình → không đọc tệp nào (khoá rỗng), không lùi về đường nội bộ ·
(5) chỉ connector: <kênh có CLAUDE.md>\\kieu\\<bộ>, .env ở thư mục kênh → đọc được (v1.6.5) · (6) bộ tự có CLAUDE.md → vẫn đi lên thư mục kênh.

  python -I tieng/may/thu_tim_khoa.py
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
BO = Path(__file__).resolve().parents[2]          # thư mục bộ
DC = BO / 'tieng' / 'may' / 'dung_chung.py'


def bo_gia(goc):
    """chép đúng dung_chung.py vào một bộ giả <goc>/tieng/may/ + may/cau-hinh/ trống."""
    (goc / 'tieng' / 'may').mkdir(parents=True); (goc / 'may' / 'cau-hinh').mkdir(parents=True)
    shutil.copy2(DC, goc / 'tieng' / 'may' / 'dung_chung.py')


def khoa(goc, env=None):
    e = {k: v for k, v in os.environ.items() if k not in ('KIEU_ENV', 'HOP_RX_ELEVENLABS_KEY')}
    if env: e['KIEU_ENV'] = env
    r = subprocess.run([sys.executable, '-I', '-c', 'import sys; sys.path.insert(0, sys.argv[1]); import dung_chung as d; print(d.khoa("elevenlabs") + "|" + d.ENV_TEP)',
                        str(goc / 'tieng' / 'may')], capture_output=True, text=True, encoding='utf-8', env=e)
    if r.returncode: return 'LỖI ' + r.stderr.strip()[-200:], ''
    k, _, p = r.stdout.strip().partition('|')
    gia = {'gia-hop', 'gia-cau-hinh', 'gia-bien', 'gia-kenh'}
    return (k if k in gia or k == '' else '<khoá khác, không in>'), p   # không bao giờ in khoá thật


ket = []
def kiem(ten, dk, chi_tiet=''):
    ket.append(dk); print(f'{"ĐẠT " if dk else "TRƯỢT"} {ten}' + ('' if dk else f' · {chi_tiet}'))


with tempfile.TemporaryDirectory(prefix='thu-tim-khoa-') as t:
    t = Path(t)
    hop = t / 'Hop-RX'; (hop / 'quy-trinh').mkdir(parents=True); (hop / 'CLAUDE.md').write_text('# Hộp giả\n', encoding='utf-8')
    (hop / '.env').write_text('ELEVENLABS_API_KEY=gia-hop\n', encoding='utf-8')
    bo = hop / 'kieu' / 'bo-thu'; bo_gia(bo)
    k, p = khoa(bo); kiem('(1) bộ trong Hộp → .env ở gốc Hộp', k == 'gia-hop', f'khoá {k!r} từ {p}')
    khac = t / 'khac.env'; khac.write_text('ELEVENLABS_API_KEY=gia-cau-hinh\n', encoding='utf-8')
    (bo / 'may' / 'cau-hinh' / 'duong-dan.local.json').write_text(json.dumps({'env': str(khac)}), encoding='utf-8')
    k, p = khoa(bo); kiem('(2) duong-dan.local.json "env" được dùng trước', k == 'gia-cau-hinh', f'khoá {k!r} từ {p}')
    bien = t / 'bien.env'; bien.write_text('ELEVENLABS_API_KEY=gia-bien\n', encoding='utf-8')
    k, p = khoa(bo, str(bien)); kiem('(3) KIEU_ENV đè cả hai', k == 'gia-bien', f'khoá {k!r} từ {p}')
    ngoai = t / 'ngoai' / 'bo-le'; bo_gia(ngoai)
    k, p = khoa(ngoai); kiem('(4) bộ ngoài Hộp, không cấu hình → không đọc tệp nào, không lùi về đường nội bộ', k == '' and p == '', f'khoá {k!r} từ {p!r}')
    kenh = t / 'kenh-connector'; kenh.mkdir(); (kenh / 'CLAUDE.md').write_text('# thư mục kênh dùng connector\n', encoding='utf-8')
    (kenh / '.env').write_text('ELEVENLABS_API_KEY=gia-kenh\n', encoding='utf-8')
    bo5 = kenh / 'kieu' / 'que-ke-chuyen-tien-v1.6.5'; bo_gia(bo5)
    k, p = khoa(bo5); kiem('(5) chỉ connector, không Hộp: .env ở thư mục kênh có CLAUDE.md', k == 'gia-kenh', f'khoá {k!r} từ {p}')
    (bo5 / 'CLAUDE.md').write_text('# bộ tự có CLAUDE.md\n', encoding='utf-8')
    k, p = khoa(bo5); kiem('(6) bộ tự có CLAUDE.md → không dừng ở chính bộ, vẫn lên thư mục kênh', k == 'gia-kenh', f'khoá {k!r} từ {p}')

print(f'thu_tim_khoa: ĐẠT {sum(ket)}/{len(ket)}')
sys.exit(0 if all(ket) else 1)
