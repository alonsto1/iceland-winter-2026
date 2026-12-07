"""Restructure the stays section around overnight blocks instead of towns.

Problem being fixed:
  * group headers counted every night a property is listed for across ALL
    routes, so Vík read "4 nights" and Flúðir "2 nights" on a route that
    sleeps there once;
  * the 30→31 night existed only as a second run inside the Vík card, so it
    was effectively invisible.

New model: consecutive nights with the same base = one booking block.
Each block renders its own section with its own dates and its own links.
"""
import io
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "assets", "app.js")

src = io.open(APP, encoding="utf-8").read()

start = src.index("  function renderLiveSummary() {")
end = src.index("  /* ---------------- attractions ---------------- */")

NEW = r'''  const BASE_TOWN = { "Vík í Mýrdal": "Vík", "Keflavík": "Keflavík", "Flúðir": "Flúðir", "Hali": "Hali", "Reykjavík": "Reykjavík" };
  const TOWN_BACKUPS = { "Flúðir": ["Selfoss", "Hella"], "Hali": ["Höfn"] };
  const BACKUP_NOTE = { "Selfoss": "20 min from Flúðir", "Hella": "30 min from Flúðir", "Höfn": "60 km east of Hali" };

  /** Consecutive nights with the same base = one booking block. */
  function routeStayBlocks() {
    const days = daysFor(state.route).filter((d) => d.base && d.base !== "—" && d.date !== "2027-01-01");
    const blocks = [];
    let cur = null;
    days.forEach((d) => {
      if (cur && cur.base === d.base && nextDay(cur.out) === d.date) {
        cur.out = d.date;
        cur.n += 1;
      } else {
        cur = { base: d.base, town: BASE_TOWN[d.base] || d.base, in: d.date, out: d.date, n: 1 };
        blocks.push(cur);
      }
    });
    return blocks;
  }

  function renderLiveSummary() {
    const box = $("#liveBox");
    if (!box) return;
    if (!window.PRICES) { box.innerHTML = ""; return; }

    const blocks = routeStayBlocks().filter((b) => !BOOKED_NIGHTS.has(b.in));
    const totalNights = blocks.reduce((a, b) => a + b.n, 0);
    let covered = 0;
    let total = 0;

    blocks.forEach((b) => {
      const cout = nextDay(b.out);
      const towns = [b.town].concat(TOWN_BACKUPS[b.town] || []);
      let best = null;
      STAYS.filter((s) => towns.indexOf(s.town) !== -1).forEach((s) => {
        const p = livePrice(s.id, b.in, cout);
        if (p && (best === null || p.perNight < best)) best = p.perNight;
      });
      if (best !== null) {
        covered += b.n;
        total += best * b.n;
      }
    });

    box.innerHTML =
      '<div class="live-inner"><div class="live-badge">LIVE</div><div class="live-text">' +
      "<b>" + covered + " of " + totalNights + " nights priced right now</b>" +
      "<span>Cheapest double room per block: <b>€" + Math.round(total).toLocaleString("en-US") +
      "</b> for those " + covered + " night(s), " + esc(PRICES.occupancy) + ". Checked " + esc(PRICES.checkedAt) + ".</span>" +
      '<span class="live-warn">Sandbox inventory via ' + esc(PRICES.source) +
      ". Indicative only — confirm before booking. Vík rates look roughly double typical winter pricing, and Hali Country Hotel is not in the inventory (Höfn shown instead).</span>" +
      "</div></div>";
  }

  function renderStays() {
    renderLiveSummary();
    const blocks = routeStayBlocks();
    const visible = blocks.filter((b) => !BOOKED_NIGHTS.has(b.in));

    $("#stayFilters").innerHTML = ["all", "budget", "mid", "comfort"]
      .map((t) => '<button class="chip' + (state.stayTier === t ? " on" : "") + '" data-tier="' + t + '">' +
        (t === "all" ? "All price ranges" : t.charAt(0).toUpperCase() + t.slice(1)) + "</button>").join("");

    const bookedCount = blocks.length - visible.length;
    $("#stayCount").textContent =
      visible.length + " booking block(s) · " + visible.reduce((a, b) => a + b.n, 0) + " nights to book" +
      (bookedCount ? " · " + bookedCount + " night(s) already booked" : "");

    $("#stayGroups").innerHTML = visible.map((b) => {
      const cout = nextDay(b.out);
      const towns = [b.town].concat(TOWN_BACKUPS[b.town] || []);
      let items = STAYS.filter((s) => towns.indexOf(s.town) !== -1);
      if (state.stayTier !== "all") items = items.filter((s) => s.tier === state.stayTier);
      items = items.slice().sort((a, c) => (a.town === b.town ? 0 : 1) - (c.town === b.town ? 0 : 1));

      if (!items.length) return "";

      const cards = items.map((s) => {
        const isBackup = s.town !== b.town;
        return (
          '<div class="stay-card"><div class="stay-top"><h4>' + esc(s.name) + "</h4>" +
          '<span class="stay-price">€' + s.lo + "–" + s.hi + "</span></div>" +
          (s.tier === "comfort" ? '<span class="stay-badge">comfort</span>' : "") +
          (s.flex ? '<span class="stay-badge flex">free cancellation</span>' : '<span class="stay-badge rigid">non-refundable likely</span>') +
          (isBackup ? '<span class="stay-badge backup">backup · ' + esc(BACKUP_NOTE[s.town] || s.town) + "</span>" : "") +
          '<p class="stay-notes he" dir="rtl">' + esc(s.note_he) + "</p>" +
          '<div class="stay-runs"><div class="run">' +
          '<span class="run-dates">' + esc(isoDM(b.in)) + " → " + esc(isoDM(cout)) + " <i>" + b.n + "n</i></span>" +
          liveBadge(s, b.in, cout) +
          '<span class="run-links">' +
          '<a class="btn tiny ghost" href="' + bookingUrl(s, b.in, cout) + '" target="_blank" rel="noopener">Booking ↗</a>' +
          '<a class="btn tiny ghost" href="' + airbnbUrl(s.town, b.in, cout) + '" target="_blank" rel="noopener">Airbnb ↗</a>' +
          "</span></div></div>" +
          '<div class="stay-actions"><a class="btn tiny ghost" href="' + navLink(s.lat, s.lng) + '" target="_blank" rel="noopener">Map</a></div></div>'
        );
      }).join("");

      return (
        '<section><div class="stay-group-head"><h3>' + esc(b.town) + "</h3><span>" +
        esc(isoDM(b.in)) + " → " + esc(isoDM(cout)) + " · <b>" + b.n + (b.n > 1 ? " nights" : " night") + "</b> · " +
        items.length + " options</span></div>" +
        '<div class="stay-grid">' + cards + "</div></section>"
      );
    }).join("");

    $$("#stayFilters .chip").forEach((b2) =>
      b2.addEventListener("click", () => { state.stayTier = b2.dataset.tier; renderStays(); })
    );
  }

'''

src = src[:start] + NEW + src[end:]
io.open(APP, "w", encoding="utf-8", newline="\n").write(src)
print("app.js patched: stays restructured into overnight blocks")

# --- cache-bust asset URLs so a stale browser cache cannot show old code ---
IDX = os.path.join(ROOT, "index.html")
html = io.open(IDX, encoding="utf-8").read()
VER = "20261207b"
html = re.sub(r'(href="assets/styles\.css)(\?v=[^"]*)?(")', r"\g<1>?v=" + VER + r"\g<3>", html)
html = re.sub(r'(src="assets/[a-z\-]+\.js)(\?v=[^"]*)?(")', r"\g<1>?v=" + VER + r"\g<3>", html)
io.open(IDX, "w", encoding="utf-8", newline="\n").write(html)
print("index.html: assets versioned to", VER)
