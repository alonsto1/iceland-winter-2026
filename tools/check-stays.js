const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.goto("http://127.0.0.1:8099/index.html", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 2000));
  const out = await p.evaluate(() => {
    const pick = (name) => {
      const c = Array.from(document.querySelectorAll(".stay-card")).find((x) => x.querySelector("h4")?.textContent.includes(name));
      if (!c) return null;
      return {
        name,
        runs: Array.from(c.querySelectorAll(".run")).map((r) => ({
          dates: r.querySelector(".run-dates")?.innerText.replace(/\n/g, " "),
          href: r.querySelector("a")?.href,
        })),
      };
    };
    return [pick("Hotel Kría"), pick("Hali Country Hotel"), pick("Hotel Borg")];
  });
  console.log(JSON.stringify(out, null, 1));
  await p.evaluate(() => document.querySelector("#stays").scrollIntoView());
  await new Promise((r) => setTimeout(r, 900));
  await p.screenshot({ path: "E:/python/iceland-winter/tools/shots3/stays.png" });
  await b.close();
})();
