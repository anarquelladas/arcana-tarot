// Pasa las cartas del Tarot de Marsella de Conver (1760, CC BY-SA 4.0; jpg 00.jpg..21.jpg) a un grabado entintado de alto contraste,
// como los sellos de arcanasacra.net: tinta negra #1a1611 sobre hueso #e9dfc8, sin grises. Los escaneos son limpios, asi que se les
// anade la suciedad de una estampa vieja: bordes de tinta irregulares, linea algo mas gruesa y moteado solo en las zonas grandes de papel.
// Uso: node scripts/engrave-cards.cjs <carpeta_con_jpgs> [salida=public/cards] [ids=00,01,...]
// Variables opcionales: GS (grano, px), OB/OT (cuanto papel alrededor hace falta para ensuciar), P='{"dens":0.3,"base":0.02,"pow":1.4,"jitter":34,"thick":1.25}'
const sharp = require('sharp');
const fs = require('fs'); fs.mkdirSync(process.argv[3] || 'public/cards', { recursive: true });
const SRC = process.argv[2], OUT = process.argv[3] || 'public/cards';
const ids = process.argv[4] ? process.argv[4].split(',') : fs.readdirSync(SRC).filter((f) => /^[wcsp][0-9][0-9].jpg$/.test(f)).map((f) => f.slice(0, 3));
const idn = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
const BONE = [0xe9, 0xdf, 0xc8], INK = [0x1a, 0x16, 0x11];
const CROP = { l: 0.035, r: 0.035, t: 0.025, b: 0.03 };
function rng(seed) { let s = seed >>> 0; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
async function grey(pipe, w, h) { const { data, info } = await pipe.toColourspace('b-w').raw().toBuffer({ resolveWithObject: true }); if (info.channels === 1) return data; const o = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) o[i] = data[i * info.channels]; return o; }
function otsu(g) { const h = new Array(256).fill(0); for (const v of g) h[v]++; const n = g.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * h[i]; let sB = 0, wB = 0, best = 0, th = 128; for (let t = 0; t < 256; t++) { wB += h[t]; if (!wB) continue; const wF = n - wB; if (!wF) break; sB += t * h[t]; const mB = sB / wB, mF = (sum - sB) / wF; const v = wB * wF * (mB - mF) ** 2; if (v > best) { best = v; th = t; } } return th; }
// campo de ruido 0..255 con correlacion espacial (ruido blanco desenfocado y reestirado)
function pct(f){const hh=new Array(256).fill(0);for(const v of f)hh[v]++;const cdf=[];let a=0;for(let i=0;i<256;i++){a+=hh[i];cdf[i]=a/f.length}const o=new Float32Array(f.length);for(let i=0;i<f.length;i++)o[i]=cdf[f[i]];return o}
async function noise(w, h, sigma, seed) { const R = rng(seed); const b = Buffer.alloc(w * h); for (let i = 0; i < b.length; i++) b[i] = (R() * 256) | 0; return grey(sharp(b, { raw: { width: w, height: h, channels: 1 } }).blur(sigma).normalise(), w, h); }
(async () => {
  const P = JSON.parse(process.env.P || '{}'); const jitter = P.jitter ?? 34, thick = P.thick ?? 1.25;
  for (const id of ids) {
    const r = await sharp(`${SRC}/${id}.jpg`).resize({ width: 960 }).toBuffer({ resolveWithObject: true });
    const cl = Math.round(r.info.width * CROP.l), cr = Math.round(r.info.width * CROP.r), ct = Math.round(r.info.height * CROP.t), cb = Math.round(r.info.height * CROP.b);
    const c = await sharp(r.data).extract({ left: cl, top: ct, width: r.info.width - cl - cr, height: r.info.height - ct - cb }).toBuffer({ resolveWithObject: true });
    const w = c.info.width, h = c.info.height;
    const g = await grey(sharp(c.data).greyscale().normalise(), w, h);
    const M = await grey(sharp(g, { raw: { width: w, height: h, channels: 1 } }).blur(10), w, h);
    const T = otsu(g);
    const Nf = await noise(w, h, +(process.env.GS || 2.4), 11 + idn(id));   // grano fino
    const Ne = await noise(w, h, 2.2, 77 + idn(id));   // rugosidad de los bordes
    const Nd = await noise(w, h, 38, 5 + idn(id));     // zonas mas o menos sucias
    const Pf = pct(Nf), Pd = pct(Nd);
    const base = Buffer.alloc(w * h);
    for (let i = 0; i < w * h; i++) { const x = i % w, y = (i / w) | 0; const j = (Ne[i] - 128) / 128 * jitter; const v = g[i]; base[i] = (v < T * (0.85 + 0.12 * thick) + j || (v < M[i] - 5 && v < T * 1.25 + j)) ? 0 : 255; }
    const Open = await grey(sharp(base, { raw: { width: w, height: h, channels: 1 } }).blur(+(process.env.OB || 12)), w, h);   // cuanto papel hay alrededor
    const px = Buffer.alloc(w * h * 3);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, v = g[i];
      const j = (Ne[i] - 128) / 128 * jitter;                   // bordes irregulares
      let ink = v < T * (0.85 + 0.12 * thick) + j || (v < M[i] - 5 && v < T * 1.25 + j);
      if (!ink && v > T * 0.9 && Open[i] > +(process.env.OT || 200)) {                                // papel: moteado sucio, mas denso en unas zonas que en otras
        const cover = (P.base ?? 0.01) + (P.dens ?? 0.16) * Pd[i] ** (P.pow ?? 1.4);   // fraccion de papel que se ensucia aqui
        const dark = Pf[i] > 1 - cover;
        if (dark) ink = true;
      }
      const col = ink ? INK : BONE; px[i * 3] = col[0]; px[i * 3 + 1] = col[1]; px[i * 3 + 2] = col[2];
    }
    await sharp(px, { raw: { width: w, height: h, channels: 3 } }).resize({ width: 560, kernel: 'lanczos3' }).png({ palette: true, colours: 2 }).toFile(`${OUT}/${id}.png`);
  }
})();
