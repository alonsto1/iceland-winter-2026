const puppeteer = require("puppeteer-core");
const fs = require("fs");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  fs.mkdirSync("E:/python/iceland-winter/tools/shots4", { recursive: true });
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1400, height: 900 } });
  const p = await b.newPage();
  await p.goto("https://alonsto1.github.io/iceland-winter-2026/", { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots4/summary-top.png" });
  await p.evaluate(() => document.querySelector("#explore").scrollIntoView({ block: "center" }));
  await new Promise((r) => setTimeout(r, 900));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots4/summary-explore.png" });
  await b.close();
  console.log(fs.existsSync("E:/python/iceland-winter/tools/shots4/summary-explore.png") ? "shots OK" : "missing");
})();
