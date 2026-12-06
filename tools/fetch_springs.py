"""Fetch a few more photos for the hot springs and lesser-known stops."""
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

WANTED = {
    "secret_lagoon": ["Secret Lagoon", "Gamla Laugin"],
    "hrunalaug": ["Hrunalaug"],
    "seljavallalaug": ["Seljavallalaug"],
    "laugarvatn_fontana": ["Laugarvatn", "Fontana"],
    "kvernufoss": ["Kvernufoss"],
    "fjallsarlon": ["Fjallsárlón"],
    "skalholt": ["Skálholt"],
    "sky_lagoon": ["Sky Lagoon"],
    "faxi": ["Faxi"],
}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=45) as r:
        return r.read()


def api(params):
    return json.loads(get(API + "?" + urllib.parse.urlencode(params)))


def page_thumb(title):
    try:
        d = api({"action": "query", "format": "json", "prop": "pageimages",
                 "pithumbsize": "1024", "titles": title, "redirects": "1"})
        for p in ((d.get("query") or {}).get("pages") or {}).values():
            t = (p.get("thumbnail") or {}).get("source")
            if t:
                return t
    except Exception:  # noqa: BLE001
        pass
    return None


def commons_thumb(term):
    try:
        d = api({"action": "query", "format": "json", "generator": "search",
                 "gsrsearch": f"{term} filetype:bitmap", "gsrnamespace": "6", "gsrlimit": "6",
                 "prop": "imageinfo", "iiprop": "url", "iiurlwidth": "1024"})
        for p in sorted(((d.get("query") or {}).get("pages") or {}).values(), key=lambda x: x.get("index", 99)):
            ii = (p.get("imageinfo") or [{}])[0]
            src = ii.get("thumburl") or ii.get("url")
            name = (p.get("title") or "").lower()
            if src and not any(b in name for b in ("map", "diagram", "logo", ".svg", "flag")):
                return src
    except Exception:  # noqa: BLE001
        pass
    return None


ok = 0
for key, titles in WANTED.items():
    dest = os.path.join(IMG_DIR, key + ".jpg")
    if os.path.exists(dest) and os.path.getsize(dest) > 20000:
        print(key, "exists")
        continue
    src = None
    for t in titles:
        src = page_thumb(t)
        if src:
            break
        time.sleep(2)
    if not src:
        for t in titles:
            src = commons_thumb(t)
            if src:
                break
            time.sleep(2)
    if not src:
        print(key, "MISS")
        time.sleep(8)
        continue
    try:
        data = get(src)
        im = Image.open(io.BytesIO(data))
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        if im.width > 1000:
            im = im.resize((1000, int(im.height * 1000 / im.width)), Image.LANCZOS)
        im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        print(key, "OK", im.size, os.path.getsize(dest) // 1024, "KB")
        ok += 1
    except Exception as e:  # noqa: BLE001
        print(key, "ERR", e)
    time.sleep(10)

# rebuild manifest
files = sorted(f for f in os.listdir(IMG_DIR) if f.lower().endswith(".jpg"))
out = {os.path.splitext(f)[0]: {"url": "assets/img/" + f} for f in files}
with open(os.path.join(ROOT, "assets", "images.js"), "w", encoding="utf-8") as fh:
    fh.write("// Generated — local copies from Wikimedia Commons.\n")
    fh.write("window.IMG = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print(f"\n{ok} new, {len(out)} total")
