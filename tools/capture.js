/* Visual + runtime verification with the installed Chrome.
   Captures full-page screenshots of each section and reports console errors. */
const puppeteer = require("puppeteer-core");
const fs = require("fs");

const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const URL = "http://127.0.0.1:8099/index.html";
const OUT = "E:/python/iceland-winter/tools/shots";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--force-device-scale-factor=1"],
    defaultViewport: { width: 1440, height: 950 },
  });
  const page = await browser.newPage();
  const errs = [];
  page.on("console", (m) => {
    if (m.type() === "error") errs.push("console: " + m.text());
  });
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  page.on("requestfailed", (r) => errs.push("reqfail: " + r.url().slice(0, 90) + " " + r.failure()?.errorText));

  await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const shot = async (name, sel) => {
    if (sel) {
      const el = await page.$(sel);
      if (el) {
        await el.scrollIntoView();
        await new Promise((r) => setTimeout(r, 700));
        await el.screenshot({ path: `${OUT}/${name}.png` });
        return;
      }
    }
    await page.screenshot({ path: `${OUT}/${name}.png` });
  };

  await shot("01-hero");
  await shot("02-overview", "#overview");
  await shot("03-routes", "#routes");
  await shot("04-itinerary", "#itinerary");

  // open a day and shoot the timeline
  await page.click("#day-s28 .day-head");
  await new Promise((r) => setTimeout(r, 900));
  await shot("05-day-open", "#day-s28");

  await shot("06-map", "#map-section");
  await shot("07-stays", "#stays");
  await shot("08-attractions", "#attractions");
  await shot("09-nye", "#nye");
  await shot("10-essentials", "#essentials");
  await shot("11-cost", "#costCard");
  await shot("12-sources", "#sources");

  // switch route and confirm it re-renders
  const tabs = await page.$$(".route-tab");
  if (tabs[1]) {
    await tabs[1].click();
    await new Promise((r) => setTimeout(r, 1200));
    await page.evaluate(() => document.querySelector("#itinerary").scrollIntoView());
    await new Promise((r) => setTimeout(r, 700));
    await shot("13-route-b");
  }

  const info = await page.evaluate(() => ({
    days: document.querySelectorAll(".day").length,
    cards: document.querySelectorAll(".pcard").length,
    stays: document.querySelectorAll(".stay-card").length,
    mapPanes: document.querySelectorAll(".leaflet-pane").length,
    polylines: document.querySelectorAll(".leaflet-overlay-pane path").length,
    markers: document.querySelectorAll(".leaflet-marker-pane img, .leaflet-marker-pane div").length,
    brokenImgs: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).length,
    totalImgs: document.images.length,
    docH: document.documentElement.scrollHeight,
    hOverflow: document.documentElement.scrollWidth > window.innerWidth,
    itinTitle: document.querySelector("#itinTitle")?.textContent,
  }));

  // mobile
  await page.setViewport({ width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2200));
  await page.screenshot({ path: `${OUT}/14-mobile-hero.png` });
  await page.evaluate(() => document.querySelector("#itinerary").scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: `${OUT}/15-mobile-itin.png` });
  const mob = await page.evaluate(() => ({
    hOverflow: document.documentElement.scrollWidth > window.innerWidth,
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));

  console.log(JSON.stringify(info, null, 1));
  console.log("MOBILE:", JSON.stringify(mob));
  console.log(errs.length ? "ERRORS:\n" + errs.join("\n") : "NO CONSOLE ERRORS");
  await browser.close();
})();
