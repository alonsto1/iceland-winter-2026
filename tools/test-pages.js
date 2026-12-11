const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const BASE = process.argv[2] || "http://127.0.0.1:8099/";

const PAGES = [
  ["index.html", ".fact", "explore-card"],
  ["itinerary.html", ".day", null],
  ["stays.html", ".book-card", ".backup-card"],
  ["glacier.html", ".gl-card", "#glTable tbody tr"],
  ["attractions.html", ".pcard", null],
  ["springs.html", ".spring", null],
  ["nye.html", ".nye-step", null],
  ["essentials.html", "#costTable .cost-row", "#conditionsCard .cond"],
];

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1400, height: 950 } });
  const rows = [];
  for (const [file, sel, extra] of PAGES) {
    const p = await b.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
    p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 100)); });
    await p.goto(BASE + file, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1800));
    const info = await p.evaluate((s, e) => ({
      main: document.querySelectorAll(s).length,
      extra: e ? document.querySelectorAll(e).length : null,
      navActive: (document.querySelector(".nav a.active") || {}).textContent || null,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      h: document.documentElement.scrollHeight,
    }), sel, extra);
    rows.push({ file, ...info, errs: [...new Set(errs)] });
    await p.close();
  }
  console.log(JSON.stringify(rows, null, 1));
  await b.close();
})();
