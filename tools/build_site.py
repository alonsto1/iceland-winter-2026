"""Split the single-page site into a summary page + topic pages.

Source of truth stays index.html (the full single page). This script extracts
each <section id="..."> block and re-assembles it into separate documents with
shared chrome, so navigation/footer can never drift between pages.

Summary page  = hero + overview (numbers) + map + "explore" cards
Topic pages   = itinerary, stays, attractions, springs, nye, essentials+sources
"""
import io
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Source of truth is the backed-up single page; index.html is a build output.
SRC = os.path.join(ROOT, "tools", "_source_single.html")

html = io.open(SRC, encoding="utf-8").read()

# ---- extract <section id="x"> ... </section> blocks -------------------------
sections = {}
for m in re.finditer(r'<section[^>]*\bid="([a-z\-]+)"[^>]*>', html):
    sid = m.group(1)
    start = m.start()
    end = html.find("</section>", start)
    if end == -1:
        continue
    sections[sid] = html[start:end + len("</section>")]

missing = [s for s in ("overview", "itinerary", "map-section", "stays", "attractions",
                       "springs", "nye", "essentials", "sources") if s not in sections]
if missing:
    raise SystemExit("missing sections: " + ", ".join(missing))

# hero block lives outside <main>
hm = re.search(r'<section class="hero" id="top">.*?</section>', html, re.S)
hero = hm.group(0) if hm else ""

# ---- shared chrome ---------------------------------------------------------
HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta name="theme-color" content="#050b12" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='6' fill='%2337e0c1'/%3E%3Cpath d='M4 17l5-9 3 5 2-3 3 7z' fill='%2304120f'/%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Heebo:wght@300;400;500;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
<link rel="stylesheet" href="assets/styles.css?v=20261209a" />
</head>
<body data-page="{page}">

<header class="topbar" id="topbar">
  <div class="topbar-inner">
    <a class="brand" href="index.html">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18l5-9 3 5 2-3 3 7z"/><circle cx="17.5" cy="5.5" r="2"/></svg>
      </span>
      <span class="brand-text"><b>ICELAND</b><i>winter 2026/27</i></span>
    </a>
    <nav class="nav" id="nav">
      <a href="index.html" data-nav="summary">Overview</a>
      <a href="itinerary.html" data-nav="itinerary">Itinerary</a>
      <a href="stays.html" data-nav="stays">Stays</a>
      <a href="attractions.html" data-nav="attractions">Attractions</a>
      <a href="springs.html" data-nav="springs">Hot springs</a>
      <a href="nye.html" data-nav="nye">New Year</a>
      <a href="essentials.html" data-nav="essentials">Essentials</a>
    </nav>
    <div class="topbar-actions">
      <button class="btn icon" id="menuBtn" aria-label="Menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
  <div class="mobile-menu" id="mobileMenu" hidden></div>
</header>
"""

FOOT = """
<footer class="footer">
  <div class="wrap footer-inner">
    <div>
      <b>Iceland · Winter Road Trip Planner</b>
      <p class="muted small">25 Dec 2026 – 1 Jan 2027 · Keflavík → Golden Circle → South Coast → Vatnajökull → Reykjavík</p>
    </div>
    <div class="footer-links">
      <a href="itinerary.html">Itinerary</a><a href="stays.html">Stays</a><a href="attractions.html">Attractions</a><a href="essentials.html">Safety</a>
    </div>
  </div>
</footer>

