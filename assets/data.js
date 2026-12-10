/* ============================================================
   data.js — the trip itself (revised: South & Southeast only)
   ------------------------------------------------------------
   Distances/durations: measured OSRM road routing
   (tools/route_matrix.json + route_matrix2.json).
   Winter time is derived in app.js as summer × 1.3 and rounded
   to 5 min — it is never stored, so the day totals, the route
   totals and the tables can never disagree.
   ============================================================ */

window.TRIP = {
  start: "2026-12-25",
  end: "2027-01-01",
  title: "Iceland — Winter Road Trip",
  subtitle: "Golden Circle · South Coast · Vatnajökull",
  travellers: 2,
  nights: 7,
};

window.DAY_COLORS = {
  "2026-12-25": "#8b7bff",
  "2026-12-26": "#37e0c1",
  "2026-12-27": "#5ac8fa",
  "2026-12-28": "#ffb45c",
  "2026-12-29": "#b6e07f",
  "2026-12-30": "#ff6b8a",
  "2026-12-31": "#f2d16b",
  "2027-01-01": "#9aa8bc",
};

/* ------------------------------------------------------------
   ROUTES — no km/hour fields: they are computed from DAYS.
   ------------------------------------------------------------ */
window.ROUTES = [
  {
    id: "balanced",
    code: "A",
    name: "Balanced",
    name_he: "מסלול מאוזן",
    color: "#37e0c1",
    recommended: true,
    tagline: "The whole southern corridor, with one honest long day.",
    summary_he:
      "זה המסלול שמראה את כל מה ששווה לראות בדרום: מעגל הזהב, שני המפלים הגדולים, חוף החול השחור, לגונת הקרח ומערת קרח בתוך ואטנאייקול. שישה ימי נהיגה, מתוכם יום אחד של 4 שעות ורבע (המעבר מזרחה) ושניים של 3 שעות ו־55. כל השאר קצר.",
    why_he:
      "אי אפשר לראות את לגונת הקרח בשישה ימים בלי שני ימי מעבר ארוכים — הנסיעה מתישה את עצמה. מה שכן אפשר זה לוודא שהם לא צמודים, ושביניהם יש יום קל. זה בדיוק מה שהמסלול הזה עושה: מעבר מזרחה ב־28.12, יום קצר ונינוח ב־29.12, וחזרה ב־30.12.",
    verdict_he:
      "הבחירה הנכונה למי שבא בפעם הראשונה ורוצה גם קרחון וגם את החוף. המחיר ברור: יום אחד של 4 שעות ו־25, ועוד שניים של 3 שעות ו־55. אם זה נשמע יותר מדי — מסלול B.",
    character: "See the highlights, accept two transfer days",
    pros: [
      "כולל את שני הדברים שבשבילם נוסעים לכאן בדצמבר: לגונת הקרח ומערת הקרח מתחת לואטנאייקול",
      "שני לילות רצופים ב־Fosshotel Glacier Lagoon — לא אורזים פעמיים, ויש לילה חשוך לגמרי לצפון־אורות",
      "יום 29.12 קל בכוונה: שעתיים וחצי נהיגה בלבד, כדי להתאושש מהמעבר",
      "כל יום למעט המעברים מסתיים לפני שהכל שחור לגמרי",
    ],
    cons: [
      "יום 28.12: 4 שעות ו־25 נהיגה, רובן בחושך, לפני שמתחיל טיול מערת הקרח",
      "חזרה של 3 שעות ו־45 מ־Katla בבוקר 31.12 — יוצאים ב־07:45 וצריך כביש פתוח",
      "מעגל הזהב ביום הראשון צפוף: איסוף רכב, שלוש עצירות, והגעה בלילה לפלוּדיר",
      "שישה מלונות בשבה לילות (רק הגלסייר פעמיים) — אורזים חמישה בקרים. זה המחיר האמיתי של הקרחון",
    ],
  },
  {
    id: "slow",
    code: "B",
    name: "Slow South",
    name_he: "דרום לאט",
    color: "#8b7bff",
    recommended: false,
    tagline: "Three bases, no 4-hour day, more time outside the car.",
    summary_he:
      "המסלול הזה מוותר על לגונת הקרח — וזו החלטה גדולה — ובתמורה נותן טיול שבאמת מרגיש כמו חופשה. שלושה בסיסים בלבד (פלוּדיר ל־2 לילות, Vík ל־3 לילות, רייקיאוויק), יום נהיגה מקסימלי של 3 שעות ו־35, ורוב הימים 1–3 שעות.",
    why_he:
      "אם אתם נוסעים עם ילדים, אם אתם לא אוהבים לנהוג בחושך, או אם התחזית לדצמבר לא נראית טוב — זה המסלול. במקום לבזבז יומיים על כביש 1 מזרחה, אתם מקבלים יומיים שלמים ב־Vík: מערת קרח של קטלה (מתחת למירדאלסייקול), קרחון ש אפשר ללכת עליו עם מדריך, ובריכה גיאותרמית משנת 1923 באמצע שום מקום.",
    verdict_he:
      "המסלול הכי נעים משלושתם, והכי פחות מרשים. אם לגונת הקרח היא הסיבה שלכם לנסוע — לא זה. אם אתם רוצים לחזור הביתה רגועים — זה כן.",
    character: "Fewest kilometres, deepest stay",
    pros: [
      "אף יום לא עובר 3 שעות ו־35 נהיגה — גם לא ביום הסילבסטר",
      "שלושה בסיסים בלבד: פורקים מזוודה פעמיים בכל הטיול",
      "שלושה לילות ב־Vík = שני ימים מלאים באזור, כולל מערת קרח של קטלה",
      "הרבה מרווח לתמרן: אם יום מתבטל, יש יום חלופי באותו אזור",
    ],
    cons: [
      "לא כולל את לגונת הקרח, יוקלסארלון או סקאפטאפל",
      "יום 27.12 הוא כמעט רק מעגל הזהב — קצר מאוד, אולי יותר מדי",
      "מינון נמוך של „וואו” גדול לעומת A ו־C",
    ],
  },
  {
    id: "adventure",
    code: "C",
    name: "Adventure",
    name_he: "הרפתקה",
    color: "#ff6b8a",
    recommended: false,
    tagline: "Same road as A, every daylight hour used.",
    summary_he:
      "אותם קילומטרים כמו מסלול A, אבל בלי רגע מת. נוסעים על קרחון עם קרמפונים, נכנסים לבריכה גיאותרמית נטושה למחצה משנת 1923, מטפסים למפלי סבארטיפוס, ואם השמיים מתפנים — ממשיכים לווסטרהורן לשקיעה. יותר אטרקציות, פחות זמן ישיבה.",
    why_he:
      "למי שכבר היה בדרום ורוצה עומק, או למי שמעדיף לצאת מהאוטו כל שעה. שימו לב: זה מסלול תובעני. שלושה ימים ברצף של 4 שעות נהיגה ומעלה (27–29.12), עם פעילות בכל אחד מהם, ועוד שניים של 3 שעות ו־55. זה לא „עוד קצת נהיגה”, זה פחות זמן נשימה.",
    verdict_he:
      "המסלול המעניין ביותר — והמתיש ביותר. אם אתם נוסעים זוג צעיר בכושר, כן. אם אתם רוצים גם לנוח, לא.",
    character: "Most experiences per kilometre",
    pros: [
      "הליכה מודרכת על קרחון סולהײמאייקול — החוויה הכי „קרה” בטיול",
      "סלוואלאוג: בריכה גיאותרמית מ־1923, 20 דקות הליכה מהכביש, כמעט ללא אנשים",
      "סבארטיפוס — עמודי הבזלת שמהם נבנתה האלגיה ברייקיאוויק",
      "אופציה אמיתית לווסטרהורן, ההר הדרמטי בדרום־מזרח",
    ],
    cons: [
      "אותם ימי מעבר ארוכים כמו A, אבל עם פחות מרווח בכל יום",
      "דורש כושר הליכה סביר ותנאי מזג אוויר סבירים — לא מסלול ליום סגריר",
      "יותר הזמנות מראש: קרחון, מערה, בריכה",
    ],
  },
];

