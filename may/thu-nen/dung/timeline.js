// dòng thời gian bài thử nền: 38 cảnh × 1,5 s (N1–N5 v1.1, N6–N12 v1.2, N13–N22 v1.3, N23–N28 v1.4, N29–N38 v1.5)
SHOTS = [N1, N2, N3, N4, N5, N6, N7, N8, N9, N10, N11, N12, N13, N14, N15, N16, N17, N18, N19, N20, N21, N22, N23, N24, N25, N26, N27, N28, N29, N30, N31, N32, N33, N34, N35, N36, N37, N38];
(function check() { for (let i = 1; i < SHOTS.length; i++) if (Math.abs(SHOTS[i].t0 - SHOTS[i - 1].t1) > 1e-6) console.log('HO/CHONG MOC o canh', i); })();
const VIG_DEM = { N4: 0.3 };   // N26–N28, N35, N36, N38 tự đặt vig trong shots-v14.js / shots-v15.js
Object.entries(VIG_DEM).forEach(([k, v]) => { eval(k).vig = v; });
if (KIEM) SHOTS.forEach(s => { s.noTone = true; });
