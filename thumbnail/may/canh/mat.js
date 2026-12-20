// thử mặt sếp kiểu thumbnail (3 nét mặt) để soi cạnh mặt kênh mẫu
function VE() {
  TH.light = -1;
  ctx.fillStyle = '#6f8aa3'; ctx.fillRect(0, 0, 1280, 720);
  const base = { skinC: ['#e2bd93', '#c39b70'], folds: true };
  [['grin', 'sly', 'dot'], ['shock', 'worried', 'shock'], ['grin', 'sly', 'dot']].forEach(([m, b, e], i) => {
    thChar(P(BOSS, Object.assign({}, base, { x: 215 + i * 425, y: 1100, s: 1.25, tw: 1.25, facing: i === 1 ? -1 : 1, look: 0.1,
      th: { eyes: e, brows: b, mouth: m, wr: 2, fk: 1.3, my: 0.56 }, arms: [] })));
  });
}
