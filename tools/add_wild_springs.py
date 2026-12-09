# -*- coding: utf-8 -*-
"""Add wild / remote hot springs to the HOT_SPRINGS array."""
import io, re, sys

PATH = r"E:\python\iceland-winter\assets\data-route-a.js"
s = io.open(PATH, encoding="utf-8").read()

# 1) Hrunalaug is no longer free / no longer a secret — keep the entry honest.
old_price = 'temp: "35–40 °C", price: "~2,000 ISK", hours: "Always open (honesty box / online)",'
new_price = 'temp: "35–40 °C", price: "3,000 ISK · 90 min slot", hours: "Always open — pay online / honesty box",'
if old_price in s:
    s = s.replace(old_price, new_price, 1)
else:
    print("WARN: Hrunalaug price line not found (maybe already updated)")

entries = r'''
  /* ---------- wild & remote: long detours, added Dec 2026 ---------- */
  {
    id: "landbrotalaug", name: "Landbrotalaug", town: "Snæfellsnes · Stóra-Vatnshorn", lat: 64.8324, lng: -22.3170,
    temp: "~38–40 °C", price: "Free", hours: "Always open",
    walk: "2–3 min from the gravel track", facilities: "None — no lights, no changing hut",
    dark: 5, tone: "wild", day: "long detour — 2 h from Reykjavík",
    detour: "Snæfellsnes. Not on this route: about 2 h each way from Reykjavík.",
    desc_he: "הבריכה הפראית הקלאסית של איסלנד: גומה בסלע שבקושי נכנסים אליה שני אנשים, ליד חוות בקר. אין שום דבר מסביב — רק מים חמים, רוח ואדים, ובלילה שמיים שחורים לגמרי.",
    tips_he: "יורדים מכביש 54 לדרך חצץ ליד Stóra-Vatnshorn, חונים בצד והולכים 2–3 דקות. לפעמים צריך לדלג מעל פלג קטן. אין שירותים ואין תאורה — פנס ראש ומגבת. בחורף הקטע האחרון עלול להיות מושלג; לא נכנסים עם רכב נמוך.",
  },
  {
    id: "gudrunarlaug", name: "Guðrúnarlaug", town: "Sælingsdalur · Dalir", lat: 65.2464, lng: -21.8056,
    temp: "~38–40 °C", price: "Free", hours: "Always open",
    walk: "5 min up from Laugar farm", facilities: "Unheated turf changing hut, no toilets",
    dark: 5, tone: "wild", day: "long detour — 2.5 h from Reykjavík",
    detour: "Dalir, West Iceland. A long detour from the south coast.",
    desc_he: "בריכת אבן משוחזרת למרגלות החווה ב-Laugar, עם צריף כבול להחלפת בגדים. מקום שקט להפליא, בלי שלטים ובלי תורים — רק כבשים, גבעה ושמיים.",
    tips_he: "כביש 60 לכיוון Búðardalur, ואז כביש 589 כ־3 ק״מ. חונים ליד החווה ועולים 5 דקות בשביל. הצריף לא מחומם — מגבת גדולה ובגדים יבשים. הכביש הראשי פתוח גם בחורף, אבל המעבר על Brattabrekka יכול להיות קפוא.",
  },
  {
    id: "fosslaug", name: "Fosslaug", town: "Skagafjörður · near Varmahlíð", lat: 65.4841, lng: -19.3646,
    temp: "~38–40 °C", price: "Free", hours: "Always open",
    walk: "10–15 min from the car park", facilities: "None — no lights, no changing room",
    dark: 5, tone: "wild", day: "long detour — North Iceland",
    detour: "North Iceland. Only relevant on a Ring Road trip.",
    desc_he: "בריכה קטנה וחמה למרגלות מפל, בתוך ערוץ עם אדים. רוב המטיילים על כביש הטבעת לא עוצרים כאן, ומי שכן — הולך 10 דקות ומקבל את המקום לעצמו.",
    tips_he: "כ־30 דקות מ-Varmahlíð על כביש 752/753, ואז הליכה קצרה. בחורף עדיף 4x4 — הדרך האחרונה היא חצץ לא מתוחזק. אין שירותים ואין תאורה. לא נכנסים כשהמפל זורם חזק.",
  },
  {
    id: "drangsnes", name: "Drangsnes hot pots", town: "Drangsnes · Westfjords", lat: 65.6886, lng: -21.4429,
    temp: "36–42 °C", price: "Free", hours: "Always open",
    walk: "1 min from the road", facilities: "Three concrete pots by the sea; no changing room",
    dark: 4, tone: "wild", day: "long detour — Westfjords",
    detour: "Westfjords. A multi-day detour, not a day trip.",
    desc_he: "שלושה ג׳קוזי בטון על שפת הים, ממש בצד הכביש, עם נוף לפיורדים. המקומיים משתמשים בהם כל השנה, ואין שם קופה, שילוט או תור.",
    tips_he: "בכניסה לכפר Drangsnes, בצד הכביש. שלוש בריכות בטמפרטורות שונות — בודקים ביד לפני שנכנסים. אין מלתחה מסודרת; מחליפים בגדים באוטו. בחורף כבישי הפיורדים עלולים להיסגר — בדקו road.is.",
  },
  {
    id: "hellulaug", name: "Hellulaug", town: "Vatnsfjörður · Westfjords", lat: 65.5772, lng: -23.1595,
    temp: "~38 °C", price: "Free", hours: "Always open",
    walk: "1 min from the road", facilities: "None — a concrete pool by the sea",
    dark: 5, tone: "wild", day: "long detour — Westfjords",
    detour: "Westfjords. Very far from the south coast route.",
    desc_he: "בריכת בטון קטנה ממש על שפת הים, עם נוף פתוח לפיורד. אין שום דבר מסביב — רק מים חמים, רוח מלוחה ושקט מוחלט.",
    tips_he: "על כביש 63 ליד Vatnsfjörður; חונים בצד והולכים דקה. המים חמימים ולא רותחים. אין שירותים ואין תאורה. לא נכנסים כשהגלים שוברים על הבריכה.",
  },
  {
    id: "pollurinn", name: "Pollurinn", town: "Tálknafjörður · Westfjords", lat: 65.6491, lng: -23.8944,
    temp: "~37–39 °C", price: "Free", hours: "Always open",
    walk: "Short walk from the village road", facilities: "Concrete pools, no staff, no lights",
    dark: 5, tone: "wild", day: "long detour — Westfjords",
    detour: "Westfjords. Locals' pool, far off this route.",
    desc_he: "שלוש בריכות בטון בגבעה מעל Tálknafjörður, שנבנו על ידי המקומיים. אין קופה ואין צוות — רק מים חמים ונוף לפיורד. המקום כמעט לא מופיע במסלולים.",
    tips_he: "כ־4 ק״מ מהכפר, כביש קצר ואז הליכה. אין מלתחה מחוממת. בחורף הכביש עלול להיות מכוסה שלג — 4x4 מומלץ. לא משאירים אשפה; המקום מתוחזק בהתנדבות.",
  },
  {
    id: "hoffell", name: "Hoffell hot tubs", town: "Hornafjörður · 15 min from Höfn", lat: 64.3923, lng: -15.3430,
    temp: "36–42 °C", price: "Small fee / donation", hours: "Always open",
    walk: "1 min from the car park", facilities: "Five tubs, small changing hut, cold shower",
    dark: 4, tone: "wild", day: "29 Dec (Höfn variant)",
    detour: null,
    desc_he: "חמישה ג׳קוזי אבן למרגלות המצוק, עם הקרחון מעל והים מאחור. לא לגונה מסודרת ולא אתר תיירותי — חווה, חום ונוף. זו העצירה הכי קרובה ל-Höfn שאפשר לקרוא לה פראית.",
    tips_he: "יורדים מכביש 1 לכביש 984, כ־10–15 דק׳ צפונית להופן, ונוסעים כ־3 ק״מ בדרך עפר. אין הליכה. יש תא שינוי קטן ומקלחת קרה; לפעמים מבקשים דמי תחזוקה קטנים בקופסה — קחו מזומן. הבריכות חמות — בודקים ביד.",
  },
'''

# Insert before the final closing bracket of the HOT_SPRINGS array.
idx = s.rfind("\n];")
if idx == -1:
    sys.exit("ERROR: could not find end of HOT_SPRINGS array")
s = s[:idx] + entries + s[idx:]

io.open(PATH, "w", encoding="utf-8", newline="\n").write(s)
print("OK: added 7 wild springs; file bytes =", len(s.encode("utf-8")))
