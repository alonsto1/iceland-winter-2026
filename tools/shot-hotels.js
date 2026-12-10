const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "C:\\Users\\Alons\\.openclaw\\agents\\tim\\tmp\\";
const BASE = "http://127.0.0.1:8099/";

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"], defaultViewport: { width: 1440, height: 1000, deviceScaleFactor: 1 } });
  for (const [file, name] of [["stays.html", "stays"], ["itinerary.html", "itinerary"]]) {
    const p = await b.newPage();
    await p.goto(BASE + file, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1500));
    await p.screenshot({ path: OUT + name + "-top.png" });
    await p.screenshot({ path: OUT + name + "-full.png", fullPage: true });
    await p.close();
  }
  // day-by-day: grab the route A days 27-30 markup
  const p = await b.newPage();
  await p.goto(BASE + "itinerary.html", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1200));
  const txt = await p.evaluate(() => {
    const days = [...document.querySelectorAll(".day")];
    return days.map((d) => (d.querySelector(".day-title") || {}).textContent + " || " + d.textContent.replace(/\s+/g, " ").slice(0, 260));
  });
  require("fs").writeFileSync(OUT + "days.txt", txt.join("\n\n"), "utf8");
  await p.close();
  await b.close();
  console.log("done");
})();
