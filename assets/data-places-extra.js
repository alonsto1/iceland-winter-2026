/* ============================================================
   data-places-extra.js — additional stops for the Balanced route
   Loaded after data-extra.js, before app.js.
   ============================================================ */

window.PLACES.push(
  /* ---------- Golden Circle extras ---------- */
  {
    id: "faxi", name: "Faxi (Vatnsleysufoss)", sub: "Route 35", type: "waterfall",
    lat: 64.2364, lng: -20.3937, img: null,
    days: ["2026-12-26"], routes: ["balanced", "adventure"], mins: 15,
    price: "Free", priceNote: "roadside parking",
    winter: "good",
    desc_en: "A wide, low salmon waterfall 12 km below Gullfoss. Not a headline stop — which is exactly why it takes ten minutes and has nobody there.",
    desc_he: "מפל רחב ונמוך, 12 ק״מ מתחת לגולפוס, בדרך חזרה מפלוּדיר. הוא לא אטרקציה מפורסמת — וזו בדיוק הסיבה שעצירה בו לוקחת עשר דקות ואין בה אף אחד. שווה את הסטייה מהכביש ב־200 מטר.",
    tips_he: "החניה חופשית וצמודה. ברגל 2 דקות לתצפית. אם אתם מאחרים — זה הפריט הראשון שמורידים.",
  },
  {
    id: "skalholt", name: "Skálholt Cathedral", sub: "Biskupstungur", type: "church",
    lat: 64.1289, lng: -20.5250, img: null,
    days: ["2026-12-26", "2026-12-27"], routes: ["balanced", "slow"], mins: 25,
    price: "Free", priceNote: "donation",
    winter: "good", alt: true,
    desc_en: "Iceland's bishopric for 700 years, now a stark white church in open farmland. Warm, open, and on the way.",
    desc_he: "מושב הבישוף של איסלנד במשך 700 שנה, היום כנסייה לבנה ופשוטה באמצע שדות. חם בפנים, פתוח, ויש שירותים — שלושתם מצרך נדיר ביום סגריר במעגל הזהב.",
    tips_he: "עצירת גיבוי מושלמת אם יורד גשם חזק מדי להיות בחוץ. יש קברים עתיקים ומוזיאון קטן.",
  },
  {
    id: "efstidalur", name: "Efstidalur farm", sub: "Ice cream & cows", type: "food",
    lat: 64.2040, lng: -20.4170, img: null,
    days: ["2026-12-26"], routes: ["balanced", "slow"], mins: 30,
    price: "~1,200 ISK", priceNote: "ice cream",
    winter: "good", alt: true,
    desc_en: "A dairy farm serving ice cream made from its own cows, which you can watch through the barn window.",
    desc_he: "חוות חלב שמגישה גלידה מחלב של הפרות שלה — ואפשר להסתכל עליהן מבעד לחלון הרפת. עצירה של חצי שעה שבאה משום מקום ומייצרת את אחד הזיכרונות הטובים ביום.",
    tips_he: "פתוח עד סביב 18:00 בחורף. על הדרך בין גייסיר לגולפוס, 4 דקות סטייה.",
  },

  /* ---------- South coast extras ---------- */
  {
    id: "kvernufoss", name: "Kvernufoss", sub: "Behind Skógar", type: "waterfall",
    lat: 63.5290, lng: -19.4980, img: null,
    days: ["2026-12-27", "2026-12-28"], routes: ["balanced", "adventure"], mins: 45,
    price: "Free", priceNote: "parking at Skógar museum",
    winter: "caution",
    desc_en: "A 30 m waterfall in a gorge you can walk behind — 15 minutes from Skógafoss and almost always empty.",
    desc_he: "מפל של 30 מטר בתוך ערוץ שאפשר להקיף מאחור — 15 דקות הליכה מהסקוגפוס, וכמעט תמיד ריק. זה בדיוק מה שאנשים מפספסים כשהם חונים, מצלמים את הגדול, וממשיכים.",
    tips_he: "החניה במוזיאון סקוגר, ואז שביל מסומן לאורך הגדר. בחורף חלקלק — אבל קצר. אותו זמן כמו תור לקפה.",
  },
  {
    id: "hjorleifshofdi", name: "Hjörleifshöfði", sub: "Cape & viking grave", type: "nature",
    lat: 63.4180, lng: -18.8000, img: null,
    days: ["2026-12-30"], routes: ["balanced", "adventure"], mins: 75,
    price: "Free", priceNote: "rough track",
    winter: "caution",
    desc_en: "A 221 m isolated cape on the black plain, with a viking burial mound and a cave on the far side.",
    desc_he: "לשון סלע מבודדת בגובה 221 מטר באמצע המישור השחור, עם תל קבורה ויקינגי ומערה בצד השני. אחד המקומות הבודדים בדרום שאפשר לעמוד בהם לבד לגמרי.",
    tips_he: "הכביש פנימי וחצץ — לא בחורף רטוב. ההליכה לפסגה 45 דקות במעלה. רק אם השמש יוצאת ואתם בכושר.",
  },
  {
    id: "dverghamrar", name: "Dverghamrar", sub: "Dwarf cliffs", type: "geothermal",
    lat: 63.7667, lng: -18.0333, img: "dverghamrar",
    days: ["2026-12-30"], routes: ["balanced", "adventure"], mins: 15,
    price: "Free", priceNote: "roadside",
    winter: "good",
    desc_en: "Curved basalt columns right beside Route 1 — a two-minute stop that most cars drive past.",
    desc_he: "עמודי בזלת מעוקלים ממש על שפת כביש 1. עצירה של שתי דקות שרוב המכוניות עוברות לידה בלי לשים לב — וזה כמעט חינם בזמן.",
    tips_he: "מתאים לעצירת רגליים ביום הארוך. אין שירותים.",
  },
  {
    id: "kirkjugolf", name: "Kirkjugólf", sub: "Church floor", type: "geothermal",
    lat: 63.7830, lng: -18.0400, img: null,
    days: ["2026-12-30", "2026-12-28"], routes: ["balanced", "adventure"], mins: 15,
    price: "Free", priceNote: "",
    winter: "caution",
    desc_en: "A flat pavement of basalt columns that looks like a church floor, in a field behind Kirkjubæjarklaustur.",
    desc_he: "משטח שטוח של עמודי בזלת שנראה כמו רצפת כנסייה, בשדה מאחורי קירקיוביירקלאוסטור. 200 מטר הליכה, ואתם עומדים על משהו שנוצר לפני אלפי שנים.",
    tips_he: "בחורף מכוסה שלג חלקית — זה דווקא מקל, כי לא רואים את הפער בין העמודים.",
  },

  /* ---------- Vatnajökull extras ---------- */
  {
    id: "fjallsarlon", name: "Fjallsárlón", sub: "The quieter lagoon", type: "lagoon",
    lat: 64.0150, lng: -16.3800, img: null,
    days: ["2026-12-28", "2026-12-29"], routes: ["balanced", "adventure"], mins: 30,
    price: "Free", priceNote: "parking ~700 ISK",
    winter: "good", alt: true,
    desc_en: "Ten kilometres west of Jökulsárlón, with the glacier tongue right at the water and a fraction of the people.",
    desc_he: "עשרה ק״מ מערבית ליוקלסארלון, עם לשון הקרחון ממש על המים ושבריר מהאנשים. אם יוקלסארלון עמוס או שהחניה סגורה — זה המקום, ולא פשרה.",
    tips_he: "יש קפה קטן. הנוף לקרחון קרוב יותר מזה של יוקלסארלון, אבל הקרחונים קטנים.",
  },
  {
    id: "thorbergssetur", name: "Þórbergssetur", sub: "Hali", type: "museum",
    lat: 64.0660, lng: -16.1000, img: null,
    days: ["2026-12-28", "2026-12-29"], routes: ["balanced", "adventure"], mins: 45,
    price: "~1,500 ISK", priceNote: "winter hours limited",
    winter: "good", alt: true,
    desc_en: "A cultural museum at your hotel door, about the writer Þórbergur Þórðarson and life on the sandur.",
    desc_he: "מוזיאון תרבות ממש ליד המלון, על הסופר ת'ורברגור ת'ורדרסון ועל החיים על הסנדיור. חם, קטן, ומצוין לשעה שבה בחוץ אי אפשר לנשום.",
    tips_he: "בדקו שעות פתיחה בחורף — לפעמים רק בסופ״ש. זה גם בית הקפה של האזור.",
  },

  /* ---------- pools & springs ---------- */
  {
    id: "hrunalaug", name: "Hrunalaug", sub: "Remote hot spring", type: "hot-spring",
    lat: 64.1290, lng: -20.3790, img: null,
    days: ["2026-12-26", "2026-12-27"], routes: ["balanced", "slow"], mins: 75,
    price: "~2,000 ISK", priceNote: "honesty box / online",
    winter: "caution",
    desc_en: "A stone-walled pool and a tiny turf hut on a farm at Hruni, ten minutes from Flúðir. No lights, no staff, no queue.",
    desc_he: "בריכת אבן קטנה וצריף כבול על חוות בהרוני, עשר דקות מפלוּדיר. אין חשמל, אין צוות, אין תור. זו הבריכה הכי „איסלנדית” שיש — וזה גם המקום שבו כדאי להיות כשחשוך, כי השמיים מעליה שחורים לגמרי.",
    tips_he: "מים 35–40°C, עומק עד מטר. חנייה על יד החווה והליכה של 3 דקות. קחו פנס ראש, מגבת ונעליים שיכולות להירטב. אל תשאירו אשפה — הבעלים סוגרים את המקום כשמתנהגים רע.",
  },
  {
    id: "laugarvatn_fontana", name: "Laugarvatn Fontana", sub: "Steam & lake", type: "hot-spring",
    lat: 64.2164, lng: -20.7336, img: null,
    days: ["2026-12-26", "2026-12-27"], routes: ["balanced", "slow"], mins: 90,
    price: "~5,900 ISK", priceNote: "winter hours vary",
    winter: "good",
    desc_en: "Steam rooms built over a hot spring, three pools by the lake, and rye bread baked in the sand.",
    desc_he: "חדרי אדים שנבנו מעל מעיין חם, שלוש בריכות על שפת האגם, ולחם שיפון שנאפה בחול החם. זה לא מקום „פראי” — יש מלתחות, מגבות וקפה — ולכן הוא מושלם ליום סגריר.",
    tips_he: "על הדרך בין גייסיר לת'ינגווליר. פתוח עד סביב 20:00; בדקו את השעה ביום. אפשר לשלב עם ארוחת ערב בפלוּדיר.",
  },
  {
    id: "vik_pool", name: "Vík swimming pool", sub: "Sundlaugin Vík", type: "hot-spring",
    lat: 63.4180, lng: -19.0060, img: null,
    days: ["2026-12-27", "2026-12-29", "2026-12-30"], routes: ["balanced", "slow", "adventure"], mins: 60,
    price: "~1,200 ISK", priceNote: "open late",
    winter: "good",
    desc_en: "Outdoor 28 °C pool and a 39 °C hot pot, five minutes from every hotel in town.",
    desc_he: "בריכה חיצונית ב־28 מעלות וג'קוזי ב־39, חמש דקות הליכה מכל מלון בעיירה. בחושך, עם קיטור ואדי, זה הדבר הכי טוב ב־Vík אחרי יום של רוח.",
    tips_he: "פתוח עד 21:00 בימי חול, פחות בסופ״ש. מגבות להשכרה. לא לשכוח נעלי גומי — הרצפה קרה.",
  },
  {
    id: "klaustur_pool", name: "Kirkjubæjarklaustur pool", sub: "Mid-route soak", type: "hot-spring",
    lat: 63.7880, lng: -18.0500, img: null,
    days: ["2026-12-28", "2026-12-30"], routes: ["balanced", "adventure"], mins: 45,
    price: "~1,000 ISK", priceNote: "check hours",
    winter: "good",
    desc_en: "A small outdoor pool and hot pot in the village halfway across the sandur — the only warm water for 100 km.",
    desc_he: "בריכה קטנה וג'קוזי בכפר שבאמצע הסנדיור — המים החמים היחידים לאורך 100 ק״מ. עצירה של 45 דקות ביום המעבר הארוך משנה את כל התחושה של היום.",
    tips_he: "בדקו שעות — בחורף לפעמים נסגר מוקדם. שירותים ומלתחות במקום.",
  },
  {
    id: "hofn_pool", name: "Höfn swimming pool", sub: "Sundlaugin Höfn", type: "hot-spring",
    lat: 64.2490, lng: -15.2100, img: null,
    days: ["2026-12-29"], routes: ["balanced", "adventure"], mins: 60,
    price: "~1,200 ISK", priceNote: "open late",
    winter: "good",
    desc_en: "Outdoor pools and hot pots with a view of the mountains, if you take the Höfn variant of the night.",
    desc_he: "בריכות וג'קוזי בחוץ עם נוף להרים, אם בחרתם את גרסת הופן ללילה. פתוח עד 21:00.",
    tips_he: "רלוונטי רק אם ישנים בהופן במקום בהאלי. 60 ק״מ נוספים לכל כיוון.",
  },
);

/* Höfn alternative that actually exists in the booking API — the Hali Country
   Hotel is direct-booking only, so it must not wear Höfn's price tag. */
window.STAYS.push({
  id: "hofn1", name: "Höfn – Berjaya Iceland Hotels", town: "Höfn",
  lat: 64.2490, lng: -15.2080, tier: "comfort", lo: 190, hi: 265,
  nights: ["2026-12-28", "2026-12-29"], flex: true,
  note_he: "האופציה הגדולה והמסודרת בהופן, 60 ק״מ מהאלי. יש מסעדה, חניה ושירותים נורמליים — שווה את הנסיעה אם האלי מלא.",
  booking: "Berjaya Hofn",
});
