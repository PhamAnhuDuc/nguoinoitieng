# -*- coding: utf-8 -*-
"""SINH CẤU HÌNH DỰ ÁN CHUẨN v3.1 (dùng chung cho MỌI tập mới, thay vì viết tay lại từng tập).
  python -I nang-cap/tao_cau_hinh_v3.py _lam/<tên> [--ten "Tiêu đề tập"]

Đọc:
  · <du-an>/loi.md                  (thẻ <!-- canh: ... -->, <!-- S001 | bc | goc | dur | act: ... -->, <!-- sfx: ... -->, <!-- ICON_2S | ... -->)
  · <du-an>/audio/lines-timed.json  (tự sinh bởi giong-vieneu/doc_giong.py v3.0+)
  · <du-an>/audio/voice.wav
  · <du-an>/audio/ngat-nhac.json    (tuỳ chọn: các mốc Music Drop)

Tự động xuất:
  1. <du-an>/canh.json              (đủ mảng 'canh' + đủ 'noi' mọi câu để tao_giong.py sinh VO[voId].loud 30fps!)
  2. <du-an>/dung/shots-meta.js     (SHOT_META đủ ma, t0, t1, bc, goc, act, note, vo_id, vai, loai, text, toc_do, icon_chain_id)
  3. <du-an>/tieng/bang-tieng.json  (cấu hình sẵn 48 SFX v3.0, luôn có trường 'ta', sẵn sàng cho sfx_nang_cao.py)
  4. <du-an>/audio/diem-nhac.json   (gợi ý các mốc 'diem' dập nhạc cho ban-nhac.json tại Cold Open & cao trào)
"""
import argparse, json, os, re, sys, wave
sys.stdout.reconfigure(encoding="utf-8")


# Cấu hình thời lượng & mức âm lượng chuẩn (-18 LUFS) cho toàn bộ 48 SFX (22 gốc + 26 mở rộng v3.0)
SFX_CFG = {
    # 26 SFX nâng cao (v2.0 + v2.8 + v3.0)
    "coi_bao_dong":      (2.0, -19),
    "loa_thong_bao":     (1.5, -18),
    "dam_manh":          (0.7, -15),
    "cao_cua":           (1.3, -18),
    "tim_dap":           (1.6, -18),
    "chuong_dien_thoai": (1.2, -18),
    "tut_mat_song":      (1.3, -18),
    "khoa_cua":          (0.7, -17),
    "voi_nuoc_kho":      (1.2, -19),
    "xe_ve_chai":        (1.8, -19),
    "cho_bep":           (1.8, -20),
    "buoc_chay":         (1.4, -18),
    "quat_tran":         (2.0, -21),
    "kinh_vo":           (1.0, -15),
    "xit_co2":           (1.1, -17),
    "zombie_gam":        (1.2, -17),
    "kim_loai_va":       (0.8, -15),
    "mua_mai_ton":       (2.2, -20),
    "cat_xich":          (0.9, -16),
    "phanh_xe":          (1.3, -16),
    "dap_cua_go":        (1.2, -15),
    "den_cup":           (0.9, -16),
    "vut_canh":          (0.4, -17),
    "tim_dung":          (1.1, -14),
    "tay_nam_cua":       (0.9, -17),
    "tho_doc":           (1.4, -19),
    # Một số SFX gốc hay dùng từ tieng_code.py
    "bum":               (0.9, -15),
    "bop":               (0.5, -16),
    "tieng_dong":        (0.6, -17),
    "buoc_chan":         (1.3, -19),
    "go_phim":           (1.1, -19),
    "lat_trang":         (0.6, -19),
    "dong_dau":          (0.5, -16),
    "chuong":            (0.9, -17),
}

SFX_CAO_TRAO = {"bum", "tim_dung", "kinh_vo", "dam_manh", "dap_cua_go", "den_cup", "coi_bao_dong"}

RE_CANH = re.compile(r"^<!--\s*canh:\s*([a-z0-9_]+)(.*)-->$", re.I)
RE_ICON = re.compile(
    r'^<!--\s*ICON_2S\s*\|\s*([a-z0-9_]+)\s*\|\s*([^|]+)\|\s*chuoi-3-icon:\s*"([^"]+)"\s*->\s*"([^"]+)"\s*->\s*"([^"]+)"\s*-->$',
    re.I,
)
RE_SFX = re.compile(r"^<!--\s*sfx:\s*([a-z0-9_]+)(?:\s*\|\s*luc\s*:\s*([\d.]+))?\s*-->$", re.I)
RE_SHOT = re.compile(r"^<!--\s*(S\d{2,4})\s*\|\s*([a-z0-9_]+)\s*\|\s*([^|]+?)\s*(?:\|\s*([^|]+?))?(?:\|\s*(.*))?-->$", re.I)
RE_CHUONG = re.compile(r"^(ĐÊM\s+ĐẦU\s+TIÊN|NGÀY\s+\d+|CHƯƠNG\s+\d+|PHẦN\s+\d+|HỒI\s+KẾT)\b", re.I)


