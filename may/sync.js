// ===== voice sync helpers (cần giong.js (VO, sinh bằng cong-cu/tao_giong.py) + may.js). All use the GLOBAL voice time GT / frame GF =====
// said('09') -> true while line 09 plays (use for captions: caption visible exactly while the line plays)
function said(id) { const l = VO[id]; return GT >= l.start && GT < l.end; }
// lip('09', rest, opts) -> mouth shape while line 09 plays, driven by loud30fps; `rest` (e.g. 'smirk') otherwise.
// Hard swaps held 2-4 frames (guide 2.5); closed 'line' when quiet; never the same open shape twice in a row.
// opts.lo / opts.hi = shape sets for quiet / loud syllables (shout: hi: ['grit','o','D'])
function lip(id, rest = null, opts = {}) {
  const l = VO[id]; if (!l || !l.loud) return rest;
  const idx = GF - Math.round(l.start * FPS);
  if (GT < l.start || GT >= l.end || idx < 0 || idx >= l.loud.length) return rest;
  const lo = opts.lo || ['seed', 'line'], hi = opts.hi || ['o', 'seed'];
  const r = rng(parseInt(id, 10) * 97 + 3);
  let s = 0, prev = null, shape = 'line';
  while (s <= idx) {
    const len = 2 + Math.floor(r() * 3);
    let lv = 0; for (let k = s; k < Math.min(s + len, l.loud.length); k++) lv = Math.max(lv, l.loud[k]);
    let set = lv < 0.15 ? ['line'] : lv < 0.45 ? lo : hi;
    let pick = set[Math.floor(r() * set.length)];
    if (pick === prev && set.length > 1) pick = set[(set.indexOf(pick) + 1) % set.length];
    if (pick === prev && pick !== 'line') pick = 'line';
    shape = pick; prev = pick; s += len;
  }
  return shape;
}
