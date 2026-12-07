const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000 } });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("http://127.0.0.1:8099/index.html", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2200));

  const info = await p.evaluate(() => {
    const towns = Array.from(document.querySelectorAll(".stay-group-head h3")).map((h) => h.textContent);
    const costRows = Array.from(document.querySelectorAll("#costTable .cost-row")).slice(0, 1).map((r) => r.innerText.replace(/\n/g, " | "));
    return {
      towns,
      stayCards: document.querySelectorAll(".stay-card").length,
      live: (document.querySelector("#liveBox") || {}).innerText,
      accomRow: costRows[0],
      day25: (document.querySelector("#day-a25") || {}).innerText?.slice(0, 260),
      day31: (document.querySelector("#day-d31") || {}).innerText?.slice(0, 260),
    };
  });
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "NO ERRORS");
  await b.close();
})();
