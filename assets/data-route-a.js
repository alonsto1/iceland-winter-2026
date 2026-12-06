/* ============================================================
   data-route-a.js — deepen the Balanced route
   Swaps (bad weather / low energy / closures) + night plans
   + the hot-spring layer (including the remote, dark ones).
   ============================================================ */

window.A_EXTRAS = {
  "2026-12-25": {
    swaps: [
      { when: "Flight delayed past midnight", label: "Sleep at the airport hotel", replaces: "Nothing — there is no plan", detail: "Take the 5-minute shuttle, check in, and move the car pickup to 09:30. Do not drive.", km: 0, min: 0, tone: "shorter" },
      { when: "You land early and can't sleep", label: "Walk the Keflavík harbour", replaces: "Staring at the ceiling", detail: "Ten minutes to the waterfront and back. Cold, quiet, and it resets your body clock better than a screen.", km: 0, min: 25, tone: "longer" },
    ],
    night: [],
  },

  "2026-12-26": {
    swaps: [
      { when: "Snow on Route 36 or a late start", label: "Skip Þingvellir", replaces: "Þingvellir (80 min)", detail: "Drive straight to Geysir on Route 35. The rift is the one thing you can lose without losing the day — the geysers and Gullfoss still work in snow.", km: -89, min: -110, tone: "shorter" },
      { when: "Horizontal rain at Gullfoss", label: "Skálholt + Fontana", replaces: "Gullfoss (45 min)", detail: "White cathedral, warm interior, toilets, then Laugarvatn Fontana steam rooms. Both indoors, both on the way.", km: 8, min: 50, tone: "indoor" },
      { when: "You are running 45 min late at 13:00", label: "Eat in the car", replaces: "Sit-down lunch at Geysir", detail: "The Geysir Centre queue can eat an hour. Sandwiches from Keflavík, eaten at Gullfoss, buy you the whole afternoon back.", km: 0, min: -40, tone: "shorter" },
      { when: "You have a spare 30 minutes", label: "Efstidalur ice cream", replaces: "Nothing — it's a pure add", detail: "Farm ice cream, cows through the barn window. Four minutes off Route 35 between Geysir and Gullfoss.", km: 4, min: 30, tone: "longer" },
      { when: "The light dies at Gullfoss", label: "Faxi on the way down", replaces: "Nothing — it's on your route", detail: "A ten-minute roadside waterfall between Gullfoss and Flúðir. You pass it anyway; the car park is free.", km: 0.4, min: 15, tone: "longer" },
      { when: "Everything is closed and it's 16:00", label: "Kerið instead of Gullfoss", replaces: "Gullfoss", detail: "A crater you can see from the car park in 20 minutes, 25 km from Flúðir. The last stop that still works in fading light.", km: 20, min: 35, tone: "shorter" },
    ],
    night: [
      { id: "secret_lagoon", why: "Five minutes from the guesthouse, lit, open late. The safe choice after a long first day.", min: 90, tone: "easy" },
      { id: "hrunalaug", why: "Twelve minutes away, no lights, no staff. Ten minutes in a stone pool under a black sky — the reason to keep the car keys.", min: 75, tone: "wild" },
      { id: "laugarvatn_fontana", why: "Only if you skipped it in daylight: steam rooms and a lake, 40 minutes back up Route 35.", min: 90, tone: "easy" },
    ],
  },

  "2026-12-27": {
    swaps: [
      { when: "Wind above 18 m/s at the coast", label: "Drop Reynisfjara", replaces: "Reynisfjara (40 min)", detail: "The red sign is a closure, not a warning. Use Dyrhólaey's lower car park or the church hill — you still get the coast, from above and behind glass if needed.", km: 8, min: 20, tone: "shorter" },
      { when: "Rain and you want shelter", label: "Kvernufoss instead of the stairs", replaces: "Skógafoss staircase", detail: "A 15-minute walk into a gorge behind Skógar, out of the wind, with a waterfall you can stand behind. Same car park as the museum.", km: 0, min: 15, tone: "indoor" },
      { when: "Route 1 closed east of Seljalandsfoss", label: "Stop at Hvolsvöllur", replaces: "Vík tonight", detail: "Turn around and take a room in Hvolsvöllur or Selfoss. You lose nothing except a night in Vík — and tomorrow's forecast is usually better.", km: -75, min: -90, tone: "shorter" },
      { when: "You arrive in Vík with 90 minutes of light", label: "Sólheimajökull viewpoint", replaces: "Sitting in the car", detail: "Four kilometres of gravel to a 20-minute walk to the glacier edge. Free, and it is the only place on this day where you stand at ice.", km: 16, min: 60, tone: "longer" },
      { when: "It's 15:20 and still raining", label: "Skip Gljúfrabúi", replaces: "Gljúfrabúi (20 min)", detail: "You will get soaked to the waist for a photo you cannot take in the dark. Save it for a dry morning on the way back.", km: 0, min: -20, tone: "shorter" },
      { when: "The road is fine but you're tired", label: "Lava Show instead of the beach", replaces: "Reynisfjara", detail: "Indoors, 55 minutes, molten basalt poured in front of you. The best bad-weather hour on the south coast.", km: 0, min: 60, tone: "indoor" },
    ],
    night: [
      { id: "vik_pool", why: "Five minutes' walk, 39 °C, open to 21:00. Steam in the dark with the mountain behind it.", min: 60, tone: "easy" },
      { id: "seljavallalaug", why: "25 minutes west, 20-minute walk up a gorge with a headlamp. Free, 30 °C, and usually nobody. The best night soak on the route.", min: 120, tone: "wild" },
      { id: "lava_show", why: "If the wind killed the beach, this is the indoor replacement — book the last show.", min: 60, tone: "easy" },
    ],
  },

  "2026-12-28": {
    swaps: [
      { when: "Ice cave tour cancelled", label: "Fjallsárlón + Þórbergssetur", replaces: "Vatnajökull cave (3 h)", detail: "The quieter lagoon 10 km west, then the museum at your hotel door. You lose the cave; you keep the day, and you claim the refund.", km: -20, min: -120, tone: "indoor" },
      { when: "Route 1 closed at Kirkjubæjarklaustur", label: "Stay in Vík", replaces: "Hali (2 nights)", detail: "Do not drive into a closure. Take the Katla ice cave from Vík tomorrow instead — smaller cave, no 4-hour drive, same volcano.", km: -190, min: -225, tone: "shorter" },
      { when: "You need to break the drive", label: "Klaustur pool, 45 min", replaces: "A petrol-station coffee", detail: "Halfway across the sandur, the only warm water for 100 km. It turns a 3h45 transfer into two bearable halves.", km: 2, min: 45, tone: "longer" },
      { when: "You arrive at 10:30, before the tour", label: "Fjallsárlón first", replaces: "Waiting in the car park", detail: "Ten minutes west, free parking, glacier tongue at the water. Better use of the hour than the Jökulsárlón toilet queue.", km: 20, min: 45, tone: "longer" },
      { when: "Diamond Beach is under water", label: "Lagoon east side", replaces: "Diamond Beach", detail: "If the tide and wind are up, the beach is not safe. The east bank of the lagoon gives you the same ice, from above the waterline.", km: 2, min: 20, tone: "shorter" },
    ],
    night: [
      { id: "thorbergssetur", why: "Forty-five minutes of warm museum at the hotel door while the weather does whatever it wants.", min: 45, tone: "easy" },
      { id: "hofn_pool", why: "Only if you took the Höfn variant — 60 km east, open to 21:00.", min: 90, tone: "easy" },
      { id: "aurora_hali", why: "If the sky clears: two minutes from the door, no light for 40 km. Set an alarm for 21:30 and go outside.", min: 40, tone: "wild" },
    ],
  },

  "2026-12-29": {
    swaps: [
      { when: "Snow or ice on the Skaftafell path", label: "Skip Skaftafell", replaces: "Skaftafell (60 min)", detail: "The visitor centre still works as a warm stop. The glacier overlook is a gritted path — if it is not, do not go up it.", km: 0, min: -60, tone: "shorter" },
      { when: "You brought spikes and it's calm", label: "Svartifoss after all", replaces: "The short glacier loop", detail: "1.5 km up, 200 m of climb, basalt columns. This is the hike route C is built around — you can borrow it for one morning.", km: 0, min: 75, tone: "longer" },
      { when: "It is completely clear at 12:00", label: "Vestrahorn detour", replaces: "A second lagoon visit", detail: "90 minutes east past Höfn for the most dramatic mountain in the south-east. Only worth it with visibility — otherwise it's three hours of gravel for fog.", km: 141, min: 170, tone: "longer" },
      { when: "Everything is closed and it's snowing", label: "Hotel + museum", replaces: "The whole afternoon", detail: "Þórbergssetur, a long lunch, and the aurora alarm. This is the day the second night at Hali was booked for.", km: 0, min: -90, tone: "indoor" },
      { when: "You want one more soak", label: "Klaustur pool on the way back", replaces: "Nothing — it's 40 km west", detail: "Only if you are already heading west; otherwise it's a 80 km round trip for a hot pot.", km: 80, min: 90, tone: "longer" },
    ],
    night: [
      { id: "aurora_hali", why: "The darkest point of the trip. No lights for 40 km in any direction — this is the night to stay up.", min: 60, tone: "wild" },
      { id: "thorbergssetur", why: "If it is snowing sideways, the museum and the café are the whole plan.", min: 45, tone: "easy" },
    ],
  },

  "2026-12-30": {
    swaps: [
      { when: "Snow between Hali and Vík", label: "Straight to Vík", replaces: "Fjaðrárgljúfur (45 min)", detail: "The canyon's access road is the first thing to go. Skipping it saves 50 minutes and one narrow, unsalted track.", km: -2, min: -50, tone: "shorter" },
      { when: "You left early and the road is dry", label: "Dverghamrar + Kirkjugólf", replaces: "Nothing — both are roadside", detail: "Two five-minute stops on Route 1: curved basalt columns and a 'church floor' of hexagonal pillars. Almost nobody stops.", km: 2, min: 30, tone: "longer" },
      { when: "Clear sky and you have energy", label: "Hjörleifshöfði", replaces: "An early check-in", detail: "A 221 m cape with a viking grave, 45 minutes up. The roughest track on the route — only in dry, calm weather.", km: 14, min: 105, tone: "longer" },
      { when: "Route 1 closes while you're out", label: "Stay at Hali", replaces: "Vík tonight", detail: "One more night at Hali and a 04:00 decision about New Year's Eve. Better than driving into a closure at 16:00.", km: -208, min: -235, tone: "shorter" },
      { when: "You arrive in Vík at 13:45 with light left", label: "Dyrhólaey first, check-in later", replaces: "Lunch first", detail: "Sunset is 15:35. The arch and the lighthouse beat a sandwich — eat afterwards, in the dark, where it's warm.", km: 20, min: 45, tone: "longer" },
    ],
    night: [
      { id: "vik_pool", why: "Last chance for an outdoor hot pot before the capital. Five minutes from the hotel.", min: 60, tone: "easy" },
      { id: "seljavallalaug", why: "If you skipped it on the 27th and the sky is clear, this is the better goodbye.", min: 120, tone: "wild" },
      { id: "lava_show", why: "If the wind is up and you want one more indoor hour.", min: 60, tone: "easy" },
    ],
  },

  "2026-12-31": {
    swaps: [
      { when: "Amber or orange warning for the morning", label: "Leave Vík at 06:30", replaces: "08:00 departure", detail: "Or better: drive to Reykjavík on the evening of the 30th and eat the cost of the Vík room. Missing New Year's Eve is the one unrecoverable outcome of this trip.", km: 0, min: -90, tone: "shorter" },
      { when: "Rain in Reykjavík all afternoon", label: "National Museum + Harpa", replaces: "Walking the harbour", detail: "Two indoor hours, both free or cheap, both five minutes from a hotel. The city is small enough that you lose nothing.", km: 0, min: 90, tone: "indoor" },
      { when: "You arrive at 11:50 and feel human", label: "Sky Lagoon, 13:30 slot", replaces: "An afternoon nap", detail: "Infinity edge over the Atlantic, 15 minutes from downtown, 9,900 ISK. Book it before you leave Vík — 31 December sells out.", km: 12, min: 150, tone: "longer" },
      { when: "You're running late at 21:30", label: "Skip the bonfire", replaces: "Ægisíða (75 min)", detail: "The bonfire is atmospheric, not essential. Dinner, then the church at 23:15, is the part you cannot replace.", km: 0, min: -75, tone: "shorter" },
    ],
    night: [],
  },

  "2027-01-01": {
    swaps: [
      { when: "Snow overnight", label: "Taxi to KEF", replaces: "Driving yourself", detail: "Leave the car at the hotel and sort the return later. A missed flight costs more than a one-way taxi.", km: -50, min: -65, tone: "shorter" },
      { when: "You have three spare hours", label: "Reykjanes on the way", replaces: "Sitting at the gate", detail: "Seltún, Gunnuhver and Brimketill are 20 minutes off the airport road — but only if your flight is late and the roads are clear.", km: 35, min: 90, tone: "longer" },
    ],
    night: [],
  },
};

