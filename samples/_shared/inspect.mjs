import { createRequire } from "module"
const require = createRequire("/Users/sriharsha/Developer/llamaindex/package.json")
const { chromium } = require("playwright")

const [url, out, width = "1440", scheme = "light", y = "0", height = "900"] = process.argv.slice(2)

const browser = await chromium.launch({ channel: "chrome" })
const page = await browser.newPage({
  viewport: { width: Number(width), height: Number(height) },
  colorScheme: scheme,
  deviceScaleFactor: 1,
})
const logs = []
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") logs.push(`[${m.type()}] ${m.text()}`)
})
page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`))
await page.goto(url, { waitUntil: "load" })
await page.waitForTimeout(2500)
if (Number(y) > 0) {
  for (let s = 0; s <= Number(y); s += 400) {
    await page.evaluate((v) => window.scrollTo(0, v), s)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(1200)
}
await page.screenshot({ path: out, fullPage: process.env.FULL === "1" })
console.log(logs.join("\n") || "no console errors")
await browser.close()
