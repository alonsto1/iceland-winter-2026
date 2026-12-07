const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000 } });
  const p = await b.newPage();
  await p.goto("https://alonsto1.github.io/iceland-winter-2026/", { waitUntil: "networkidle2", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 2500));
  const out = await p.evaluate(() => ({
    count: document.querySelector("#stayCount")?.textContent,
    live: document.querySelector("#liveBox")?.innerText,
    blocks: Array.from(document.querySelectorAll(".stay-group-head")).map((h) => h.innerText.replace(/\n/g, " · ")),
    hasKef: document.body.innerText.includes("Keflavík\n"),
    kefGroups: Array.from(document.querySelectorAll(".stay-group-head h3")).filter((h) => /keflav|reykjav/i.test(h.textContent)).length,
  }));
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
