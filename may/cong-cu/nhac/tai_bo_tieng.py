# -*- coding: utf-8 -*-
r"""Tải BỘ TIẾNG NHẠC CỤ THU THẬT cho máy soạn nhạc (chỉ tải 1 lần, ~1,3 GB).
Nguồn DUY NHẤT: 2 kho chính chủ của Versilian Studios trên GitHub (người thu: Sam Gossner & cộng sự)
  · VSCO-2 Community Edition  https://github.com/sgossner/VSCO-2-CE   giấy phép CC0 1.0 (phạm vi công cộng)
  · Versilian Community Sample Library (VCSL) https://github.com/sgossner/VCSL   giấy phép CC0 1.0
CC0 = tác giả từ bỏ mọi quyền: dùng thương mại, bật kiếm tiền YouTube, không cần ghi công. Chỉ tải tệp .wav (dữ liệu tiếng),
không tải / chạy mã nào của kho.
  python -I may/cong-cu/nhac/tai_bo_tieng.py [<thư mục bộ tiếng>]   (mặc định: may/cong-cu/nhac/bo-tieng-nhac — máy soạn tự tìm ở đó)
KHÔNG BẮT BUỘC: không tải thì máy soạn tự tổng hợp tiếng bằng code (tong_hop.py).
Tệp đã có đúng cỡ thì bỏ qua → chạy lại là đi tiếp."""
import json, os, sys, time, urllib.parse, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "bo-tieng-nhac"))
CHON = {
    "vsco2ce": ("sgossner/VSCO-2-CE", "master", [
        "Strings/Violin Section/susVib/", "Strings/Violin Section/Pizz/", "Strings/Violin Section/Spic/", "Strings/Violin Section/Trem/",
        "Strings/Viola Section/susvib/", "Strings/Viola Section/pizz/",
        "Strings/Cello Section/susvib/", "Strings/Cello Section/pizzT/", "Strings/Cello Section/trem/", "Strings/Cello Section/spic/",
        "Strings/Solo Contrabass/SusNV/", "Strings/Solo Contrabass/Pizz/", "Strings/Solo Contrabass/Trem/",
        "Strings/Harp/", "Brass/F Horn/sus/", "Brass/F Horn/stac/", "Brass/Tuba/stac/", "Brass/Tuba/sus/",
        "Woodwinds/Flute/susvib/", "Woodwinds/Flute/stac/", "Woodwinds/Bassoon/stac/", "Woodwinds/Bassoon/sus/",
        "Woodwinds/Clarinet/susLong/", "Woodwinds/Clarinet/stac/", "Woodwinds/Oboe/Vib/",
        "Percussion/Glock/", "Percussion/Timpani/", "Percussion/Timpani/Rolls/", "Miscellania Raw/Misc 2/glock_glisses/",
        "VSCO 1 Percussion/varMetal/Cymbals/susp/", "VSCO 1 Percussion/varMetal/triangle/1/"]),
    "vcsl": ("sgossner/VCSL", "master", [
        "Chordophones/Composite Chordophones/Folk Harp/", "Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow/", "Idiophones/Friction Idiophones/Wine Glasses/Sustains/Fast/",
        "Idiophones/Struck Idiophones/Tubular Bells 2/", "Membranophones/Struck Membranophones/Frame Drum/",
        "Membranophones/Struck Membranophones/Darbuka/", "Chordophones/Zithers/Psaltery, Bowed and Plucked/LongBow/",
        "Membranophones/Struck Membranophones/Bass Drum 1/", "Idiophones/Struck Idiophones/Suspended Cymbal 1/",
        "Idiophones/Struck Idiophones/Glockenspiel/", "Idiophones/Struck Idiophones/Gong 1/",
        "Idiophones/Struck Idiophones/Finger Cymbals/", "Idiophones/Struck Idiophones/Mark Trees/Legacy/"]),
}


def cay(repo, nhanh, ten):
    p = os.path.join(OUT, ten + "-tree.json")
    if not os.path.exists(p):
        u = f"https://api.github.com/repos/{repo}/git/trees/{nhanh}?recursive=1"
        urllib.request.urlretrieve(u, p)
    return json.load(open(p, encoding="utf-8"))["tree"]


def main():
    os.makedirs(OUT, exist_ok=True)
    tong = 0
    for ten, (repo, nhanh, thu_muc) in CHON.items():
        ds = [t for t in cay(repo, nhanh, ten) if t["type"] == "blob" and t["path"].lower().endswith(".wav")
              and any(t["path"].startswith(k) and "/" not in t["path"][len(k):] for k in thu_muc)]
        print(ten, len(ds), "tệp", round(sum(t["size"] for t in ds) / 1e6), "MB", flush=True)
        for i, t in enumerate(ds):
            dich = os.path.join(OUT, ten, *t["path"].split("/"))
            if os.path.exists(dich) and os.path.getsize(dich) == t["size"]:
                continue
            os.makedirs(os.path.dirname(dich), exist_ok=True)
            u = f"https://raw.githubusercontent.com/{repo}/{nhanh}/" + urllib.parse.quote(t["path"])
            for lan in range(4):
                try:
                    urllib.request.urlretrieve(u, dich + ".tai")
                    os.replace(dich + ".tai", dich)
                    break
                except Exception as e:
                    print("  thử lại", t["path"], e, flush=True)
                    time.sleep(3 * (lan + 1))
            tong += t["size"]
            if i % 50 == 0:
                print(f"  {ten} {i}/{len(ds)} · đã tải {tong / 1e6:.0f} MB", flush=True)
    print("XONG", OUT)


if __name__ == "__main__":
    main()
