import { chromium } from "playwright";
// usage: node scripts/shoot-all.mjs <outDir> [width=1440]
const [, , out, w = "1440"] = process.argv;
const routes = ["/", "/llamaparse", "/llamaextract", "/llamacloud-index", "/solutions/engineering", "/solutions/administrative-operations", "/solutions/finance", "/customers", "/about", "/pricing"];
const browser = await chromium.launch();
const results = [];
for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: +w, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("CONSOLE: " + m.text()); });
  const res = await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y < total; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); }
    window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400));
  });
  await page.waitForTimeout(500);
  const name = route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  results.push({ route, status: res?.status(), height: h, errors: errors.slice(0, 3) });
  await page.close();
}
await browser.close();
for (const r of results) console.log(`${r.status} ${r.route.padEnd(36)} ${r.height}px ${r.errors.length ? "⚠ " + r.errors.join(" | ") : ""}`);
