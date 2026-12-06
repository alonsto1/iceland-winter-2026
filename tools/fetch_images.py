"""Resolve real, hotlink-friendly photos for each attraction via the
Wikipedia REST API (returns upload.wikimedia.org URLs).

Avoids fabricating image URLs and keeps the site honest: if a page has no
lead image we record null and the UI falls back to a designed placeholder.
"""
import json
import time
import urllib.parse
import urllib.request

TITLES = {
    "thingvellir": "Þingvellir",
    "geysir": "Geysir",
    "gullfoss": "Gullfoss",
    "kerid": "Kerið",
    "seljalandsfoss": "Seljalandsfoss",
    "skogafoss": "Skógafoss",
    "solheimajokull": "Sólheimajökull",
    "vik": "Vík í Mýrdal",
    "reynisfjara": "Reynisfjara",
    "dverghamrar": "Dverghamrar",
    "fjadrargljufur": "Fjaðrárgljúfur",
    "skaftafell": "Skaftafell",
    "svartifoss": "Svartifoss",
    "jokulsarlon": "Jökulsárlón",
    "diamond_beach": "Breiðamerkursandur",
    "hofn": "Höfn",
    "vestrahorn": "Vestrahorn",
    "reykjadalur": "Reykjadalur",
    "hellisheidi": "Hellisheiði",
    "kirkjufell": "Kirkjufell",
    "arnarstapi": "Arnarstapi",
    "djupalonssandur": "Djúpalónssandur",
    "stykkisholmur": "Stykkishólmur",
    "budir": "Búðir",
    "snaefellsjokull": "Snæfellsjökull",
    "akureyri": "Akureyri",
    "godafoss": "Goðafoss",
    "myvatn": "Mývatn",
    "husavik": "Húsavík",
    "dettifoss": "Dettifoss",
    "reykjavik": "Reykjavík",
    "hallgrimskirkja": "Hallgrímskirkja",
    "harpa": "Harpa (concert hall)",
    "perlan": "Perlan",
    "sky_lagoon": "Sky Lagoon",
    "blue_lagoon": "Blue Lagoon (geothermal spa)",
    "sun_voyager": "Sun Voyager",
    "seltun": "Seltún",
    "kleifarvatn": "Kleifarvatn",
    "hveragerdi": "Hveragerði",
    "landmannalaugar": "Landmannalaugar",
    "hero": "Aurora",
    "hero2": "Iceland",
    "ice_cave": "Ice cave",
    "glacier_lagoon": "Jökulsárlón",
    "aurora": "Aurora",
    "gunnuhver": "Gunnuhver",
    "bridge_america": "Bridge between continents",
    "bjarnarhofn": "Bjarnarhöfn",
    "hvitserkur": "Hvítserkur",
    "glaumbaer": "Glaumbær",
    "vidgelmir": "Víðgelmir",
    "langjokull": "Langjökull",
}

BASE = "https://en.wikipedia.org/api/rest_v1/page/summary/"


def fetch(title):
    url = BASE + urllib.parse.quote(title.replace(" ", "_"), safe="")
    req = urllib.request.Request(url, headers={"User-Agent": "IcelandTripPlanner/1.0 (personal trip)"})
    with urllib.request.urlopen(req, timeout=25) as r:
        d = json.load(r)
    orig = (d.get("originalimage") or {}).get("source")
    thumb = (d.get("thumbnail") or {}).get("source")
    return {"title": d.get("title"), "image": orig or thumb, "thumb": thumb, "desc": (d.get("description") or "")[:160]}


out = {}
for key, title in TITLES.items():
    try:
        out[key] = fetch(title)
    except Exception as e:  # noqa: BLE001
        out[key] = {"title": title, "image": None, "error": str(e)}
    print(f"{key:>18} {str(out[key].get('image'))[:95]}", flush=True)
    time.sleep(0.2)

with open("E:/python/iceland-winter/tools/images.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("saved", sum(1 for v in out.values() if v.get("image")), "of", len(out))
