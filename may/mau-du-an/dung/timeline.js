// dòng thời gian: mọi cảnh theo thứ tự. t0/t1 = giây tuyệt đối của giọng, cảnh đầu t0 = 0, cảnh sau t0 = t1 cảnh trước
SHOTS = [S01];
(function check() { for (let i = 1; i < SHOTS.length; i++) if (Math.abs(SHOTS[i].t0 - SHOTS[i - 1].t1) > 1e-6) console.log('HO/CHONG MOC o canh', i); })();
// tối góc chỉ ở cảnh đêm / tối — MỘT CHỖ ĐỔI (cảnh ngày dùng KIEU.tone chung trong vo/kieu.js), vd { S07: 0.28 }
const VIG_DEM = {};
Object.entries(VIG_DEM).forEach(([k, v]) => { eval(k).vig = v; });
