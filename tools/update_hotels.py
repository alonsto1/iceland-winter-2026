# -*- coding: utf-8 -*-
"""Rewrite route-A days 27-30 to match the final hotel bookings."""
import io, sys

PATH = r"E:\python\iceland-winter\assets\data.js"

NEW = u'''  {
    id: "a27", date: "2026-12-27", no: 2,
    title: "Waterfalls & black sand — Seljalandsfoss → 15 min west of Vík",
    title_he: "מפלים וחול שחור — ולינה רבע שעה מערבה מ־Vík",
    base: "Dyrhólaey (15 min west of Vík)",
    lat: 63.4483, lng: -19.1426,
    depart: "09:00", finish: "17:45",
    segments: [
      { from: "Flúðir", to: "Seljalandsfoss", km: 86.0, min: 77 },
      { from: "Seljalandsfoss", to: "Skógafoss", km: 29.4, min: 29 },
      { from: "Skógafoss", to: "Hotel (west of Vík)", km: 24.6, min: 24 },
      { from: "Hotel (west of Vík)", to: "Reynisfjara", km: 22.5, min: 25 },
      { from: "Reynisfjara", to: "Hotel (west of Vík)", km: 22.5, min: 25 },
    ],
    timeline: [
      { t: "09:00", type: "drive", title: "Flúðir → Seljalandsfoss", sub: "Dark for the first hour, then the longest dawn of the trip. Dawn 10:05.", km: "86 km · 1h40 winter" },
      { t: "10:40", type: "stop", title: "Seljalandsfoss + Gljúfrabúi", sub: "The path behind the falls is closed by ice in winter. Gljúfrabúi, 300 m north, is the better winter shot — you step into a crevice.", mins: 45 },
      { t: "11:25", type: "drive", title: "→ Skógafoss", sub: "Short hop, but exposed to glacier wind.", km: "29 km · 38 min" },
      { t: "12:03", type: "stop", title: "Skógafoss", sub: "527 steps to the top — usually a sheet of ice. The base view is enough.", mins: 45 },
      { t: "12:50", type: "meal", title: "Lunch · Skógar", sub: "The museum café. Soup and bread, ~2,500 ISK, warm and open when nothing else is." },
      { t: "13:30", type: "drive", title: "→ your hotel, 15 min west of Vík", sub: "Twenty-five kilometres back down Route 1, before Vík. Check in now: the beach is the same drive either way, and the light is better later.", km: "25 km · 31 min" },
      { t: "14:05", type: "stop", title: "Check in · 15 min west of Vík", sub: "One night here. Bags in, boots dry, thermos filled — you leave again in half an hour." },
      { t: "14:35", type: "drive", title: "→ Reynisfjara", sub: "Back east past Vík, then the turn-off to the beach.", km: "23 km · 32 min" },
      { t: "15:07", type: "stop", title: "Reynisfjara black beach", sub: "Sunset 15:35, civil dusk 16:45. NEVER turn your back on the water — sneaker waves have killed tourists here.", mins: 50 },
      { t: "16:00", type: "drive", title: "→ Vík", sub: "Eleven kilometres. Fuel, supermarket and the last warm room before the sandur.", km: "11 km · 17 min" },
      { t: "16:20", type: "stop", title: "Vík — fuel, shop, warm up", sub: "Fill the tank tonight, not tomorrow at 07:30. Buy breakfast and road food: from here east there is one shop in Kirkjubæjarklaustur." },
      { t: "17:45", type: "meal", title: "Dinner in Vík, then 15 min back", sub: "Suður-Vík or Black Beach Restaurant. Book ahead — both fill on winter weekends." },
    ],
    fallback_he:
      "רוח חזקה סוגרת את Reynisfjara (יש שלט אדום בכניסה, והוא לא לקישוט). חלופה: Lava Show ב־Vík (פנימי, מחומם, 6,900 ISK) או כנסיית Vík והמצוק. אם כביש 1 חסום בין סלפוס ל־Vík — חזרו צפונה, ישנו בסלפוס, ונסו שוב בבוקר; אל תנסו עקיפות פנימיות.",
    aurora_he:
      "המלון יושב 15 דקות מערבה מ־Vík, על כביש 1, עם הים מדרום וההרים מצפון — נקודה חשוכה טובה מאוד. צאו מהחנייה, כבו אורות, ותנו לעיניים 20 דקות. אל תסעו לשום מקום בשביל זה.",
    tip_he:
      "לילה אחד בלבד, אז אל תבזבזו אותו על נסיעות הלוך־חזור: צ׳ק־אין ב־14:00, חוף לאור השקיעה, וחזרה דרך Vík לדלק, סופר וארוחה. מחר יוצאים ב־07:30.",
    criteria: {
      go: "Wind under 18 m/s at Reynisfjara.",
      caution: "18–23 m/s: skip Reynisfjara, do Skógafoss + Vík church instead.",
      stop: "Above 23 m/s or road closed east of Seljalandsfoss: stay in Flúðir/Selfoss.",
    },
    cut: "First: Reynisfjara. Second: Gljúfrabúi. Keep Skógafoss and the drive before dark.",
    book_he: "מסעדה ב־Vík — הזמינו באותו בוקר. הלילה עצמו כבר סגור.",
  },
  {
    id: "a28", date: "2026-12-28", no: 3,
    title: "East to the ice — Jökulsárlón & Vatnajökull",
    title_he: "מזרחה אל הקרח",
    base: "Fosshotel Glacier Lagoon",
    lat: 63.9001, lng: -16.6081,
    depart: "07:30", finish: "16:45",
    segments: [
      { from: "Hotel (west of Vík)", to: "Jökulsárlón", km: 203.7, min: 175 },
      { from: "Jökulsárlón", to: "Fosshotel Glacier Lagoon", km: 30.1, min: 28 },
    ],
    timeline: [
      { t: "07:30", type: "drive", title: "Hotel → Jökulsárlón", sub: "The long one: 204 km across the sandur, the first three hours in the dark. You filled the tank in Vík last night — there is nothing until Kirkjubæjarklaustur, and only one pump there.", km: "204 km · 3h50 winter" },
      { t: "11:20", type: "stop", title: "Jökulsárlón — first light on the ice", sub: "Sunrise 11:00. Twenty minutes at the viewpoint while you wait for the tour.", mins: 35 },
      { t: "12:30", type: "stop", title: "Vatnajökull blue ice cave", sub: "Super-jeep onto the glacier, then into a cave rebuilt by meltwater every winter. 3 h, crampons and helmet included, ~23,900 ISK pp.", mins: 180 },
      { t: "15:35", type: "stop", title: "Diamond Beach", sub: "Sunset 15:14, civil dusk 16:32. Ice on black sand, right across the road.", mins: 30 },
      { t: "16:10", type: "drive", title: "→ Fosshotel Glacier Lagoon", sub: "Thirty kilometres back west, toward Skaftafell. Dark, and this is where reindeer wander onto the road.", km: "30 km · 36 min" },
      { t: "16:45", type: "stop", title: "Check in · Fosshotel Glacier Lagoon", sub: "Two nights straight. Restaurant on site — eat here, nothing else is open within 30 km." },
    ],
    fallback_he:
      "אם טיול המערה מתבטל (קרח לא יציב או סערה): זה קורה, ולכן ההזמנה חייבת להיות עם ביטול חינם. חלופה לאותו יום: לגונה + חוף היהלומים בשקיעה, וסקאפטאפל מחר. אם כביש 1 סגור מזרחית ל־Vík — אל תנסו להגיע; הישארו ב־Vík, עשו את Lava Show, ונסו מחר בבוקר. אל תנהגו דרך כבישי F — הם סגורים ולגמרי לא מכוסים בביטוח.",
    aurora_he:
      "פוסהוטל יושב לבד על המישור, 30 ק״מ מהלגונה: אין יישוב, אין תאורת כביש, ואין מה להסתיר את השמיים. זה הלילה הכי חשוך בטיול. צאו שתי דקות מהחנייה ותנו לעיניים 20 דקות להתרגל.",
    tip_he:
      "הזמינו את הטיול ל־12:30 — לא 09:30 (אתם לא תגיעו בזמן מ־Vík) ולא 14:00 (תסיימו בחושך מוחלט). אמתו 48 שעות לפני. בפנים 0°C גם כשיורד גשם בחוץ. ותדלקו אתמול ב־Vík, לא הבוקר.",
    criteria: {
      go: "Route 1 open, wind under 20 m/s on the sandur.",
      caution: "Yellow warning: skip the lagoon stop, drive straight to the tour meeting point.",
      stop: "Route 1 closed at Klaustur or Skeiðarársandur: do not drive. Rebook the tour or take the Vík alternative.",
    },
    cut: "Nothing can be cut — the drive is the day. The tour is the reason for the drive.",
    book_he: "מערת קרח: הזמינו 4–8 שבועות מראש עם ביטול חינם — זה הפריט היחיד בטיול שאי אפשר להחליף ברגע האחרון.",
  },
  {
    id: "a29", date: "2026-12-29", no: 4,
    title: "A slow day under the glacier — Skaftafell",
    title_he: "יום איטי מתחת לקרחון",
    base: "Fosshotel Glacier Lagoon",
    lat: 63.9001, lng: -16.6081,
    depart: "09:30", finish: "15:50",
    segments: [
      { from: "Fosshotel Glacier Lagoon", to: "Skaftafell", km: 27.8, min: 25 },
      { from: "Skaftafell", to: "Jökulsárlón", km: 54.4, min: 60 },
      { from: "Jökulsárlón", to: "Fosshotel Glacier Lagoon", km: 30.1, min: 28 },
    ],
    timeline: [
      { t: "09:30", type: "drive", title: "Fosshotel → Skaftafell", sub: "First light 10:00. Twenty-eight kilometres, and the glacier comes out of the dark as you arrive.", km: "28 km · 33 min" },
      { t: "10:05", type: "stop", title: "Skaftafell visitor centre + glacier view", sub: "The short loop to the glacier overlook, 45 min on gritted path. Svartifoss is a crampon hike — not today unless you have spikes.", mins: 60 },
      { t: "11:10", type: "meal", title: "Lunch at the visitor centre", sub: "Café, hot soup, the only indoor warmth for 60 km." },
      { t: "12:15", type: "drive", title: "→ Jökulsárlón", sub: "Back east along the sandur, now in full daylight.", km: "54 km · 1h18 winter" },
      { t: "13:35", type: "stop", title: "Jökulsárlón — seals and icebergs", sub: "Yesterday you ran through this. Today you stand still and watch it. This is the whole point of the second night.", mins: 50 },
      { t: "14:30", type: "stop", title: "Diamond Beach, second pass", sub: "Sunset 15:14. Different ice, different light, no rush.", mins: 30 },
      { t: "15:10", type: "drive", title: "→ Fosshotel", sub: "30 km west, dark for the last ten minutes.", km: "30 km · 36 min" },
      { t: "18:00", type: "meal", title: "Dinner + aurora watch", sub: "Eat early, then stand outside. Second and last dark-sky night." },
    ],
    fallback_he:
      "אם יורד גשם אופקי: סקאפטאפל עדיין עובד (מרכז מבקרים מקורה), והלגונה פחות. אם הקרחון סגור לגמרי — יום שלם ברכב זה לא כישלון, זה מנוחה. אפשר גם להחליף את היום ב־Höfn — 60 ק״מ מזרחה, מסעדת לובסטר, וחזרה.",
    aurora_he:
      "הלילה השני והאחרון עם שמיים באמת חשוכים. אם התחזית מראה חורים בעננים — צאו מיד, גם ב־21:00, גם באמצע ארוחת ערב.",
    tip_he:
      "זה היום שמרוויחים בזכות שני הלילות ליד הלגונה. אל תמלאו אותו. אם אתם מרגישים אשמים שלא נסעתם מספיק — זו בדיוק המטרה.",
    criteria: {
      go: "Anything except a road closure.",
      caution: "Heavy snow: skip Skaftafell, do the lagoon only, or stay at the hotel.",
      stop: "Road closed: stay put. You have a hotel and food — that's the whole advantage of two nights here.",
    },
    cut: "Cut Skaftafell first. The lagoon at sunset is the keeper.",
    book_he: "אין הזמנות חובה היום — וזה יתרון. אם רוצים, הזמינו ארוחת ערב במלון.",
  },
  {
    id: "a30", date: "2026-12-30", no: 5,
    title: "Back west — the canyon, then Hotel Katla",
    title_he: "חזרה מערבה — הקניון, ואז Katla",
    base: "Höfðabrekka (5 km east of Vík)",
    lat: 63.4267, lng: -18.9054,
    depart: "09:00", finish: "18:30",
    segments: [
      { from: "Fosshotel Glacier Lagoon", to: "Fjaðrárgljúfur", km: 101.7, min: 88 },
      { from: "Fjaðrárgljúfur", to: "Hotel Katla", km: 64.0, min: 56 },
    ],
    timeline: [
      { t: "09:00", type: "drive", title: "Fosshotel → Fjaðrárgljúfur", sub: "Two hours of dark road before the first stop. Fuel at Kirkjubæjarklaustur — it's the only station on this stretch.", km: "102 km · 1h55 winter" },
      { t: "10:55", type: "stop", title: "Fjaðrárgljúfur canyon", sub: "The upper car park is 200 m from the viewpoint; the floor path is closed in winter. 100 m deep, 2 km long, and almost empty in December.", mins: 45 },
      { t: "11:40", type: "drive", title: "→ Hotel Katla", sub: "Open moss plains, then the coast and the last pass before Vík.", km: "64 km · 1h13 winter" },
      { t: "12:55", type: "meal", title: "Lunch in Vík", sub: "Five minutes west of the hotel. The afternoon is free — the first free one in three days." },
      { t: "14:00", type: "stop", title: "Check in · Hotel Katla, Höfðabrekka", sub: "One night, 5 km east of Vík, up the hill under the mountain. Geothermal hot tub outside — get in it before dinner." },
      { t: "15:00", type: "stop", title: "Vík church + the sea cliffs", sub: "Sunset 15:35. Small, quick, five minutes from the hotel — the last light hits the mountain behind it.", mins: 45 },
      { t: "16:30", type: "stop", title: "Hot tub, packing, dinner", sub: "The hotel has its own geothermal tub; the Vík pool is 15 minutes away if you want the public one (1,000 ISK). Repack tonight — tomorrow is 192 km before the biggest evening of the year." },
    ],
    fallback_he:
      "אם יורד שלג כבד בין פוסהוטל ל־Vík: צאו מוקדם ככל האפשר, או פצלו את הנסיעה עם עצירה בקירקיוביירקלאוסטור. אם הכביש סגור — הישארו ליד הלגונה לילה נוסף ונסו מחר; זה אומר לוותר על הסילבסטר, אז החליטו עד 12:00. אם הקניון חלקלק — התצפית העליונה עדיין בטוחה, רק אל תרדו לשביל התחתון.",
    aurora_he:
      "Katla יושב על הקצה המזרחי של Vík, עם ההר מאחור והים לפנים — חשוך מספיק. מחר רייקיאוויק, אז זו ההזדמנות האחרונה לנסות.",
    tip_he:
      "זה יום מעבר, לא יום טיול. אל תדחפו פנימה את סקאפטאפל — כבר הייתם שם אתמול. שלושת הדברים של היום: קניון, דלק, ולארוז לפני השינה.",
    criteria: {
      go: "Route 1 open the whole way.",
      caution: "Snow: skip the canyon, drive straight to Vík.",
      stop: "Route 1 closed: stay at the lagoon, decide before noon whether NYE is still reachable.",
    },
    cut: "Fjaðrárgljúfur (45 min), then the church stop.",
    book_he: "הלילה כבר סגור (Katla). תזמינו רק ארוחת ערב — במלון או ב־Vík.",
  },
'''

src = io.open(PATH, encoding="utf-8").read()
start = src.index(u'  {\n    id: "a27", date: "2026-12-27", no: 2,')
end = src.index(u'  DEC31,\n  JAN1,\n];')
out = src[:start] + NEW + src[end:]
io.open(PATH, "w", encoding="utf-8", newline="\n").write(out)
print("ok, %d -> %d bytes" % (len(src), len(out)))
