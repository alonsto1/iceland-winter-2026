"""Fetch real driving distances/durations from the public OSRM demo server.

Used to ground the website's km / hour figures in actual road routing rather
than straight-line guesses. Winter times in the site apply a documented
multiplier on top of these (summer, dry-road) values.
"""
import json
import time
import urllib.request

P = {
    "kef_airport": (63.9850, -22.6056),
    "kef_town": (64.0049, -22.5624),
    "blue_lagoon": (63.8804, -22.4495),
    "reykjavik": (64.1466, -21.9123),
    "thingvellir": (64.2559, -21.1299),
    "geysir": (64.3104, -20.3024),
    "gullfoss": (64.3271, -20.1199),
    "kerid": (64.0412, -20.8850),
    "selfoss": (63.9331, -20.9970),
    "hella": (63.8340, -20.4000),
    "hvolsvollur": (63.7520, -20.2230),
    "seljalandsfoss": (63.6156, -19.9887),
    "skogafoss": (63.5320, -19.5113),
    "solheimajokull": (63.4180, -19.3780),
    "vik": (63.4187, -19.0060),
    "reynisfjara": (63.4044, -19.0452),
    "fjadrargljufur": (63.7700, -18.1720),
    "skaftafell": (64.0166, -16.9665),
    "jokulsarlon": (64.0784, -16.2306),
    "diamond_beach": (64.0440, -16.1800),
    "hali": (64.0660, -16.1000),
    "hofn": (64.2495, -15.2130),
    "reykjadalur": (64.0205, -21.2050),
    "borgarnes": (64.5380, -21.9200),
    "kirkjufell": (64.9410, -23.3070),
    "arnarstapi": (64.7660, -23.6330),
    "djupalonssandur": (64.7522, -23.8944),
    "stykkisholmur": (65.0750, -22.7300),
    "grundarfjordur": (64.9240, -23.2630),
    "hvammstangi": (65.4000, -20.9500),
    "blonduos": (65.6600, -20.2800),
    "akureyri": (65.6835, -18.1002),
    "godafoss": (65.6830, -17.5500),
    "myvatn": (65.5700, -17.0400),
    "husavik": (66.0449, -17.3389),
}

LEGS = [
    ("kef_town", "thingvellir"), ("thingvellir", "geysir"), ("geysir", "gullfoss"),
    ("gullfoss", "selfoss"), ("selfoss", "hella"),
    ("hella", "seljalandsfoss"), ("seljalandsfoss", "skogafoss"),
    ("skogafoss", "solheimajokull"), ("solheimajokull", "vik"),
    ("vik", "reynisfjara"), ("vik", "fjadrargljufur"), ("fjadrargljufur", "skaftafell"),
    ("skaftafell", "jokulsarlon"), ("jokulsarlon", "hali"), ("hali", "hofn"),
    ("hali", "vik"), ("vik", "reykjadalur"), ("reykjadalur", "reykjavik"),
    ("reykjavik", "kef_airport"), ("kef_airport", "blue_lagoon"),
    ("kef_town", "kirkjufell"), ("kirkjufell", "arnarstapi"), ("arnarstapi", "djupalonssandur"),
    ("djupalonssandur", "stykkisholmur"), ("stykkisholmur", "borgarnes"),
    ("borgarnes", "hella"), ("kef_town", "reykjavik"),
    ("borgarnes", "hvammstangi"), ("hvammstangi", "blonduos"), ("blonduos", "akureyri"),
    ("akureyri", "godafoss"), ("godafoss", "myvatn"), ("myvatn", "husavik"),
    ("husavik", "akureyri"), ("akureyri", "blonduos"), ("blonduos", "borgarnes"),
    ("jokulsarlon", "vik"), ("hofn", "vik"), ("skaftafell", "hali"),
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
                data = json.load(r)
            route = data["routes"][0]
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
    time.sleep(0.35)

with open("E:/python/iceland-winter/tools/route_matrix.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("saved")
