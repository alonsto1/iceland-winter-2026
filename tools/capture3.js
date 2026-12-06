const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.argv[2] || "http://127.0.0.1:8099/index.html";
const OUT = "E:/python/iceland-winter/tools/shots3";
const fs = require("fs");

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 950 } });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 120)); });
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));

  const open = async (sel) => {
    await p.evaluate((s) => document.querySelector(s).scrollIntoView(), sel);
    await new Promise((r) => setTimeout(r, 700));
  };

  // open day 26 (arrival day with swaps) and day 27
  await p.evaluate(() => document.querySelector("#day-a26 .day-head").click());
  await new Promise((r) => setTimeout(r, 900));
  await open("#day-a26");
  await (await p.$("#day-a26")).screenshot({ path: `${OUT}/day26.png` });

  await p.evaluate(() => document.querySelector("#day-a27 .day-head").click());
  await new Promise((r) => setTimeout(r, 900));
  await open("#day-a27");
  await (await p.$("#day-a27")).screenshot({ path: `${OUT}/day27.png` });

  await open("#springs");
  await (await p.$("#springs")).screenshot({ path: `${OUT}/springs.png` });

  await open("#attractions");
  await p.screenshot({ path: `${OUT}/cards.png` });

  const info = await p.evaluate(() => ({
    cards: document.querySelectorAll(".pcard").length,
    springs: document.querySelectorAll(".spring").length,
    swaps: document.querySelectorAll(".swap").length,
    nights: document.querySelectorAll(".night-card").length,
    springMarkers: document.querySelectorAll(".leaflet-marker-pane div").length,
    broken: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).length,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  }));
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS:\n" + [...new Set(errs)].join("\n") : "NO ERRORS");
  await b.close();
})();
