# Iceland — Winter Road Trip Planner (25 Dec 2026 → 1 Jan 2027)

An interactive planning tool and in-trip guide for a 7-night winter trip from
Keflavík: Golden Circle, South Coast, Vatnajökull and Jökulsárlón, ending with
New Year's Eve in Reykjavík. Static site — no build step, no backend.

## Revision 2 (Dec 2026)

The first version tried to cover too much and its numbers did not add up.
This version:

- **Scope narrowed** to South & Southeast Iceland. No north, no Snæfellsnes,
  no Ring Road. Three alternatives: **A Balanced** (includes the glacier lagoon),
  **B Slow South** (no 4-hour day, 4 bases), **C Adventure** (same road as A,
  more experiences).
- **Every figure is derived**, not typed. Distances come from measured OSRM
  routing; durations are computed as summer × 1.3 at render time; route totals,
  comparison tables and day headers all read the same computed values.
- **Driving halved** on route B (761 km vs the old 1,015 km) and concentrated on
  A (1,089 km), with no two consecutive days at 4 h or more.
- **Two nights at Hali** (routes A/C) and **three at Vík** (route B) — the
  consecutive-night claim is now true.
- **Conditions model** with green/amber/red thresholds, per-day "cut first"
  lists, and a free-cancellation flag on every stay and guided activity.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Page shell and section structure |
| `assets/styles.css` | Design system (dark arctic theme, RTL-aware) |
| `assets/data.js` | Routes, day-by-day itineraries, measured segments |
| `assets/data-extra.js` | Attractions, stays, NYE guide, essentials, sources |
| `assets/sun.js` | NOAA solar-position maths → sunrise/sunset/twilight |
| `assets/app.js` | Rendering, filters, Leaflet map, cost calculator |
| `assets/geo.js` | Real road geometry per day (OSRM) |
| `assets/images.js` | Local photo manifest |
| `tools/` | Build scripts that generate the data above |

## Data provenance

- **Distances / dry durations** — OSRM routing API (`tools/route_matrix2.py`,
  `tools/build_geo2.py`). Not straight-line guesses.
- **Winter durations** — summer routing × 1.3, computed in the browser. Stated
  on the page as a planning convention, alongside what 1.25×, 1.5× and
  "do not drive" look like.
- **Daylight** — computed at runtime with a NOAA solar algorithm for each day's
  latitude/longitude. Iceland is UTC year-round, so times are formatted in UTC.
- **Prices, opening hours, hotel rates** — estimates for late Dec 2026, labelled
  as such, with links to check live values.
- **Photos** — Wikimedia Commons, downloaded and resized locally
  (`tools/download_images.py`), used under their free licences.

## Run locally

```powershell
python -m http.server 8099
# then open http://127.0.0.1:8099
```

## Tests

```powershell
node tools/smoke-test.js     # jsdom: renders every section, fails on any JS error
node tools/capture2.js       # headless Chrome: screenshots + numeric assertions
```

## Deploy

Static; works on Vercel (`vercel.json` included) or GitHub Pages (root of branch).

## Assumptions

- Two travellers, one 4x4, no guide except the ice cave and glacier walks.
- F-roads are closed in winter and are excluded from every route.
- Route A is the recommendation *if* the glacier lagoon is the point of the trip;
  B is the honest choice when the forecast is unsettled or the priority is rest.
