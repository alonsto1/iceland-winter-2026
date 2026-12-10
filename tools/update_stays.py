# -*- coding: utf-8 -*-
"""Replace the stays module (booking blocks + live prices) with a booked-nights view."""
import io

PATH = r"E:\python\iceland-winter\assets\app.js"

NEW = u'''  /* ---------------- stays ---------------- */
  // Every night is booked now, so this page stopped being a shopping list.
  // It shows the seven confirmed nights (window.BOOKINGS) and one backup per
  // night for the case where weather forces a move (window.BACKUPS).
  function renderStays() {
    renderBookings();
    renderBackups();
  }

  function renderBookings() {
    const box = $("#bookingsGrid");
    if (!box || !window.BOOKINGS) return;
    const list = BOOKINGS.slice().sort((a, b) => a.date.localeCompare(b.date));
    box.innerHTML = list.map((b) => {
      const out = nextDay(b.date);
      return (
        '<article class="book-card' + (b.tbc ? " tbc" : "") + '">' +
        '<div class="book-head"><div class="book-date"><b>' + esc(isoDM(b.date)) + "</b>" +
        "<span>→ " + esc(isoDM(out)) + "</span></div>" +
        '<span class="book-night">night ' + b.night + "</span></div>" +
        '<h4 class="book-hotel">' + esc(b.hotel) + "</h4>" +
        '<p class="book-area">' + esc(b.area) + "</p>" +
        '<p class="book-note he" dir="rtl">' + esc(b.note_he) + "</p>" +
        '<div class="book-foot"><span class="book-badge ok">booked</span>' +
        (b.tbc ? '<span class="book-badge tbc">name to confirm</span>' : "") +
        (b.repeat ? '<span class="book-badge rep">same room, second night</span>' : "") +
        '<a class="btn tiny ghost" href="' + navLink(b.lat, b.lng) + '" target="_blank" rel="noopener">Map ↗</a>' +
        "</div></article>"
      );
    }).join("");
    const count = $("#bookCount");
    if (count) count.textContent = list.length + " nights · all booked · nothing left to reserve";
  }

  function renderBackups() {
    const box = $("#backupList");
    if (!box || !window.BACKUPS) return;
    box.innerHTML = BACKUPS.map((b) =>
      '<div class="backup-card"><div class="backup-top"><b>' + esc(b.name) + "</b>" +
      '<span class="backup-town">' + esc(b.town) + "</span></div>" +
      '<span class="backup-night">' + esc(isoDM(b.night)) + "</span>" +
      '<p class="he" dir="rtl">' + esc(b.why_he) + "</p>" +
      '<a class="btn tiny ghost" href="https://www.booking.com/searchresults.html?ss=' +
      encodeURIComponent(b.booking || b.name) + '" target="_blank" rel="noopener">Check ↗</a></div>'
    ).join("");
  }

'''

src = io.open(PATH, encoding="utf-8").read()
start = src.index(u"  /* ---------------- stays ---------------- */")
end = src.index(u"  /* ---------------- attractions ---------------- */")
out = src[:start] + NEW + src[end:]

# the map used the old stay-availability helpers; point it at BOOKINGS instead
old_map = u'''    if (state.layers.stays) {
      STAYS.filter((s) => !isBookedStay(s) && s.nights.some((n) => dates.has(n))).forEach((s) => {
        L.marker([s.lat, s.lng], { icon: pinIcon("#f2d16b", "🛏") })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>" + esc(s.name) + "</h4><p>" + esc(s.town) + " · " + esc(s.tier) + "</p>" +
            '<div class="pop-meta">€' + s.lo + "–" + s.hi + " / night</div>" +
            '<div style="margin-top:8px"><a href="https://www.booking.com/searchresults.html?ss=' +
            encodeURIComponent(s.booking) + '" target="_blank" rel="noopener">Check availability →</a></div>'
          );
      });
    }'''

new_map = u'''    if (state.layers.stays && window.BOOKINGS) {
      BOOKINGS.filter((b) => dates.has(b.date)).forEach((b) => {
        L.marker([b.lat, b.lng], { icon: pinIcon("#f2d16b", "\\ud83d\\udecc") })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>" + esc(b.hotel) + "</h4><p>" + esc(b.area) + "</p>" +
            '<div class="pop-meta">night ' + b.night + " · booked</div>" +
            '<div style="margin-top:8px"><a href="' + navLink(b.lat, b.lng) + '" target="_blank" rel="noopener">Open in Maps \\u2192</a></div>'
          );
      });
    }'''

if old_map not in out:
    raise SystemExit("map block not found")
out = out.replace(old_map, new_map)

# accommodation cost: all 7 nights are booked, so the estimate is the real total
out = out.replace(
    u"    const nights = 7 - BOOKED_NIGHTS.size;",
    u"    const nights = 7;  // all seven nights are booked now",
)
out = out.replace(
    u'<span>Accommodation<span class="sub">\' + rooms + " room(s) × " + nights + " nights × €" + t.hotel + "</span></span>',
    u'<span>Accommodation<span class="sub">\' + rooms + " room(s) × " + nights + " nights × €" + t.hotel + " (estimate — already booked)</span></span>',
)

io.open(PATH, "w", encoding="utf-8", newline="\n").write(out)
print("ok, %d -> %d bytes" % (len(src), len(out)))
