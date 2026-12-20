# -*- coding: utf-8 -*-
"""LÝ THUYẾT NHẠC dùng chung cho máy soạn (lớp máy — không mang giai điệu / nhạc hiệu của kênh nào).
Mọi giai điệu viết bằng BẬC trong điệu thức (0 = chủ âm), không viết nốt cứng → 1 câu nhạc đổi được sang mọi màu
chỉ bằng cách đổi điệu thức + nhạc cụ + nhịp. Chủ âm mặc định Rê 4 (62); bảng nhạc đổi bằng khoá "chu" (đặt_chu)."""

CHU = 62  # chủ âm (số MIDI) — đổi bằng dat_chu() trước khi soạn

TEN_NOT = {"C": 0, "C#": 1, "DB": 1, "D": 2, "D#": 3, "EB": 3, "E": 4, "F": 5, "F#": 6, "GB": 6, "G": 7, "G#": 8, "AB": 8,
           "A": 9, "A#": 10, "BB": 10, "B": 11}

DIEU = {   # điệu thức: nửa cung tính từ chủ âm
    "ionian": [0, 2, 4, 5, 7, 9, 11],      # trưởng
    "mixolydian": [0, 2, 4, 5, 7, 9, 10],  # trưởng mộc (vui, đời thường)
    "dorian": [0, 2, 3, 5, 7, 9, 10],      # thứ có bậc 6 sáng (tò mò, tinh nghịch)
    "aeolian": [0, 2, 3, 5, 7, 8, 10],     # thứ tự nhiên (buồn, nghiêm)
    "phrygian": [0, 1, 3, 5, 7, 8, 10],    # thứ có bậc 2 giáng (tối, căng)
    "lydian": [0, 2, 4, 6, 7, 9, 11],      # trưởng có bậc 4 tăng (sáng, lấp lánh)
}


def dat_chu(v):
    """v: số MIDI (55–67) hoặc tên nốt 'D4' / 'C#4' / 'Bb3' → đặt CHU toàn cục, trả số MIDI."""
    global CHU
    if v is None: return CHU
    if isinstance(v, (int, float)):
        CHU = int(v)
    else:
        s = str(v).strip().upper().replace("♯", "#").replace("♭", "B")
        k = s[:2] if len(s) > 2 and s[1] in "#B" and s[:2] in TEN_NOT else s[:1]
        o = int(s[len(k):] or 4)
        CHU = 12 * (o + 1) + TEN_NOT[k]
    if not 50 <= CHU <= 72: raise SystemExit(f"chủ âm {v} → MIDI {CHU} ngoài tầm 50–72")
    return CHU


def bac(d, dieu, chu=None, tang=0):
    """bậc d (0 = chủ âm, 7 = quãng tám, −1 = bậc 7 dưới) → số MIDI. tang: +1 / −1 nửa cung (nốt biến)."""
    chu = CHU if chu is None else chu
    s = DIEU[dieu]
    o, i = divmod(d, 7)
    return chu + 12 * o + s[i] + tang


def trong_dieu(p, dieu, chu=None):
    chu = CHU if chu is None else chu
    return (p - chu) % 12 in DIEU[dieu]


# hợp âm: (bậc gốc, kiểu) — kiểu None = theo điệu thức (3 nốt cách bậc), "M" ép trưởng, "m" ép thứ, "sus" treo
def hop_am(goc, dieu, kieu=None, chu=None, them7=False):
    """→ (danh sách lớp nốt 0–11 của hợp âm, lớp nốt gốc)."""
    chu = CHU if chu is None else chu
    r = bac(goc, dieu, chu) % 12
    if kieu == "M": ks = [0, 4, 7]
    elif kieu == "m": ks = [0, 3, 7]
    elif kieu == "sus": ks = [0, 5, 7]
    else:
        ks = [0, (bac(goc + 2, dieu, chu) - bac(goc, dieu, chu)) % 12, (bac(goc + 4, dieu, chu) - bac(goc, dieu, chu)) % 12]
    if them7: ks.append((bac(goc + 6, dieu, chu) - bac(goc, dieu, chu)) % 12)
    return [(r + k) % 12 for k in ks], r


def xep_hop_am(lop, truoc, tam=(55, 72), so=3):
    """xếp hợp âm gần (close voicing) trong tầm `tam`, đi bè ngắn nhất so với hợp âm trước (danh sách MIDI)."""
    cands = []
    for base in range(tam[0], tam[1]):
        if base % 12 not in lop: continue
        v = [base]
        for _ in range(so - 1):
            n = v[-1] + 1
            while n % 12 not in lop or n % 12 == v[-1] % 12: n += 1
            v.append(n)
        if v[-1] <= tam[1] + 7: cands.append(v)
    if not truoc: return cands[len(cands) // 2]
    return min(cands, key=lambda v: sum(min(abs(a - b) for b in truoc) for a in v) + 0.1 * abs(sum(v) / len(v) - sum(truoc) / len(truoc)))


# ép hợp âm theo điệu thức (bậc nghe không đẹp trong điệu đó → thay)
EP = {
    "phrygian": {4: (1, "M"), 6: (6, "m")},        # cadence Phrygian: bII → i, không dùng V trưởng
    "lydian": {6: (4, "M"), 3: (1, "M")},          # II trưởng = màu lấp lánh
    "aeolian": {},
    "mixolydian": {},
    "dorian": {},
    "ionian": {6: (4, "M")},
}
