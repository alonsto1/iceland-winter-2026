const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = "https://alonsto1.github.io/iceland-winter-2026/";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1.4 });
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots/final-hero.png" });

  await p.evaluate(() => document.querySelector("#day-s28 .day-head").click());
  await new Promise((r) => setTimeout(r, 1200));
  const el = await p.$("#day-s28");
  await el.screenshot({ path: "E:/python/iceland-winter/tools/shots/final-day.png" });

  await p.evaluate(() => {
    document.querySelector("#attractions").scrollIntoView();
    window.scrollBy(0, 260);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots/final-cards.png" });
  await b.close();
})();
