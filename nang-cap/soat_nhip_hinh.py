# -*- coding: utf-8 -*-
"""SOÁT NHỊP HÌNH, CẮT GIẢ & CẢNH ĐỨNG YÊN v3.0 (Gatekeeper cuối Bước 5).
  python -I nang-cap/soat_nhip_hinh.py _lam/<tên> [--video <mp4>] [--nghiem] [--ra <json>]

Không phụ thuộc cv2 (chỉ dùng ffmpeg + numpy chuẩn có sẵn). Giải quyết 2 lỗi do_nhip.py cũ bỏ lọt:
  1. CẮT CẢNH GIẢ (Duplicate Adjacent Shots):
     Hai shot kề nhau S[i] và S[i+1] có mốc cắt trong shots.json nhưng hình ảnh thực tế gần như y hệt
     (chỉ nhích camera/zoom nhẹ hoặc lặp cùng bố cục tọa độ nhân vật).
  2. CẢNH ĐỨNG YÊN / HOẠT ẢNH CHẬM (Static / Dead Motion Shots):
     Trong một shot >= 2.0 s, sau khi bù dịch chuyển/zoom nhỏ của camera, gần như không có điểm ảnh
     chuyển động thực (nhân vật đứng im, đạo cụ đứng im trong khi lời kể vẫn chạy).
  3. SHOT QUÁ DÀI (> 5.5 s) hoặc trung vị shot quá chậm (> 4.2 s).
"""
import argparse, json, os, statistics, subprocess, sys
import numpy as np
sys.stdout.reconfigure(encoding="utf-8")


W, H = 160, 90


def doc_khung(video_path, timestamps):
    """Đọc nhanh các khung ảnh xám 160x90 tại danh sách mốc giây bằng ffmpeg (1 lần cho từng khung hoặc select)."""
    # Để cực nhanh và chính xác 100% trên video dài 10 phút, seek từng mốc với -ss trước -i (keyframe fast seek)
    # hoặc dùng 1 lần giải mã ở 2fps nếu nhiều mốc (> 250 mốc).
    frames = {}
    if len(timestamps) > 120:
        # Giải mã 1 pass 4 fps cho toàn video: siêu nhanh (~3-6 giây cho video 7 phút!)
        fps_doc = 4.0
        cmd = [
            "ffmpeg", "-v", "error", "-i", video_path,
            "-vf", f"fps={fps_doc},scale={W}:{H}",
            "-f", "rawvideo", "-pix_fmt", "gray", "-",
        ]
        p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
        buf = []
        chunk = W * H
        while True:
            b = p.stdout.read(chunk)
            if len(b) < chunk:
                break
            buf.append(np.frombuffer(b, dtype=np.uint8).reshape(H, W))
        p.wait()
        if not buf:
            return frames
        n_buf = len(buf)
        for ts in timestamps:
            idx = min(n_buf - 1, max(0, int(round(ts * fps_doc))))
            frames[ts] = buf[idx]
        return frames

    for ts in timestamps:
        cmd = [
            "ffmpeg", "-v", "error", "-ss", f"{max(0.0, ts):.3f}", "-i", video_path,
            "-frames:v", "1", "-vf", f"scale={W}:{H}",
            "-f", "rawvideo", "-pix_fmt", "gray", "-",
        ]
        out = subprocess.run(cmd, capture_output=True).stdout
        if len(out) == W * H:
            frames[ts] = np.frombuffer(out, dtype=np.uint8).reshape(H, W)
    return frames


def phong_khung(img, scale):
    """Phóng/thu ảnh 2D quanh tâm bằng chỉ số vectorized numpy (không cần cv2)."""
    if abs(scale - 1.0) < 1e-3:
        return img
    h, w = img.shape
    cy, cx = (h - 1) * 0.5, (w - 1) * 0.5
    ys = np.clip(np.round((np.arange(h) - cy) / scale + cy).astype(np.int32), 0, h - 1)
    xs = np.clip(np.round((np.arange(w) - cx) / scale + cx).astype(np.int32), 0, w - 1)
    return img[np.ix_(ys, xs)]


