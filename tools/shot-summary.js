const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000, deviceScaleFactor: 1.3 } });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://alonsto1.github.io/iceland-winter-2026/", { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2600));
  const info = await p.evaluate(() => ({
    exploreCards: document.querySelectorAll(".explore-card").length,
    facts: Array.from(document.querySelectorAll(".fact")).map((f) => f.innerText.replace(/\n/g, " ")),
    stats: Array.from(document.querySelectorAll(".stat b")).map((s) => s.textContent),
    nav: Array.from(document.querySelectorAll(".nav a")).map((a) => a.textContent),
    tiles: document.querySelectorAll(".leaflet-tile-loaded").length,
    pages: Array.from(document.querySelectorAll(".explore-card")).map((a) => a.getAttribute("href")),
  }));
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "NO ERRORS");
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots3/summary.png" });
  await p.evaluate(() => document.querySelector("#explore").scrollIntoView());
  await new Promise((r) => setTimeout(r, 900));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots3/explore.png" });
  await b.close();
})();