/* ------------------------------------------------------------
   Shared day blocks (identical between routes)
   ------------------------------------------------------------ */
function clone(o, over) {
  return Object.assign(JSON.parse(JSON.stringify(o)), over || {});
}

const DEC31 = {
  id: "d31", date: "2026-12-31", no: 6,
  title: "Hotel Katla → Reykjavík, then New Year's Eve",
  title_he: "מ־Katla לרייקיאוויק, ואז סילבסטר",
  base: "Reykjavík",
  lat: 64.1466, lng: -21.9123,
  depart: "07:45", finish: "—",
  segments: [{ from: "Höfðabrekka (Katla)", to: "Reykjavík", km: 191.9, min: 172 }],
  timeline: [
    { t: "07:45", type: "drive", title: "Hotel Katla → Reykjavík", sub: "Out before dawn on purpose: an empty Route 1 beats a rushed one. Fuel in Vík, five minutes west — the next reliable station is Hvolsvöllur.", km: "192 km · 3h45 winter" },
    { t: "10:15", type: "stop", title: "Coffee stop · Hvolsvöllur", sub: "Ten minutes, a toilet, and a look at road.is for the last 100 km. Do not skip this — it's your only decision point of the morning." },
    { t: "11:45", type: "stop", title: "Arrive Reykjavík — already booked", sub: "Straight to the hotel you reserved. Leave the car; you won't need it again tonight." },
    { t: "13:00", type: "meal", title: "Lunch + last shopping", sub: "Shops close 16:00. Vínbúðin (alcohol) closes early — go before 14:00 or go without." },
    { t: "15:30", type: "stop", title: "Nap. Seriously.", sub: "The night runs to 02:00 in freezing wind. Two hours now buys four hours later." },
    { t: "19:00", type: "meal", title: "NYE dinner", sub: "Booked weeks ago. Set menus, 12,000–19,000 ISK pp." },
    { t: "20:30", type: "stop", title: "Bonfire · Ægisíða or Gufunes", sub: "Free, city-run, outdoors. Twelve minutes standing still in wind chill is longer than you think.", mins: 75 },
    { t: "22:30", type: "stop", title: "Áramótaskaup", sub: "The national satire show. Every household watches it. No subtitles, still worth it.", mins: 45 },
    { t: "23:15", type: "stop", title: "Walk up to Hallgrímskirkja", sub: "Cars are banned around the church from ~22:00. The hill is full by 23:30." },
    { t: "00:00", type: "stop", title: "Midnight", sub: "No official show: thousands of private rockets from gardens and roofs, 360°, until well past 00:30.", mins: 60 },
  ],
  fallback_he:
    "גשם או רוח חזקה לא מבטלים את החג — מבטלים את המדורה. במקרה כזה: ארוחה ארוכה, ארמנוטסקייפ בטלוויזיה, ויציאה ישירה ל־Hallgrímskirkja ב־23:15. אם קר מדי לעמוד בחוץ — מרפסת של מלון במרכז היא פתרון לגיטימי.",
  aurora_he: "אפס סיכוי בגלל הזיקוקים והאור העירוני. אל תבנו על זה.",
  tip_he:
    "אל תקנו זיקוקים אם אין לכם ניסיון. הם חוקיים, אבל אנשים נפצעים כאן כל שנה. אם אתם לא יודעים איך — תסתכלו.",
  criteria: {
    go: "Any weather. This is a city day.",
    caution: "Rain/wind: skip the bonfire, keep dinner and the church.",
    stop: "Red warning: stay indoors until it passes.",
  },
  cut: "Nothing to cut — the day is already mostly empty.",
  book_he: "מסעדה לסילבסטר: חובה להזמין באוקטובר. מלון 30–31.12: אוגוסט, ולעיתים עם מינימום שני לילות.",
};