def so_khop_sau_bu_zoom_dich(f1, f2, max_shift=6, scales=(1.0,), nguong_min=14, nguong_max=26):
    """So khớp f1 và f2 sau khi bù cả PHÓNG (zoom) lẫn DỊCH (pan).
    Trả về (best_diff, best_ncc):
      · best_diff: tỷ lệ pixel khác biệt nhỏ nhất với ngưỡng thích nghi theo độ tương phản cảnh (không mù ở cảnh tối!)
      · best_ncc : hệ số tương quan chuẩn hóa Pearson cao nhất (0..1; >0.86 chứng tỏ cùng 1 bố cục/cắt giả!)
    """
    a = f1.astype(np.float32)
    m = max_shift + 6
    core_a = a[m:H - m, m:W - m]
    std_a = float(np.std(core_a))
    ca0 = core_a - float(np.mean(core_a))
    norm_a = float(np.linalg.norm(ca0)) + 1e-6

    best_diff = 1.0
    best_ncc = -1.0
    for sc in scales:
        b = phong_khung(f2, sc).astype(np.float32)
        nguong = max(nguong_min, min(nguong_max, 0.45 * max(std_a, float(np.std(b[m:H - m, m:W - m])))))
        best_sc = 1.0
        best_dx, best_dy = 0, 0
        for dy in range(-max_shift, max_shift + 1, 3):
            for dx in range(-max_shift, max_shift + 1, 3):
                sub_b = b[m + dy:H - m + dy, m + dx:W - m + dx]
                diff = float(np.mean(np.abs(core_a - sub_b) > nguong))
                if diff < best_sc:
                    best_sc = diff
                    best_dx, best_dy = dx, dy
        for dy in range(max(-max_shift, best_dy - 2), min(max_shift, best_dy + 2) + 1):
            for dx in range(max(-max_shift, best_dx - 2), min(max_shift, best_dx + 2) + 1):
                sub_b = b[m + dy:H - m + dy, m + dx:W - m + dx]
                diff = float(np.mean(np.abs(core_a - sub_b) > nguong))
                if diff < best_sc:
                    best_sc = diff
                    best_dx, best_dy = dx, dy
        sub_best = b[m + best_dy:H - m + best_dy, m + best_dx:W - m + best_dx]
        cb0 = sub_best - float(np.mean(sub_best))
        ncc = float(np.sum(ca0 * cb0) / (norm_a * (float(np.linalg.norm(cb0)) + 1e-6)))
        if best_sc < best_diff:
            best_diff = best_sc
        if ncc > best_ncc:
            best_ncc = ncc
    return best_diff, best_ncc


