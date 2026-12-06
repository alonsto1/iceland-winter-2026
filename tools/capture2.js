const puppeteer = require("puppeteer-core");
const fs = require("fs");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = "http://127.0.0.1:8099/index.html";
const OUT = "E:/python/iceland-winter/tools/shots2";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({
    executablePath: CHROME, headless: "new",
    args: ["--no-sandbox", "--disable-gpu"], defaultViewport: { width: 1440, height: 950 },
  });
  const p = await b.newPage();
  const errs = [];
  p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 140)); });
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  await p.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const shot = async (name, sel) => {
    if (sel) {
      const el = await p.$(sel);
      if (el) {
        await p.evaluate((s) => document.querySelector(s).scrollIntoView(), sel);
        await new Promise((r) => setTimeout(r, 900));
        await el.screenshot({ path: `${OUT}/${name}.png` });
        return;
      }
    }
    await p.screenshot({ path: `${OUT}/${name}.png` });
  };

  await shot("01-hero");
  await shot("02-overview", "#overview");
  await shot("03-routes", "#routes");
  await shot("04-routes-panel", "#routePanel");

  await p.evaluate(() => document.querySelector("#day-a28 .day-head").click());
  await new Promise((r) => setTimeout(r, 900));
  await shot("05-day-ice", "#day-a28");

  await p.evaluate(() => document.querySelector("#day-a27 .day-head").click());
  await new Promise((r) => setTimeout(r, 800));
  await shot("06-day-coast", "#day-a27");

  await shot("07-map", "#map-section");
  await shot("08-conditions", "#conditionsCard");
  await shot("09-cost", "#costCard");
  await shot("10-audit", "#auditList");

  // route B
  await p.evaluate(() => document.querySelectorAll(".route-tab")[1].click());
  await new Promise((r) => setTimeout(r, 1200));
  await shot("11-route-b", "#routePanel");

  const info = await p.evaluate(() => {
    const txt = (s) => (document.querySelector(s) || {}).textContent || "";
    return {
      stats: Array.from(document.querySelectorAll("#statGrid .stat")).map((s) => s.innerText.replace(/\n/g, " | ")),
      tabs: Array.from(document.querySelectorAll(".route-tab")).map((t) => t.innerText.replace(/\n/g, " ")),
      cmp: Array.from(document.querySelectorAll("#cmpTable tbody tr")).map((r) => r.innerText.replace(/\t/g, " | ")),
      budget: Array.from(document.querySelectorAll(".budget-row")).map((r) => r.innerText.replace(/\n/g, " ")),
      dayCount: document.querySelectorAll(".day").length,
      broken: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).length,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log(JSON.stringify(info, null, 1));
  console.log(errs.length ? "ERRORS:\n" + [...new Set(errs)].join("\n") : "NO CONSOLE ERRORS");
  await b.close();
})();
