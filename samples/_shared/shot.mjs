import { chromium } from "/Users/sriharsha/Developer/llamaindex/node_modules/playwright/index.mjs";

const [url, out, width = "1440", full = "full"] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 } });
page.on("requestfailed", (r) => console.error("failed:", r.url()));
await page.goto(url, { waitUntil: "load" });
await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => console.error("network not idle:", url));
if (full === "full") {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}
if (full.startsWith("y=")) {
  const target = Number(full.slice(2));
  for (let y = 0; y <= target; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate((v) => window.scrollTo(0, v), target);
  await page.waitForTimeout(1200);
}
await page.screenshot({ path: out, fullPage: full === "full" });
await browser.close();
