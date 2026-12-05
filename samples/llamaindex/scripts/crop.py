import sys
from PIL import Image
src, prefix = sys.argv[1], sys.argv[2]
step = int(sys.argv[3]) if len(sys.argv) > 3 else 1400
im = Image.open(src); W, H = im.size
i = 0; y = 0
while y < H:
    im.crop((0, y, W, min(y + step, H))).save(f"{prefix}_{i}.png"); i += 1; y += step
print(f"{i} crops of {W}x{step} from {W}x{H}")
