const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 860 });
  await p.goto("http://127.0.0.1:8099/index.html", { waitUntil: "networkidle2" });
  await p.evaluate(() => document.querySelector("#map-section").scrollIntoView());
  await new Promise((r) => setTimeout(r, 4000));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots/map2.png" });
  await b.close();
})();
