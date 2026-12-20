// bài thử nền v1.5 (vo/nen.js): Hoàng Sa CÂN với Trường Sa ở mọi cỡ bản đồ + máy soát "đủ và cân" + ghim kinh / vĩ + phố Việt xưa.
// Nạp SAU shots-v14.js (dùng chung camThu, QS, V2, KIEM, LOI).
// N29 viet-nam đầy khung (tầng 'day' 12 + 12 đảo), máy đẩy, ghim Sài Gòn bằng kinh / vĩ + tàu ẩn khi tới (duong.an) · N30 viet-nam ty 0,5 (tầng 'gom' 8 + 8), máy lùi 0,86
// N31 viet-nam ty 1,8 phóng vào Biển Đông, dời tâm · N32 the-gioi cỡ thường (tầng 'nho' 4 + 4, nhãn bật) · N33 the-gioi ty 2,2 dời tâm (tầng 'gom'), máy lùi
// N34 phố Việt xưa ngày + người · N35 phố Việt xưa chiều (v=2: đêm) · N36 phố Việt xưa đêm, lật · N37 phòng giám đốc xưa, cửa sổ phố Việt · N38 văn phòng đêm, cửa sổ phố Việt đêm. Mỗi cảnh 1,5 s.
// Thử MÁY SOÁT (soat_mep.py --trang "index.html?loi=…"): &loi=nhan (N29 bỏ nhãn Hoàng Sa → TRƯỢT lệch nhãn) · &loi=lech (N30 vùng tự thêm chỉ 4 đảo Hoàng Sa → TRƯỢT lệch số đảo)
//   · &loi=dao (N32 vùng tự thêm KHÔNG có quanDao, đảo tự vẽ trong `dao`: Hoàng Sa 2, Trường Sa 10 → TRƯỢT lệch, máy đếm từ `dao`) · &loi=ghim (N29 ghim viết lồng → CẢNH BÁO cú pháp, không TRƯỢT)
//   · &loi=tat (v1.4: N23 / N25 tắt đảo → TRƯỢT thiếu). Mô phỏng bản v1.4: soat_mep.py --mo-phong v14 (N30 TRƯỢT lệch: Hoàng Sa gom 3 chấm + nhãn 16 / 26; đầy khung v1.4 là 8 / 12 đảo, chưa dưới 1/2 nên không TRƯỢT).

if (LOI === 'lech') BAN_DO_VUNG['thu-lech'] = Object.assign({}, BAN_DO_VUNG['viet-nam'], { quanDao: { thuoc: ['viet-nam'], nhan: true, hs: BD_HS.slice(0, 4) } });
if (LOI === 'dao') BAN_DO_VUNG['thu-dao'] = Object.assign({}, BAN_DO_VUNG['viet-nam'], { quanDao: undefined,
  dao: [...BAN_DO_VUNG['viet-nam'].dao, [111.6, 16.5, 0.2, 0.15, 'viet-nam'], [112.3, 16.9, 0.2, 0.15, 'viet-nam'], ...BD_TS.slice(0, 10).map(d => [d[0], d[1], 0.18, 0.13, 'viet-nam'])] });