<div class="toast" id="toast" hidden></div>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script src="assets/images.js?v=20261209a"></script>
<script src="assets/data.js?v=20261209a"></script>
<script src="assets/site-config.js?v=20261209a"></script>
<script src="assets/data-extra.js?v=20261209a"></script>
<script src="assets/data-places-extra.js?v=20261209a"></script>
<script src="assets/data-route-a.js?v=20261209a"></script>
<script src="assets/data-gems.js?v=20261209a"></script>
<script src="assets/prices.js?v=20261209a"></script>
<script src="assets/geo.js?v=20261209a"></script>
<script src="assets/sun.js?v=20261209a"></script>
<script src="assets/app.js?v=20261209a"></script>
</body>
</html>
"""

EXPLORE = """
<section class="section explore" id="explore">
  <div class="wrap">
    <div class="sec-head">
      <p class="kicker">Go deeper</p>
      <h2>Everything else, one page at a time</h2>
      <p class="sec-sub he" dir="rtl">העמוד הזה הוא התקציר. כל נושא מקבל עמוד משלו — כדי שאפשר יהיה לקרוא אותו בנייד בלי לגלול עשרים אלף פיקסלים.</p>
    </div>
    <div class="explore-grid">
      <a class="explore-card" href="itinerary.html">
        <span class="ex-num">01</span><h3>Itinerary</h3>
        <p>שבעה ימים, שעה־שעה: זריחה, שקיעה, עצירות, וארוחת ערב.</p>
        <span class="ex-meta">day-by-day →</span>
      </a>
      <a class="explore-card" href="stays.html">
        <span class="ex-num">02</span><h3>Stays</h3>
        <p>ארבעה בלוקי לינה, מחירים חיים, וקישורי הזמנה לתאריכים אמיתיים.</p>
        <span class="ex-meta">4 blocks · 5 nights →</span>
      </a>
      <a class="explore-card" href="attractions.html">
        <span class="ex-num">03</span><h3>Attractions</h3>
        <p>53 מקומות ועוד 10 פינות פראיות — עם זמן ביקור, מחיר ומצב חורף.</p>
        <span class="ex-meta">full catalogue →</span>
      </a>
      <a class="explore-card" href="springs.html">
        <span class="ex-num">04</span><h3>Hot springs</h3>
        <p>תשע בריכות, כולל שתיים פראיות בלי חשמל — טובות יותר בחושך.</p>
        <span class="ex-meta">after dark →</span>
      </a>
      <a class="explore-card" href="nye.html">
        <span class="ex-num">05</span><h3>New Year's Eve</h3>
        <p>מדורות, זיקוקים, איפה לעמוד בחצות, ולוגיסטיקת 1 בינואר.</p>
        <span class="ex-meta">31 Dec →</span>
      </a>
      <a class="explore-card" href="essentials.html">
        <span class="ex-num">06</span><h3>Essentials</h3>
        <p>רכב, כבישים, שלוש דרגות מזג אוויר, עלויות, ומה אורזים.</p>
        <span class="ex-meta">safety & money →</span>
      </a>
    </div>
  </div>
</section>
"""

PAGES = [
    ("index.html", "summary", "Iceland Winter Road Trip · 25 Dec 2026 – 1 Jan 2027",
     "Winter road trip planner for Iceland: the balanced itinerary, live hotel prices, map and day-by-day plan.",
     hero + "\n<main>\n" + sections["overview"] + "\n" + sections["map-section"] + "\n" + EXPLORE + "\n</main>"),
    ("itinerary.html", "itinerary", "Itinerary · Iceland Winter Road Trip",
     "Day-by-day winter itinerary for the Golden Circle, South Coast and Vatnajökull.",
     '<main class="subpage">\n' + sections["itinerary"] + "\n</main>"),
    ("stays.html", "stays", "Stays & live prices · Iceland Winter Road Trip",
     "Four booking blocks, live availability and dated Booking/Airbnb links.",
     '<main class="subpage">\n' + sections["stays"] + "\n</main>"),
    ("attractions.html", "attractions", "Attractions · Iceland Winter Road Trip",
     "53 winter attractions plus 10 wild, quiet stops with visit time, price and access conditions.",
     '<main class="subpage">\n' + sections["gems"] + "\n" + sections["attractions"] + "\n</main>"),
    ("springs.html", "springs", "Hot springs · Iceland Winter Road Trip",
     "Nine geothermal pools on the route, including remote ones that work after dark.",
     '<main class="subpage">\n' + sections["springs"] + "\n</main>"),
    ("nye.html", "nye", "New Year's Eve in Reykjavík · Iceland Winter Road Trip",
     "Bonfires, fireworks, midnight viewpoints and 1 January airport logistics.",
     '<main class="subpage">\n' + sections["nye"] + "\n</main>"),
    ("essentials.html", "essentials", "Essentials · Iceland Winter Road Trip",
     "Car hire, road rules, weather tiers, costs and packing for an Icelandic winter.",
     '<main class="subpage">\n' + sections["essentials"] + "\n" + sections["sources"] + "\n</main>"),
]

written = []
for fname, page, title, desc, body in PAGES:
    doc = HEAD.format(title=title, desc=desc, page=page) + body + FOOT
    io.open(os.path.join(ROOT, fname), "w", encoding="utf-8", newline="\n").write(doc)
    written.append((fname, len(doc)))

for f, n in written:
    print(f"{f:<18} {n/1024:>7.1f} KB")
print("done")
