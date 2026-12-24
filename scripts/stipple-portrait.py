# Gera a arte pontilhada do hero a partir do retrato:
#   python3 scripts/stipple-portrait.py src/assets/images/renan-portrait.webp src/assets/images/renan-stipple.webp
# Requer Pillow e NumPy. O buraco no topo da cabeça é uma elipse (cx, cy, rx, ry) em coordenadas do retrato.
import sys
from PIL import Image, ImageFilter
import numpy as np
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('L')
# recorte: cabeça e pescoço
x0, y0, x1, y1 = 150, 290, 510, 720
S = 1.5   # escala de trabalho (tamanho do grão)
crop = im.crop((x0, y0, x1, y1))
W, H = int((x1-x0)*S), int((y1-y0)*S)
crop = crop.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 120, 2))
a = np.asarray(crop).astype(float) / 255
# curva: fundo some, sombras ganham um pouco de ponto, luzes saturam
a = np.clip((a - 0.11) / 0.6, 0, 1) ** 0.85
yy, xx = np.mgrid[0:H, 0:W]
# corte da cabeça: elipse (em coordenadas originais → trabalho)
cx, cy, rx, ry = (326-x0)*S, (321-y0)*S, 126*S, 20*S
e = ((xx-cx)/rx)**2 + ((yy-cy)/ry)**2
above = yy < cy
a[above] = 0
# desvanece embaixo (pescoço/ombros) e nas laterais
fade = np.clip((H*0.98 - yy) / (H*0.33), 0, 1) ** 1.3
side = np.clip(1 - np.abs(xx - cx) / (W*0.62), 0, 1) ** 0.6
a = a * fade * np.maximum(side, (yy < H*0.6))
# buraco: interior escuro com granulado mínimo, borda frontal clara
hole = e <= 1
a[hole] = np.clip((yy[hole]-(cy-ry))/(2*ry), 0, 1)**3 * 0.12
rim = (e > 0.84) & (e <= 1.0)
a[rim & (yy >= cy)] = 0.75
a[rim & (yy < cy)] = 0.22
d = Image.fromarray((a*255).astype(np.uint8)).convert('1', dither=Image.FLOYDSTEINBERG)
dots = np.asarray(d).astype(np.uint8)
rgba = np.zeros((H, W, 4), np.uint8)
rgba[..., 0], rgba[..., 1], rgba[..., 2] = 241, 236, 227
rgba[..., 3] = dots * 255
# interior do buraco opaco e escuro (esconde o que estiver atrás)
inside = e <= 0.8
rgba[inside & (dots == 0)] = (8, 8, 9, 255)
img = Image.fromarray(rgba, 'RGBA').resize((W*2//1, H*2//1), Image.NEAREST) if len(sys.argv) > 3 else Image.fromarray(rgba, 'RGBA')
img.save(out, 'WEBP', lossless=True, quality=100, method=6)
print(img.size, 'hole', cx, cy, rx, ry)