def doc_shots(da_path):
    p_shots = os.path.join(da_path, "out", "shots.json")
    if os.path.isfile(p_shots):
        raw = json.load(open(p_shots, encoding="utf-8"))
        if isinstance(raw, list) and raw and "t0" in raw[0]:
            return [{"id": s.get("id", f"S{i+1:03d}"), "t0": float(s["t0"]), "t1": float(s["t1"])} for i, s in enumerate(raw)]
    p_canh = os.path.join(da_path, "canh.json")
    if os.path.isfile(p_canh):
        raw = json.load(open(p_canh, encoding="utf-8"))
        lst = raw.get("canh", []) if isinstance(raw, dict) else raw
        return [{"id": s.get("id", f"S{i+1:03d}"), "t0": float(s["t0"]), "t1": float(s["t1"])} for i, s in enumerate(lst)]
    sys.exit(f"Không tìm thấy out/shots.json hoặc canh.json trong {da_path}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("du_an")
    ap.add_argument("--video", default=None)
    ap.add_argument("--ra", default=None)
    ap.add_argument("--nghiem", action="store_true")
    args = ap.parse_args()

    da = os.path.abspath(args.du_an)
    video = args.video
    if not video:
        for cand in ("out/video.mp4", "out/hinh.mp4", "out/video-khong-tieng.mp4"):
            p = os.path.join(da, cand)
            if os.path.isfile(p):
                video = p
                break
    if not video or not os.path.isfile(video):
        sys.exit(f"Không tìm thấy video mp4 trong {da}/out/")

    shots = doc_shots(da)
    # Chuẩn bị mốc lấy mẫu: mỗi shot lấy 4 điểm (15%, 40%, 65%, 85%)
    ts_list = []
    shot_ts = []
    for s in shots:
        dur = max(0.1, s["t1"] - s["t0"])
        pts = [round(s["t0"] + dur * f, 3) for f in (0.15, 0.40, 0.65, 0.85)]
        shot_ts.append(pts)
        ts_list.extend(pts)

    frames = doc_khung(video, sorted(set(ts_list)))
    if not frames:
        sys.exit("Không đọc được khung hình từ video.")

    durs = [s["t1"] - s["t0"] for s in shots]
    tv_dur = statistics.median(durs)
    mean_dur = statistics.mean(durs)

    cat_gia = []
    canh_dung_yen = []
    shot_dai = []
    chi_tiet = []

    for i, s in enumerate(shots):
        dur = s["t1"] - s["t0"]
        pts = shot_ts[i]
        fs = [frames.get(p) for p in pts]
        if any(x is None for x in fs):
            continue

        # 1. Đo chuyển động nội bộ trong shot (sau khi trừ cả ZOOM + PAN của camera, ngưỡng thích nghi cảnh sáng/tối!)
        diffs_in = [
            so_khop_sau_bu_zoom_dich(fs[0], fs[1], max_shift=5, scales=(0.96, 1.0, 1.04), nguong_min=12, nguong_max=22)[0],
            so_khop_sau_bu_zoom_dich(fs[1], fs[2], max_shift=5, scales=(0.96, 1.0, 1.04), nguong_min=12, nguong_max=22)[0],
            so_khop_sau_bu_zoom_dich(fs[2], fs[3], max_shift=5, scales=(0.96, 1.0, 1.04), nguong_min=12, nguong_max=22)[0],
            so_khop_sau_bu_zoom_dich(fs[0], fs[3], max_shift=8, scales=(0.90, 0.95, 1.0, 1.05, 1.10), nguong_min=12, nguong_max=22)[0],
        ]
        dong_noi_bo = max(diffs_in[3], statistics.median(diffs_in[:3]) * 1.4)
        la_dung_yen = (dur >= 1.8) and (dong_noi_bo < 0.028)
        if la_dung_yen:
            canh_dung_yen.append((s["id"], round(dur, 2), round(dong_noi_bo * 100, 2)))

        if dur > 5.5:
            shot_dai.append((s["id"], round(dur, 2)))

        # 2. Đo cắt giả với shot liền trước: kết hợp NCC (cấu trúc bố cục > 0.85) + đổi pixel nhỏ (< 14%) sau bù zoom/pan!
        diff_truoc = None
        ncc_truoc = None
        la_cat_gia = False
        if i > 0:
            prev_f = frames.get(shot_ts[i - 1][2])
            cur_f = fs[1]
            if prev_f is not None:
                diff_truoc, ncc_truoc = so_khop_sau_bu_zoom_dich(
                    prev_f, cur_f, max_shift=10,
                    scales=(0.78, 0.86, 0.93, 1.0, 1.08, 1.17, 1.28),
                    nguong_min=14, nguong_max=26,
                )
                if (ncc_truoc > 0.84 and diff_truoc < 0.14) or diff_truoc < 0.045:
                    la_cat_gia = True
                    cat_gia.append((shots[i - 1]["id"], s["id"], round(diff_truoc * 100, 1), round(ncc_truoc, 2)))

        chi_tiet.append({
            "id": s["id"], "t0": round(s["t0"], 2), "t1": round(s["t1"], 2), "dur": round(dur, 2),
            "dong_noi_bo_pct": round(dong_noi_bo * 100, 2),
            "diff_truoc_pct": round(diff_truoc * 100, 2) if diff_truoc is not None else None,
            "dung_yen": la_dung_yen, "cat_gia": la_cat_gia,
        })

    n_shots = max(1, len(shots))
    n_cuts = max(1, len(shots) - 1)
    ty_le_cat_gia = len(cat_gia) / n_cuts * 100.0
    ty_le_dung_yen = len(canh_dung_yen) / n_shots * 100.0
    ty_le_dai = len(shot_dai) / n_shots * 100.0

    # Tính điểm Nhịp Hình / 100
    diem = 100
    diem -= min(38, int(ty_le_cat_gia * 1.4))       # Phạt nặng cắt giả
    diem -= min(32, int(ty_le_dung_yen * 0.9))      # Phạt cảnh đứng yên
    if tv_dur > 4.2:
        diem -= min(22, int((tv_dur - 4.0) * 4.5))
    diem -= min(15, int(ty_le_dai * 0.5))
    diem = max(0, diem)

    dat = (diem >= 75) and (ty_le_cat_gia <= 15.0) and (ty_le_dung_yen <= 22.0) and (tv_dur <= 4.5)

    print(f"=== SOÁT NHỊP HÌNH & CHỐNG CẮT GIẢ v3.0 · {os.path.basename(da)} ===")
    print(f"  Video: {os.path.relpath(video, da)} | {len(shots)} shots | Tổng {sum(durs):.1f}s | Trung vị {tv_dur:.2f}s/shot (TB {mean_dur:.2f}s)")
    print(f"  Cắt cảnh giả (NCC>0.84 & đổi hình <14% sau bù zoom/pan): {len(cat_gia)}/{n_cuts} ({ty_le_cat_gia:.1f}%) — đích <= 15%")
    print(f"  Cảnh đứng yên (<2.8% chuyển động thực sau bù zoom): {len(canh_dung_yen)}/{n_shots} ({ty_le_dung_yen:.1f}%) — đích <= 22%")
    print(f"  Shot quá dài (>5.5s): {len(shot_dai)}/{n_shots} ({ty_le_dai:.1f}%)")
    print(f"  ĐIỂM NHỊP HÌNH: {diem}/100  →  {'ĐẠT' if dat else 'TRƯỢT'}")
    if cat_gia:
        mau = ", ".join(f"{a}→{b}({p}%,r={r})" for a, b, p, r in cat_gia[:12])
        print(f"  [MẪU CẮT GIẢ] {mau}{' ...' if len(cat_gia) > 12 else ''}")
    if canh_dung_yen:
        mau = ", ".join(f"{sid}({d}s:{p}%)" for sid, d, p in canh_dung_yen[:12])
        print(f"  [MẪU ĐỨNG YÊN] {mau}{' ...' if len(canh_dung_yen) > 12 else ''}")
    if shot_dai:
        mau = ", ".join(f"{sid}({d}s)" for sid, d in shot_dai[:10])
        print(f"  [MẪU QUÁ DÀI] {mau}{' ...' if len(shot_dai) > 10 else ''}")

    if args.ra:
        os.makedirs(os.path.dirname(os.path.abspath(args.ra)), exist_ok=True)
        json.dump({
            "du_an": os.path.basename(da), "so_shot": len(shots),
            "trung_vi_s": round(tv_dur, 2), "trung_binh_s": round(mean_dur, 2),
            "ty_le_cat_gia_pct": round(ty_le_cat_gia, 1),
            "ty_le_dung_yen_pct": round(ty_le_dung_yen, 1),
            "diem": diem, "dat": dat,
            "cat_gia": cat_gia, "canh_dung_yen": canh_dung_yen, "shot_dai": shot_dai,
            "chi_tiet": chi_tiet,
        }, open(args.ra, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print(f"  → Đã lưu báo cáo: {args.ra}")

    sys.exit(0 if (dat or not args.nghiem) else 1)


if __name__ == "__main__":
    main()
