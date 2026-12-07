const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.argv[2] || "https://alonsto1.github.io/iceland-winter-2026/";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000 } });
  const p = await b.newPage();
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  const out = await p.evaluate(() => {
    return Array.from(document.querySelectorAll(".stay-groups section")).map((sec) => ({
      town: sec.querySelector("h3")?.textContent,
      header: sec.querySelector(".stay-group-head span")?.textContent,
      cards: Array.from(sec.querySelectorAll(".stay-card")).map((c) => ({
        name: c.querySelector("h4")?.textContent,
        runs: Array.from(c.querySelectorAll(".run-dates")).map((r) => r.textContent.replace(/\s+/g, " ").trim()),
      })),
    }));
  });
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
