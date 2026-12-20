# -*- coding: utf-8 -*-
"""CHỮ VIỆT ĐỂ SO (dùng cho máy dò ĐỌC SAI trong moc_chu.py, v1.4).
Mỗi chữ (lời hoặc máy nghe) → một hay nhiều "khoá so", sao cho hai cách viết cùng một tiếng nói ra thì cùng khoá:
  · giữ dấu thanh và vần ("mua" ≠ "múa"), bỏ hoa / thường + dấu câu; "toà/tòa", "thuỷ/thủy", "kỳ/kì", "lý/lí" coi là một;
  · số: chữ số đổi ra chữ đọc ("20" → "hai mươi", "1874" → "một nghìn tám trăm bảy mươi tư", "15" → "mười lăm",
    "29.000" → "hai mươi chín nghìn", "2,5" → "hai phẩy năm", "%" → "phần trăm"), rồi đưa các cách đọc số về một
    ("ngàn/nghìn", "lẻ/linh" sau "trăm", "mốt/một", "tư/bốn", "lăm/nhăm/năm" sau "mươi/mười");
  · giọng Bắc gộp phụ âm đầu tr/ch, s/x, d/gi/r: đó là giọng chuẩn, không phải đọc sai → cùng khoá (giữ vần và thanh).
  Chạy thẳng tệp này để tự thử: python -I may/cong-cu/chu_viet.py"""
import re, unicodedata

SO = "không một hai ba bốn năm sáu bảy tám chín".split()
_DV_SAU_MUOI = {1: "mốt", 4: "tư", 5: "lăm"}
_NHOM = ["", "nghìn", "triệu", "tỷ"]
_THANH = "̣̀́̃̉"   # huyền sắc ngã hỏi nặng (NFD)


def _duoi_1000(n, day_du):
    """0–999 → chữ. day_du: đứng sau nhóm lớn hơn (nghìn / triệu) thì đọc đủ "không trăm", "linh"."""
    tram, chuc, dv = n // 100, n // 10 % 10, n % 10
    out = []
    if tram or day_du: out += [SO[tram], "trăm"]
    if chuc == 0:
        if dv: out += (["linh"] if (tram or day_du) else []) + [SO[dv]]
    elif chuc == 1:
        out += ["mười"] + ((["lăm"] if dv == 5 else [SO[dv]]) if dv else [])
    else:
        out += [SO[chuc], "mươi"] + ([_DV_SAU_MUOI.get(dv, SO[dv])] if dv else [])
    return out


def so_viet(n):
    """Số nguyên ≥ 0 → danh sách tiếng đọc. Đủ cho 0–999.999.999.999 (năm, giá, số lượng). Lớn hơn → đọc từng chữ số."""
    n = int(n)
    if n == 0: return ["không"]
    if n >= 10 ** 12: return [SO[int(c)] for c in str(n)]
    nhom, out = [], []
    while n: nhom.append(n % 1000); n //= 1000
    dau = True
    for i in range(len(nhom) - 1, -1, -1):
        if nhom[i] == 0: continue
        out += _duoi_1000(nhom[i], not dau) + ([_NHOM[i]] if _NHOM[i] else [])
        dau = False
    return out


def _doc_cum_so(s):
    """Một cụm chữ số ('1874', '29.000', '1,900', '2,5', '05') → tiếng đọc."""
    if re.fullmatch(r"\d{1,3}(?:[.,]\d{3})+", s):   # dấu tách nghìn (Việt dùng chấm, máy nghe hay viết phẩy kiểu Anh)
        return so_viet(re.sub(r"[.,]", "", s))
    m = re.fullmatch(r"(\d+)[.,](\d+)", s)
    if m: return so_viet(m.group(1)) + ["phẩy"] + (so_viet(m.group(2)) if not m.group(2).startswith("0") else [SO[int(c)] for c in m.group(2)])
    return so_viet(re.sub(r"\D", "", s) or "0")


def norm(w):
    """Một chữ → khoá giữ dấu: NFC, thường, bỏ dấu câu; hai cách bỏ dấu (toà/tòa, thuỷ/thủy) về một."""
    w = re.sub(r"[^\w]", "", unicodedata.normalize("NFC", w).lower())
    d = re.sub(r"(o)([̣̀́̉̃])([ae])$|(u)([̣̀́̉̃])(y)$",
               lambda m: (m.group(1) + m.group(3) + m.group(2)) if m.group(1) else (m.group(4) + m.group(6) + m.group(5)), unicodedata.normalize("NFD", w))
    return unicodedata.normalize("NFC", d)


