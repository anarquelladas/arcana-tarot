"""Recorta la hoja de trinkets sobre verde croma -> public/trinkets/NAME.webp (RGBA). 3 filas x 6."""
import os, sys
import numpy as np
from scipy import ndimage as ndi
from PIL import Image

NAMES = ['locket', 'key', 'ring', 'eye', 'cross', 'rosary',
         'coin', 'padlock', 'moon', 'acorn', 'feather', 'cup',
         'hand', 'compass', 'star', 'fleur', 'crest', 'heart']
im = Image.open('tools/trinkets-green-gemini-original.jpeg').convert('RGB')
a = np.array(im).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
green = g - np.maximum(r, b)
alpha = np.clip(1 - (green - 25) / 60.0, 0, 1)
hard = ndi.binary_opening(alpha > 0.5, iterations=2)
lbl, n = ndi.label(ndi.binary_closing(hard, iterations=6))
items = []
for i, sl in enumerate(ndi.find_objects(lbl), 1):
    if (lbl[sl] == i).sum() < 1500: continue
    items.append(((sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2, i, sl))
print('componentes', len(items))
items.sort(key=lambda t: t[0])
ys = np.array([t[0] for t in items]); cuts = np.sort(np.argsort(np.diff(ys))[-2:])
rows = [items[:cuts[0]+1], items[cuts[0]+1:cuts[1]+1], items[cuts[1]+1:]]
print([len(x) for x in rows])
if [len(x) for x in rows] != [6, 6, 6]: sys.exit('no son 6+6+6')
# quitar el verde residual en el borde
spill = np.clip(g - np.maximum(r, b), 0, None)
a[..., 1] = g - spill * 0.9
os.makedirs('public/trinkets', exist_ok=True)
k = 0
for row in rows:
    for cy, cx, i, sl in sorted(row, key=lambda t: t[1]):
        pad = 6
        y0, y1 = max(sl[0].start - pad, 0), sl[0].stop + pad
        x0, x1 = max(sl[1].start - pad, 0), sl[1].stop + pad
        rgba = np.dstack([np.clip(a[y0:y1, x0:x1], 0, 255), alpha[y0:y1, x0:x1] * 255]).astype(np.uint8)
        o = Image.fromarray(rgba, 'RGBA'); o.save(f'public/trinkets/{NAMES[k]}.webp', quality=92, method=6)
        k += 1
print('ok', k)
