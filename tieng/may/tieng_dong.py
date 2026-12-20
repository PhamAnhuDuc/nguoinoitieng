# HỘP RX 0.5.2 — TIẾNG ĐỘNG (đồ nghề TUỲ CHỌN): tạo tiếng động riêng cho 1 video bằng khoá ElevenLabs của bạn → máy dựng trộn vào tiếng (−16 LUFS).
#   Claude viết kenh/<kênh>/video/<video>/tieng-dong.json (mỗi tiếng: tên · lời tả tiếng Anh · độ dài · chỗ đặt · mức so với giọng):
#     {"tieng": [{"ten": "go-cua", "ta": "A single firm knock on an old wooden door", "dai": 1, "cau": 4, "neo": "gõ cửa", "muc": -18}]}
#     chỗ đặt: "cau" (số câu) + "neo" (chữ có trong lời câu đó; không ghi = đầu câu) · hoặc "giay" (giây trên trục video)
#     "muc": dB so với giọng, mặc định −18 (−30 rất nhỏ … −6 to) · "dai": 0,5-30 giây, mặc định 2
#   python may/tieng_dong.py tao <kênh> <video> [--uoc] [--tran N]   tạo các tiếng chưa có (--uoc: chỉ báo credit, không tạo)
#   python may/tieng_dong.py xem <kênh> <video>                      tiếng nào đã có · credit video đã dùng / trần
#   Sau khi tạo: dựng như thường (dung.py dung / khuon.py dung) — máy tự trộn tiếng động vào bản tiếng, đúng chỗ, đúng mức.
# An toàn tiền (như máy giọng):
#   · KHO THEO BĂM (lời tả + độ dài + cài đặt): sửa / thêm 1 tiếng chỉ tạo đúng tiếng đó, dựng lại không tạo lại (0 credit).
#   · TRẦN MỖI VIDEO: hồ sơ kênh "dung" → "tran_credit_tieng_dong" (mặc định 4.000; team RX đo 1 video ~2.000-3.000) — sắp vượt thì DỪNG
#     trước khi gọi, in số đã dùng / trần; hỏi thành viên rồi chạy lại với --tran N. Sổ credit: 02-tieng-dong/so-credit.jsonl.
#   · Khoá đọc từ khoa.json (hoặc .env) trên máy của thành viên — không in, không gửi đi đâu ngoài ElevenLabs.
# Nhà cung cấp: ElevenLabs (sound-generation, khoá của thành viên). GenMax trước theo luật RX — nhưng GenMax CHƯA tạo được tiếng động
#   (kiểm 15/10 + 03/11/2026: tài liệu API chỉ có giọng · nghe chữ · hội thoại · đổi giọng · lồng tiếng; đường kiểu sound-generation không có).
#   GenMax thêm phần này thì đổi ở đây, không đổi chỗ khác.
# Giá đo (team RX 10-11/2026, 115 tiếng): 11 credit ElevenLabs / giây tiếng khi đặt độ dài → 1 tiếng 2 giây = 22 credit.
# Mã thoát: 0 xong · 2 dừng có lý do (thiếu khoá · chạm trần · thiếu credit · lời tả hỏng) · 1 lỗi máy.
import json, math, os, re, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dung_chung as C   # noqa: E402

ELEVEN = (os.environ.get('HOP_RX_ELEVENLABS_BASE') or 'https://api.elevenlabs.io').rstrip('/')
MODEL = 'eleven_text_to_sound_v2'
BAM_LOI = 0.45                # prompt_influence — bám lời tả vừa phải (team RX dùng 0,45)
CREDIT_GIAY = 11              # credit / giây (đo)
DAI_MAC = 2.0
MUC_MAC = -18.0               # dB so với giọng (team RX: tiếng lẻ −10 rồi hạ chung 8 dB, anh duyệt 21/10)
TRAN_MAC = 4000
TEN_TEP = 'tieng-dong.json'
THU = '02-tieng-dong'


