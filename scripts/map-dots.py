# Regenerates the dot grid inside the land outline of public/assets/world-map.svg.
# Usage: python3 scripts/map-dots.py public/assets/world-map.svg <spacing> <dot size> > out.svg
# Current map: spacing 5.6, dot size 1.7 (map units; the map is 1000 x 389).
import re, sys
from PIL import Image, ImageDraw
src, spacing, width = sys.argv[1], float(sys.argv[2]), sys.argv[3]
s = open(src).read()
paths = re.findall(r'<path d="([^"]+)"([^>]*)/>', s)
land_d, land_attrs = paths[0]
dots_attrs = paths[1][1]
# rasterise the land outline at 8x to test which grid points fall on land
S = 8
img = Image.new('L', (1000*S, 389*S), 0); dr = ImageDraw.Draw(img)
for sub in re.split(r'(?=M)', land_d):
    pts = [(float(x)*S, float(y)*S) for x, y in re.findall(r'(-?[\d.]+)[ ,](-?[\d.]+)', sub)]
    if len(pts) > 2: dr.polygon(pts, fill=255)
px = img.load()
row_h = spacing * 0.866  # hexagonal packing
out = []; r = 0; y = row_h / 2
while y < 389:
    x = (spacing / 2 if r % 2 else 0) + spacing / 2
    while x < 1000:
        if px[int(x*S), int(y*S)]: out.append(f"M{x:.1f} {y:.1f}h.01")
        x += spacing
    y += row_h; r += 1
dots_attrs = re.sub(r'stroke-width="[^"]+"', f'stroke-width="{width}"', dots_attrs)
dots_attrs = re.sub(r'stroke-opacity="[^"]+"', 'stroke-opacity="0.4"', dots_attrs)
head = s[:s.index('<path')]
print(head + f'<path d="{land_d}"{land_attrs}/>\n<path d="{"".join(out)}"{dots_attrs}/>\n</svg>')
sys.stderr.write(f"{len(out)} dots\n")
