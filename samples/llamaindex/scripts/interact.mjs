import { chromium } from "playwright";
const out = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
// 1. hover Product
await page.hover("text=Product");
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/hover-product.png` });
// 2. hover Solutions
await page.hover("text=Solutions");
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/hover-solutions.png` });
// 3. hover Resources + Company
await page.hover("text=Resources");
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/hover-resources.png`, clip: { x: 0, y: 0, width: 1440, height: 520 } });
await page.hover("text=Company");
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/hover-company.png`, clip: { x: 0, y: 0, width: 1440, height: 520 } });
// 4. open Try for free dropdown
await page.mouse.move(700, 700);
await page.click("summary:has-text('Try for Free')");
await page.waitForTimeout(200);
await page.screenshot({ path: `${out}/dropdown-try.png`, clip: { x: 0, y: 0, width: 900, height: 600 } });
await page.keyboard.press("Escape");
// 5. scroll into the staircase gradient section and capture the viewport
const y = await page.evaluate(() => {
  const el = document.querySelector('[class*="GradientCallToAction"]');
  return el ? el.getBoundingClientRect().top + window.scrollY : 0;
});
for (let s = 0; s <= 1400; s += 200) { await page.evaluate((v) => window.scrollTo(0, v), y - 600 + s); await page.waitForTimeout(80); }
await page.evaluate((v) => window.scrollTo(0, v), y + 250);
await page.waitForTimeout(500);
await page.screenshot({ path: `${out}/staircase-scrolled.png` });
// 6. header scrolled state
await page.evaluate(() => window.scrollTo(0, 400));
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/header-scrolled.png`, clip: { x: 0, y: 0, width: 1440, height: 120 } });
await browser.close();
// mobile
const b2 = await chromium.launch();
const m = await b2.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await m.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await m.evaluate(async () => { const t = document.documentElement.scrollHeight; for (let y = 0; y < t; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
await m.waitForTimeout(500);
await m.screenshot({ path: `${out}/mobile-full.png`, fullPage: true });
await m.click("#mobileNavTrigger");
await m.waitForTimeout(300);
await m.screenshot({ path: `${out}/mobile-nav.png` });
console.log("done");
await b2.close();