const N29 = { t0: 42.0, t1: 43.5, draw(t) {
  camThu(() => CAM.ease(t, [[0, 1.0, 640, 360], [0.3, 1.0, 640, 360], [1.4, 1.3, 700, 400]]));
  banDo(t, { vung: 'viet-nam', nhanDao: LOI === 'nhan' ? { hs: false } : undefined,
    ghim: LOI === 'ghim' ? [[[106.7, 10.78], 0.9]] : [[106.7, 10.78, 0.9], ['ha-noi', 0.2]],
    duong: { kieu: 'tau', diem: ['hai-phong', [108.4, 18.6], [109.6, 13.5], [107.6, 10.2], [106.7, 10.78]], tu: 0.1, den: 0.85, co: 0.22, an: true } });
} };
const N30 = { t0: 43.5, t1: 45.0, draw(t) {
  camThu(() => CAM.ease(t, [[0, 1.0, 640, 360], [1.4, 0.86, 640, 360]]));
  banDo(t, { vung: LOI === 'lech' ? 'thu-lech' : 'viet-nam', ty: 0.5, tenNuoc: ['viet-nam', 'bien-dong'], ghim: [['ha-noi', 0.3], ['tp-hcm', 0.6]] });
} };
const N31 = { t0: 45.0, t1: 46.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.02, 640, 360));
  banDo(t, { vung: 'viet-nam', ty: 1.8, tam: [112.6, 12.6], lap: false, ghim: [['da-nang', 0.3]] });
} };
const N32 = { t0: 46.5, t1: 48.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  if (LOI === 'dao') return banDo(t, { vung: 'thu-dao' });
  banDo(t, { vung: 'the-gioi', noiBat: ['viet-nam'], nhanDao: true, ghim: [['ha-noi', 0.2], ['tokyo', 0.5]] });
} };
const N33 = { t0: 48.0, t1: 49.5, draw(t) {
  camThu(() => CAM.ease(t, [[0, 1.1, 640, 360], [1.4, 0.9, 640, 360]]));
  banDo(t, { vung: 'the-gioi', tam: [110, 12], ty: 2.2, noiBat: ['viet-nam'], nhanDao: true, ghim: [['singapore', 0.3]] });
} };
// N34 — phố Việt xưa ngày: dãy nhà phố thời Pháp, biển hàng, người đội nón lá + người mặc áo the
const N34 = { t0: 49.5, t1: 51.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 380));
  const n = nenPhoVietXua(t, { bienHieu: ['TẠP HÓA', 'VẢI', '', 'THUỐC', 'GẠO'] });
  drawChar(P(F1, { x: lerp(420, 470, t / 1.5), y: n.he + 150, s: 0.5, walk: t, facing: 1, look: 0.3, outfit: 'aoThe', mu: 'khanXep' }));
  drawChar(P(F2, { x: 860, y: n.he + 120, s: 0.46, facing: -1, look: 0.4, mu: 'nonLa', cloth: CLOTH.white, mouth: 'line' }));
} };
// N35 — phố Việt xưa chiều (v=2: đêm), dãy nhà khác (hat), không cây mép trái
const N35 = { t0: 51.0, t1: 52.5, vig: 0.2, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenPhoVietXua(t, { gio: V2 ? 'dem' : 'chieu', hat: 19, chan: 480, bienHieu: ['', 'CẦM ĐỒ', 'TRÀ'], cay: [[1380, 740, 1.6]] });
  drawChar(P(GUEST, { x: n.cua[1] ? n.cua[1][0] : 640, y: n.he + 110, s: 0.44, facing: 1, look: 0.5, mouth: 'line' }));
} };
// N36 — phố Việt xưa đêm, lật: cửa hàng sáng đèn vàng, đèn gang, trăng
const N36 = { t0: 52.5, t1: 54.0, vig: 0.3, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  nenPhoVietXua(t, { gio: 'dem', hat: 23, lat: true, bienHieu: ['', 'HIỆU MAY', ''] });
} };
// N37 — phòng giám đốc xưa, cửa sổ nhìn ra phố Việt (không tháp chuông)
const N37 = { t0: 54.0, t1: 55.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenPhongGiamDoc(t, { thoi: 'xua', cuaSo: { ngoai: 'pho-viet-xua', cot: 4, hang: 3 } });
  drawChar(P(BOSS, { x: n.ghe[0] + 90, y: n.ghe[1] + 170, s: 1.1, legs: false, outfit: 'aoThe', look: 0.3, mouth: 'line' }));
  banCheo({ mau: 'nau' });
} };
// N38 — văn phòng đêm xưa, cửa sổ phố Việt đêm (đèn vàng)
const N38 = { t0: 55.5, t1: 57.0, vig: 0.3, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.012, 640, 360));
  const n = nenVanPhongDem(t, { thoi: 'xua', cuaSo: [780, 70, 400, 300], ngoai: 'pho-viet-xua', vung: [500, 330, 420, 300] });
  drawChar(P(EXEC, { x: n.ghe[0], y: n.ghe[1] + 165, s: 1.05, legs: false, outfit: 'aoThe', look: 0.2, mouth: 'line' }));
  banDem(t, { coc: false });
} };