def tach_act(rest_str):
    m = re.search(r"\bact\s*:\s*(.+)$", rest_str or "", re.I)
    if m:
        return m.group(1).strip(), rest_str[:m.start()].strip(" |")
    return "", (rest_str or "").strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("du_an")
    ap.add_argument("--ten", default=None)
    args = ap.parse_args()

    da = os.path.abspath(args.du_an)
    loi_path = os.path.join(da, "loi.md")
    lines_path = os.path.join(da, "audio", "lines-timed.json")
    voice_path = os.path.join(da, "audio", "voice.wav")
    if not os.path.isfile(loi_path):
        sys.exit(f"Thiếu {loi_path}")
    if not os.path.isfile(lines_path) or not os.path.isfile(voice_path):
        sys.exit(f"Chưa có audio/voice.wav hoặc audio/lines-timed.json trong {da}. Hãy chạy doc_giong.py trước!")

    with wave.open(voice_path, "rb") as wf:
        total_dur = round(wf.getnframes() / wf.getframerate(), 3)

    lines_timed = json.load(open(lines_path, encoding="utf-8"))
    raw_lines = open(loi_path, encoding="utf-8-sig").read().splitlines()

    cur_canh = "mac_dinh"
    cur_canh_meta = ""
    cur_icon_chain = None
    icon_chains = []
    pending_shots = []
    pending_sfx = []
    line_idx = 0
    records = []

    for raw in raw_lines:
        s = raw.strip()
        if not s:
            continue
        m = RE_CANH.match(s)
        if m:
            cur_canh = m.group(1).strip()
            cur_canh_meta = m.group(2).strip()
            continue
        m = RE_ICON.match(s)
        if m:
            chain_id = len(icon_chains) + 1
            cur_icon_chain = {
                "id": chain_id,
                "bc": m.group(1).strip(),
                "steps": [m.group(3).strip(), m.group(4).strip(), m.group(5).strip()],
            }
            icon_chains.append(cur_icon_chain)
            continue
        m = RE_SFX.match(s)
        if m:
            pending_sfx.append((m.group(1).strip().lower(), float(m.group(2)) if m.group(2) else None))
            continue
        m = RE_SHOT.match(s)
        if m:
            ma = m.group(1).upper()
            bc = m.group(2).strip()
            goc = m.group(3).strip()
            g4 = (m.group(4) or "").strip()
            g5 = (m.group(5) or "").strip()
            if g5:
                dur_hint, rest = g4, g5
            else:
                dur_hint, rest = "", g4
            act, note = tach_act(rest)
            if not act and "act:" in dur_hint.lower():
                act, dur_hint = tach_act(dur_hint)
            pending_shots.append({
                "ma": ma, "bc": bc, "goc": goc, "dur_hint": dur_hint,
                "act": act, "note": note, "canh_meta": cur_canh_meta,
                "icon_chain_id": cur_icon_chain["id"] if ("icon" in goc.lower() and cur_icon_chain) else None,
            })
            continue
        if s.startswith("<!--") or s.startswith("#") or s.startswith(">"):
            continue
        if RE_CHUONG.match(s) and ("—" in s or "–" in s or s.isupper()):
            continue
        # Kiểm tra nếu dòng sau khi bỏ thẻ [..] vẫn còn chữ thì mới khớp lines_timed
        s_clean = re.sub(r"^\[(thoại|thoai|thẻ|the)[^\]]*\]\s*", "", s, flags=re.I)
        s_clean = re.sub(r"\[[^\]]+\]", "", s_clean).strip()
        if not s_clean:
            continue
        if line_idx >= len(lines_timed):
            sys.exit(f"Lệch số dòng giữa loi.md và audio/lines-timed.json tại dòng: {s[:50]}")
        lt = lines_timed[line_idx]
        if not pending_shots:
            # Dự phòng an toàn nếu 1 dòng quên gắn thẻ <!-- Sxxx -->
            pending_shots.append({
                "ma": f"S{len(records) + 1:03d}", "bc": cur_canh, "goc": "trung",
                "dur_hint": "", "act": "", "note": "auto", "canh_meta": cur_canh_meta,
                "icon_chain_id": None,
            })
        records.append({"line": lt, "shots": pending_shots, "sfx": pending_sfx})
        pending_shots = []
        pending_sfx = []
        line_idx += 1

    if line_idx != len(lines_timed):
        print(f"CẢNH BÁO: parse được {line_idx} câu, trong khi lines-timed.json có {len(lines_timed)} câu.")

    all_shots = []
    all_sfx = []
    noi_map = {}
    diem_nhac = []

    for idx, rec in enumerate(records):
        lt = rec["line"]
        vo_id = f"{lt['i']:03d}"
        noi_map[vo_id] = [lt.get("vai", "ke"), lt["text"], lt["bat_dau"], lt["ket_thuc"]]

        t_start = 0.0 if idx == 0 else all_shots[-1]["t1"]
        if idx + 1 < len(records):
            next_lt = records[idx + 1]["line"]
            t_end = round(max(lt["ket_thuc"], (lt["ket_thuc"] + next_lt["bat_dau"]) * 0.5), 3)
        else:
            t_end = total_dur

        shots = rec["shots"]
        k = max(1, len(shots))
        span = max(0.3, t_end - t_start)

        for j, (kieu, luc_rieng) in enumerate(rec["sfx"]):
            dai, muc = SFX_CFG.get(kieu, (1.0, -18))
            luc = round(min(total_dur - 0.3, max(0.04, luc_rieng if luc_rieng is not None else (lt["bat_dau"] + 0.03 + j * 0.30))), 2)
            ma_ref = shots[0]["ma"].lower() if shots else f"l{vo_id}"
            all_sfx.append({
                "ten": f"{ma_ref}_{len(all_sfx) + 1:02d}_{kieu}",
                "luc": luc, "dai": dai, "kieu": kieu, "muc": muc,
                "ta": f"{ma_ref.upper()} · {lt['text'][:64]}",
            })
            if kieu in SFX_CAO_TRAO:
                diem_nhac.append({"luc": luc, "kieu": "hit", "ghi": f"{ma_ref.upper()} ({kieu})"})

        for j, sh in enumerate(shots):
            s_t0 = round(t_start + span * (j / k), 3)
            s_t1 = round(t_end if j == k - 1 else t_start + span * ((j + 1) / k), 3)
            all_shots.append({
                "ma": sh["ma"], "t0": s_t0, "t1": s_t1,
                "bc": sh["bc"], "goc": sh["goc"], "act": sh["act"],
                "note": sh["note"], "canh_meta": sh["canh_meta"],
                "icon_chain_id": sh["icon_chain_id"],
                "vo_id": vo_id, "vai": lt.get("vai", "người kể"),
                "loai": lt.get("loai", "ke"), "toc_do": lt.get("toc_do", 1.0),
                "text": lt["text"], "part": j + 1, "parts": k,
            })

    # Gộp thêm mốc Music Drop vào gợi ý điểm nhấn nhạc nền
    p_nn = os.path.join(da, "audio", "ngat-nhac.json")
    if os.path.isfile(p_nn):
        for d in json.load(open(p_nn, encoding="utf-8")):
            diem_nhac.append({"luc": round(float(d["luc"]) + float(d.get("dai", 0.75)), 2), "kieu": "bung_lai", "ghi": "Vào lại sau Music Drop"})
    diem_nhac.sort(key=lambda x: x["luc"])

    ten_tap = args.ten or os.path.basename(da)
    canh_json = {
        "ten": ten_tap,
        "ngon_ngu": "vi",
        "tong": total_dur,
        "canh": [
            {"ma": s["ma"], "t0": s["t0"], "t1": s["t1"], "mo_ta": f"{s['bc']} | {s['goc']} | {s['act'] or s['text'][:60]}"}
            for s in all_shots
        ],
        "noi": noi_map,
    }
    json.dump(canh_json, open(os.path.join(da, "canh.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    os.makedirs(os.path.join(da, "tieng"), exist_ok=True)
    json.dump({"tieng": all_sfx}, open(os.path.join(da, "tieng", "bang-tieng.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    os.makedirs(os.path.join(da, "dung"), exist_ok=True)
    meta_js = (
        "// Tự sinh từ loi.md + audio/lines-timed.json bởi nang-cap/tao_cau_hinh_v3.py\n"
        f"const PHIM_TONG_GIAY = {total_dur};\n"
        "const ICON_CHAINS = " + json.dumps({str(c["id"]): c for c in icon_chains}, ensure_ascii=False, indent=2) + ";\n"
        "const SHOT_META = " + json.dumps(all_shots, ensure_ascii=False, indent=1) + ";\n"
    )
    open(os.path.join(da, "dung", "shots-meta.js"), "w", encoding="utf-8").write(meta_js)
    json.dump(diem_nhac, open(os.path.join(da, "audio", "diem-nhac.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    durs = [s["t1"] - s["t0"] for s in all_shots]
    print(f"OK (v3.1): {len(all_shots)} shots · {total_dur:.2f}s · TB {sum(durs)/max(1,len(durs)):.2f}s/shot · {len(all_sfx)} SFX · {len(diem_nhac)} gợi ý điểm nhạc")
    print("→ canh.json · dung/shots-meta.js · tieng/bang-tieng.json · audio/diem-nhac.json")


if __name__ == "__main__":
    main()
