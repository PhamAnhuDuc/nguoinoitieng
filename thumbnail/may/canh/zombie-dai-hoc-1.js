// zombie-dai-hoc-1.js — Khuôn T1: vật/bối cảnh lớn sau lưng + nhân vật chính + người nhỏ phản ứng góc trái dưới
// Đề: Zombie Bùng Phát: 30 Ngày Kẹt Trong Trường Đại Học (5 phút đầu)
function VE() {
  TH.light = 1;
  // trời đêm chuyển tím than → vàng đèn đường
  ctx.fillStyle = thLG(0, 0, 0, 520, [[0, '#162033'], [0.55, '#2b394f'], [1, '#585c63']]);
  ctx.fillRect(0, 0, 1280, 720);
  // ánh trăng + mây đêm
  thSoft(() => thFill(c => c.arc(1060, 170, 95, 0, 7), 'rgba(240,226,180,0.32)'), 30);
  thShape(c => c.arc(1060, 170, 54, 0, 7), '#ece2c4', 4);
  // tòa nhà THƯ VIỆN 5 tầng lớn bên phải
  thShape(c => c.rect(720, 185, 510, 415), '#3e464f', 6);
  for (let r = 0; r < 4; r++) for (let col = 0; col < 5; col++) {
    const lit = (r === 0 && col === 2) || (r === 2 && (col === 1 || col === 2));
    thShape(c => c.rect(752 + col * 92, 220 + r * 74, 62, 42), lit ? '#efd07a' : '#232830', 3);
  }
  thShape(c => c.rect(865, 495, 215, 46), '#293a38', 4);
  ctx.font = '800 28px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f4efe2';
  ctx.fillText('THƯ VIỆN', 972, 520);
  // bãi cỏ sân trường + lối đi
  thShape(c => { c.moveTo(-40, 560); c.lineTo(1320, 540); c.lineTo(1320, 740); c.lineTo(-40, 740); c.closePath(); },
    thLG(0, 540, 0, 720, [[0, '#374534'], [1, '#1e261d']]), 6);
  // quầng sáng vàng quanh chai nước khổng lồ bên phải
  thSoft(() => thFill(c => c.arc(1080, 415, 160, 0, 7), 'rgba(130,200,235,0.28)'), 32);
  // 3 chai nước sống còn lơ lửng bên phải
  [970, 1065, 1160].forEach((bx, i) => {
    at(bx, 430 + (i === 1 ? -18 : 0), (i - 1) * 0.08, 1.15, () => {
      thShape(c => rrect(c, -28, -86, 56, 144, 12), '#d5e5ec', 5);
      thShape(c => rrect(c, -24, -46, 48, 100, 8), '#5f9ec2', 0);
      thShape(c => c.rect(-15, -112, 30, 26), '#3c6e91', 4);
      for (let k = 0; k < 5; k++) thStroke(c => { c.moveTo(-22, 36 - k * 18); c.lineTo(4, 36 - k * 18); }, 3, '#1f3645');
    });
  });
  thVignette(0.62, 0.36);
  // Huy (người chính giữa-trái, hoodie tím, mặt căng thẳng, tay giơ chai nước)
  thChar(P(F1, {
    x: 560, y: 1120, s: 1.42, tw: 1.25, facing: 1, look: 0.16, alw: 12,
    skinC: ['#e8c39b', '#c99f74'], cloth: ['#6a488f', '#4e316e', '#8662ad'], outfit: 'hoodie',
    hairStyle: 'short', hair: '#201e1d', hairHi: '#3d3936',
    th: { eyes: 'dot', brows: 'worried', mouth: 'frown', wr: 1, fk: 1.32, my: 0.56 },
    folds: true, sweat: true, rim: 'rgba(255,210,140,0.42)', rimA0: -1.1, rimA1: 0.4,
    arms: [{ from: SH_R, to: [195, -420], b: 0.12 }, { from: SH_L, to: [-175, -320], b: -0.14 }],
  }));
  // xác sống nhỏ góc trái dưới vồ tới
  thChar(P(GUEST, {
    x: 165, y: 925, s: 0.68, tw: 1.1, facing: 1, look: 0.4,
    skinC: ['#869480', '#64705f'], cloth: ['#4c524f', '#363b38', '#626965'], hairStyle: 'curly', hair: '#262926',
    th: { eyes: 'shock', brows: 'angry', mouth: 'shock' }, strands: 0, lw: 5.5, alw: 7,
    arms: [{ from: SH_R, to: [210, -420], b: 0.1 }, { from: SH_L, a: 25, L: 175, b: -0.15 }],
  }));
  thTopShade(0.55, 175);
  thTitle('ĐÊM ĐẦU TIÊN', 640, 114, 138, 1120);
}
