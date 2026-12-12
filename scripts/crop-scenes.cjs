// Recorta de cada carta grabada (public/cards/minor/*.png) solo el objeto del palo y el gesto, sin titulo ni numeral,
// y desvanece los bordes en un ovalo (alfa) para que se lea como una vineta y no como una carta.
// Cajas en fracciones del ancho/alto: x0,y0,x1,y1. Uso: node scripts/crop-scenes.cjs  -> public/cards/scene/<id>.webp
const sharp = require('sharp'); const fs = require('fs');
const B = {
  c01: [.12,.06,.88,.84], c02: [.08,.22,.92,.62], c03: [.08,.0,.96,.5], c04: [.0,.36,.98,.98], c05: [.0,.3,1,.99], c06: [.04,.3,.96,.95], c07: [.08,.0,1,.72],
  c08: [.0,.55,1,.98], c09: [.04,.12,1,.9], c10: [.0,.05,1,.88], c11: [.05,.08,.9,.7], c12: [.08,.03,1,.82], c13: [.04,.04,.96,.82], c14: [.04,.06,1,.82],
  w01: [.1,.03,.92,.82], w02: [.05,.05,.95,.88], w03: [.08,.1,.95,.95], w04: [.0,.05,1,.9], w05: [.05,.05,.95,.85], w06: [.0,.03,1,.95], w07: [.0,.05,1,.95],
  w08: [.0,.05,1,.95], w09: [.0,.05,1,.95], w10: [.05,.05,1,.95], w11: [.1,.05,.9,.88], w12: [.04,.0,1,.85], w13: [.0,.0,1,.85], w14: [.0,.0,1,.85],
  s01: [.0,.0,.95,.82], s02: [.05,.05,.95,.8], s03: [.04,.04,.96,.85], s04: [.0,.0,1,.95], s05: [.05,.05,.95,.92], s06: [.0,.1,1,.92], s07: [.05,.0,1,.85],
  s08: [.0,.15,1,.92], s09: [.05,.2,.95,.95], s10: [.0,.15,1,.9], s11: [.05,.05,.95,.9], s12: [.0,.0,1,.88], s13: [.0,.0,1,.88], s14: [.0,.0,1,.88],
  p01: [.0,.15,.95,.62], p02: [.08,.08,.95,.88], p03: [.0,.05,1,.95], p04: [.15,.12,.9,.9], p05: [.0,.0,1,.92], p06: [.0,.0,1,.92], p07: [.0,.1,1,.95],
  p08: [.0,.0,1,.92], p09: [.0,.0,1,.9], p10: [.0,.0,1,.9], p11: [.1,.08,.95,.92], p12: [.0,.05,1,.88], p13: [.0,.0,1,.9], p14: [.0,.0,1,.9],
};
fs.mkdirSync('public/cards/scene', { recursive: true });
(async () => {
  for (const [id, [x0, y00, x1, y1]] of Object.entries(B)) {
    const y0 = Math.max(y00, 0.065); // fuera el numeral romano de arriba
    const m = await sharp(`public/cards/minor/${id}.png`).metadata();
    const l = Math.round(x0 * m.width), t = Math.round(y0 * m.height), w = Math.round((x1 - x0) * m.width), h = Math.round((y1 - y0) * m.height);
    const mask = Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0.62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
    const cut = await sharp(`public/cards/minor/${id}.png`).extract({ left: l, top: t, width: w, height: h }).ensureAlpha()
      .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    await sharp(cut).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/cards/scene/${id}.webp`);
  }
  console.log('ok', Object.keys(B).length);
})();
