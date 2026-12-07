const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = "https://alonsto1.github.io/iceland-winter-2026/";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000 } });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  const info = await p.evaluate(() => ({
    towns: Array.from(document.querySelectorAll(".stay-group-head h3")).map((h) => h.textContent),
    cards: document.querySelectorAll(".stay-card").length,
    live: (document.querySelector("#liveBox") || {}).innerText,
    accom: (document.querySelector("#costTable .cost-row") || {}).innerText,
    day25checkin: Array.from(document.querySelectorAll("#day-a25 .tl-item strong")).map((x) => x.innerText).find((t) => /check in/i.test(t)),
  }));
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "NO ERRORS");
  await b.close();
})();