const JAN1 = {
  id: "d01", date: "2027-01-01", no: 7,
  title: "Departure — Reykjavík → Keflavík",
  title_he: "טיסה הביתה",
  base: "—",
  lat: 63.9850, lng: -22.6056,
  depart: "11:30", finish: "—",
  segments: [{ from: "Reykjavík", to: "KEF", km: 49.6, min: 49 }],
  timeline: [
    { t: "10:00", type: "stop", title: "Pack, clear the car", sub: "Check for charging cables, gloves, the ice scraper. Rental companies charge absurd fees for missing kit." },
    { t: "11:30", type: "drive", title: "Reykjavík → Keflavík", sub: "New Year's Day roads are empty. Fill up at the N1 before the airport turn-off.", km: "50 km · 1h05" },
    { t: "12:40", type: "stop", title: "Return the car", sub: "Photograph the fuel gauge and all four corners. Keep the receipt until you're home." },
    { t: "13:00", type: "stop", title: "Check in — 3 h before departure", sub: "KEF is small but 1 January is a peak day. Security can take 40 min." },
  ],
  fallback_he:
    "1 בינואר כמעט הכל סגור: תחנות דלק אוטומטיות עובדות, בתי קפה בשדה עובדים. אם הטיסה מוקדמת — קחו מונית או Flybus והחזירו את הרכב ערב קודם.",
  aurora_he: "",
  tip_he:
    "אמתו בכתב שדלפק ההחזרה פתוח ב־1 בינואר. אם לא — יש תיבה למפתחות, אבל צלמו כל פינה של הרכב.",
  criteria: {
    go: "Any weather. Roads to KEF are the first to be cleared.",
    caution: "Snow: leave 30 min earlier.",
    stop: "Orange warning: take a taxi, leave the car at the hotel and sort it later.",
  },
  cut: "Nothing to cut — it's a transfer.",
  book_he: "אין מה להזמין. רק לוודא את שעת החזרת הרכב.",
};

/* ------------------------------------------------------------
   ROUTE A — Balanced
   ------------------------------------------------------------ */
