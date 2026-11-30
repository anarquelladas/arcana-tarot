// Pasa las cartas (jpg; Tarot de Marsella de Conver 1760, CC BY-SA 4.0) a un grabado de alto contraste a dos tintas,
// como los sellos de arcanasacra.net: tinta negra maciza #1a1611 sobre papel hueso #e9dfc8, sin grises ni trama.
// Umbral de Otsu sobre la carta recortada al marco + un umbral local para conservar las lineas finas.
// Uso: node scripts/engrave-cards.mjs <carpeta_con_00.jpg..21.jpg> [salida=public/cards] [solo_una=NN]
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = process.argv[2];
const OUT = process.argv[3] || 'public/cards';
const only = process.argv[4];
if (!SRC) throw new Error('falta la carpeta de origen');
fs.mkdirSync(OUT, { recursive: true });

const BONE = [0xe9, 0xdf, 0xc8], INK = [0x1a, 0x16, 0x11];
const W = 960, OUT_W = 560, FRAME = 5; // FRAME: grosor (px) del filete de tinta alrededor de cada carta
// recorte al marco de la carta (quita el papel, el ruido y las marcas de agua de la reedicion); fraccion de cada lado
const CROP = { l: 0.09, r: 0.09, t: 0.03, b: 0.04 };

const grey = async (pipe, w, h) => {
  const { data, info } = await pipe.toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  if (info.channels === 1) return data;
  const o = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) o[i] = data[i * info.channels]; return o;
};

function otsu(g) {
  const hist = new Array(256).fill(0); for (const v of g) hist[v]++;
  const n = g.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sB = 0, wB = 0, best = 0, th = 128;
  for (let t = 0; t < 256; t++) {
    wB += hist[t]; if (!wB) continue;
    const wF = n - wB; if (!wF) break;
    sB += t * hist[t];
    const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) ** 2;
    if (v > best) { best = v; th = t; }
  }
  return th;
}

async function engrave(file, name) {
  const r = await sharp(file).resize({ width: W }).toBuffer({ resolveWithObject: true });
  const cl = Math.round(r.info.width * CROP.l), cr = Math.round(r.info.width * CROP.r);
  const ct = Math.round(r.info.height * CROP.t), cb = Math.round(r.info.height * CROP.b);
  const c = await sharp(r.data).extract({ left: cl, top: ct, width: r.info.width - cl - cr, height: r.info.height - ct - cb }).toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = c.info;
  const g = await grey(sharp(c.data).greyscale().blur(1.1), w, h);
  const M = await grey(sharp(g, { raw: { width: w, height: h, channels: 1 } }).blur(18), w, h);
  const T = otsu(g);
  const px = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, v = g[i];
    const edge = x < FRAME || x >= w - FRAME || y < FRAME || y >= h - FRAME;
    const ink = edge || v < T * 0.92 || (v < M[i] - 16 && v < T * 1.15);
    const col = ink ? INK : BONE;
    px[i * 3] = col[0]; px[i * 3 + 1] = col[1]; px[i * 3 + 2] = col[2];
  }
  await sharp(px, { raw: { width: w, height: h, channels: 3 } })
    .resize({ width: OUT_W, kernel: 'lanczos3' })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toFile(path.join(OUT, name + '.png'));
}

for (const f of fs.readdirSync(SRC).filter((f) => /^\d\d\.jpg$/.test(f))) {
  const name = f.replace('.jpg', '');
  if (only && only !== name) continue;
  await engrave(path.join(SRC, f), name);
  console.log('ok', name);
}
