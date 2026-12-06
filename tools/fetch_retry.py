"""Slow retry for the last few keys that hit 429."""
import io
import json
import os
import time
import urllib.parse
import urllib.request

from PIL import Image, ImageOps

ROOT = "E:/python/iceland-winter"
IMG_DIR = os.path.join(ROOT, "assets", "img")
UA = "IcelandWinterTripPlanner/1.0 (personal travel site)"
API = "https://en.wikipedia.org/w/api.php"

RETRY = ["ice_cave", "akureyri", "budir", "stykkisholmur", "djupalonssandur", "glaumbaer", "bridge_america"]

raw = json.load(open(os.path.join(ROOT, "tools", "images.json"), encoding="utf-8"))
raw.setdefault("ice_cave", raw.get("ice_cave_blue", {}))


def api(params):
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(r)


def thumb_for(title):
    if not title:
        return None
    if title.lower().startswith("file:"):
        d = api({"action": "query", "format": "json", "prop": "imageinfo",
                 "iiprop": "url", "iiurlwidth": "1024", "titles": title})
        for p in ((d.get("query") or {}).get("pages") or {}).values():
            ii = (p.get("imageinfo") or [{}])[0]
            return ii.get("thumburl") or ii.get("url")
    d = api({"action": "query", "format": "json", "prop": "pageimages",
             "pithumbsize": "1024", "titles": title})
    for p in ((d.get("query") or {}).get("pages") or {}).values():
        t = (p.get("thumbnail") or {}).get("source")
        if t:
            return t
    return None


for key in RETRY:
    meta = raw.get(key) or {}
    try:
        src = thumb_for(meta.get("title"))
        if not src:
            print(key, "no thumb")
            continue
        req = urllib.request.Request(src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            data = r.read()
        im = Image.open(io.BytesIO(data))
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        if im.width > 1000:
            im = im.resize((1000, int(im.height * 1000 / im.width)), Image.LANCZOS)
        im.save(os.path.join(IMG_DIR, key + ".jpg"), "JPEG", quality=82, optimize=True, progressive=True)
        print(key, "OK", im.size)
    except Exception as e:  # noqa: BLE001
        print(key, "ERR", e)
    time.sleep(14)

# rebuild images.js
MAP = {k: v for k, v in raw.items()}
out = {}
for f in sorted(os.listdir(IMG_DIR)):
    if f.lower().endswith(".jpg"):
        k = os.path.splitext(f)[0]
        out[k] = {"url": "assets/img/" + f, "title": (MAP.get(k) or {}).get("title")}
with open(os.path.join(ROOT, "assets", "images.js"), "w", encoding="utf-8") as fh:
    fh.write("// Generated — local copies from Wikimedia Commons.\n")
    fh.write("window.IMG = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print(len(out), "images")