/* ------------------------------------------------------------
   HOT SPRINGS — including the remote ones that work after dark.
   `dark` = how good it is with no daylight (5 = no lights at all).
   ------------------------------------------------------------ */
window.HOT_SPRINGS = [
  {
    id: "hrunalaug", name: "Hrunalaug", town: "Hruni, near Flúðir", lat: 64.1290, lng: -20.3790,
    temp: "35–40 °C", price: "~2,000 ISK", hours: "Always open (honesty box / online)",
    walk: "3 min from the farm track", facilities: "None — no lights, no changing room, no toilets",
    dark: 5, tone: "wild", day: "26 or 27 Dec",
    desc_he: "הבריכה הכי מיוחדת במסלול: אבן, גודל של חדר קטן, צריף כבול לידה, וחווה אחת מסביב. אין חשמל, אין שלטים, אין תור. כשחשוך — ובדצמבר זה כמעט תמיד — אתם שוכבים במים חמים מתחת לשמיים שחורים לגמרי.",
    tips_he: "קחו פנס ראש, מגבת, ונעליים שיכולות להירטב. אין מקום להחליף בגדים מסודר. אל תביאו אוכל או אלכוהול ולא תשאירו אשפה — הבעלים סוגרים את המקום לתקופות כשמתנהגים רע.",
  },
  {
    id: "seljavallalaug", name: "Seljavallalaug", town: "Below Eyjafjallajökull", lat: 63.5657, lng: -19.6100,
    temp: "~30 °C", price: "Free", hours: "Always open",
    walk: "20 min up a gorge", facilities: "None — stone wall to change behind",
    dark: 5, tone: "wild", day: "27 or 30 Dec",
    desc_he: "בריכה משנת 1923, 25 מטר, למרגלות מצוק, מוזנת מפלג חם. ההליכה בערוץ בחושך עם פנס ראש היא חצי מהחוויה. המים פושרים יותר מה־39° שאתם מדמיינים — אבל במקום הזה זה לא באמת משנה.",
    tips_he: "20 דקות הליכה בכל כיוון, חלקלק. אין תאורה ואין שירותים. אל תיכנסו אם ירד גשם חזק — הערוץ עולה.",
  },
  {
    id: "secret_lagoon", name: "Secret Lagoon", town: "Flúðir", lat: 64.1370, lng: -20.3090,
    temp: "38–40 °C", price: "~4,000 ISK", hours: "10:00–20:00 (winter, check)",
    walk: "1 min", facilities: "Changing rooms, showers, towels for rent, lit",
    dark: 2, tone: "easy", day: "26 or 27 Dec",
    desc_he: "בריכת השחייה הוותיקה באיסלנד, 1891, מוזנת מגייזר סמוך. מסודרת, מוארת, עם מלתחות — ולכן מושלמת לערב הראשון כשאתם עייפים ולא רוצים לחפש דברים בחושך.",
    tips_he: "הזמינו שעה עם ביטול חינם. חמש דקות מהמלון בפלוּדיר. מגבות להשכרה.",
  },
  {
    id: "vik_pool", name: "Vík swimming pool", town: "Vík í Mýrdal", lat: 63.4180, lng: -19.0060,
    temp: "28 °C pool + 39 °C hot pot", price: "~1,200 ISK", hours: "to 21:00 weekdays (check)",
    walk: "5 min from most hotels", facilities: "Changing rooms, showers, towels",
    dark: 3, tone: "easy", day: "27, 29 or 30 Dec",
    desc_he: "בריכה חיצונית וג'קוזי, חמש דקות הליכה מכל מלון בעיירה. בחושך, עם קיטור ואדי, זה הדבר הכי טוב ב־Vík אחרי יום של רוח — ולא דורש נסיעה.",
    tips_he: "פתוח עד 21:00 בימי חול, פחות בסופ״ש. אין מה להזמין מראש.",
  },
  {
    id: "laugarvatn_fontana", name: "Laugarvatn Fontana", town: "Laugarvatn", lat: 64.2164, lng: -20.7336,
    temp: "38–42 °C pools + steam", price: "~5,900 ISK", hours: "10:00–20:00 (winter, check)",
    walk: "1 min", facilities: "Full spa: changing rooms, showers, café",
    dark: 2, tone: "easy", day: "26 or 27 Dec",
    desc_he: "חדרי אדים מעל מעיין חם, שלוש בריכות על שפת האגם, ולחם שיפון שנאפה בחול. מסודר ומחומם — הפתרון הטוב ליום שבו בחוץ אי אפשר להיות.",
    tips_he: "על כביש 35 בין גייסיר לת'ינגווליר. אפשר לשלב עם עצירה בפלוּדיר בדרך חזרה.",
  },
  {
    id: "klaustur_pool", name: "Kirkjubæjarklaustur pool", town: "Kirkjubæjarklaustur", lat: 63.7880, lng: -18.0500,
    temp: "28 °C + hot pot", price: "~1,000 ISK", hours: "to 21:00 (check winter)",
    walk: "2 min", facilities: "Changing rooms, showers",
    dark: 3, tone: "easy", day: "28 or 30 Dec",
    desc_he: "המים החמים היחידים לאורך 100 ק״מ של סנדיור. עצירה של 45 דקות באמצע יום המעבר הארוך משנה לגמרי את התחושה של היום — ולא מוסיפה קילומטרים.",
    tips_he: "בדקו שעות פתיחה בחורף. נמצא בכפר, 2 דקות מהכביש הראשי.",
  },
  {
    id: "hofn_pool", name: "Höfn swimming pool", town: "Höfn", lat: 64.2490, lng: -15.2100,
    temp: "28 °C + hot pots", price: "~1,200 ISK", hours: "to 21:00 (check)",
    walk: "2 min", facilities: "Changing rooms, showers",
    dark: 3, tone: "easy", day: "29 Dec (Höfn variant)",
    desc_he: "רק אם בחרתם לישון בהופן במקום בהאלי: בריכות וג'קוזי בחוץ עם נוף להרים, פתוח עד 21:00.",
    tips_he: "60 ק״מ מהאלי לכל כיוון — לא שווה נסיעה במיוחד, כן שווה אם כבר שם.",
  },
  {
    id: "sky_lagoon", name: "Sky Lagoon", town: "Kópavogur", lat: 64.1010, lng: -21.9330,
    temp: "38–40 °C", price: "~9,900 ISK", hours: "to 22:00",
    walk: "1 min", facilities: "Full spa, 7-step ritual, bar",
    dark: 1, tone: "easy", day: "31 Dec",
    desc_he: "בריכה עם שפת אינסוף מעל הים, 15 דקות ממרכז העיר. אם אתם מגיעים לרייקיאוויק בצהריים של 31.12 ויש לכם אנרגיה — זה הזמן.",
    tips_he: "הזמינו מראש. 31 בדצמבר נמכר. שעת צהריים = פחות עומס.",
  },
  {
    id: "reykjadalur", name: "Reykjadalur", town: "Hveragerði", lat: 64.0205, lng: -21.2050,
    temp: "38–40 °C", price: "Free", hours: "Always open",
    walk: "50–60 min each way", facilities: "None — wooden screens only",
    dark: 4, tone: "wild", day: "not scheduled",
    desc_he: "נהר חם בעמק מהביל — אבל 3 ק״מ במעלה בכל כיוון, כלומר 3 עד 3.5 שעות בחורף כולל החלפת בגדים בקור. זה לא עצירה בדרך, זה חצי יום. לא הכנסנו אותו לאף מסלול, ובכוונה.",
    tips_he: "אם אתם מפנים לזה חצי יום ומזג האוויר יבש — שווה. בחושך, אחרי יום נהיגה, לא.",
  },
];
