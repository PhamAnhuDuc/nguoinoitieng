"""Gom số mọi bước thành bảng markdown (ra/BANG-SO.md) để chép vào CONG-THUC-TIENG.md — không chép tay."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from chung import *


def j(p):
    p = RA / p
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


def f(x, nd=1):
    if x is None:
        return "—"
    if isinstance(x, (list, tuple)):
        return "–".join(f(v, nd) for v in x)
    return f"{x:.{nd}f}".replace(".", ",") if isinstance(x, float) else str(x)


rows = []
H = ["Video", "Tháng", "Đời", "LUFS", "LRA", "Đỉnh", "Chữ/ph", "Khe câu p50 (s)", "f0 p50 (Hz)", "Giọng trên nền p10–p50–p90 (dB)",
     "% đầy ≤15", "% mỏng ≥25", "Nền khe ngừng so lúc nói p50 (dB)", "Đổi lớn /ph", "Đổi đoạn /ph", "Im −40 dB ≥0,5 s giữa bài /ph",
     "Nền tắt dưới lời /ph", "Bộp tệp cũ /ph · mọi cụm lặp /ph", "Bùm móc (s · vọt dB · đuôi s)", "Kết: sau chữ cuối (s) · nhạc kết so giọng (dB) · dài (s)"]
out = ["| " + " | ".join(H) + " |", "|" + "---|" * len(H)]
for ma, (tn, th, doi) in VID.items():
    T, L, D, B, M = j(f"tong-{ma}.json"), j(f"lop-{ma}.json"), j(f"doibai-{ma}.json"), j(f"bop-{ma}.json"), j(f"mocket-{ma}.json")
    if not L:
        continue
    g = T.get("giong", {})
    bm = M.get("bum_moc", {})
    k = M.get("ket", {})
    out.append("| " + " | ".join([
        tn, th, {"cu": "cũ", "giua": "giữa", "moi": "mới"}[doi], f(T["tron"]["I"]), f(T["tron"]["LRA"]), f(T["tron"]["dinh"]),
        f(g.get("chu_moi_phut_ca_bai")), f((g.get("khe_giua_cau_s") or [None, None])[1], 2), f(L["giong"]["cao_do_p10_p50_p90_hz"][1], 0),
        f(L["giong_tren_nen"]["p10_p50_p90"]), f(L["giong_tren_nen"]["pct_day_le15"]), f(L["giong_tren_nen"]["pct_mong_ge25"]),
        f(L["ne_giong"]["nen_khe_tru_luc_noi_p25_p50_p75"][1]), f(L["doi_bai"]["lon_moi_phut"], 2), f(D.get("moi_phut"), 2),
        f(T["lang"]["-40"]["giua_moi_phut"], 2), f(L["nen_tat_duoi_loi"]["moi_phut"], 2), f"{f(B.get('mau', {}).get('bop_cu_Wolf', {}).get('moi_phut'), 2)} · {f(B.get('bop_gop_moi_phut'), 2)}",
        f"{f(bm.get('t'))} · {f(bm.get('vot_db'))} · {f(bm.get('duoi_s'))}",
        f"{f(k.get('sau_chu_cuoi_s'))} · {f(k.get('nhac_ket_so_giong_db'))} · {f(k.get('nhac_ket_ngang_giong_s'))}"]) + " |")
(RA / "BANG-SO.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print("\n".join(out))
