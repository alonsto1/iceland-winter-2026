"""Discover which of our planned hotels actually exist in the Nuitee inventory."""
import json
import os
import sys
import time

import requests

sys.stdout.reconfigure(encoding="utf-8")
KEY = ""
for line in open(os.path.join(os.path.dirname(__file__), "..", ".env.local"), encoding="utf-8-sig"):
    if line.startswith("LITEAPI_KEY="):
        KEY = line.split("=", 1)[1].strip()

H = {"X-API-Key": KEY, "Accept": "application/json"}
BASE = "https://api.liteapi.travel/v3.0"

TOWNS = ["Keflavik", "Fludir", "Selfoss", "Vik", "Hali", "Hofn", "Reykjavik"]

out = {}
for town in TOWNS:
    try:
        r = requests.get(BASE + "/data/hotels", headers=H,
                         params={"countryCode": "IS", "cityName": town, "limit": 60}, timeout=60)
        d = r.json()
        rows = d.get("data") or []
        out[town] = [{"id": h.get("id"), "name": h.get("name"), "stars": h.get("stars"),
                      "addr": h.get("address"), "lat": h.get("latitude"), "lng": h.get("longitude")} for h in rows]
        print(f"{town:>10}: {len(rows)} hotels  status={r.status_code}")
        for h in out[town][:40]:
            print("    ", h["id"], "|", h["name"])
    except Exception as e:  # noqa: BLE001
        print(town, "ERR", e)
        out[town] = []
    time.sleep(1.5)

with open(os.path.join(os.path.dirname(__file__), "hotels_is.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("saved tools/hotels_is.json")
