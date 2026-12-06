"""Resize whatever originals already landed, then report coverage of the keys
the site actually references."""
import json
import os

from PIL import Image, ImageOps

ROOT = "E:/python/iceland-winter"
IMG_DIR = os.path.join(ROOT, "assets", "img")
MAX_W = 1000

for name in sorted(os.listdir(IMG_DIR)):
    path = os.path.join(IMG_DIR, name)
    if not name.lower().endswith((".jpg", ".jpeg", ".png")):
        continue
    try:
        im = Image.open(path)
        before = os.path.getsize(path) // 1024
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        if im.width > MAX_W:
            im = im.resize((MAX_W, int(im.height * MAX_W / im.width)), Image.LANCZOS)
        out = os.path.splitext(path)[0] + ".jpg"
        im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
        if out != path and os.path.exists(path):
            os.remove(path)
        print(f"{name:>24} {before:>5} KB -> {os.path.getsize(out)//1024:>4} KB  {im.width}x{im.height}")
    except Exception as e:  # noqa: BLE001
        print(f"{name} ERR {e}")

# coverage against data.js/data-extra.js
have = {os.path.splitext(f)[0] for f in os.listdir(IMG_DIR)}
need = set()
for f in ("assets/data.js", "assets/data-extra.js"):
    txt = open(os.path.join(ROOT, f), encoding="utf-8").read()
    for tok in txt.split('img: "')[1:]:
        need.add(tok.split('"')[0])

print("\nmissing:", ", ".join(sorted(need - have)) or "none")
print("have:", len(have), "need:", len(need))
