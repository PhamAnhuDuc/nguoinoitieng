# -*- coding: utf-8 -*-
"""Kiểm phông có đủ dấu tiếng Việt: 11 chữ thử (đủ 5 dấu thanh trên mọi nguyên âm mũ / móc + Đ, chữ hoa 2 tầng dấu).
  python -I kiem_dau.py <tệp.ttf> [<tệp.ttf> …]   → in ĐỦ / THIẾU từng chữ + ký tự thiếu.
v1.5: ĐỦ ở đây chỉ là CÓ glyph. Patrick Hand ĐỦ mà râu ư / ơ ngang đầu chữ thường, ở 26 px "Phương" đọc ra "Phuong".
Kiểm "đọc được ở cỡ nhỏ" (so ảnh ư↔u, ơ↔o, ă↔a… ở 26 px): python -I -X utf8 may/cong-cu/doc_chu_nho.py <tệp.ttf>[@wght][%size-adjust]"""
import sys
from fontTools.ttLib import TTFont

try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
CHU = ["Đồng", "Tiền", "Nguyễn", "Phượng", "Mỹ", "Ước", "Hoả", "Quỹ", "Lửa", "ỔN", "KỂ"]
# thêm cả bảng nguyên âm đủ dấu để chắc không sót
NGUYEN_AM = "aăâeêioôơuưy"
DAU = ["", "̀", "́", "̃", "̉", "̣"]
import unicodedata
BANG = {unicodedata.normalize("NFC", c + d) for c in NGUYEN_AM + NGUYEN_AM.upper() for d in DAU} | set("đĐ")
for p in sys.argv[1:]:
    cmap = TTFont(p).getBestCmap()
    thieu_chu = [w for w in CHU if any(ord(ch) not in cmap for ch in w)]
    thieu_bang = sorted(ch for ch in BANG if len(ch) == 1 and ord(ch) not in cmap)
    print(f"{p.split('/')[-1].split(chr(92))[-1]}: 11 chữ thử {'ĐỦ' if not thieu_chu else 'THIẾU ' + ' '.join(thieu_chu)} · bảng {len(BANG)} nguyên âm có dấu: {'ĐỦ' if not thieu_bang else 'thiếu ' + ''.join(thieu_bang)}")
if sys.argv[1:]: print("(có glyph chưa chắc đọc được ở cỡ nhỏ — kiểm thêm: python -I -X utf8 may/cong-cu/doc_chu_nho.py <tệp.ttf>)")
