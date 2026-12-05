import { chromium } from "playwright";
const out = process.argv[2];
const browser = await chromium.launch();
for (const [name, url] of [["live", "https://www.llamaindex.ai/"], ["ours", "http://localhost:3000/"]]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(3000);
    for (const label of ["Product", "Solutions", "Company"]) {
      try {
        await page.hover(`header button:has-text("${label}")`, { timeout: 5000 });
        await page.waitForTimeout(500);
        await page.screenshot({ path: `${out}/${name}-${label.toLowerCase()}.png`, clip: { x: 0, y: 0, width: 1440, height: 520 } });
      } catch (e) { console.log(name, label, "hover failed:", e.message.split("\n")[0]); }
    }
  } catch (e) { console.log(name, "nav failed:", e.message.split("\n")[0]); }
  await page.close();
}
await browser.close();
console.log("done");
