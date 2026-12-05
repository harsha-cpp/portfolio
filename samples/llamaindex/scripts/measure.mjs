import { chromium } from "playwright";
// usage: node scripts/measure.mjs <url> <selector...> — prints box metrics for each selector (all matches)
const [, , url, ...selectors] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1373, height: 1090 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(500);
for (const sel of selectors) {
  const rows = await page.evaluate((s) => {
    return [...document.querySelectorAll(s)].map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { sel: s, cls: (el.className?.baseVal ?? el.className ?? "").toString().slice(0, 60), x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), sh: el.scrollHeight, disp: cs.display, pos: cs.position, fs: cs.fontSize, lh: cs.lineHeight };
    });
  }, sel);
  for (const r of rows) console.log(JSON.stringify(r));
}
await browser.close();
