// Recorta el personaje de cada carta para el Viaje del Loco.
// Para cada carta NN (public/cards/NN.png, ya grabada) y su escaneo original NN.jpg genera:
//   public/cards/fig/NN.png    el personaje recortado (alfa), con el mismo tamano y posicion que la carta
//   public/cards/empty/NN.png  la carta con el hueco del personaje rellenado de papel
//   public/cards/fig/boxes.json  caja del personaje (en % de la carta), para colgar los hilos de la marioneta
// Metodo: tinta del escaneo limpio -> se ignoran el marco, el numeral y el rotulo -> dilatacion para unir los trazos ->
// componentes grandes -> se rellenan los huecos -> silueta suavizada.
// Uso: node scripts/cutouts.cjs <carpeta_con_00.jpg..21.jpg> [ids=00,01,...]
const sharp = require('sharp');
const fs = require('fs');

const SRC = process.argv[2];
if (!SRC) throw new Error('falta la carpeta de escaneos');
const ids = process.argv[3] ? process.argv[3].split(',') : fs.readdirSync(SRC).filter((f) => /^[0-9][0-9]\.jpg$/.test(f)).map((f) => f.slice(0, 2));
fs.mkdirSync('public/cards/fig', { recursive: true });
fs.mkdirSync('public/cards/empty', { recursive: true });
const CROP = { l: 0.09, r: 0.09, t: 0.03, b: 0.04 }; // el mismo que scripts/engrave-cards.cjs
const BONE = [0xe9, 0xdf, 0xc8];
const BLUR = +(process.env.BLUR || 9), KEEP = +(process.env.KEEP || 0.22);

async function grey(pipe, w, h) { const { data, info } = await pipe.toColourspace('b-w').raw().toBuffer({ resolveWithObject: true }); if (info.channels === 1) return data; const o = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) o[i] = data[i * info.channels]; return o; }
function otsu(g) { const h = new Array(256).fill(0); for (const v of g) h[v]++; const n = g.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * h[i]; let sB = 0, wB = 0, best = 0, th = 128; for (let t = 0; t < 256; t++) { wB += h[t]; if (!wB) continue; const wF = n - wB; if (!wF) break; sB += t * h[t]; const mB = sB / wB, mF = (sum - sB) / wF; const v = wB * wF * (mB - mF) ** 2; if (v > best) { best = v; th = t; } } return th; }
const blurMask = (m, w, h, s) => grey(sharp(m, { raw: { width: w, height: h, channels: 1 } }).blur(s), w, h);

function components(mask, w, h) {
  const lab = new Int32Array(w * h), sizes = [0]; let n = 0; const st = [];
  for (let i = 0; i < w * h; i++) {
    if (mask[i] && !lab[i]) {
      n++; let c = 0; st.push(i); lab[i] = n;
      while (st.length) {
        const q = st.pop(); c++; const x = q % w, y = (q / w) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const j = yy * w + xx; if (mask[j] && !lab[j]) { lab[j] = n; st.push(j); } }
      }
      sizes[n] = c;
    }
  }
  return { lab, sizes };
}

(async () => {
  const boxes = {};
  for (const id of ids) {
    const card = await sharp(`public/cards/${id}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const w = card.info.width, h = card.info.height;
    // 1) tinta del escaneo limpio, con la misma geometria que la carta final
    const r = await sharp(`${SRC}/${id}.jpg`).resize({ width: 960 }).toBuffer({ resolveWithObject: true });
    const cl = Math.round(r.info.width * CROP.l), cr = Math.round(r.info.width * CROP.r), ct = Math.round(r.info.height * CROP.t), cb = Math.round(r.info.height * CROP.b);
    const crop = await sharp(r.data).extract({ left: cl, top: ct, width: r.info.width - cl - cr, height: r.info.height - ct - cb }).resize({ width: w, height: h, fit: 'fill' }).greyscale().normalise().toBuffer();
    const g = await grey(sharp(crop), w, h);
    const T = otsu(g);
    const ink = Buffer.alloc(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const inside = x > w * 0.045 && x < w * 0.955 && y > h * 0.075 && y < h * 0.885; // sin marco, numeral ni rotulo
      ink[y * w + x] = inside && g[y * w + x] < T * 0.95 ? 255 : 0;
    }
    // 2) dilatar (desenfoque + umbral), quedarse con los componentes grandes y rellenar huecos
    const dil = await blurMask(ink, w, h, BLUR);
    const m = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) m[i] = dil[i] > 22 ? 1 : 0;
    const { lab, sizes } = components(m, w, h);
    const biggest = Math.max(...sizes.slice(1));
    const keep = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) keep[i] = lab[i] && sizes[lab[i]] >= biggest * KEEP ? 1 : 0;
    // huecos: lo que no se alcanza desde el borde es interior
    const outside = new Uint8Array(w * h); const st = [];
    for (let x = 0; x < w; x++) for (const y of [0, h - 1]) { const i = y * w + x; if (!keep[i] && !outside[i]) { outside[i] = 1; st.push(i); } }
    for (let y = 0; y < h; y++) for (const x of [0, w - 1]) { const i = y * w + x; if (!keep[i] && !outside[i]) { outside[i] = 1; st.push(i); } }
    while (st.length) { const q = st.pop(); const x = q % w, y = (q / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const j = yy * w + xx; if (!keep[j] && !outside[j]) { outside[j] = 1; st.push(j); } } }
    const sil = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) sil[i] = outside[i] ? 0 : 255;
    // 3) silueta suave (alfa) y silueta algo mayor para vaciar el hueco en la carta
    const soft = await blurMask(sil, w, h, 2.2);
    const wide = await blurMask(sil, w, h, 4);
    const figPx = Buffer.alloc(w * h * 4), emptyPx = Buffer.alloc(w * h * 4);
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let i = 0; i < w * h; i++) {
      const a = soft[i] < 70 ? 0 : soft[i] > 185 ? 255 : Math.round((soft[i] - 70) * 255 / 115);
      figPx[i * 4] = card.data[i * 4]; figPx[i * 4 + 1] = card.data[i * 4 + 1]; figPx[i * 4 + 2] = card.data[i * 4 + 2]; figPx[i * 4 + 3] = a;
      const e = wide[i] > 40 ? 1 : 0;
      emptyPx[i * 4] = e ? BONE[0] : card.data[i * 4]; emptyPx[i * 4 + 1] = e ? BONE[1] : card.data[i * 4 + 1]; emptyPx[i * 4 + 2] = e ? BONE[2] : card.data[i * 4 + 2]; emptyPx[i * 4 + 3] = 255;
      if (sil[i]) { const x = i % w, y = (i / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    await sharp(figPx, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9 }).toFile(`public/cards/fig/${id}.png`);
    await sharp(emptyPx, { raw: { width: w, height: h, channels: 4 } }).png({ palette: true, colours: 4, compressionLevel: 9 }).toFile(`public/cards/empty/${id}.png`);
    boxes[id] = { l: +(x0 / w * 100).toFixed(1), t: +(y0 / h * 100).toFixed(1), r: +(x1 / w * 100).toFixed(1), b: +(y1 / h * 100).toFixed(1) };
    console.log(id, JSON.stringify(boxes[id]));
  }
  const prev = fs.existsSync('public/cards/fig/boxes.json') ? JSON.parse(fs.readFileSync('public/cards/fig/boxes.json', 'utf8')) : {};
  fs.writeFileSync('public/cards/fig/boxes.json', JSON.stringify({ ...prev, ...boxes }));
})();
