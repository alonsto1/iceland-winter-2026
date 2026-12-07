const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000 } });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("http://127.0.0.1:8099/index.html", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2200));

  const info = await p.evaluate(() => ({
    liveBox: (document.querySelector("#liveBox") || {}).innerText,
    badges: Array.from(document.querySelectorAll(".live-price")).slice(0, 8).map((x) => x.innerText.replace(/\n/g, " ")),
    na: document.querySelectorAll(".live-na").length,
    runs: document.querySelectorAll(".run").length,
  }));
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "NO ERRORS");

  await p.evaluate(() => document.querySelector("#liveBox").scrollIntoView());
  await new Promise((r) => setTimeout(r, 700));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots3/live.png" });
  await b.close();
})();
