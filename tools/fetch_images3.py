"""Third pass: same as pass 2 but with polite pacing, exponential backoff on
429 and a contact-style User-Agent (Wikimedia asks for one)."""
import json
import time
import urllib.parse
import urllib.request

MISSING = {
    "vestrahorn": "Vestrahorn Stokksnes",
    "reykjadalur": "Reykjadalur hot river",
    "djupalonssandur": "Djupalonssandur",
    "stykkisholmur": "Stykkisholmur",
    "budir": "Budir church",
    "snaefellsjokull": "Snaefellsjokull",
    "akureyri": "Akureyri",
    "myvatn": "Myvatn lake",
    "husavik": "Husavik",
    "harpa": "Harpa concert hall Reykjavik",
    "perlan": "Perlan Reykjavik",
    "sky_lagoon": "Sky Lagoon",
    "sun_voyager": "Sun Voyager sculpture",
    "seltun": "Seltun geothermal",
    "kleifarvatn": "Kleifarvatn",
    "hveragerdi": "Hveragerdi",
    "landmannalaugar": "Landmannalaugar",
    "ice_cave": "Ice cave",
    "gunnuhver": "Gunnuhver",
    "bridge_america": "Bridge between continents",
    "bjarnarhofn": "Bjarnarhofn",
    "hvitserkur": "Hvitserkur",
    "glaumbaer": "Glaumbaer",
    "vidgelmir": "Vidgelmir",
    "langjokull": "Langjokull",
    "hero_iceland": "Iceland winter landscape",
    "south_coast": "Iceland south coast",
    "snaefellsnes": "Snaefellsnes",
    "golden_circle": "Gullfoss",
    "diamond": "Diamond beach Iceland",
    "reykjavik_nye": "Reykjavik fireworks",
    "myvatn_bath": "Myvatn Nature Baths",
    "east_fjords": "Eastfjords",
    "iceland_ring_road": "Route 1 Iceland",
    "reykjavik_christmas": "Reykjavik Christmas",
    "ice_cave_blue": "Blue ice cave",
    "aurora_iceland": "Aurora Iceland",
    "snaefellsnes_coast": "Snaefellsnes coast",
}
API = "https://commons.wikimedia.org/w/api.php"
UA = "IcelandWinterTripPlanner/1.0 (personal travel site; contact: alon@example.com)"


def get(url, tries=5):
    delay = 3.0
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and i < tries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise
    return None


def search(term):
    params = {
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": f"{term} filetype:bitmap", "gsrnamespace": "6",
        "gsrlimit": "10", "prop": "imageinfo", "iiprop": "url|mime", "iiurlwidth": "1600",
    }
    d = get(API + "?" + urllib.parse.urlencode(params))
    pages = (d.get("query") or {}).get("pages") or {}
    for p in sorted(pages.values(), key=lambda x: x.get("index", 99)):
        ii = (p.get("imageinfo") or [{}])[0]
        src = ii.get("thumburl") or ii.get("url")
        if not src or not (ii.get("mime") or "").startswith("image/"):
            continue
        name = p.get("title", "").lower()
        if any(b in name for b in ("map", "diagram", "logo", "coat of arms", "flag", ".svg", ".pdf", "chart", "graph")):
            continue
        return {"title": p.get("title"), "image": src, "page": ii.get("descriptionurl")}
    return None


with open("E:/python/iceland-winter/tools/images.json", encoding="utf-8") as f:
    out = json.load(f)

for i, (key, term) in enumerate(MISSING.items(), 1):
    try:
        res = search(term)
        if res:
            out[key] = res
        print(f"{i:>2} {key:>18} {'OK ' if res else 'NONE'} {str((res or {}).get('image'))[:90]}", flush=True)
    except Exception as e:  # noqa: BLE001
        print(f"{i:>2} {key:>18} ERR {e}", flush=True)
    time.sleep(2.0)

with open("E:/python/iceland-winter/tools/images.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("total with image:", sum(1 for v in out.values() if v.get("image")), "of", len(out))
