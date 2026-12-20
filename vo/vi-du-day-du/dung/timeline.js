// ===== dòng thời gian cả đoạn (giây giọng tuyệt đối, khớp audio/voice.wav + nhạc 65,73 s) =====
SHOTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21];
(function check() {
  for (let i = 1; i < SHOTS.length; i++) if (Math.abs(SHOTS[i].t0 - SHOTS[i - 1].t1) > 1e-6) console.log('HO/CHONG MOC o canh', i, SHOTS[i - 1].t1, SHOTS[i].t0);
})();
// tối góc chỉ ở cảnh đêm / tối (vòng sửa 2: cảnh ngày giữ trắng sạch). Một chỗ đổi.
const VIG_DEM = { S01: 0.22, S07: 0.28, S08: 0.22, S15: 0.2, S16: 0.3, S17: 0.3 };
Object.entries(VIG_DEM).forEach(([k, v]) => { const s = window[k] || eval(k); s.vig = v; });
