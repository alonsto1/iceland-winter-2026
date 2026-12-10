# -*- coding: utf-8 -*-
"""Rebuild the Stays page around the seven booked nights."""
import io, glob, os

ROOT = r"E:\python\iceland-winter"

SECTION = u'''<section class="section" id="stays">
    <div class="wrap">
      <div class="sec-head">
        <p class="kicker">05 — Where you sleep</p>
        <h2>Seven nights, all booked</h2>
        <p class="sec-sub he" dir="rtl">הלינות סגורות. <b>25.12 קפלאוויק · 26.12 The Hill Hotel, פלוּדיר · 27.12 רבע שעה מערבה מ־Vík · 28–29.12 Fosshotel Glacier Lagoon · 30.12 Hotel Katla, Höfðabrekka · 31.12 רייקיאוויק.</b> שישה מלונות בשבעה לילות — רק הגלסייר חוזר על עצמו. מתחת לרשימה יש חלופה אחת לכל לילה, למקרה שמזג האוויר יכריח אתכם לזוז.</p>
      </div>
      <div class="live-box" id="liveBox"></div>
      <div class="stay-controls">
        <span class="muted small" id="bookCount"></span>
      </div>
      <div class="book-grid" id="bookingsGrid"></div>

      <div class="sec-head mt">
        <p class="kicker">Backups</p>
        <h2>If the weather moves you</h2>
        <p class="sec-sub he" dir="rtl">אלה לא המלצות — אלה תוכניות ב׳. כל אחת מהן נבחרה לפי המרחק מכביש 1 וממה שנשאר פתוח בדצמבר. אם מגיעים למצב שצריך אותן, יודעים את זה בבוקר, לפני שיוצאים מהמלון.</p>
      </div>
      <div class="backup-grid" id="backupList"></div>

      <div class="callout warn mt he" dir="rtl">
        <b>מה שזז זה היום, לא הלילה:</b> הלינות קבועות, ולכן כל חלופה כאן נמצאת במרחק נסיעה קצר — לא בצד השני של האי. ההחלטה מתקבלת בבוקר, לפי <b>road.is</b> ו־<b>vedur.is</b>, ולא באמצע היום.
      </div>
    </div>
  </section>'''

path = os.path.join(ROOT, "stays.html")
s = io.open(path, encoding="utf-8").read()
start = s.index('<section class="section" id="stays">')
end = s.index("</section>", start) + len("</section>")
old = s[start:end]
s = s[:start] + SECTION + s[end:]

s = s.replace(
    "<title>Stays & live prices \u00b7 Iceland Winter Road Trip</title>",
    "<title>Stays \u00b7 the seven booked nights \u00b7 Iceland Winter Road Trip</title>",
)
s = s.replace(
    '<meta name="description" content="Four booking blocks, live availability and dated Booking/Airbnb links." />',
    '<meta name="description" content="Seven confirmed nights, hotel by hotel, plus one weather backup per night." />',
)
io.open(path, "w", encoding="utf-8", newline="\n").write(s)
print("stays.html updated (%d chars replaced)" % len(old))

# cache-bust every asset reference
for f in glob.glob(os.path.join(ROOT, "*.html")):
    t = io.open(f, encoding="utf-8").read()
    t2 = t.replace("?v=20261209a", "?v=20261210a")
    if t2 != t:
        io.open(f, "w", encoding="utf-8", newline="\n").write(t2)
        print("bumped", os.path.basename(f))
