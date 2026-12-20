// bài thử nền chung (vo/nen.js). Mỗi cảnh: 1 nền + 1–2 người + đồ tiền cảnh. Không chữ riêng đề.
// ?z=0.8 / ?z=1.3 ép máy quay về độ phóng đó (thử hở mép); &cx= &cy= dời tâm. &v=2 đổi biến thể (cảnh lập chiều, lật bố cục)
const QS = new URLSearchParams(location.search), ZT = +(QS.get('z') || 0), CXT = +(QS.get('cx') || 640), CYT = +(QS.get('cy') || 360), V2 = QS.get('v') === '2';
const KIEM = QS.get('kiem') === '1';   // &kiem=1: phủ hồng tím cả khung trước khi vẽ, tắt hậu kỳ → còn điểm hồng tím = nền hở mép
const camThu = (fn) => { if (KIEM) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ff00ff'; ctx.fillRect(0, 0, W, H); ctx.restore(); } if (ZT) camera(ZT, CXT, CYT); else fn(); };

// N1 — cảnh lập ngày (nenCanhLap) + 1 người đi trên lối đất
const N1 = { t0: 0, t1: 1.5, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 370));
  const n = V2
    ? nenCanhLap(t, { gio: 'chieu', nha: [{ kieu: 'vanPhong', x: 120, w: 820, h: 190 }], loi: 'bai', xeChay: { y: 640, x0: 200, x1: 320 }, dai: 1.5, cay: [[60, 520, 1.0, 'tron'], [1180, 500, 1.1, 'tron'], [-60, 760, 1.2, 'tron']], lat: true })
    : nenCanhLap(t, { hat: 3, nha: [{ kieu: 'cuaHang', x: 520, w: 480, h: 230, ben: -1, cuaSo: 4 }], cay: [[150, 600, 1.15, 'to'], [1190, 560, 0.95, 'to'], [420, 470, 0.7, 'tron']] });
  drawChar(P(GUEST, { x: lerp(n.cua[0] - 120, n.cua[0] - 60, t / 1.5), y: n.cua[1] + 150, s: 0.32, walk: t, facing: 1, look: 0.3 }));
} };

// mũ quả dưa gắn qua hook after (khung toạ độ người: tâm đầu (0, NV_HY), bán kính NV_R) — mẫu trong vo/HAM.md
const muQuaDua = (col = '#3a3b3e') => (alw) => { const r = NV_R, y = NV_HY;
  shp(c => c.ellipse(0, y - r * 0.55, r * 1.3, r * 0.2, 0, 0, 7), col, 4.7);
  shp(c => { c.moveTo(-r * 0.78, y - r * 0.6); c.bezierCurveTo(-r * 0.8, y - r * 1.5, r * 0.8, y - r * 1.5, r * 0.78, y - r * 0.6); c.closePath(); }, col, 4.7); };
// N2 — mặt tiền gạch (nenMatTienGach) + 2 người cắt ngang gối
const N2 = { t0: 1.5, t1: 3.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.01, 640, 360));
  const n = nenMatTienGach({ cuaVom: { x: 260 }, cuaSo: [[560, 40], [860, 30], [1160, 24]], chau: [60, null, 0.9], bienCua: { chu: '' } });
  drawChar(P(F2, { x: 620, y: 860, s: 1.3, facing: 1, look: 0.6, mouth: 'line', after: muQuaDua(), arms: [{ from: SH_L, a: 104, L: 200, b: -0.2 }, { from: SH_R, a: 82, L: 200, b: 0.16 }] }));
  drawChar(P(F1, { x: 1020, y: 870, s: 1.34, facing: -1, look: 0.6, mouth: 'smile', arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: 80, L: 196, b: 0.2 }] }));
} };

// N3 — phòng giám đốc (nenPhongGiamDoc) + ông trùm ngồi + bàn chéo tiền cảnh
const N3 = { t0: 3.0, t1: 4.5, draw(t) {
  camThu(() => CAM.ease(t, [[0, 1, 640, 360], [0.8, 1, 640, 360], [1.0, 1.1, 700, 330]]));
  const n = nenPhongGiamDoc(t, V2 ? { lat: true, cuaSo: { ngoai: 'pho' }, dongHo: [1000, 120, 46], tranh: false } : { cuaSo: { ngoai: 'pho' }, dongHo: [1180, 110, 44] });
  drawChar(P(BOSS, { x: n.ghe[0] + (V2 ? -90 : 90), y: n.ghe[1] + 170, s: 1.1, legs: false, facing: V2 ? -1 : 1, look: 0.35, mouth: 'smirk', brows: 'sly',
    arms: [{ from: SH_L, to: [-100, -200], b: 0.2, front: true }, { from: SH_R, to: [100, -200], b: -0.2, front: true }] }));
  const b = banCheo({ lat: V2 });
  const [lx, ly] = b.diem(0.16, 0.62); at(lx, ly, -0.06, 1, () => { poly([[-62, 0], [62, 0], [44, -96], [-44, -96]], '#e7e0c4', 3); for (let i = 0; i < 6; i++) ell(-34 + i * 14, -96, 4, 6, null, 2); });
  const [nx, ny] = b.diem(0.6, 0.28); at(nx, ny, -0.03, 1, () => poly([[-90, 0], [90, 0], [80, -40], [-80, -40]], '#d4ae52', 3));
  const [px, py] = b.diem(0.4, 0.6); paperStack(px, py, 3, 0.9);
} };

// N4 — văn phòng đêm (nenVanPhongDem) + sếp phụ sau bàn có đèn
const N4 = { t0: 4.5, t1: 6.0, draw(t) {
  camThu(() => CAM.zoom(t, 1.0, 0.016, 610, 390));
  const n = nenVanPhongDem(t, V2 ? { cuaSo: [80, 40, 380, 300], tranh: false, vung: [760, 320, 480, 300] } : {});
  drawChar(P(EXEC, { x: n.ghe[0], y: n.ghe[1] + 165, s: 1.05, facing: -1, look: 0.22, legs: false, shadow: false, arms: [], brows: 'worried', mouth: 'frown' }));
  banDem(t, {});
} };

// N5 — sân khấu (nenSanKhau) + diễn giả sau bục + khán giả tiền cảnh
const N5 = { t0: 6.0, t1: 7.5, draw(t) {
  camThu(() => camera(1.3 * (1 + 0.015 * t), 720, 380));
  const n = nenSanKhau(t, {});
  drawChar(P(SPEAK, { x: 680, y: n.san + 50, s: 0.6, facing: 1, look: 0.45, legs: false, shadow: false, mouth: 'line', arms: [{ from: SH_L, a: 100, L: 190, b: -0.2 }, { from: SH_R, a: 40, L: 190, b: 0.12, front: true }] }));
  bucNoi(742, n.san + 60, 1);
  khanGia(t, { coMat: true });
} };