def tach(w, vi=True):
    """Một chữ viết (có thể là '1874–1932', '20%', 'hai') → danh sách khoá thô (chưa gộp phụ âm). Tiếng Anh: không đổi số."""
    if not vi or not re.search(r"\d", w):
        k = norm(w); return [k] if k else []
    out = []
    for cum in re.findall(r"\d+(?:[.,]\d+)*|%|[^\W\d_]+", unicodedata.normalize("NFC", w).lower()):
        if cum == "%": out += ["phần", "trăm"]
        elif cum[0].isdigit(): out += _doc_cum_so(cum)
        else:
            k = norm(cum)
            if k: out.append(k)
    return out


def chuan_so(keys):
    """Đưa các cách đọc số về một, theo chữ đứng trước (sửa tại chỗ, trả lại chính danh sách)."""
    for k in range(len(keys)):
        tr = keys[k - 1] if k else ""
        w = keys[k]
        if w == "ngàn": keys[k] = "nghìn"
        elif w == "lẻ" and tr == "trăm": keys[k] = "linh"
        elif tr == "mươi" and w in ("mốt", "tư", "lăm", "nhăm"): keys[k] = {"mốt": "một", "tư": "bốn"}.get(w, "năm")
        elif tr == "mười" and w in ("lăm", "nhăm"): keys[k] = "năm"
    return keys


def bac(k):
    """Gộp phụ âm đầu giọng Bắc: tr→ch, s→x, gi/r→d (giữ vần + thanh); chữ y cuối sau phụ âm → i (kỳ/kì, lý/lí, quý/quí)."""
    d = unicodedata.normalize("NFD", k)
    d = re.sub(r"^(ch|gh|kh|nh|ph|th|tr|qu|[bcdđghklmnpqrstvx]?)y([" + _THANH + r"]?)$", r"\1i\2", d)
    if d.startswith("tr"): d = "ch" + d[2:]
    elif d.startswith("gi"):
        sau = d[2:]
        d = "d" + (sau if sau and sau[0] in "aeiouy" else d[1:])
    elif d.startswith("r"): d = "d" + d[1:]
    elif d.startswith("s"): d = "x" + d[1:]
    return unicodedata.normalize("NFC", d)


def khoa_day(chu_list, vi=True):
    """Danh sách chữ viết → (danh sách khoá so, danh sách chỉ số chữ gốc của từng khoá). Tiếng Việt: đổi số + gộp phụ âm Bắc."""
    keys, goc = [], []
    for i, w in enumerate(chu_list):
        for k in tach(w, vi): keys.append(k); goc.append(i)
    if vi: keys = [bac(k) for k in chuan_so(keys)]
    return keys, goc


if __name__ == "__main__":
    import sys
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass
    thu = [("20", "hai mươi"), ("1874", "một nghìn tám trăm bảy mươi tư"), ("1900", "một nghìn chín trăm"), ("15", "mười lăm"),
           ("năm 1874", "năm một ngàn tám trăm bảy mươi bốn"), ("2024", "hai nghìn không trăm hai mươi tư"), ("105", "một trăm lẻ năm"),
           ("29.000", "hai mươi chín nghìn"), ("21", "hai mươi mốt"), ("2,5%", "hai phẩy năm phần trăm"), ("1874–1932", "một nghìn tám trăm bảy mươi tư một nghìn chín trăm ba mươi hai"),
           ("Trưng Trắc", "Chưng Chắc"), ("dồn", "rồn"), ("xưởng", "sưởng"), ("giá vé", "dá vé"), ("Bắc Kỳ", "bắc kì"), ("thuỷ", "thủy"), ("gì", "dì")]
    khac = [("bàn", "bán"), ("mồ", "mổ"), ("thầu tà", "tàu ta"), ("mua", "múa"), ("đồn", "dồn"), ("20", "hai mươi mốt")]
    hong = 0
    for a, b in thu:
        ok = khoa_day(a.split())[0] == khoa_day(b.split())[0]; hong += not ok
        print(("trùng  " if ok else "HỎNG   ") + f"{a!r} = {b!r}  → {' '.join(khoa_day(a.split())[0])}")
    for a, b in khac:
        ok = khoa_day(a.split())[0] != khoa_day(b.split())[0]; hong += not ok
        print(("khác   " if ok else "HỎNG   ") + f"{a!r} ≠ {b!r}")
    print("ĐẠT" if not hong else f"HỎNG {hong} cặp"); sys.exit(1 if hong else 0)
