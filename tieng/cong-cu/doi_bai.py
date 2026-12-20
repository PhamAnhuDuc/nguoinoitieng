"""Bước 3b — ĐỔI BÀI / ĐỔI ĐOẠN NHẠC (thước lỏng, bổ sung cho 'đổi lớn' trong do_lop.py).
Màu tiếng lớp nền (mel 48 băng + chroma) mỗi 0,5 s → độ đổi cos giữa 6 s trước và 6 s sau → đỉnh nổi ≥ 0,004, cách ≥ 12 s.
Đã soi bằng mắt trên ảnh phổ Depression + Rockefeller 0–7 phút: thước này bắt gần đủ chỗ đổi nhìn thấy (kể cả đổi đoạn trong cùng bài);
thước 'đổi lớn' (±12 s, z ≥ 3) thì bỏ sót nhiều. Số thật nằm giữa 2 thước — cần người nghe để chốt.
Ra: ra/doibai-<mã>.json (giờ đổi + câu đang nói + mức nền trước/sau)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, librosa, soundfile as sf
from scipy.signal import find_peaks
from chung import *

def chay(ma):
    bed = None
    for s in ("drums", "bass", "other"):
        x, sr = sf.read(str(TACH / ma / f"{s}.wav"), dtype="float32", always_2d=True)
        bed = x.mean(1) if bed is None else bed + x.mean(1)
    dur = len(bed) / 44100
    y = librosa.resample(bed, orig_sr=44100, target_sr=11025)
    S = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=11025, n_fft=2048, hop_length=1102, n_mels=48), ref=np.max)
    C = librosa.feature.chroma_stft(y=y, sr=11025, n_fft=4096, hop_length=1102)
    E = librosa.feature.rms(y=y, frame_length=2048, hop_length=1102)[0]
    k = 5; m = min(S.shape[1], C.shape[1]) // k
    S = S[:, :m * k].reshape(48, m, k).mean(2); C = C[:, :m * k].reshape(12, m, k).mean(2)
    E = 20 * np.log10(E[:m * k].reshape(m, k).mean(1) + 1e-9)
    F = np.vstack([np.clip(S, -60, 0) / 60, C / (np.linalg.norm(C, axis=0) + 1e-9) * 0.7])
    w = 12
    n = np.zeros(m)
    for i in range(w, m - w):
        a_, b_ = F[:, i - w:i].mean(1), F[:, i:i + w].mean(1)
        n[i] = 1 - a_ @ b_ / (np.linalg.norm(a_) * np.linalg.norm(b_) + 1e-9)
    pk, pr = find_peaks(n, distance=24, prominence=0.004)
    tu = doc_tu(ma); cs = cau(tu) if tu else []
    ds = []
    for i in pk:
        t = i * 0.5
        c = [x for x in cs if x[0] <= t + 0.5]
        truoc = float(np.median(E[max(0, i - 12):i])); sau = float(np.median(E[i:i + 12]))
        # câu đang nói lúc đổi: đổi rơi trong khe giữa 2 câu hay giữa câu?
        trong_cau = any(x[0] + 0.2 < t < x[1] - 0.2 for x in cs)
        ds.append({"t": t, "do_doi": round(float(n[i]), 4), "nen_truoc_sau_db": [round(truoc, 1), round(sau, 1)],
                   "giua_cau": trong_cau, "cau": c[-1][2][:100] if c else ""})
    gap = np.diff([0] + [d["t"] for d in ds] + [dur])
    kq = {"ma": ma, "ten": ten(ma), "so": len(ds), "moi_phut": round(len(ds) / (dur / 60), 2), "doan_dai_tv_s": round(float(np.median(gap)), 1),
          "pct_roi_khe_cau": round(100 * float(np.mean([not d["giua_cau"] for d in ds])), 1) if ds else None,
          "doi_muc_tuyet_doi_tv_db": round(float(np.median([abs(d["nen_truoc_sau_db"][1] - d["nen_truoc_sau_db"][0]) for d in ds])), 1) if ds else None,
          "ds": ds}
    ghi(RA / f"doibai-{ma}.json", kq)
    print(f"{ma:12s} {ten(ma):14s} đổi đoạn {kq['so']} ({kq['moi_phut']}/ph) · đoạn dài tv {kq['doan_dai_tv_s']} s · rơi khe câu {kq['pct_roi_khe_cau']}% · đổi mức tv {kq['doi_muc_tuyet_doi_tv_db']} dB")

if __name__ == "__main__":
    for ma in (sys.argv[1:] or list(VID)):
        chay(ma)
