"""Second pass: fill missing photos using the Wikimedia Commons search API.

Takes the best-matching bitmap file for each term. Keeps everything on
upload.wikimedia.org (hotlink-friendly, stable filenames).
"""
import json
import time
import urllib.parse
import urllib.request

MISSING = {
    "vestrahorn": "Vestrahorn Stokksnes",
    "reykjadalur": "Reykjadalur hot spring river",
    "djupalonssandur": "Djupalonssandur shipwreck",
    "stykkisholmur": "Stykkisholmur harbour",
    "budir": "Budir black church Snaefellsnes",
    "snaefellsjokull": "Snaefellsjokull glacier",
    "akureyri": "Akureyri town Iceland",
    "myvatn": "Lake Myvatn",
    "husavik": "Husavik harbour",
    "harpa": "Harpa Reykjavik concert hall",
    "perlan": "Perlan Reykjavik",
    "sky_lagoon": "Sky Lagoon Iceland",
    "sun_voyager": "Sun Voyager Reykjavik",
    "seltun": "Seltun Krysuvik geothermal",
    "kleifarvatn": "Kleifarvatn lake",
    "hveragerdi": "Hveragerdi Iceland",
    "landmannalaugar": "Landmannalaugar",
    "ice_cave": "ice cave Iceland glacier",
    "gunnuhver": "Gunnuhver geothermal",
    "bridge_america": "Bridge between continents Iceland",
    "bjarnarhofn": "Bjarnarhofn shark museum",
    "hvitserkur": "Hvitserkur rock",
    "glaumbaer": "Glaumbaer turf houses",
    "vidgelmir": "Vidgelmir lava cave",
    "langjokull": "Langjokull glacier",
    "hero_iceland": "Iceland landscape aurora",
    "south_coast": "Iceland south coast road",
    "snaefellsnes": "Snaefellsnes peninsula",
    "golden_circle": "Gullfoss winter",
    "diamond": "Diamond beach iceberg",
    "reykjavik_nye": "Reykjavik fireworks",
    "what_to_wear": "Iceland winter clothing",
    "myvatn_bath": "Myvatn nature baths",
    "snaefellsnes_church": "Budir church",
    "east_fjords": "Eastfjords Iceland",
    "iceland_ring_road": "Route 1 Iceland road",
}

API = "https://commons.wikimedia.org/w/api.php"


def search(term):
    params = {
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": f"{term} filetype:bitmap",
        "gsrnamespace": "6",
        "gsrlimit": "8",
        "prop": "imageinfo",
        "iiprop": "url|mime",
        "iiurlwidth": "1600",
    }
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "IcelandTripPlanner/1.0 (personal trip)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        d = json.load(r)
    pages = (d.get("query") or {}).get("pages") or {}
    best = None
    for p in sorted(pages.values(), key=lambda x: x.get("index", 99)):
        ii = (p.get("imageinfo") or [{}])[0]
        mime = ii.get("mime", "")
        src = ii.get("thumburl") or ii.get("url")
        if not src or not mime.startswith("image/"):
            continue
        name = p.get("title", "").lower()
        if any(b in name for b in ("map", "diagram", "logo", "coat of arms", "flag", ".svg", ".pdf", "chart")):
            continue
        best = {"title": p.get("title"), "image": src, "page": ii.get("descriptionurl")}
        break
    return best


try:
    with open("E:/python/iceland-winter/tools/images.json", encoding="utf-8") as f:
        out = json.load(f)
except FileNotFoundError:
    out = {}

for key, term in MISSING.items():
    try:
        res = search(term)
        out[key] = res or {"image": None}
        print(f"{key:>18} {str((res or {}).get('image'))[:100]}", flush=True)
    except Exception as e:  # noqa: BLE001
        out[key] = {"image": None, "error": str(e)}
        print(f"{key:>18} ERROR {e}", flush=True)
    time.sleep(0.25)

with open("E:/python/iceland-winter/tools/images.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("total with image:", sum(1 for v in out.values() if v.get("image")), "of", len(out))
