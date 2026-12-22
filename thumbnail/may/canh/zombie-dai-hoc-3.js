// zombie-dai-hoc-3.js — Khuôn T3: khuôn viên đêm xanh thẫm + 6 dây đỏ nối 6 biển neon sống còn + Huy chính giữa
function zt3Neon(x, y, txt, s = 1) {
  at(x, y, 0, s, () => {
    const bw = 96;
    thShape(c => rrect(c, -bw, -48, 2 * bw, 96, 8), 'rgba(14,28,34,0.92)', 3, '#071012');
    ctx.save(); ctx.shadowColor = '#3fe0cc'; ctx.shadowBlur = 8;
    thStroke(c => { c.moveTo(-bw, -42); c.lineTo(-bw, -48); c.lineTo(bw, -48); c.lineTo(bw, -34); }, 3, '#49d6c4');
    ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(255,60,90,0.95)'; ctx.shadowBlur = 20;
    ctx.font = '800 30px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#ff9aa8'; ctx.fillStyle = '#ffd4dc'; ctx.lineWidth = 3;
    ctx.strokeText(txt, 0, 2); ctx.fillText(txt, 0, 2);
    ctx.restore();
  });
}
function VE() {
  TH.light = 1;
  ctx.fillStyle = thLG(0, 0, 0, 720, [[0, '#0f1920'], [0.5, '#1b2f38'], [1, '#14232a']]);
  ctx.fillRect(0, 0, 1280, 720);
  thSoft(() => thFill(c => c.ellipse(640, 420, 380, 300, 0, 0, 7), 'rgba(95,130,155,0.42)'), 60);
  // 2 dãy tòa ký túc xá / thư viện nghiêng vào giữa
  [[-40, 130, 240, 590], [210, 290, 190, 430], [880, 290, 190, 430], [1080, 130, 240, 590]].forEach(([x, y, w, h], idx) => {
    thShape(c => c.rect(x, y, w, h), idx % 2 ? '#1a3038' : '#213c44', 4, '#061014');
    const R = rng(10 + idx);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) {
      thShape(c2 => c2.rect(x + 18 + c * (w - 36) / 3, y + 24 + r * 54, (w - 54) / 3, 30), R() < 0.14 ? '#e8c468' : '#0d1b20', 2, '#061014');
    }
  });
  // 6 dây đỏ nối từ sau tiêu đề xuống 6 biển neon sinh tồn
  const signs = [[120, 310, 'TẦNG 5', 1.15], [270, 490, 'TẮT ĐÈN', 1.05], [370, 625, '36 NGỤM', 0.98], [910, 625, 'IM LẶNG', 0.98], [1015, 490, 'MÁY NƯỚC', 1.05], [1160, 310, '30 NGÀY', 1.15]];
  const tops = [[190, 75], [330, 82], [460, 75], [820, 75], [950, 82], [1090, 75]];
  ctx.save(); ctx.shadowColor = 'rgba(255,40,70,0.7)'; ctx.shadowBlur = 10;
  signs.forEach(([x, y], i) => {
    const [tx, ty] = tops[i];
    thStroke(c => { c.moveTo(tx, ty); c.bezierCurveTo(tx + (x - tx) * 0.1, ty - 50, x + (tx - x) * 0.05, y - 240, x, y - 36); }, 6, '#e3263b');
  });
  ctx.restore();
  signs.forEach(([x, y, txt, s]) => zt3Neon(x, y, txt, s));
  // Huy chính giữa, nghiêm nghị quyết tâm
  thChar(P(F1, {
    x: 640, y: 1150, s: 1.50, tw: 1.28, facing: 1, look: 0.04,
    skinC: ['#e2c09d', '#c39e7a'], cloth: ['#6a488f', '#4e316e', '#8662ad'], outfit: 'hoodie',
    hairStyle: 'short', hair: '#201e1d', hairHi: '#3d3936',
    th: { eyes: 'dot', brows: 'angry', mouth: 'frown', wr: 1, fk: 1.32, my: 0.56 },
    folds: true, rim: 'rgba(110,225,215,0.48)', rimA0: -1.2, rimA1: 0.3,
    arms: [{ from: SH_L, to: [-270, -340], b: -0.16 }, { from: SH_R, to: [270, -340], b: 0.16 }],
  }));
  thVignette(0.45, 0.40);
  thTopShade(0.55, 180);
  thTitle('THƯ VIỆN TỬ THẦN', 640, 124, 134, 1180, { glowBlur: 26 });
}
