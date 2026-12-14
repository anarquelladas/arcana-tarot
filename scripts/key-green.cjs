// Pasa a alfa el fondo verde croma de un recorte devuelto por Gemini y lo recorta a la silueta.
// Uso: node scripts/key-green.cjs <entrada.jpg|png> <salida.webp> [anchoFinal=560]
const sharp = require('sharp');
(async () => {
  const [inp, out, W = '560'] = process.argv.slice(2);
  const { data, info } = await sharp(inp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const gr = g - Math.max(r, b); // cuanto mas verde que rojo/azul
    let a = gr > 60 ? 0 : gr < 25 ? 255 : Math.round((60 - gr) * 255 / 35);
    if (a > 0 && gr > 0) { // quita el reflejo verde de los bordes suaves
      const k = Math.min(1, gr / 60); data[i * 4 + 1] = Math.max(r, b) + Math.round((g - Math.max(r, b)) * (1 - k));
    }
    data[i * 4 + 3] = a;
    if (a > 128) { const x = i % w, y = (i / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const pad = 6;
  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: Math.max(0, x0 - pad), top: Math.max(0, y0 - pad), width: Math.min(w, x1 - x0 + 2 * pad), height: Math.min(h, y1 - y0 + 2 * pad) })
    .resize({ width: +W }).webp({ quality: 85 }).toFile(out);
  console.log(out);
})();