class TuChoi(RuntimeError):
    """ElevenLabs từ chối hẳn — chắc chắn chưa trừ tiền"""


class ChuaRo(RuntimeError):
    """lỗi giữa chừng — có thể đã trừ tiền tiếng này"""


class DungHan(RuntimeError):
    """khoá sai / hết credit — dừng cả lượt (các tiếng sau cũng sẽ hỏng)"""


def _che(s, k=None):
    """không bao giờ để khoá lọt ra chữ in / sổ"""
    s = str(s or '')
    if k: s = s.replace(k, '…')
    return re.sub(r'(sk|xi|gm)[-_][A-Za-z0-9_-]{10,}|\b[0-9a-f]{32}\b', '…', s)


def _goi(method, url, k, body=None, timeout=120):
    data = json.dumps(body, ensure_ascii=False).encode('utf-8') if body is not None else None
    h = {'xi-api-key': k, 'User-Agent': C.UA, 'Content-Type': 'application/json'}
    req = urllib.request.Request(url, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(), {x.lower(): y for x, y in r.headers.items()}
    except urllib.error.HTTPError as e:
        try: raw = e.read()
        except Exception: raw = b''
        return e.code, raw, {}
    except (urllib.error.URLError, TimeoutError, OSError, ValueError) as e:
        return 0, str(e).encode('utf-8', 'replace'), {}


def _ly_do(raw):
    """→ (mã trạng thái ElevenLabs, lời) từ thân lỗi {"detail": {"status": …, "message": …}}"""
    try:
        d = json.loads(raw).get('detail')
        if isinstance(d, dict): return str(d.get('status') or ''), str(d.get('message') or '')
        return '', str(d or '')
    except (ValueError, TypeError, AttributeError): return '', (raw or b'')[:200].decode('utf-8', 'replace')


def goi_tai_khoan(k):
    """→ (credit còn, tên gói) — khoá sai → DungHan (chưa trừ đồng nào)"""
    c, raw, _ = _goi('GET', ELEVEN + '/v1/user/subscription', k, timeout=20)
    if c in (401, 403):
        st, ms = _ly_do(raw)
        if 'permission' in (st + ms).lower():
            raise DungHan('khoá ElevenLabs thiếu quyền đọc tài khoản — tạo khoá mới có quyền "User: Read" + "Sound Effects"')
        raise DungHan('khoá ElevenLabs không đúng hoặc đã hết hạn')
    if c != 200: return None, None
    try:
        j = json.loads(raw)
        return int(j['character_limit']) - int(j['character_count']), str(j.get('tier') or '')
    except (ValueError, TypeError, KeyError): return None, None


def tao_mot(k, ta, dai, ra):
    """1 tiếng → tệp ra. → credit đã trừ (đọc từ ElevenLabs, không có thì ước)"""
    body = {'text': ta, 'duration_seconds': dai, 'prompt_influence': BAM_LOI, 'model_id': MODEL}
    for i in range(3):
        c, raw, hd = _goi('POST', ELEVEN + '/v1/sound-generation?output_format=mp3_44100_128', k, body, timeout=120)
        if c == 200 and raw and len(raw) > 500 and not raw.lstrip()[:1] in (b'{', b'['):
            with open(ra + '.tai', 'wb') as f: f.write(raw)
            os.replace(ra + '.tai', ra)
            for x in ('character-cost', 'x-character-cost', 'x-credits-used'):
                try: return int(float(hd[x]))
                except (KeyError, ValueError, TypeError): pass
            return uoc_mot(dai)
        st, ms = _ly_do(raw)
        t = (st + ' ' + ms).lower()
        if c in (401, 402) or 'quota' in t or 'credit' in t:
            if 'quota' in t or 'credit' in t or c == 402: raise DungHan('tài khoản ElevenLabs hết credit (chưa trừ đồng nào cho tiếng này)')
            if 'permission' in t: raise DungHan('khoá ElevenLabs thiếu quyền "Sound Effects" (chưa trừ đồng nào) — tạo khoá mới có quyền này')
            raise DungHan('khoá ElevenLabs không đúng hoặc đã hết hạn (chưa trừ đồng nào)')
        if c in (400, 422): raise TuChoi('ElevenLabs không nhận lời tả này (chưa trừ tiền): ' + _che(ms or st, k)[:160])
        if c == 429 or (c == 0 and not re.search(r'timed out|timeout', t)):   # quá đông / chưa nối được → chưa tới ElevenLabs
            time.sleep(3 * (i + 1)); continue
        raise ChuaRo(f'ElevenLabs lỗi giữa chừng (mã {c}) — có thể đã trừ tiền tiếng này; máy không tự tạo lại')
    raise TuChoi('ElevenLabs đang quá đông / không tới được — chưa trừ tiền, thử lại sau ít phút')


# ═════════════ DANH SÁCH + KHO ═════════════
def uoc_mot(dai):
    return int(math.ceil(CREDIT_GIAY * float(dai) - 1e-9))


def duong(kenh, video):
    D = C.thu_muc_video(kenh, video)
    return {'ds': os.path.join(D, TEN_TEP), 'thu': os.path.join(D, THU), 'kho': os.path.join(D, THU, 'kho'),
            'so': os.path.join(D, THU, 'so-credit.jsonl'), 'kj': os.path.join(D, THU, 'kho.json')}


def _so(x, ten, mac):
    if x is None or x == '': return mac
    try: return float(str(x).replace(',', '.'))
    except ValueError: raise ValueError(f'"{ten}" phải là số')


def doc_ds(kenh, video):
    """tieng-dong.json → ([tiếng đã chuẩn], [lỗi]). Không có tệp → ([], [])"""
    P = duong(kenh, video)
    if not os.path.isfile(P['ds']): return [], []
    j = C.doc(P['ds'])
    if not isinstance(j, dict) or not isinstance(j.get('tieng'), list): return [], [f'{TEN_TEP} hỏng — cần dạng {{"tieng": [ … ]}}']
    ra, loi, ten_da = [], [], set()
    for i, x in enumerate(j['tieng']):
        so = i + 1
        if not isinstance(x, dict): loi.append(f'tiếng {so}: phải là 1 khối {{…}}'); continue
        ta = ' '.join(str(x.get('ta') or '').split())
        ten = re.sub(r'[^a-z0-9-]+', '-', C.bo_dau(str(x.get('ten') or f'tieng-{so}'))).strip('-')[:40] or f'tieng-{so}'
        if ten in ten_da: ten = f'{ten}-{so}'
        ten_da.add(ten)
        if len(ta) < 4: loi.append(f'tiếng {so} ({ten}): thiếu "ta" (lời tả tiếng Anh, vd "A single knock on a wooden door")'); continue
        try:
            dai = _so(x.get('dai'), 'dai', DAI_MAC); muc = _so(x.get('muc'), 'muc', MUC_MAC)
            giay = _so(x.get('giay'), 'giay', None)
        except ValueError as e: loi.append(f'tiếng {so} ({ten}): {e}'); continue
        if not 0.5 <= dai <= 30: loi.append(f'tiếng {so} ({ten}): "dai" từ 0,5 đến 30 giây'); continue
        if not -40 <= muc <= 0: loi.append(f'tiếng {so} ({ten}): "muc" từ −40 đến 0 dB (so với giọng)'); continue
        dai = round(dai, 1)
        ra.append({'so': so, 'ten': ten, 'ta': ta, 'dai': dai, 'muc': muc, 'cau': x.get('cau'), 'neo': x.get('neo'), 'giay': giay,
                   'bam': C.bam('td1', ta, dai, MODEL, BAM_LOI)})
    return ra, loi


def kho(kenh, video):
    return C.doc(duong(kenh, video)['kj'], {}) or {}


def co_tep(kenh, video, bam):
    o = kho(kenh, video).get(bam) or {}
    p = os.path.join(duong(kenh, video)['kho'], bam + '.mp3')
    return p if o and os.path.isfile(p) else None


def da_dung(kenh, video):
    tong = 0
    try:
        with open(duong(kenh, video)['so'], encoding='utf-8') as f:
            for l in f:
                try: tong += int(json.loads(l).get('credit') or 0)
                except (ValueError, TypeError): pass
    except OSError: pass
    return tong


def tran(kenh):
    try: return int(float((C.cai_dat_dung(kenh) or {}).get('tran_credit_tieng_dong') or TRAN_MAC))
    except (ValueError, TypeError, SystemExit): return TRAN_MAC


def _lien_ten(P, ds, kj):
    """bản nghe cho thành viên: 02-tieng-dong/<tên>.mp3 (liên kết tới kho)"""
    for x in ds:
        p = os.path.join(P['kho'], x['bam'] + '.mp3')
        if x['bam'] not in kj or not os.path.isfile(p): continue
        d = os.path.join(P['thu'], x['ten'] + '.mp3')
        try:
            if os.path.isfile(d):
                if os.path.samefile(d, p): continue
                os.remove(d)
            try: os.link(p, d)
            except OSError:
                import shutil; shutil.copyfile(p, d)
        except OSError: pass


def _khoa_thu_muc(P):
    import dung_giong as GI   # noqa: E402 — dùng chung cách kiểm tiến trình còn sống
    p = os.path.join(P['thu'], '.dang-tao')
    for _ in range(2):
        try:
            fd = os.open(p, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            with os.fdopen(fd, 'w', encoding='utf-8') as f: json.dump({'pid': os.getpid(), 'luc': time.time()}, f)
            return p
        except FileExistsError:
            x = C.doc(p, {}) or {}
            if GI._con_song(x.get('pid')) and time.time() - float(x.get('luc') or 0) < 3600:
                raise SystemExit('ĐANG TẠO TIẾNG ĐỘNG Ở LẦN CHẠY KHÁC — lần này chưa tạo gì (0 credit). Chờ lần kia xong rồi chạy lại.')
            try: os.remove(p)
            except OSError: pass
    raise SystemExit('không lấy được khoá thư mục tiếng động — thử lại sau ít giây')


def bao_thieu_khoa():
    return ('CHƯA CÓ KHOÁ ELEVENLABS — tiếng động cần khoá ElevenLabs của bạn (GenMax chưa có phần tạo tiếng động). Chưa tạo gì, 0 credit. '
            'Cách thêm: tạo khoá ở elevenlabs.io (Developers → API Keys, bật quyền "Sound Effects" + "User: Read") → '
            'python may/dung.py khoa elevenlabs --mo (mở 1 tệp trên máy để bạn dán khoá, lưu, đóng — khoá không đi qua ô chat) → '
            'python may/dung.py khoa elevenlabs --tu-tep. Rồi chạy lại.')


# ═════════════ TẠO ═════════════
def tao(kenh, video, chi_uoc=False, tran_lan=None, in_ra=print):
    P = duong(kenh, video)
    if not os.path.isdir(C.thu_muc_video(kenh, video)): raise SystemExit(f'không có video "{video}" trong kenh/{kenh}/video/')
    ds, loi = doc_ds(kenh, video)
    if loi:
        in_ra('PHẢI SỬA tieng-dong.json (chưa tạo gì):'); [in_ra('  ' + l) for l in loi[:12]]; return 2
    if not ds:
        in_ra(f'Video này chưa có tiếng động nào — viết kenh/{kenh}/video/{video}/{TEN_TEP} trước (mẫu ở đầu tệp may/tieng_dong.py).'); return 2
    kj = kho(kenh, video)
    can = {}
    for x in ds:
        if not co_tep(kenh, video, x['bam']): can.setdefault(x['bam'], x)
    can = list(can.values())
    uoc = sum(uoc_mot(x['dai']) for x in can)
    dung = da_dung(kenh, video)
    T = int(tran_lan or tran(kenh))
    dong_tran = f'video này đã dùng {dung} / trần {T} credit tiếng động'
    if chi_uoc or not can:
        os.makedirs(P['thu'], exist_ok=True); _lien_ten(P, ds, kj)
        in_ra(f'TIẾNG ĐỘNG: {len(ds)} tiếng · {len(ds) - len(can)} đã có (0 credit) · cần tạo {len(can)} · ước ~{uoc} credit ElevenLabs · {dong_tran}'
              + ('' if dung + uoc <= T else f' — VƯỢT TRẦN: hỏi thành viên rồi chạy lại với --tran {dung + uoc + 100}'))
        if can and not C.khoa('elevenlabs'):   # đi vòng 03/11: thành viên gật tiền xong mới biết thiếu khoá → nói luôn ở bước ước
            in_ra('  Máy này CHƯA CÓ KHOÁ ELEVENLABS — nói cùng lúc với số ước: cần thêm khoá trước khi tạo (python may/dung.py khoa elevenlabs --mo).')
        _nhip(kenh, video, ds, in_ra)
        return 0
    if dung + uoc > T:
        in_ra(f'DỪNG TRƯỚC KHI TẠO: {dong_tran}; lần này cần ~{uoc} → {dung + uoc} > trần {T}. Chưa trừ đồng nào. '
              f'Hỏi thành viên: nâng trần cho video này (chạy lại với --tran {dung + uoc + 100}) hoặc bớt tiếng.')
        return 2
    k = C.khoa('elevenlabs')
    if not k:
        in_ra(bao_thieu_khoa()); return 2
    os.makedirs(P['kho'], exist_ok=True)
    khoa_tep = _khoa_thu_muc(P)
    try:
        try: con, goi = goi_tai_khoan(k)
        except DungHan as e:
            in_ra(f'KHOÁ ELEVENLABS KHÔNG DÙNG ĐƯỢC: {_che(e, k)}. Chưa tạo gì — chưa trừ đồng nào. Lưu lại khoá: python may/dung.py khoa elevenlabs --mo'); return 2
        if con is not None and uoc > con:
            in_ra(f'KHÔNG ĐỦ CREDIT: cần ~{uoc}, tài khoản ElevenLabs còn {con}. Chưa trừ đồng nào — nạp thêm / nâng gói rồi chạy lại.'); return 2
        mien_phi = goi.lower().startswith('free') if goi else False
        in_ra(f'Tạo {len(can)} tiếng động · ~{uoc} credit · tài khoản còn {con if con is not None else "?"} …')
        if mien_phi:   # 0.9.3: gói Free vẫn tạo được (thành viên báo 11/11: Hộp cũ dừng trước khi tạo) — chỉ nhắc 1 câu, không chặn
            in_ra('  Nhắc 1 câu (không chặn): theo trang trợ giúp ElevenLabs, gói Free không có giấy phép thương mại và phải ghi "elevenlabs.io" khi đăng '
                  '(máy tự thêm vào mô tả trong 05-dang-len.md) → kênh bật kiếm tiền thì nên nâng gói trả phí.')
        tong = 0; moi = 0; loi_ = []
        for x in can:
            if dung + tong + uoc_mot(x['dai']) > T:
                loi_.append((x, f'dừng — tạo tiếp sẽ vượt trần {T} credit (đã dùng {dung + tong})')); break
            tep = os.path.join(P['kho'], x['bam'] + '.mp3')
            try:
                cr = tao_mot(k, x['ta'], x['dai'], tep)
            except DungHan as e:
                loi_.append((x, _che(e, k))); break
            except (TuChoi, ChuaRo) as e:
                loi_.append((x, _che(e, k))); continue
            tong += cr; moi += 1
            luc = time.strftime('%Y-%m-%dT%H:%M:%S')
            kj = kho(kenh, video)
            kj[x['bam']] = {'ten': x['ten'], 'ta': x['ta'], 'dai': x['dai'], 'credit': cr, 'goi': goi or None, 'thuong_mai': not mien_phi, 'luc': luc}
            C.ghi(P['kj'], kj)
            with open(P['so'], 'a', encoding='utf-8') as f:
                f.write(json.dumps({'luc': luc, 'ten': x['ten'], 'bam': x['bam'], 'credit': cr, 'dai': x['dai'], 'nha': 'elevenlabs'}, ensure_ascii=False) + '\n')
        _lien_ten(P, ds, kho(kenh, video))
        C.nhat_ky(kenh, video, f'tiếng động: {moi} tạo mới · {tong} credit · video đã dùng {dung + tong}')
        in_ra(f'TIẾNG ĐỘNG: tạo mới {moi} · dùng lại {len(ds) - len(can)} (0 credit) · {tong} credit lần này · video đã dùng {dung + tong} / trần {T}'
              + f' · nghe thử: kenh/{kenh}/video/{video}/{THU}/<tên>.mp3')
        for x, e in loi_: in_ra(f'  ✗ {x["ten"]}: {e}')
        _nhip(kenh, video, ds, in_ra)
        if loi_: return 2
        in_ra('  Dựng lại video như thường — máy tự trộn tiếng động vào bản tiếng (đúng chỗ neo, đúng mức so với giọng, cả bài −16 LUFS).')
        return 0
    finally:
        try:
            if (C.doc(khoa_tep, {}) or {}).get('pid') == os.getpid(): os.remove(khoa_tep)
        except OSError: pass


def _nhip(kenh, video, ds, in_ra):
    """luật nghề: ít (≤ ~12 / phút) — chỉ nhắc, không chặn"""
    try:
        import dung_giong as GI   # noqa: E402
        _c, _cd, gj, dsg = GI.ke_hoach(kenh, video)
        giay = sum(max(0.0, ((gj.get('kho') or {}).get(x['khoa']) or {}).get('dai') or 0) for x in dsg)
    except (SystemExit, Exception): giay = 0
    if giay > 20 and len(ds) > max(3, 12 * giay / 60):
        in_ra(f'  nên xem: {len(ds)} tiếng động cho ~{giay / 60:.1f} phút lời — luật nghề: ít (≤ ~12 / phút), đúng chất, chỉ khi trên hình có vật phát ra tiếng.')


def xem(kenh, video, in_ra=print):
    ds, loi = doc_ds(kenh, video)
    for l in loi: in_ra('  PHẢI SỬA: ' + l)
    for x in ds:
        cho = f'câu {x["cau"]}' + (f' "{x["neo"]}"' if x.get('neo') else '') if x.get('cau') is not None else (f'giây {x["giay"]}' if x.get('giay') is not None else 'chưa đặt chỗ')
        in_ra(f'  {"✓" if co_tep(kenh, video, x["bam"]) else "·"} {x["ten"]} · {x["dai"]} giây · {cho} · {x["muc"]:+.0f} dB · {x["ta"][:60]}')
    in_ra(f'Video đã dùng {da_dung(kenh, video)} / trần {tran(kenh)} credit tiếng động.')
    return 0


# ═════════════ ĐẶT VÀO BẢN TRỘN (máy dựng gọi) ═════════════
def _tim_cum(chu, cum):
    muc = C.chu_tron(cum).split()
    if not muc: return None
    for bien in (lambda s: s, C.bo_dau):
        tron = [bien(C.chu_tron(w[0])) for w in chu]; m = [bien(x) for x in muc]
        for i in range(len(tron) - len(m) + 1):
            if tron[i:i + len(m)] == m: return i
    return None


def dat_cho(kenh, video, cau, T):
    """→ ([{ten, tep, t, muc}], [lỗi], [nên xem]). cau = [{so, tu (giây đầu nói), chu: [[chữ, a, b]…]}]. Không có tệp danh sách → rỗng."""
    ds, loi = doc_ds(kenh, video)
    ra, nen = [], []
    thieu = []
    for x in ds:
        t = None
        if x.get('giay') is not None: t = float(x['giay'])
        elif x.get('cau') is not None:
            try: n = int(x['cau'])
            except (TypeError, ValueError): loi.append(f'tiếng {x["ten"]}: "cau" phải là số câu'); continue
            if not 1 <= n <= len(cau): loi.append(f'tiếng {x["ten"]}: câu {n} không có (bài có {len(cau)} câu)'); continue
            c = cau[n - 1]
            if x.get('neo'):
                j = _tim_cum(c['chu'], str(x['neo']))
                if j is None: loi.append(f'tiếng {x["ten"]}: neo "{x["neo"]}" không có trong câu {n} ("{str(c.get("loi") or "")[:60]}")'); continue
                t = float(c['chu'][j][1])
            else: t = float(c['tu'])
        else: loi.append(f'tiếng {x["ten"]}: chưa có chỗ đặt — ghi "cau" (+ "neo") hoặc "giay"'); continue
        if not 0 <= t < T: loi.append(f'tiếng {x["ten"]}: giây {t:.1f} nằm ngoài video ({T:.1f} giây)'); continue
        p = co_tep(kenh, video, x['bam'])
        if not p: thieu.append(x); continue
        ra.append({'ten': x['ten'], 'tep': p, 't': round(t, 3), 'muc': x['muc'], 'bam': x['bam']})
    if thieu:
        loi.append(f'{len(thieu)} tiếng động chưa tạo ({", ".join(x["ten"] for x in thieu[:6])}) — chạy python may/tieng_dong.py tao {kenh} {video} '
                   f'(ước ~{sum(uoc_mot(x["dai"]) for x in thieu)} credit) hoặc bỏ các dòng đó khỏi {TEN_TEP}')
    if T > 20 and len(ra) > max(3, 12 * T / 60 * 1.25):
        nen.append(f'{len(ra)} tiếng động / {T / 60:.1f} phút — luật nghề: ít (≤ ~12 / phút), đúng chất, chỉ khi trên hình có vật phát ra tiếng')
    return ra, loi, nen


def do_to(p):
    """độ to (LUFS) 1 tiếng ngắn — đệm lặng cho đủ khối đo; đo hỏng → −20"""
    r = C.chay([C.ff(), '-hide_banner', '-nostats', '-i', p, '-af', 'apad=pad_dur=1,loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
               bao_loi='đo tiếng động lỗi')
    m = re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S)
    try: v = float(json.loads(m.group(0))['input_i']) if m else -20.0
    except (ValueError, KeyError, TypeError): v = -20.0
    return v if -70 < v < 0 else -20.0


def do_to_kho(kenh, video, bam, p):
    """độ to tiếng trong kho — đo 1 lần, nhớ trong kho.json"""
    kj = kho(kenh, video); o = kj.get(bam) or {}
    if isinstance(o.get('lufs'), (int, float)): return float(o['lufs'])
    v = do_to(p)
    if bam in kj: kj[bam]['lufs'] = v; C.ghi(duong(kenh, video)['kj'], kj)
    return v


def main(av):
    C.utf8()
    if len(av) < 4 or av[1] not in ('tao', 'xem'):
        print(open(__file__, encoding='utf-8').read().split('import json')[0]); return 1
    k, v = av[2], av[3]
    if not os.path.isdir(C.thu_muc_video(k, v)): raise SystemExit(f'không có video "{v}" trong kenh/{k}/video/')
    if av[1] == 'xem': return xem(k, v)
    tr = None
    if '--tran' in av:
        try: tr = int(av[av.index('--tran') + 1])
        except (IndexError, ValueError): raise SystemExit('--tran cần 1 số (credit)')
    return tao(k, v, chi_uoc='--uoc' in av, tran_lan=tr)


if __name__ == '__main__':
    try: sys.exit(main(sys.argv))
    except SystemExit: raise
    except Exception as e:   # noqa: BLE001
        print('LỖI MÁY TIẾNG ĐỘNG: ' + _che(e, C.khoa('elevenlabs'))[:400]); sys.exit(1)
