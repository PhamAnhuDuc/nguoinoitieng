# -*- coding: utf-8 -*-
"""Đọc / ghi tệp tiếng cho máy nhạc: wav PCM đọc bằng Python thuần (không cần ffmpeg), dạng khác (mp3, wav số thực) mới gọi ffmpeg."""
import glob, json, os, shutil, subprocess, wave
import numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
MAY = os.path.dirname(os.path.dirname(HERE))      # thư mục may/


def tim_ffmpeg(bat_buoc=True):
    """biến FFMPEG → may/cau-hinh/may.json ("ffmpeg") → PATH → chỗ winget hay cài."""
    p = os.environ.get("FFMPEG")
    if p and os.path.exists(p): return p
    try:
        p = json.load(open(os.path.join(MAY, "cau-hinh", "may.json"), encoding="utf-8-sig")).get("ffmpeg")
        if p and os.path.exists(p): return p
    except Exception:
        pass
    p = shutil.which("ffmpeg")
    if p: return p
    la = os.environ.get("LOCALAPPDATA", "")
    for g in [os.path.join(la, "Microsoft", "WinGet", "Links", "ffmpeg.exe"),
              os.path.join(la, "Microsoft", "WinGet", "Packages", "Gyan.FFmpeg*", "ffmpeg-*", "bin", "ffmpeg.exe")]:
        f = sorted(glob.glob(g))
        if f: return f[-1]
    if bat_buoc: raise SystemExit("Không thấy ffmpeg (cần cho tệp không phải wav PCM). Đặt biến FFMPEG=<đường dẫn ffmpeg> hoặc ghi vào may/cau-hinh/may.json")
    return None


def _doc_pcm(path):
    with wave.open(path, "rb") as w:
        ch, bw, sr, n = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        raw = w.readframes(n)
    if bw == 2:
        x = np.frombuffer(raw, "<i2").astype(np.float32) / 32768
    elif bw == 3:
        b = np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(np.int32)
        v = b[:, 0] | (b[:, 1] << 8) | (b[:, 2] << 16)
        v = np.where(v >= 1 << 23, v - (1 << 24), v)
        x = v.astype(np.float32) / (1 << 23)
    elif bw == 4:
        x = np.frombuffer(raw, "<i4").astype(np.float32) / 2147483648.0
    elif bw == 1:
        x = (np.frombuffer(raw, np.uint8).astype(np.float32) - 128) / 128
    else:
        raise ValueError("độ sâu bit lạ")
    return x.reshape(-1, ch), sr


def doc(path, sr=SR, kenh=2):
    """→ mảng float32 (n, kenh) ở tần số sr (kenh=1 → mảng 1 chiều)."""
    try:
        x, sr0 = _doc_pcm(path)
        if x.shape[1] == 1 and kenh == 2: x = np.repeat(x, 2, 1)
        elif x.shape[1] > 2 or (kenh == 1 and x.shape[1] > 1): x = x.mean(1, keepdims=True) if kenh == 1 else x[:, :2]
        if sr0 != sr:
            from fractions import Fraction
            from scipy.signal import resample_poly
            r = Fraction(sr, sr0).limit_denominator(1000)
            x = resample_poly(x, r.numerator, r.denominator, axis=0).astype(np.float32)
        x = np.ascontiguousarray(x, np.float32)
        return x[:, 0].copy() if kenh == 1 else x
    except (wave.Error, ValueError, EOFError):
        r = subprocess.run([tim_ffmpeg(), "-v", "error", "-i", path, "-ac", str(kenh), "-ar", str(sr), "-f", "f32le", "-"],
                           capture_output=True, check=True)
        x = np.frombuffer(r.stdout, np.float32).copy()
        return x if kenh == 1 else x.reshape(-1, kenh)


def ghi(path, x, sr=SR):
    """x (n, 2) float32 → wav PCM 24-bit (Python thuần) · đuôi .mp3 → ffmpeg 256k."""
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    x = np.clip(np.asarray(x, np.float32), -1, 1)
    if x.ndim == 1: x = x[:, None]
    if path.lower().endswith(".mp3"):
        subprocess.run([tim_ffmpeg(), "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", str(x.shape[1]), "-i", "-",
                        "-c:a", "libmp3lame", "-b:a", "256k", path], input=np.ascontiguousarray(x).tobytes(), check=True)
        return
    v = np.round(x * 8388607).astype(np.int32).reshape(-1)
    b = np.empty((len(v), 3), np.uint8)
    b[:, 0] = v & 0xFF; b[:, 1] = (v >> 8) & 0xFF; b[:, 2] = (v >> 16) & 0xFF
    with wave.open(path, "wb") as w:
        w.setnchannels(x.shape[1]); w.setsampwidth(3); w.setframerate(sr); w.writeframes(b.tobytes())
