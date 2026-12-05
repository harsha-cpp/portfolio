import { chromium } from "/Users/sriharsha/Developer/llamaindex/node_modules/playwright/index.mjs";

const [out, color = "#0b110f", fg = "#ffffff", scale = "8"] = process.argv.slice(2);

const html = `<!doctype html><html><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@600&display=block">
<style>
  html,body{margin:0;background:transparent}
  #logo{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 1px;color:${color};
    font-family:Geist,sans-serif;font-weight:600;font-size:21px;letter-spacing:-0.045em;line-height:1}
  #logo svg{width:21.5px;height:21.5px;flex:none}
  #logo span{transform:translateY(-1px)}
</style></head><body>
<div id="logo">
  <svg viewBox="0 0 20 20"><rect width="20" height="20" rx="5.5" fill="${color}"/>
    <path d="M7 5v10M7 11.4c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9V15" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <span>harsha</span>
</div></body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ deviceScaleFactor: Number(scale) });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const el = await page.$("#logo");
const box = await el.boundingBox();
await el.screenshot({ path: out, omitBackground: true });
console.log(JSON.stringify({ width: box.width, height: box.height, scale: Number(scale) }));
await browser.close();
