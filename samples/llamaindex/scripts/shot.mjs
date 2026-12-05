import { chromium } from "playwright";
// usage: node scripts/shot.mjs <url> <out.png> [width=1440] [height=900] [full=1] [scrollThrough=1]
const [, , url, out, w = "1440", h = "900", full = "1", scrollThrough = "1"] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push("CONSOLE: " + m.text()); });
await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
if (scrollThrough === "1") {
  await page.evaluate(async () => {
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y < total; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}
await page.waitForTimeout(600);
await page.screenshot({ path: out, fullPage: full === "1" });
console.log("saved", out, "height:", await page.evaluate(() => document.documentElement.scrollHeight));
if (errors.length) console.log(errors.slice(0, 10).join("\n"));
await browser.close();
