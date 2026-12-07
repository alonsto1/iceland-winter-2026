"""Probe the Nuitee/LiteAPI rates payload and print its real shape."""
import json
import os
import sys

import requests

sys.stdout.reconfigure(encoding="utf-8")
KEY = os.environ.get("LITEAPI_KEY", "")
if not KEY:
    # read from local, git-ignored file
    p = os.path.join(os.path.dirname(__file__), "..", ".env.local")
    for line in open(p, encoding="utf-8"):
        if line.startswith("LITEAPI_KEY="):
            KEY = line.split("=", 1)[1].strip()

H = {"X-API-Key": KEY, "Accept": "application/json", "Content-Type": "application/json"}
BASE = "https://api.liteapi.travel/v3.0"

body = {
    "hotelIds": ["lp655470bd"],
    "checkin": "2026-12-25",
    "checkout": "2026-12-26",
    "currency": "EUR",
    "guestNationality": "IL",
    "occupancies": [{"adults": 2, "children": []}],
    "roomQuantity": 1,
    "limit": 3,
    "maxRatesPerHotel": 1,
}
r = requests.post(BASE + "/hotels/rates", headers=H, json=body, timeout=60)
print("status", r.status_code)
d = r.json()
print("top keys:", list(d.keys()))
print(json.dumps(d, ensure_ascii=False, indent=1)[:2500])
