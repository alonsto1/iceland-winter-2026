/* Headless smoke test: loads the page in jsdom, executes the bundle,
   and reports any uncaught error plus a summary of what rendered. */
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const root = "E:/python/iceland-winter";
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

const vc = new VirtualConsole();
const errors = [];
vc.on("jsdomError", (e) => errors.push("jsdomError: " + (e.message || e)));
vc.on("error", (...a) => errors.push("console.error: " + a.join(" ")));

const dom = new JSDOM(html, {
  url: "http://127.0.0.1:8099/index.html",
  runScripts: "outside-only",
  pretendToBeVisual: true,
  virtualConsole: vc,
});

const w = dom.window;

// minimal shims for things the browser provides
w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
w.requestAnimationFrame = (cb) => setTimeout(cb, 0);

const files = ["assets/images.js", "assets/data.js", "assets/data-extra.js", "assets/data-places-extra.js", "assets/data-route-a.js", "assets/data-gems.js", "assets/sun.js", "assets/geo.js", "assets/app.js"];
for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), "utf8");
  try {
    w.eval(code);
  } catch (e) {
    errors.push("LOAD FAIL " + f + ": " + e.message);
  }
}

setTimeout(() => {
  const q = (s) => w.document.querySelectorAll(s).length;
  const report = {
    days: q(".day"),
    routeTabs: q(".route-tab"),
    cards: q(".pcard"),
    stays: q(".stay-card"),
    nyeSteps: q(".nye-step"),
    statCards: q(".stat"),
    cmpRows: q("#cmpTable tbody tr"),
    heroFacts: q(".fact"),
    dlRows: q(".dl-row"),
    timelineItems: q(".tl-item"),
    mapFallback: q("#map div"),
  };
  console.log("RENDER:", JSON.stringify(report, null, 1));
  if (errors.length) {
    console.log("ERRORS:");
    errors.forEach((e) => console.log(" -", e));
    process.exitCode = 1;
  } else {
    console.log("NO RUNTIME ERRORS");
  }
}, 400);
