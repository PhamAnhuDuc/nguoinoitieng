# -*- coding: utf-8 -*-
"""Ghi tệp MIDI chuẩn (type 1) từ danh sách nốt — không cần thư viện ngoài. Để mở bài nhạc trong phần mềm soạn nhạc bất kỳ."""
import struct

GM = {"vln": 48, "vln_pizz": 45, "vln_spic": 48, "vln_trem": 44, "vla": 48, "vla_pizz": 45, "vc": 48, "vc_pizz": 45, "vc_trem": 44,
      "vc_spic": 48, "cb": 43, "cb_pizz": 45, "cb_trem": 44, "harp": 46, "harp_ct": 46, "psal": 49, "fl": 73, "fl_stac": 73, "ob": 68,
      "cl": 71, "cl_stac": 71, "bn": 70, "bn_stac": 70, "hn": 60, "hn_stac": 60, "tba": 58, "tba_stac": 58, "glk": 9, "tbell": 14,
      "glass": 92, "timp": 47, "timp_roll": 47, "mar": 12, "keys": 0, "bass_s": 33}


def _vlq(n):
    b = [n & 0x7F]
    n >>= 7
    while n:
        b.append(0x80 | (n & 0x7F)); n >>= 7
    return bytes(reversed(b))


def ghi(path, nots, tps=960):
    """nots: [{t, dur, p, v, ins}] (giây). tps: tick / giây (nhịp 120, 480 tick / phách). Nốt không cao độ (p None) bỏ qua."""
    by = {}
    for n in nots:
        if n.get("p") is None: continue
        by.setdefault(n["ins"], []).append(n)
    tracks = []
    tempo = bytes([0x00, 0xFF, 0x51, 0x03]) + (500000).to_bytes(3, "big")
    tracks.append(tempo + b"\x00\xFF\x2F\x00")
    for k, (ins, ns) in enumerate(sorted(by.items())):
        ch = k % 15 if k % 15 < 9 else k % 15 + 1          # bỏ kênh 10 (kênh trống)
        ev = []
        for n in ns:
            a = max(0, int(round(n["t"] * tps))); b = max(a + 1, int(round((n["t"] + n["dur"]) * tps)))
            ev.append((a, 1, 0x90 | ch, int(n["p"]), max(1, min(127, int(n["v"])))))
            ev.append((b, 0, 0x80 | ch, int(n["p"]), 0))
        ev.sort()
        name = ins.encode("ascii", "ignore")
        data = b"\x00\xFF\x03" + _vlq(len(name)) + name + bytes([0x00, 0xC0 | ch, GM.get(ins, 0)])
        last = 0
        for t, _, st, p, v in ev:
            data += _vlq(t - last) + bytes([st, p, v]); last = t
        data += b"\x00\xFF\x2F\x00"
        tracks.append(data)
    with open(path, "wb") as f:
        f.write(b"MThd" + struct.pack(">IHHH", 6, 1, len(tracks), 480))
        for d in tracks:
            f.write(b"MTrk" + struct.pack(">I", len(d)) + d)
