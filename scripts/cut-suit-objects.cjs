// Recortes (alfa) de los objetos de cada palo a partir de los escaneos limpios de las cartas: copa, vara, espada, moneda y la mano
// que ofrece. Metodo: tinta -> quitar motas -> el papel conectado con el borde de la caja es fondo -> el resto es objeto (con sus huecos).
// Uso: node scripts/cut-suit-objects.cjs <carpeta con c01.jpg, w01.jpg, s01.jpg, p01.jpg...>  -> public/suit/<nombre>.webp
const sharp = require('sharp'); const fs = require('fs');
// nombre: [carta, caja x0,y0,x1,y1 en fracciones de la carta ya recortada]
const OBJ = {
  cup: ['c12', [.55, .06, .76, .4]],
  wand: ['w01', [.28, .02, .56, .72]],
  sword: ['s01', [.3, .0, .66, .6]],
  coin: ['p01', [.36, .12, .92, .48]],
};
fs.mkdirSync('public/suit', { recursive: true });
const N4 = [[1,0],[-1,0],[0,1],[0,-1]];
function flood(test, seeds, w, h) { const seen = new Uint8Array(w * h), st = []; for (const i of seeds) if (test(i) && !seen[i]) { seen[i] = 1; st.push(i); }
  while (st.length) { const q = st.pop(), x = q % w, y = (q / w) | 0; for (const [dx, dy] of N4) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const j = yy * w + xx; if (!seen[j] && test(j)) { seen[j] = 1; st.push(j); } } } return seen; }
(async () => {
  for (const [name, [card, [x0, y0, x1, y1]]] of Object.entries(OBJ)) {
    const r = await sharp(`${process.argv[2]}/${card}.jpg`).resize({ width: 960 }).toBuffer({ resolveWithObject: true });
    const W = r.info.width, H = r.info.height;
    const fx = (v) => 0.035 + v * 0.93, fy = (v) => 0.025 + v * 0.945;
    const l = Math.round(fx(x0) * W), t = Math.round(fy(y0) * H), w = Math.round((fx(x1) - fx(x0)) * W), h = Math.round((fy(y1) - fy(y0)) * H);
    const gr = await sharp(r.data).extract({ left: l, top: t, width: w, height: h }).toColourspace('b-w').normalise().raw().toBuffer({ resolveWithObject: true });
    const g = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) g[i] = gr.data[i * gr.info.channels];
    const ink = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) ink[i] = g[i] < 120 ? 1 : 0;
    // quitar motas de tinta sueltas (componentes pequenos)
    const lab = new Int32Array(w * h), size = [0]; let n = 0;
    for (let i = 0; i < w * h; i++) if (ink[i] && !lab[i]) { n++; let c = 0; const st = [i]; lab[i] = n; while (st.length) { const q = st.pop(); c++; const x = q % w, y = (q / w) | 0; for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const j = yy * w + xx; if (ink[j] && !lab[j]) { lab[j] = n; st.push(j); } } } size[n] = c; }
    const keep = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) keep[i] = ink[i] && size[lab[i]] > 220 ? 1 : 0;
    // cerrar fisuras de 1-2 px en los contornos para que el fondo no se cuele
    const kb = await sharp(Buffer.from(keep.map((v) => v * 255)), { raw: { width: w, height: h, channels: 1 } }).blur(1.6).toColourspace('b-w').raw().toBuffer();
    const wall = (i) => kb[i] > 40;
    const seeds = []; for (let x = 0; x < w; x++) seeds.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) seeds.push(y * w, y * w + w - 1);
    const bg = flood((i) => !wall(i), seeds, w, h);
    const out = Buffer.alloc(w * h * 4);
    for (let i = 0; i < w * h; i++) { const dark = keep[i], c = dark ? [0x1a, 0x16, 0x11] : [0xe9, 0xdf, 0xc8]; out[i*4] = c[0]; out[i*4+1] = c[1]; out[i*4+2] = c[2]; out[i*4+3] = bg[i] ? 0 : 255; }
    await sharp(out, { raw: { width: w, height: h, channels: 4 } }).trim().webp({ quality: 90 }).toFile(`public/suit/${name}.webp`);
    const m = await sharp(`public/suit/${name}.webp`).metadata(); console.log(name, m.width, m.height);
  }
})();
