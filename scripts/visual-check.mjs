// Full-page screenshots in both themes at several widths, for design review.
// Usage: node scripts/visual-check.mjs [baseUrl] [path ...]
// Output: screenshots-review/<path>-<width>-<theme>.png (gitignored)
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3100";
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ["/"];
const widths = (process.env.WIDTHS ?? "1440,390").split(",").map(Number);
const themes = (process.env.THEMES ?? "light,dark").split(",");
const full = process.env.FULL !== "0";

await mkdir("screenshots-review", { recursive: true });
const browser = await chromium.launch();
for (const theme of themes) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, deviceScaleFactor: 1 });
    const page = await context.newPage();
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: "networkidle" });
      // Load lazy images, then return to the top (scrolling also reveals animated sections).
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(1200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const name = (p === "/" ? "home" : p.replace(/[/?=&#]+/g, "_").replace(/^_/, "")) + `-${width}-${theme}`;
      await page.screenshot({ path: `screenshots-review/${name}.png`, fullPage: full });
      console.log(`${name}${overflow > 0 ? `  ⚠ horizontal overflow ${overflow}px` : ""}`);
    }
    await context.close();
  }
}
await browser.close();
