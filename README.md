# Iceland — Winter Road Trip Planner (25 Dec 2026 → 1 Jan 2027)

An interactive, mobile-friendly planning tool and in-trip guide for a 7-night
winter road trip from Keflavík. Static site — no build step, no backend.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Page shell and section structure |
| `assets/styles.css` | Design system (dark arctic theme, RTL-aware) |
| `assets/data.js` | Routes, day-by-day itineraries, segments |
| `assets/data-extra.js` | Attractions, stays, NYE guide, essentials, sources |
| `assets/sun.js` | NOAA solar-position maths → sunrise/sunset/twilight |
| `assets/app.js` | Rendering, filters, Leaflet map, cost calculator |
| `assets/geo.js` | Real road geometry per day (OSRM) |
| `assets/images.js` | Local photo manifest |
| `tools/` | Build scripts used to generate the data above |

## Data provenance

- **Distances / dry durations** — OSRM routing API (`tools/route_matrix.py`,
  `tools/build_geo.py`). Not straight-line guesses.
- **Winter durations** — summer routing × 1.3, documented on the site. A
  planning heuristic, clearly labelled as an estimate.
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

## Deploy

Static; works on Vercel (`vercel.json` included) or GitHub Pages (root of branch).

## Notes / assumptions

- Two travellers, one 4x4, no guide except the ice cave tour.
- F-roads are closed in winter and are excluded from every route.
- Route A (South Coast) is the recommendation; B and C are honest alternatives
  with their trade-offs stated rather than hidden.
