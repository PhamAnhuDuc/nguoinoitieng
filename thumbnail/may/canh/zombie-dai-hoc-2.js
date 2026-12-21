// zombie-dai-hoc-2.js — Khuôn T2: sân trường xám + đường đỏ răng cưa cắt ngang + Huy ôm đầu hốt hoảng bên phải + đám zombie góc trái
function VE() {
  TH.light = -1;
  const LN = '#222426';
  ctx.fillStyle = thLG(0, 0, 0, 500, [[0, '#2c3138'], [1, '#4c5259']]);
  ctx.fillRect(0, 0, 1280, 720);
  // dãy giảng đường xám nhìn chéo
  thShape(c => { c.moveTo(-40, 80); c.lineTo(880, 210); c.lineTo(880, 445); c.lineTo(-40, 480); c.closePath(); }, '#585e64', 4, LN);
  for (let i = 0; i < 6; i++) for (let r = 0; r < 3; r++) {
    thShape(c => c.rect(20 + i * 136, 190 + r * 72 + i * 16, 86, 46), (i + r) % 4 === 0 ? '#d8bd78' : '#31363b', 2.4, LN);
  }
  // sân bê tông xám
  thShape(c => { c.moveTo(0, 470); c.lineTo(1280, 430); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); },
    thLG(0, 430, 0, 720, [[0, '#4f5357'], [1, '#36393d']]), 3, LN);
  // đám đông xác sống xám xanh phía sau
  [[40, 535, 0.42], [110, 528, 0.40], [185, 522, 0.38], [520, 486, 0.32], [585, 482, 0.30], [655, 478, 0.28], [725, 474, 0.26]].forEach(([x, y, s]) => crowdMan(x, y, s, '#859180'));
  ctx.fillStyle = 'rgba(18,20,22,0.28)'; ctx.fillRect(0, 0, 1280, 720);
  thVignette(0.38, 0.44);
  // đường đỏ răng cưa sụp đổ (tỉ lệ sống sót tụt dốc)
  const pts = [[-20, 410], [150, 215], [235, 275], [345, 165], [470, 385], [545, 315], [680, 575], [810, 495], [910, 635], [1040, 560], [1165, 610], [1300, 770]];
  thStroke(c => { c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); }, 16, '#d41b22');
  // 2 xác sống tiền cảnh trái
  thChar(P(GUEST, { x: 165, y: 920, s: 0.76, facing: 1, look: 0.3, skinC: ['#869480', '#64705f'], cloth: ['#4c524f', '#363b38', '#606663'], hairStyle: 'curly', hair: '#2a2d2a',
    th: { eyes: 'shock', brows: 'angry', mouth: 'shock' }, lw: 5, alw: 6,
    arms: [{ from: SH_R, a: -10, L: 185, b: 0.12 }, { from: SH_L, a: 15, L: 185, b: -0.12 }] }));
  thChar(P(CLERK, { x: 355, y: 930, s: 0.78, facing: 1, look: 0.25, skinC: ['#869480', '#64705f'], cloth: ['#545952', '#3c403a', '#686e66'], hairStyle: 'short', hair: '#2c2f2c',
    th: { eyes: 'dot', brows: 'angry', mouth: 'frown' }, lw: 5, alw: 6,
    arms: [{ from: SH_R, to: [215, -450], b: 0.08 }, { from: SH_L, a: 25, L: 180, b: -0.15 }] }));
  // biển cảnh báo "HẾT NƯỚC"
  at(355, 345, -0.04, 1, () => {
    thShape(c => c.rect(-122, -64, 244, 128), '#efeae0', 4, LN);
    ctx.font = '800 30px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#b3241f';
    ctx.fillText('KHẨN CẤP', 0, -18); ctx.fillText('DỊCH BỆNH', 0, 22);
  });
  // Huy bên phải: hai tay ôm đầu, mồ hôi, kinh hoàng
  thChar(P(F1, {
    x: 1005, y: 1150, s: 1.48, tw: 1.2, facing: -1, look: 0.15,
    skinC: ['#e2bd93', '#c39b70'], cloth: ['#6a488f', '#4e316e', '#8662ad'], outfit: 'hoodie',
    hairStyle: 'short', hair: '#201e1d', hairHi: '#3d3936',
    th: { eyes: 'shock', brows: 'worried', mouth: 'shock', wr: 1, fk: 1.3, my: 0.56 },
    folds: true, sweat: true,
    arms: [{ from: SH_L, to: [-108, -545], b: -0.62 }, { from: SH_R, to: [108, -545], b: 0.62 }],
  }));
  // dấu "!" trắng
  at(1235, 330, 0.18, 1, () => {
    thShape(c => { c.moveTo(-6, -46); c.lineTo(6, -46); c.lineTo(3, 6); c.lineTo(-3, 6); c.closePath(); }, '#fff', 3.4);
    thShape(c => c.arc(0, 22, 6.5, 0, 7), '#fff', 3.4);
  });
  const tw2 = thTitle('Bùng Phát', 745, 124, 126, 980, { weight: 800, ol: 7.5, glowBlur: 26 });
  thTitle('Đêm', 745 - tw2 / 2 - 96, 78, 62, 220, { weight: 700, ol: 6, glowBlur: 20 });
}