const A_DAYS = [
  {
    id: "a25", date: "2026-12-25", no: 0,
    title: "Arrival — Keflavík",
    title_he: "נחיתה בקפלאוויק",
    base: "Keflavík",
    lat: 63.998, lng: -22.56,
    depart: "—", finish: "—",
    segments: [],
    timeline: [
      { t: "21:00", type: "stop", title: "Land at KEF", sub: "Passport control + baggage: 30–45 min in winter." },
      { t: "22:00", type: "drive", title: "Airport → Keflavík town", sub: "5 min taxi or hotel shuttle. Do not collect the car tonight.", km: "5 km · 8 min" },
      { t: "22:30", type: "stop", title: "Check in — already booked", sub: "Your reservation. Ask for a room away from the runway side; you are five minutes from the terminal." },
      { t: "23:00", type: "meal", title: "Eat before you leave the airport", sub: "On 25 December almost every kitchen in Keflavík is closed by 22:00." },
    ],
    fallback_he:
      "אם הטיסה מתעכבת — קחו מונית לבית המלון וישנו. אין שום סיבה להתחיל את הטיול עייף, ואין שום דבר שצריך להספיק הלילה.",
    aurora_he: "קפלאוויק מוארת מדי. חכו ל־Vík או להאלי.",
    tip_he:
      "אל תאספו את הרכב בלילה. האיסוף בבוקר חוסך יום שכירות, וגם נותן לכם נהיגה ראשונה באור — לא בחושך אחרי טיסה.",
    criteria: {
      go: "Any arrival.",
      caution: "Late arrival: pre-book the hotel shuttle, taxis thin out after midnight.",
      stop: "—",
    },
    cut: "Nothing.",
    book_he: "מלון בקפלאוויק — הזמינו עם ביטול חינם; ליל נחיתה הוא הדבר הראשון שמשתבש.",
  },
  {
    id: "a26", date: "2026-12-26", no: 1,
    title: "Golden Circle — Þingvellir · Geysir · Gullfoss",
    title_he: "מעגל הזהב",
    base: "Flúðir",
    lat: 64.3104, lng: -20.3024,
    depart: "09:30", finish: "16:30",
    segments: [
      { from: "Keflavík", to: "Þingvellir", km: 89.3, min: 83 },
      { from: "Þingvellir", to: "Geysir", km: 60.5, min: 59 },
      { from: "Geysir", to: "Gullfoss", km: 10.1, min: 9 },
      { from: "Gullfoss", to: "Flúðir", km: 32.0, min: 30 },
    ],
    timeline: [
      { t: "08:15", type: "meal", title: "Breakfast, then the rental desk", sub: "KEF desks open 08:00. Photograph all four tyres, the windscreen and the fuel gauge before you move." },
      { t: "09:30", type: "drive", title: "Keflavík → Þingvellir (41 → 36)", sub: "First light 10:05, sunrise 11:24 — you arrive as the valley opens up.", km: "89 km · 1h48 winter" },
      { t: "11:20", type: "stop", title: "Þingvellir — Almannagjá rift", sub: "40 min out to Öxarárfoss and back, on a gritted path. The car park (P1) is 750 ISK, card only.", mins: 80 },
      { t: "12:40", type: "drive", title: "Þingvellir → Geysir", sub: "Over Lyngdalsheiði — the one exposed stretch of the day. Icy in the shade.", km: "60 km · 1h17 winter" },
      { t: "13:57", type: "stop", title: "Geysir — Strokkur + late lunch", sub: "Strokkur erupts every 6–10 min. The visitor centre is the only hot food until Reykjavík tomorrow.", mins: 48 },
      { t: "14:45", type: "drive", title: "Geysir → Gullfoss", sub: "10 km, 12 min.", km: "10 km · 12 min" },
      { t: "14:57", type: "stop", title: "Gullfoss — last light", sub: "Sunset 15:34. The lower path is closed by ice; the upper viewpoint is the winter one.", mins: 43 },
      { t: "15:45", type: "drive", title: "Gullfoss → Flúðir", sub: "Dark from the first kilometre. This is where you find out how the car handles ice.", km: "32 km · 39 min" },
      { t: "16:30", type: "stop", title: "Check in · Flúðir", sub: "Small village, two guesthouses, one geothermal pool. Dinner is at the hotel or nothing." },
      { t: "19:00", type: "stop", title: "Secret Lagoon (optional, booked)", sub: "Iceland's oldest swimming pool, 1891. 4,000 ISK, open late, five minutes from the guesthouse." },
    ],
    fallback_he:
      "אם יורד שלג כבד או שיש אזהרת רוח צהובה: דלגו על Þingvellir (כביש 36 נסגר ראשון) ונסוע ישר לגייסיר דרך כביש 35 — זה חוסך שעה ו־20. אם גם זה לא אפשרי, הישארו בקפלאוויק ועשו את חצי האי רייקיאנס (Seltún, Gunnuhver, Kleifarvatn) — כולם פתוחים גם ב־26 בדצמבר.",
    aurora_he:
      "פלוּדיר קטנה, אבל יש אור מכפר סמוך. סעו 5 דקות דרומה על כביש 30 והשמיים נפתחים. זה לילה טוב לניסיון ראשון — אתם עייפים, אז קבעו שעון ל־22:00 ותנו לעצמכם 20 דקות.",
    tip_he:
      "26 בדצמבר הוא יום חג שני: חנויות נפתחות חלקית, רוב המסעדות סגורות. תאכלו ארוחת בוקר גדולה, קחו סנדוויצ'ים מהשדה, ואל תבנו על ארוחה חמה בגייסיר אחרי 15:00.",
    criteria: {
      go: "Wind under 15 m/s, no warning: the plan as written.",
      caution: "Yellow warning or snow: skip Þingvellir, go direct to Geysir via Route 35.",
      stop: "Orange warning or Route 36/35 closed: stay on Reykjanes, do not attempt the highland edge roads.",
    },
    cut: "First to cut: Þingvellir (80 min). Second: Gullfoss (43 min). Never cut the drive back before dark.",
    book_he: "Secret Lagoon — הזמינו שעה, אבל עם ביטול חינם; אם מגיעים מאוחר זה מתבטל מעצמו.",
  },
  {
    id: "a27", date: "2026-12-27", no: 2,
    title: "Waterfalls & black sand — Seljalandsfoss → 15 min west of Vík",
    title_he: "מפלים וחול שחור — ולינה רבע שעה מערבה מ־Vík",
    base: "15 min west of Vík",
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
  DEC31,
  JAN1,
];

/* ------------------------------------------------------------
   ROUTE B — Slow
   ------------------------------------------------------------ */
const B_DAYS = [
  clone(A_DAYS[0], { id: "b25", tip_he: "במסלול הזה כל שעה בבוקר שווה פחות — יש לכם מרווח. בכל זאת, אספו את הרכב מוקדם ככל שנוח." }),
  {
    id: "b26", date: "2026-12-26", no: 1,
    title: "Þingvellir, then nothing",
    title_he: "Þינגווליר, ואז כלום",
    base: "Flúðir",
    lat: 64.2559, lng: -21.1299,
    depart: "09:45", finish: "15:30",
    segments: [
      { from: "Keflavík", to: "Þingvellir", km: 89.3, min: 83 },
      { from: "Þingvellir", to: "Flúðir", km: 66.8, min: 67 },
    ],
    timeline: [
      { t: "08:30", type: "meal", title: "Breakfast, then the rental desk", sub: "No rush today. Desks open 08:00; you are the only people there on 26 December." },
      { t: "09:45", type: "drive", title: "Keflavík → Þingvellir", sub: "First light 10:05. You arrive just after sunrise.", km: "89 km · 1h48 winter" },
      { t: "11:35", type: "stop", title: "Þingvellir — the rift, slowly", sub: "Walk Almannagjá, then out to Öxarárfoss. Two hours is not too long here when you have nowhere else to be.", mins: 105 },
      { t: "13:20", type: "meal", title: "Picnic in the car park", sub: "There is no café. This is the day you learn to carry food." },
      { t: "13:45", type: "drive", title: "Þingvellir → Flúðir", sub: "Over the farmland, no passes.", km: "67 km · 1h27 winter" },
      { t: "15:15", type: "stop", title: "Check in · Flúðir", sub: "Two nights. Unpack properly — this is the point of the route." },
      { t: "16:30", type: "stop", title: "Secret Lagoon", sub: "1891 pool, 4,000 ISK, steam in the dark. The best possible end to an arrival day." },
    ],
    fallback_he:
      "אם השלג כבד: דלגו על Þingvellir וסעו ישר לפלוּדיר דרך כביש 1/30. יום קצר הוא לא כישלון במסלול הזה — הוא המוצר.",
    aurora_he: "פלוּדיר — 5 דקות דרומה והשמיים נפתחים.",
    tip_he:
      "אל תוסיפו לגייסיר היום. אתם הולכים לשם מחר, בכוונה, ביום נפרד ובשעות טובות.",
    criteria: {
      go: "Normal winter conditions.",
      caution: "Snow on 36: skip Þingvellir, straight to Flúðir.",
      stop: "Orange warning: stay in Keflavík, shift everything by a day.",
    },
    cut: "Þingvellir. Nothing else is scheduled.",
    book_he: "Secret Lagoon — שעה גמישה, ביטול חינם. שני לילות בפלוּדיר: ביטול חינם חובה.",
  },
  {
    id: "b27", date: "2026-12-27", no: 2,
    title: "Geysir, Gullfoss, and a crater",
    title_he: "גייסיר, גולפוס ומכתש",
    base: "Flúðir",
    lat: 64.3271, lng: -20.1199,
    depart: "10:00", finish: "15:30",
    segments: [
      { from: "Flúðir", to: "Geysir", km: 24.6, min: 24 },
      { from: "Geysir", to: "Gullfoss", km: 10.1, min: 9 },
      { from: "Gullfoss", to: "Kerið", km: 40.0, min: 38 },
      { from: "Kerið", to: "Flúðir", km: 38.9, min: 36 },
    ],
    timeline: [
      { t: "10:00", type: "drive", title: "Flúðir → Geysir", sub: "31 minutes. No need to leave in the dark today.", km: "25 km · 31 min" },
      { t: "10:35", type: "stop", title: "Geysir — Strokkur, repeatedly", sub: "Stand upwind, wait for three eruptions, then go. 50 min is plenty when you're not rushing.", mins: 50 },
      { t: "11:30", type: "drive", title: "→ Gullfoss", sub: "12 min.", km: "10 km · 12 min" },
      { t: "11:45", type: "stop", title: "Gullfoss", sub: "Midday light, no crowd, no need to sprint. The lower path is still closed by ice.", mins: 45 },
      { t: "12:35", type: "meal", title: "Lunch at Gullfoss café", sub: "Warm, expensive, convenient. ~3,000 ISK for soup." },
      { t: "13:30", type: "drive", title: "→ Kerið", sub: "Back south past Flúðir.", km: "40 km · 47 min" },
      { t: "14:20", type: "stop", title: "Kerið crater", sub: "400 ISK at the gate. A red volcanic crater with a frozen lake — 25 min, and the light is already golden.", mins: 30 },
      { t: "14:55", type: "drive", title: "→ Flúðir", sub: "38 km, and you're back before dark.", km: "39 km · 47 min" },
      { t: "16:00", type: "stop", title: "Secret Lagoon, round two", sub: "You have the evening free. This is what the route is for." },
    ],
    fallback_he:
      "אם הרוח חזקה בגייסיר — זה עדיין עובד, רק קצר יותר. אם השלג סוגר את 35, הישארו בפלוּדיר: Secret Lagoon, קפה, ומנוחה. אין שום דבר שווה סיכון היום.",
    aurora_he: "לילה שני בפלוּדיר. אם השמיים נקיים — זה הזמן לנסות צילום עם חצובה.",
    tip_he:
      "זה היום הקל ביותר בטיול: שעתיים ו־23 נהיגה בסך הכל. אל תרגישו אשמים. אכלו צהריים בלי למהר.",
    criteria: {
      go: "Normal conditions.",
      caution: "Snow: drop Kerið, keep Geysir + Gullfoss.",
      stop: "Route 35 closed: stay at the lagoon.",
    },
    cut: "Kerið (30 min) — the least essential stop of the day.",
    book_he: "אין חובה היום. זה בדיוק הרעיון.",
  },
  {
    id: "b28", date: "2026-12-28", no: 3,
    title: "South coast — two waterfalls to Vík",
    title_he: "החוף הדרומי ל־Vík",
    base: "Vík í Mýrdal",
    lat: 63.5320, lng: -19.5113,
    depart: "09:00", finish: "16:30",
    segments: [
      { from: "Flúðir", to: "Seljalandsfoss", km: 86.0, min: 77 },
      { from: "Seljalandsfoss", to: "Skógafoss", km: 29.4, min: 29 },
      { from: "Skógafoss", to: "Vík", km: 34.6, min: 32 },
      { from: "Vík", to: "Reynisfjara", km: 11.3, min: 13 },
      { from: "Reynisfjara", to: "Vík", km: 11.3, min: 13 },
    ],
    timeline: [
      { t: "09:00", type: "drive", title: "Flúðir → Seljalandsfoss", sub: "Dark for the first hour. Dawn 10:05.", km: "86 km · 1h40 winter" },
      { t: "10:40", type: "stop", title: "Seljalandsfoss + Gljúfrabúi", sub: "Same advice as everywhere: the path behind is ice, Gljúfrabúi is the shot.", mins: 50 },
      { t: "11:35", type: "drive", title: "→ Skógafoss", sub: "38 min.", km: "29 km · 38 min" },
      { t: "12:15", type: "stop", title: "Skógafoss + lunch at Skógar", sub: "Waterfall first, then soup in the museum café while the light is flat anyway.", mins: 80 },
      { t: "13:45", type: "drive", title: "→ Vík", sub: "Coastal, exposed, straightforward.", km: "35 km · 42 min" },
      { t: "14:30", type: "stop", title: "Check in · Vík", sub: "Three nights. This is your base now." },
      { t: "14:50", type: "stop", title: "Reynisfjara at sunset", sub: "Sunset 15:35. Stay 30 m back from the water, always.", mins: 40 },
      { t: "18:30", type: "meal", title: "Dinner in Vík", sub: "You have three nights here — no need to eat at the same place twice." },
    ],
    fallback_he:
      "אם הרוח חזקה, רייניספיארה סגור. חלופה: כנסיית Vík, מוזיאון הצמר, או Lava Show. אם כביש 1 חסום — חזרו לסלפוס ללילה; יש לכם מרווח של יומיים להתאושש.",
    aurora_he: "Vík בלילה שני — שביל לחוף וללא אור. 10 דקות הליכה מהמלון.",
    tip_he:
      "שלושה לילות ב־Vík אומרים דבר אחד: אתם לא צריכים לדחוס. השאירו את סקאפטאפל מחוץ לתוכנית — זה 4 שעות נהיגה לשם.",
    criteria: {
      go: "Wind under 18 m/s.",
      caution: "18–23 m/s: skip Reynisfjara, arrive earlier in Vík.",
      stop: "Road closed: overnight in Selfoss/Flúðir, shift Vík by a day.",
    },
    cut: "Gljúfrabúi. Then Reynisfjara.",
    book_he: "שלושה לילות ב־Vík — הזמינו עם ביטול חינם; זו הנקודה שהכי סביר שתשתנה בה.",
  },
  {
    id: "b29", date: "2026-12-29", no: 4,
    title: "Katla ice cave — no long drive",
    title_he: "מערת הקרח של קטלה",
    base: "Vík í Mýrdal",
    lat: 63.4187, lng: -19.0060,
    depart: "09:30", finish: "16:00",
    segments: [
      { from: "Vík", to: "Dyrhólaey", km: 19.4, min: 23 },
      { from: "Dyrhólaey", to: "Vík", km: 19.4, min: 23 },
    ],
    timeline: [
      { t: "09:30", type: "stop", title: "Katla ice cave tour", sub: "Super-jeep from Vík onto Mýrdalsjökull, into a cave under the volcano. 3 h, ~26,900 ISK pp, runs year-round — the reason this route needs no 4-hour drive.", mins: 180 },
      { t: "13:00", type: "meal", title: "Lunch in Vík", sub: "You are back in town, warm, and it's still daylight." },
      { t: "14:20", type: "drive", title: "→ Dyrhólaey", sub: "23 min west. The arch, the lighthouse, and a view down the whole coast.", km: "19 km · 30 min" },
      { t: "14:50", type: "stop", title: "Dyrhólaey", sub: "Sunset 15:35. The upper viewpoint closes when the road ices — the lower one is still worth it.", mins: 40 },
      { t: "15:35", type: "drive", title: "→ Vík", sub: "Back before dusk. This is what a holiday day looks like.", km: "19 km · 30 min" },
      { t: "17:30", type: "stop", title: "Vík swimming pool", sub: "Outdoor hot pots, 1,000 ISK, steam in the dark. Ten minutes from your bed." },
    ],
    fallback_he:
      "מערת קטלה מתבטלת לעיתים בגלל קרח או רוח — לכן ביטול חינם. חלופה: הסיור ב־Lava Show, טיפוס לכנסייה, ומוזיאון הצמר. אם גם זה לא — יום שלם בבית קפה הוא תשובה לגיטימית.",
    aurora_he: "לילה שלישי ב־Vík. אם עדיין לא ראיתם — זה הזמן לנסוע 10 דקות מזרחה ולחכות חצי שעה.",
    tip_he:
      "זה היום שמייחד את מסלול B: אותה חוויית מערת קרח כמו במזרח, בלי 4 שעות כביש. ההבדל הוא שהמערה קטנה יותר והקרחון אחר.",
    criteria: {
      go: "Tour operating (check 24 h ahead).",
      caution: "Wind: Dyrhólaey upper road closed — use the lower car park.",
      stop: "Tour cancelled + orange warning: stay in, rebook for tomorrow.",
    },
    cut: "Dyrhólaey — the tour is the day.",
    book_he: "מערת קטלה — הזמינו ישירות מול המפעיל, עם ביטול חינם.",
  },
  {
    id: "b30", date: "2026-12-30", no: 5,
    title: "Glacier walk & a 1923 pool",
    title_he: "הליכה על קרחון ובריכה מ־1923",
    base: "Vík í Mýrdal",
    lat: 63.5657, lng: -19.6100,
    depart: "09:30", finish: "15:30",
    segments: [
      { from: "Vík", to: "Sólheimajökull", km: 26.5, min: 43 },
      { from: "Sólheimajökull", to: "Seljavallalaug", km: 23.6, min: 41 },
      { from: "Seljavallalaug", to: "Vík", km: 42.6, min: 39 },
    ],
    timeline: [
      { t: "09:30", type: "drive", title: "Vík → Sólheimajökull", sub: "West, then 4 km of gravel to the glacier car park.", km: "27 km · 56 min" },
      { t: "10:30", type: "stop", title: "Glacier walk on Sólheimajökull", sub: "2 h guided, crampons and ice axe included, ~13,900 ISK. You walk on the tongue, not just look at it.", mins: 135 },
      { t: "12:50", type: "drive", title: "→ Seljavallalaug", sub: "Back down the gravel, then a short turn-off.", km: "24 km · 53 min" },
      { t: "13:45", type: "stop", title: "Seljavallalaug", sub: "A 25 m geothermal pool built in 1923, 20 min walk up a gorge. Free, no facilities, no queue, water around 30 °C.", mins: 70 },
      { t: "15:00", type: "drive", title: "→ Vík", sub: "Back before dark, wet hair and all.", km: "43 km · 51 min" },
      { t: "17:00", type: "stop", title: "Pack, eat, sleep early", sub: "Tomorrow is a 3h37 drive to the capital before the biggest night of the year." },
    ],
    fallback_he:
      "אם הקרחון מבוטל: Substitute עם הליכה עצמאית לתצפית סולהײמאייקול (20 דקות) — פחות מרשים אבל בחינם. אם סלוואלאוג קפוא מדי — Vík pool. אם השלג כבד — יום מנוחה מלא ב־Vík, וזו לא בעיה.",
    aurora_he: "לילה רביעי ב־Vík אם נשארתם — אבל מחר נוסעים. אל תישארו ערים עד 2:00.",
    tip_he:
      "קחו בגד ים ומגבת. בסלוואלאוג אין מלתחות — מחליפים מאחורי קיר אבן, כמו ב־1923.",
    criteria: {
      go: "Normal conditions, tour running.",
      caution: "Snow on the gravel road: skip Sólheimajökull, keep the pool.",
      stop: "Orange warning: stay in Vík, nothing here is worth a risk.",
    },
    cut: "Seljavallalaug. Then the glacier walk — but then you have no reason to leave Vík.",
    book_he: "הליכה על הקרחון — הזמינו מראש עם ביטול חינם (מזג אוויר).",
  },
  clone(A_DAYS[6], { id: "b31" }),
  JAN1,
];

/* ------------------------------------------------------------
   ROUTE C — Adventure
   ------------------------------------------------------------ */
const C_DAYS = [
  clone(A_DAYS[0], { id: "c25" }),
  clone(A_DAYS[1], { id: "c26" }),
  {
    id: "c27", date: "2026-12-27", no: 2,
    title: "Waterfalls, a hidden pool, black sand",
    title_he: "מפלים, בריכה נסתרת וחול שחור",
    base: "Vík í Mýrdal",
    lat: 63.5657, lng: -19.6100,
    depart: "08:45", finish: "16:30",
    segments: [
      { from: "Flúðir", to: "Seljalandsfoss", km: 86.0, min: 77 },
      { from: "Seljalandsfoss", to: "Skógafoss", km: 29.4, min: 29 },
      { from: "Skógafoss", to: "Seljavallalaug", km: 10.2, min: 12 },
      { from: "Seljavallalaug", to: "Vík", km: 42.6, min: 39 },
      { from: "Vík", to: "Reynisfjara", km: 11.3, min: 13 },
      { from: "Reynisfjara", to: "Vík", km: 11.3, min: 13 },
    ],
    timeline: [
      { t: "08:45", type: "drive", title: "Flúðir → Seljalandsfoss", sub: "Depart 15 min earlier than route A. You'll want the margin later.", km: "86 km · 1h40 winter" },
      { t: "10:25", type: "stop", title: "Seljalandsfoss + Gljúfrabúi", sub: "Both. Gljúfrabúi needs waterproof boots — you walk up a stream into a crevice.", mins: 40 },
      { t: "11:15", type: "drive", title: "→ Skógafoss", sub: "38 min.", km: "29 km · 38 min" },
      { t: "11:55", type: "stop", title: "Skógafoss + quick lunch", sub: "Base view only; the staircase is ice. Eat at the café, take it away if needed.", mins: 65 },
      { t: "13:05", type: "drive", title: "→ Seljavallalaug", sub: "10 km north of Skógar, then 20 min on foot up the gorge.", km: "10 km · 16 min" },
      { t: "13:25", type: "stop", title: "Seljavallalaug", sub: "The 1923 pool, free, 30 °C, ringed by scree. In December you may be the only person there.", mins: 60 },
      { t: "14:30", type: "drive", title: "→ Vík → Reynisfjara", sub: "51 min to Vík, then 17 min out to the beach.", km: "54 km · 68 min" },
      { t: "15:40", type: "stop", title: "Reynisfjara", sub: "Sunset 15:35 — you arrive at the last of the light. Short, and that's fine.", mins: 30 },
      { t: "18:30", type: "meal", title: "Dinner in Vík", sub: "Book the table in the morning." },
    ],
    fallback_he:
      "אם הרוח חזקה — סלוואלאוג בחוץ הופך לבלתי נעים, ורייניספיארה מסוכן. חלופה: Lava Show + כנסייה. אם השלג כבד, דלגו על סלוואלאוג וסעו ישר ל־Vík: 40 דקות של שוליים.",
    aurora_he: "Vík — 10 דקות מזרחה, חניון קטן, אופק פתוח.",
    tip_he:
      "זה היום הצפוף הראשון. אם אתם מרגישים לחוצים בצהריים — ותרו על סלוואלאוג, לא על רייניספיארה. הבריכה לא בורחת, השקיעה כן.",
    criteria: {
      go: "Wind under 18 m/s.",
      caution: "18–23: drop Reynisfjara, keep the pool.",
      stop: "Road closed east of Seljalandsfoss: stop in Selfoss.",
    },
    cut: "Seljavallalaug (90 min including walk). Then Reynisfjara.",
    book_he: "מסעדה ב־Vík — הזמינו בבוקר. חדר עם ביטול חינם.",
  },
  clone(A_DAYS[3], { id: "c28" }),
  {
    id: "c29", date: "2026-12-29", no: 4,
    title: "Svartifoss & the far east",
    title_he: "סבארטיפוס והמזרח הרחוק",
    base: "Hali",
    lat: 64.0166, lng: -16.9665,
    depart: "08:45", finish: "16:30",
    segments: [
      { from: "Hali", to: "Skaftafell", km: 60.8, min: 53 },
      { from: "Skaftafell", to: "Vestrahorn", km: 70.6, min: 65 },
      { from: "Vestrahorn", to: "Hali", km: 70.6, min: 65 },
    ],
    timeline: [
      { t: "08:45", type: "drive", title: "Hali → Skaftafell", sub: "Departs before first light; the reward is being on the trail at sunrise.", km: "61 km · 1h10 winter" },
      { t: "10:00", type: "stop", title: "Svartifoss", sub: "1.5 km up, 200 m of climb, hexagonal basalt columns. In winter this is a crampon walk — rent or bring spikes, or skip it.", mins: 105 },
      { t: "11:50", type: "meal", title: "Lunch at the visitor centre", sub: "Soup, warmth, and a decision: east to Vestrahorn, or back to the lagoon." },
      { t: "12:40", type: "drive", title: "→ Vestrahorn (Stokksnes)", sub: "90 km east past Höfn. Check the cloud forecast before you commit — this detour is only worth it in clear weather.", km: "71 km · 1h25 winter" },
      { t: "14:05", type: "stop", title: "Vestrahorn", sub: "Jagged peaks straight out of black sand. 900 ISK private-land fee. Twenty minutes of photography, ten of standing there with your mouth open.", mins: 45 },
      { t: "14:55", type: "drive", title: "→ Hali", sub: "Back west, arriving at dusk. This is the longest optional drive of the trip.", km: "71 km · 1h25 winter" },
      { t: "16:30", type: "stop", title: "Check in · Hali", sub: "Dinner at the hotel. You earned it." },
    ],
    fallback_he:
      "ווסטרהורן הוא תוספת אופציונלית, לא חובה. אם השמיים סגורים — אל תסעו 90 דקות לכלום; הישארו בלגונה. אם סבארטיפוס חלקלק מדי — מסלול התצפית הקצר במרכז המבקרים מספיק. אם השלג כבד — יום בלגונה ובמלון.",
    aurora_he: "האלי — הלילה החשוך ביותר. אם חזרתם מוקדם מווסטרהורן, יש לכם שעתיים לפני השינה.",
    tip_he:
      "זה היום היחיד בטיול שבו אתם מחליטים לפי העננים ולא לפי השעון. בדקו את התחזית ב־12:00 ובחרו. אל תיסעו לווסטרהורן בלי החלטה מודעת.",
    criteria: {
      go: "Clear or partly cloudy + road open.",
      caution: "Overcast: skip Vestrahorn, stay at the lagoon.",
      stop: "Snow or wind warning east of Höfn: stay west of the lagoon.",
    },
    cut: "Vestrahorn — it's the optional 2h50. Then Svartifoss.",
    book_he: "אין הזמנות חובה. שקלו ארוחת ערב במלון בלבד.",
  },
  clone(A_DAYS[5], { id: "c30" }),
  clone(A_DAYS[6], { id: "c31" }),
  JAN1,
];
window.DAYS = {
  balanced: A_DAYS,
  slow: B_DAYS,
  adventure: C_DAYS,
};
