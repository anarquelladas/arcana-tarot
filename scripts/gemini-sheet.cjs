// Monta una lamina 3x2 de recortes (public/cards/scene/<id>.webp) sobre verde croma para mandarsela a Gemini,
// y la parte de nuevo en recortes con alfa cuando vuelve.
// Uso: node scripts/gemini-sheet.cjs make <salida.png> id1 id2 id3 id4 id5 id6
//      node scripts/gemini-sheet.cjs split <devuelta.jpg> <carpeta salida> id1 ... id6
const sharp = require('sharp');
const fs = require('fs');
const CW = 640, CH = 900, COLS = 3, ROWS = 2, GREEN = { r: 0, g: 177, b: 64 };
(async () => {
  const [mode, a, b, ...rest] = process.argv.slice(2);
  if (mode === 'make') {
    const ids = [b, ...rest];
    const comps = [];
    for (let i = 0; i < ids.length; i++) {
      const img = await sharp(`public/cards/scene/${ids[i]}.webp`).resize({ width: CW - 60, height: CH - 60, fit: 'inside' }).toBuffer({ resolveWithObject: true });
      comps.push({ input: img.data, left: (i % COLS) * CW + Math.round((CW - img.info.width) / 2), top: Math.floor(i / COLS) * CH + Math.round((CH - img.info.height) / 2) });
    }
    await sharp({ create: { width: CW * COLS, height: CH * ROWS, channels: 3, background: GREEN } }).composite(comps).png().toFile(a);
    console.log(a);
  } else {
    // split: quita el verde de toda la lamina, agrupa por siluetas (no por cuadricula fija) y asigna cada grupo a su celda por el centro
    const outDir = b, idList = rest;
    fs.mkdirSync(outDir, { recursive: true });
    const { data, info } = await sharp(a).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const w = info.width, h = info.height;
    const al = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const r = data[i * 4], g = data[i * 4 + 1], bl = data[i * 4 + 2];
      const gr = g - Math.max(r, bl);
      const A = gr > 60 ? 0 : gr < 25 ? 255 : Math.round((60 - gr) * 255 / 35);
      if (A > 0 && gr > 0) { const k = Math.min(1, gr / 60); data[i * 4 + 1] = Math.max(r, bl) + Math.round((g - Math.max(r, bl)) * (1 - k)); }
      data[i * 4 + 3] = A; al[i] = A > 128 ? 1 : 0;
    }
    // dilatar (caja 14 px) para unir las partes de una misma pieza y etiquetar
    const R = 14, tmp = new Uint8Array(w * h), dil = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) { let c = 0; const row = y * w; for (let x = -R; x < w; x++) { if (x + R < w) c += al[row + x + R]; if (x - R - 1 >= 0) c -= al[row + x - R - 1]; if (x >= 0) tmp[row + x] = c > 0 ? 1 : 0; } }
    for (let x = 0; x < w; x++) { let c = 0; for (let y = -R; y < h; y++) { if (y + R < h) c += tmp[(y + R) * w + x]; if (y - R - 1 >= 0) c -= tmp[(y - R - 1) * w + x]; if (y >= 0) dil[y * w + x] = c > 0 ? 1 : 0; } }
    const lab = new Int32Array(w * h); let n = 0; const sizes = [0], bb = [null], st = [];
    for (let i = 0; i < w * h; i++) if (dil[i] && !lab[i]) {
      n++; let c = 0, x0 = w, y0 = h, x1 = 0, y1 = 0; st.push(i); lab[i] = n;
      while (st.length) { const q = st.pop(); c++; const x = q % w, y = (q / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const j = yy * w + xx; if (dil[j] && !lab[j]) { lab[j] = n; st.push(j); } } }
      sizes[n] = c; bb[n] = [x0, y0, x1, y1];
    }
    const big = Math.max(...sizes.slice(1));
    const groups = idList.map(() => []);
    for (let k = 1; k <= n; k++) if (sizes[k] > big * 0.02) {
      const cx = (bb[k][0] + bb[k][2]) / 2, cy = (bb[k][1] + bb[k][3]) / 2;
      const col = Math.min(COLS - 1, Math.floor(cx / (w / COLS))), row = Math.min(ROWS - 1, Math.floor(cy / (h / ROWS)));
      const idx = row * COLS + col; if (idx < idList.length) groups[idx].push(k);
    }
    for (let i = 0; i < idList.length; i++) {
      if (!groups[i].length) { console.log(idList[i], 'SIN PIEZA'); continue; }
      const set = new Set(groups[i]); let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (const k of set) { x0 = Math.min(x0, bb[k][0]); y0 = Math.min(y0, bb[k][1]); x1 = Math.max(x1, bb[k][2]); y1 = Math.max(y1, bb[k][3]); }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, pix = Buffer.alloc(bw * bh * 4);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const si = (y + y0) * w + (x + x0), di = (y * bw + x) * 4; const keep = set.has(lab[si]); pix[di] = data[si * 4]; pix[di + 1] = data[si * 4 + 1]; pix[di + 2] = data[si * 4 + 2]; pix[di + 3] = keep ? data[si * 4 + 3] : 0; }
      await sharp(pix, { raw: { width: bw, height: bh, channels: 4 } }).extract({ left: 0, top: 0, width: bw, height: bh }).resize({ width: 560, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`${outDir}/${idList[i]}.webp`);
      console.log(idList[i], bw, bh, set.size);
    }
  }
})();
