// dòng thời gian: danh sách cảnh theo thứ tự (t0/t1 là giây tuyệt đối của giọng, nối liền nhau)
SHOTS = [S06];
(function check() { for (let i = 1; i < SHOTS.length; i++) if (Math.abs(SHOTS[i].t0 - SHOTS[i - 1].t1) > 1e-6) console.log('HO/CHONG MOC o canh', i); })();
// tối góc chỉ ở cảnh đêm / tối — MỘT CHỖ ĐỔI (cảnh ngày dùng KIEU.tone chung trong <vỏ>/kieu.js)
const VIG_DEM = {};
Object.entries(VIG_DEM).forEach(([k, v]) => { eval(k).vig = v; });
