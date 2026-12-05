// Usage: node make-favicons.mjs <outDir> <size>[,<size>...] [name-template]
// name-template uses {s} for the size, e.g. "favicon-{s}x{s}.png"
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const require = createRequire("/Users/sriharsha/Developer/llamaindex/package.json");
const { chromium } = require("playwright");

const [outDir, sizesArg, template = "favicon-{s}x{s}.png"] = process.argv.slice(2);
const sizes = sizesArg.split(",").map(Number);
mkdirSync(outDir, { recursive: true });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><rect width="20" height="20" rx="5.5" fill="#0B110F"/><path d="M7 5v10M7 11.4c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9V15" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const browser = await chromium.launch({ channel: "chrome" });
for (const s of sizes) {
  const page = await browser.newPage({ viewport: { width: s, height: s } });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace("<svg ", `<svg width="${s}" height="${s}" `)}</body></html>`);
  await page.screenshot({ path: join(outDir, template.replaceAll("{s}", String(s))), omitBackground: true });
  await page.close();
}
await browser.close();
