// Pasa las cartas (jpg, p. ej. Tarot de Marsella de Conver 1760 o Rider-Waite-Smith, ambas de dominio publico o CC BY-SA) a un grabado de alto contraste a dos tintas:
// tinta negra #1a1611 sobre papel hueso #e9dfc8 (sin grises), como un sello estampado.
// Uso: node scripts/engrave-cards.mjs <carpeta_con_00.jpg..21.jpg> [salida=public/cards]
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = process.argv[2];
const OUT = process.argv[3] || 'public/cards';
const only = process.argv[4]; // opcional: solo una carta, p. ej. 03
if (!SRC) throw new Error('falta la carpeta de origen');
fs.mkdirSync(OUT, { recursive: true });

const BONE = [0xe9, 0xdf, 0xc8], INK = [0x1a, 0x16, 0x11];
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => (v + 0.5) / 16));
const FRAME = +(process.env.FRAME || 5); // grosor (px) del filete de tinta alrededor de cada carta
const W = 960, OUT_W = 560, CELL = 2;

const grey = async (pipe, w, h) => {
  const { data, info } = await pipe.toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  if (info.channels === 1) return data;
  const o = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) o[i] = data[i * info.channels]; return o;
};

async function engrave(file, name) {
  // se fija el tamano ya redimensionado a W (las fuentes pueden ser mas grandes que W)
  const resized = await sharp(file).resize({ width: W }).toBuffer({ resolveWithObject: true });
  
  // recorte al marco de la carta (quita el ruido del papel y las marcas de agua de la reedicion); fraccion de cada lado
  const CROP = JSON.parse(process.env.CROP || '{"l":0.09,"r":0.09,"t":0.03,"b":0.04}');
  const cl = Math.round(resized.info.width * CROP.l), cr = Math.round(resized.info.width * CROP.r);
  const ct = Math.round(resized.info.height * CROP.t), cb = Math.round(resized.info.height * CROP.b);
  const cropped = await sharp(resized.data).extract({ left: cl, top: ct, width: resized.info.width - cl - cr, height: resized.info.height - ct - cb }).toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = cropped.info;
  const base = sharp(cropped.data);
  const g = await grey(base.clone().greyscale(), w, h);
  // detalle local: CLAHE y umbral contra la media desenfocada
  const L = await grey(sharp(g, { raw: { width: w, height: h, channels: 1 } }).clahe({ width: Math.round(w / 8), height: Math.round(h / 8), maxSlope: 3 }), w, h);
  const M = await grey(sharp(L, { raw: { width: w, height: h, channels: 1 } }).blur(9), w, h);
  const px = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, v = g[i];
    // tono: los medios tonos se trazan con trama ordenada (grabado), los claros quedan papel, los oscuros tinta
    const tone = Math.min(1, Math.max(0, (v - 55) / 175));
    const halftone = Math.pow(tone, 1.25) < BAYER[(y / CELL | 0) & 3][(x / CELL | 0) & 3];
    const line = L[i] < M[i] - 7 && v < 190; // trazos y contornos
    const ink = v < 52 || line || (halftone && v < 200);
    const edge = (x < FRAME || x >= w - FRAME || y < FRAME || y >= h - FRAME); // filete uniforme de tinta
    const c = ink || edge ? INK : BONE;
    px[i * 3] = c[0]; px[i * 3 + 1] = c[1]; px[i * 3 + 2] = c[2];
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
