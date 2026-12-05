"""Side-by-side composites: original (2x DPR, downscaled) on the left, ours on the right.
usage: python3 scripts/compare.py <original.png> <ours.png> <out_prefix> [segment_height=1200] [orig_scale=0.5]"""
import sys
from PIL import Image, ImageDraw
orig_p, ours_p, prefix = sys.argv[1:4]
seg = int(sys.argv[4]) if len(sys.argv) > 4 else 1200
scale = float(sys.argv[5]) if len(sys.argv) > 5 else 0.5
orig = Image.open(orig_p).convert("RGB")
orig = orig.resize((round(orig.width * scale), round(orig.height * scale)), Image.LANCZOS)
ours = Image.open(ours_p).convert("RGB")
W = max(orig.width, ours.width); H = max(orig.height, ours.height)
gap = 24
n = 0
for y in range(0, H, seg):
    h = min(seg, H - y)
    canvas = Image.new("RGB", (W * 2 + gap, h), (255, 0, 0))
    if y < orig.height: canvas.paste(orig.crop((0, y, orig.width, min(y + h, orig.height))), (0, 0))
    if y < ours.height: canvas.paste(ours.crop((0, y, ours.width, min(y + h, ours.height))), (W + gap, 0))
    d = ImageDraw.Draw(canvas); d.text((6, 6), f"ORIGINAL y={y}", fill=(255, 0, 0)); d.text((W + gap + 6, 6), f"OURS y={y}", fill=(255, 0, 0))
    canvas.save(f"{prefix}_{n:02d}.png"); n += 1
print(f"orig {orig.size} ours {ours.size} -> {n} composites of height {seg}")
