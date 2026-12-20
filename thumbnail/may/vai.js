// ===== vai.js — các vai của đề mẫu "cơn sốt hoa tulip 1637" (người theo chủ đề, không giống người thật, không linh vật kênh) =====
const F1 = { skinC: SKIN.peach, hair: '#4a3426', hairHi: '#5c4433', hairStyle: 'curly', cloth: CLOTH.sky, outfit: 'shirt', facing: 1 };      // người mua hoa (tóc xoăn, sơ mi xanh)
const F2 = { skinC: SKIN.white, hair: '#2f302f', hairHi: '#404140', hairStyle: 'short', cloth: CLOTH.grey, outfit: 'sweater', shirtCol: '#ecece8', glasses: true, facing: 1 }; // người buôn 2 (kính, áo len xám)
const BOSS = { skinC: SKIN.tan, hair: '#9a9a96', hairHi: '#aeaeaa', hairStyle: 'bald', cloth: CLOTH.navy, outfit: 'suit', tie: '#d4a83a', stache: true, stacheCol: '#8e8e8a', facing: 1 }; // "vua hoa tulip" (lái buôn giàu nhất phố)
const EXEC = { skinC: SKIN.white, hair: '#3a3532', hairHi: '#4a4542', hairStyle: 'part', cloth: CLOTH.charcoal, outfit: 'suit', tie: '#3f5f9a', facing: 1 };   // lái buôn phụ
const CLERK = { skinC: SKIN.peach, hair: '#6b4a32', hairHi: '#7d5a40', hairStyle: 'bun', cloth: CLOTH.blue, outfit: 'polo', badge: '#f0c84a', facing: 1 };     // người bán hoa (áo xanh, thẻ vàng)
const GUEST = { skinC: SKIN.brown, hair: '#262626', hairHi: '#363636', hairStyle: 'short', cloth: CLOTH.maroon, outfit: 'hoodie', facing: 1 };                 // khách mua
const SPEAK = { skinC: SKIN.peach, hair: '#7a5a3e', hairHi: '#8a6a4e', hairStyle: 'part', cloth: CLOTH.green, outfit: 'sweater', shirtCol: '#a9c1d8', glasses: true, facing: 1 }; // người được trích lời
function P(base, o) { return Object.assign({}, base, o); }
