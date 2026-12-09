/* ============================================================
   data-gems.js — wild, quiet stops on the Balanced route
   Ten places that need a short walk (or a real hike), have no
   visitor centre, and are not on the coach circuit. Every entry
   is winter-checked: either it works in December, or the note
   says plainly when to skip it.
   ============================================================ */

window.GEMS = [
  /* ---------- Reykjanes / arrival day ---------- */
  {
    id: "brimketill",
    name: "Brimketill",
    sub: "Reykjanes · Road 425",
    lat: 63.8191, lng: -22.6060,
    days: ["2026-12-25"], routes: ["balanced"],
    mins: 25, hikeKm: 0.2, hikeMin: 5, difficulty: "easy", winter: "caution",
    price: "Free", drive: "20 min from Keflavík",
    desc_en: "A sea-carved basalt pool with a viewing platform above it. Free, five minutes from the car, and as close to raw Atlantic power as you can safely stand.",
    desc_he: "בריכה טבעית שנחצבה בסלע בזלת על שפת הים, עם גלים שמתנפצים לתוכה. יש תצפית מסודרת, אבל הכוח של האוקיינוס כאן אמיתי — לא יורדים אל הבריכה.",
    tips_he: "כ־20 דק' מקפלאוויק. חניה חופשית והליכה של 5 דקות לתצפית. אסור להיכנס לבריכה; גלים יכולים להגיע עד החניה. בחורף סגרירי במיוחד — מעיל גשם, לא מטריה.",
  },
  {
    id: "valahnukamol",
    name: "Valahnúkamöl",
    sub: "Reykjanestá · Reykjanesviti",
    lat: 63.8145, lng: -22.7045,
    days: ["2026-12-25"], routes: ["balanced"],
    mins: 60, hikeKm: 3.0, hikeMin: 60, difficulty: "easy", winter: "caution",
    price: "Free", drive: "25 min from Keflavík",
    desc_en: "Basalt cliffs, Iceland's oldest lighthouse and a 4 km coastal walk at the south-western tip. Windy, wild, and usually empty.",
    desc_he: "מצוקי בזלת ומגדלור על הקצה הדרומי־מערבי של רייקיאנס, עם שביל חוף של כ־4 ק\"מ הלוך־חזור. המקום חשוף לרוח ולגלים — ולכן גם כמעט ריק מתיירים.",
    tips_he: "כ־25 דק' מקפלאוויק. חונים ליד פסל העוף הגדול; השביל לחוף קצר אבל חלק. אל תתקרבו לקצה המצוק ואל תיסעו בכביש החצץ ברכב נמוך אחרי שלג.",
  },

  /* ---------- Golden Circle ---------- */
  {
    id: "bruarfoss",
    name: "Brúarfoss",
    sub: "Golden Circle · Route 37",
    lat: 64.2640, lng: -20.5148,
    days: ["2026-12-26"], routes: ["balanced"],
    mins: 30, hikeKm: 0.6, hikeMin: 10, difficulty: "easy", winter: "caution",
    price: "750 ISK parking", drive: "12 min from Geysir",
    desc_en: "A low, wide waterfall with unreal blue water from Langjökull glacial melt. Off the main Golden Circle loop, so most coaches skip it.",
    desc_he: "מפל נמוך ורחב שהמים בו כחולים־טורקיזים בגלל קרחון Langjökull. רוב התיירים לא מגיעים אליו כי הוא לא על לופ גולדן סירקל הראשי — וזה בדיוק מה שהופך אותו לנקודה שקטה.",
    tips_he: "חניה מסודרת (750 ISK, אפליקציית Parka) וכ־5 דקות הליכה למפל. המסלול הארוך לאורך הנהר סגור בחורף. המדרך חלק — נעלי אחיזה טובות, במיוחד אחרי גששלג.",
  },
  {
    id: "hjalparfoss",
    name: "Hjálparfoss",
    sub: "Þjórsárdalur · Route 32",
    lat: 64.1159, lng: -19.8498,
    days: ["2026-12-27"], routes: ["balanced"],
    mins: 40, hikeKm: 0.6, hikeMin: 10, difficulty: "easy", winter: "caution",
    price: "Free", drive: "45 min from Flúðir",
    desc_en: "Twin waterfalls dropping around a basalt island into a round pool. Quiet, free, and a real detour rather than a bus stop.",
    desc_he: "שני מפלים זה לצד זה שנופלים אל בריכה עגולה בין עמודי בזלת. מקום שקט, כמעט בלי תיירים, עם היסטוריה של עצירת מרגוע להולכים על Sprengisandur.",
    tips_he: "כ־45 דק' מפלוד'יר על כביש 32 (חלקו חצץ). חניה חופשית, בלי שירותים. בחורף הכביש עלול להיות מוגבל — בדקו road.is. זה תוספת של כשעה וחצי הלוך־חזור; רק אם יוצאים מפלוד'יר עד 08:00, אחרת ותרו.",
  },

  /* ---------- South coast ---------- */
  {
    id: "irafoss",
    name: "Íráfoss",
    sub: "Route 246 · between Seljalandsfoss and Skógafoss",
    lat: 63.5776, lng: -19.8289,
    days: ["2026-12-27"], routes: ["balanced"],
    mins: 35, hikeKm: 1.2, hikeMin: 20, difficulty: "moderate", winter: "caution",
    price: "Free", drive: "10 min detour from Route 1",
    desc_en: "A 40 m waterfall hidden in a narrow gorge, a short detour off Route 246. No signs, no crowd, no facilities.",
    desc_he: "מפל של כ־40 מטרים בתוך ערוץ צר, מוסתר מהכביש הראשי. יורדים לכביש 246, חונים ליד הגשר, וממשיכים ברגל בערוץ — בדרך כלל אין שם אף אחד.",
    tips_he: "אין שביל מסודר; ההליכה בערוץ מחייבת דילוג בין סלעים ועשויה להיות רטובה או קפואה. בחורף רק עם נעלי אחיזה, ובזהירות. לא נכנסים למים.",
  },
  {
    id: "loftsalahellir",
    name: "Loftsalahellir",
    sub: "Dyrhólaey road · Route 218",
    lat: 63.4220, lng: -19.1520,
    days: ["2026-12-30"], routes: ["balanced"],
    mins: 20, hikeKm: 0.3, hikeMin: 8, difficulty: "easy", winter: "caution",
    price: "Free", drive: "3 km before Dyrhólaey",
    desc_en: "A shallow cave in the hillside above Route 218, with a big open view over Dyrhólaey and the sea. Easy to miss, and usually empty.",
    desc_he: "מערה רדודה בצלע הר Geitafjall, עם פתח קטן ונוף פתוח אל חצי האי Dyrhólaey והים. היא שימשה בעבר כמקום כינוס לחקלאי Mýrdalur — היום כמעט אף אחד לא עוצר.",
    tips_he: "חניה קטנה בצד כביש 218, כ־3 ק\"מ לפני Dyrhólaey. עלייה תלולה של פחות מ־5 דקות; בחורף בוצית או חלקה. לא נכנסים עם הרכב לדרך הצדדית.",
  },

  /* ---------- Vatnajökull ---------- */
  {
    id: "sjonarnipa",
    name: "Sjónarnípa",
    sub: "Skaftafell · trail S5/S6",
    lat: 64.0304, lng: -16.9368,
    days: ["2026-12-29"], routes: ["balanced"],
    mins: 150, hikeKm: 6.5, hikeMin: 120, difficulty: "moderate", winter: "caution",
    price: "Free", drive: "Skaftafell visitor centre",
    desc_en: "A high viewpoint over Skaftafellsjökull at the end of a 6.5 km trail. Most people stop at Svartifoss; twenty minutes more buys you the glacier.",
    desc_he: "תצפית גבוהה מעל קרחון Skaftafellsjökull, בסוף מסלול של 6.5 ק\"מ ממרכז המבקרים. רוב האנשים עולים רק ל־Svartifoss; מי שממשיך עוד כ־20 דקות מקבל קרחון שלם לעצמו.",
    tips_he: "6.5 ק\"מ הלוך־חזור, 2–2.5 שעות, עלייה מתונה אבל שביל חשוף. בחורף חובה spikes, ובדקו במרכז המבקרים אם השביל פתוח. מסלול S6 משלב גם את Svartifoss (7.1 ק\"מ).",
  },
  {
    id: "mulagljufur",
    name: "Múlagljúfur",
    sub: "Hidden canyon · west of Fjallsárlón",
    lat: 63.9892, lng: -16.4694,
    days: ["2026-12-29"], routes: ["balanced"],
    mins: 180, hikeKm: 6.0, hikeMin: 150, difficulty: "hard", winter: "caution",
    price: "Free", drive: "15 min west of Fjallsárlón",
    desc_en: "A deep green canyon with the 120 m Hangandifoss, unmarked and unsigned. Wild and beautiful — and genuinely not a winter hike unless the access road and trail are clear.",
    desc_he: "קניון ירוק ועמוק עם מפל Hangandifoss בגובה כ־120 מ', בלי שילוט ובלי תיירים. אחד המקומות הפראיים היפים בדרום־מזרח — אבל גם אחד הפחות סלחניים בחורף.",
    tips_he: "כ־5–7 ק\"מ הלוך־חזור, 2–3 שעות, שביל לא מסומן. כביש הגישה לא מתוחזק בחורף; אם יש שלג או קרח — ותרו בלי להתלבט. רק ביום יציב, עם spikes, מפה אופליין ומים.",
  },
  {
    id: "lomagnupur",
    name: "Lómagnúpur",
    sub: "Route 1 · Skeiðarársandur",
    lat: 63.9565, lng: -17.4884,
    days: ["2026-12-29"], routes: ["balanced"],
    mins: 20, hikeKm: 0.5, hikeMin: 10, difficulty: "easy", winter: "good",
    price: "Free", drive: "30 min east of Hali",
    desc_en: "A 688 m wall of cliffs rising straight out of the black sand plain. No facilities, no queue — just a gravel pull-off and one of the south's most dramatic views.",
    desc_he: "קיר מצוקים בגובה 688 מ' שעולה ישר מתוך המישור השחור. אין שם שום מתקן, רק חניית חצץ וכביש טבעת — וזה אחד הנופים הדרמטיים והשקטים בדרום.",
    tips_he: "עצירת חצץ מסודרת בצד כביש 1 ממערב להר. כ־10 דקות הליכה לתצפית; אל תחנו על הכביש. בחורף הרוח חזקה מאוד — החזיקו את הדלת בשתי ידיים.",
  },

  /* ---------- Reykjavík / last day ---------- */
  {
    id: "thorufoss",
    name: "Þórufoss",
    sub: "Kjós · 30 min from Reykjavík",
    lat: 64.2608, lng: -21.3700,
    days: ["2026-12-31"], routes: ["balanced"],
    mins: 30, hikeKm: 0.8, hikeMin: 15, difficulty: "easy", winter: "caution",
    price: "Free", drive: "30 min from Reykjavík",
    desc_en: "A small twin waterfall in a basalt gorge, half an hour from Reykjavík. No buses, no queue, just a short walk from a roadside pull-off.",
    desc_he: "מפל קטן וזוגי בתוך ערוץ בזלת, כ־30 דקות מרייקיאוויק. אין שם תורים ואין אוטובוסים — רק חניה קטנה ושביל קצר.",
    tips_he: "כ־30 דק' נסיעה מרייקיאוויק (כביש 48/47). חניה חופשית בצד הדרך והליכה של כ־10 דקות. בחורף השביל עשוי להיות קפוא. מתאים לבוקר של 31.12, לפני שהעיר מתעוררת.",
  },
];
