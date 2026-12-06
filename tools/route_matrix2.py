"""Routing for the revised (South/Southeast only) itineraries.

Every number on the site is derived from these measured legs.
"""
import json
import time
import urllib.request

P = {
    "kef_town": (64.0049, -22.5624),
    "kef_airport": (63.9850, -22.6056),
    "reykjavik": (64.1466, -21.9123),
    "thingvellir": (64.2559, -21.1299),
    "geysir": (64.3104, -20.3024),
    "gullfoss": (64.3271, -20.1199),
    "fludir": (64.1290, -20.3230),
    "selfoss": (63.9331, -20.9970),
    "hveragerdi": (64.0000, -21.1900),
    "hella": (63.8340, -20.4000),
    "hvolsvollur": (63.7520, -20.2230),
    "seljalandsfoss": (63.6156, -19.9887),
    "skogafoss": (63.5320, -19.5113),
    "solheimajokull": (63.4180, -19.3780),
    "seljavallalaug": (63.5657, -19.6100),
    "vik": (63.4187, -19.0060),
    "reynisfjara": (63.4044, -19.0452),
    "dyrholaey": (63.4020, -19.1260),
    "fjadrargljufur": (63.7700, -18.1720),
    "skaftafell": (64.0166, -16.9665),
    "jokulsarlon": (64.0784, -16.2306),
    "diamond_beach": (64.0440, -16.1800),
    "hali": (64.0660, -16.1000),
    "hofn": (64.2495, -15.2130),
    "vestrahorn": (64.2490, -14.9820),
    "seltun": (63.8960, -22.0550),
    "gunnuhver": (63.8193, -22.6845),
    "kleifarvatn": (63.9300, -21.9800),
    "brimketill": (63.7970, -22.5750),
    "reykjadalur": (64.0205, -21.2050),
    "kerid": (64.0412, -20.8850),
}

LEGS = [
    # Golden Circle variants
    ("kef_town", "thingvellir"), ("thingvellir", "geysir"), ("geysir", "gullfoss"),
    ("gullfoss", "fludir"), ("fludir", "selfoss"), ("gullfoss", "selfoss"),
    ("selfoss", "geysir"), ("geysir", "fludir"), ("fludir", "kerid"),
    ("reykjavik", "thingvellir"), ("reykjavik", "geysir"),
    # south coast
    ("fludir", "seljalandsfoss"), ("selfoss", "seljalandsfoss"),
    ("hvolsvollur", "seljalandsfoss"), ("selfoss", "hvolsvollur"),
    ("seljalandsfoss", "skogafoss"), ("skogafoss", "seljavallalaug"),
    ("seljavallalaug", "solheimajokull"), ("skogafoss", "solheimajokull"),
    ("solheimajokull", "vik"), ("vik", "solheimajokull"),
    ("vik", "reynisfjara"), ("vik", "dyrholaey"), ("vik", "hvolsvollur"),
    # east
    ("vik", "fjadrargljufur"), ("fjadrargljufur", "skaftafell"),
    ("skaftafell", "jokulsarlon"), ("jokulsarlon", "hali"),
    ("hali", "hofn"), ("hofn", "vestrahorn"), ("hali", "vestrahorn"),
    ("jokulsarlon", "vestrahorn"), ("skaftafell", "vik"),
    ("jokulsarlon", "vik"), ("hali", "vik"), ("hofn", "vik"),
    # return to capital
    ("vik", "reykjavik"), ("selfoss", "reykjavik"), ("hvolsvollur", "reykjavik"),
    ("vik", "reykjadalur"), ("reykjadalur", "reykjavik"),
    # reykjanes loop
    ("kef_town", "seltun"), ("seltun", "kleifarvatn"), ("kleifarvatn", "gunnuhver"),
    ("gunnuhver", "brimketill"), ("brimketill", "kef_town"),
    ("kef_town", "hveragerdi"), ("hveragerdi", "selfoss"),
    ("reykjavik", "kef_airport"),
]


def fetch(a, b):
    (la1, lo1), (la2, lo2) = P[a], P[b]
    url = (
        "https://router.project-osrm.org/route/v1/driving/"
        f"{lo1},{la1};{lo2},{la2}?overview=false&alternatives=false"
    )
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                d = json.load(r)
            route = d["routes"][0]
            return round(route["distance"] / 1000.0, 1), round(route["duration"] / 60.0)
        except Exception as e:  # noqa: BLE001
            if attempt == 3:
                return None, str(e)
            time.sleep(1.5 * (attempt + 1))


out = {}
for a, b in LEGS:
    km, mins = fetch(a, b)
    out[f"{a}>{b}"] = {"km": km, "min_summer": mins}
    print(f"{a:>16} -> {b:<16} {km} km  {mins} min", flush=True)
    time.sleep(0.3)

with open("E:/python/iceland-winter/tools/route_matrix2.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("saved")
