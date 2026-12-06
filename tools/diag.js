const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  const bad = [];
  p.on("response", (r) => {
    if (r.status() >= 400) bad.push(r.status() + " " + r.url());
  });
  await p.goto("http://127.0.0.1:8099/index.html", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2000));
  const out = await p.evaluate(() => {
    const days = Array.from(document.querySelectorAll(".day")).map((d) => d.id + " | " + d.className + " | parent=" + d.parentElement.id);
    const imgs = Array.from(document.images)
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src);
    return { days, imgs };
  });
  console.log("DAY ELEMENTS:\n" + out.days.join("\n"));
  console.log("\nBROKEN IMAGES (" + out.imgs.length + "):\n" + [...new Set(out.imgs)].join("\n"));
  console.log("\nHTTP ERRORS:\n" + [...new Set(bad)].join("\n"));
  await b.close();
})();
