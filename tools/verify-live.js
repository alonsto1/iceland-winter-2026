const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.argv[2] || "https://alonsto1.github.io/iceland-winter-2026/";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 120)); });
  p.on("response", (r) => { if (r.status() >= 400) errs.push(r.status() + " " + r.url().slice(0, 120)); });
  await p.setViewport({ width: 1440, height: 950 });
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 3000));
  const info = await p.evaluate(() => ({
    title: document.title,
    days: document.querySelectorAll(".day").length,
    cards: document.querySelectorAll(".pcard").length,
    mapPanes: document.querySelectorAll(".leaflet-pane").length,
    tiles: document.querySelectorAll(".leaflet-tile-loaded").length,
    totalImgs: document.images.length,
    broken: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).length,
  }));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots/live-hero.png" });
  await p.evaluate(() => document.querySelector("#map-section").scrollIntoView());
  await new Promise((r) => setTimeout(r, 3500));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots/live-map.png" });
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ISSUES:\n" + [...new Set(errs)].join("\n") : "CLEAN");
  await b.close();
})();
