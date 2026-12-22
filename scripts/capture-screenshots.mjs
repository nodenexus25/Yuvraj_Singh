// Captures fresh screenshots of live client sites for the Work section.
// Usage: node scripts/capture-screenshots.mjs [slug ...]
// Output: public/work/<slug>.webp (tall, for the hover pan) and <slug>-hero.webp (first screen).
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SITES = {
  "satya-andaman": "https://satyaandaman.com",
  "the-grove-pushkar": "https://thegrovepushkar.com",
  paschimi: "https://www.paschimi.in",
  "own-academy": "https://ownacademy.com",
  "stahl-kitchens": "https://stahlkitchens.com/pages/10-years-of-triply",
  "journal-posh": "https://nodenexus25.github.io/Posh/",
  "kavya-international": "https://nodenexus25.github.io/KAVYA/",
  "sanjivani-group": "https://sanjivaniedge.com",
};

const WIDTH = 1440;
const HEIGHT = 900;
const MAX_TALL = 3600;
const OUT = path.join(process.cwd(), "public", "work");

const CONSENT_TEXT = /^(accept( all)?|allow( all)?|i agree|agree|got it|ok(ay)?|close|dismiss|no thanks)$/i;

async function dismissOverlays(page) {
  for (const frame of page.frames()) {
    const buttons = frame.locator("button, a[role=button], [role=button]");
    const count = Math.min(await buttons.count().catch(() => 0), 80);
    for (let i = 0; i < count; i++) {
      const b = buttons.nth(i);
      const text = ((await b.innerText().catch(() => "")) || "").trim();
      if (CONSENT_TEXT.test(text) && (await b.isVisible().catch(() => false))) {
        await b.click({ timeout: 1500 }).catch(() => {});
      }
    }
  }
  // Hide anything still pinned over the page that looks like a consent or popup layer.
  await page.addStyleTag({
    content: `[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],
      [class*="newsletter-popup" i],[class*="klaviyo" i],[aria-modal="true"]{display:none!important}`,
  });
}

async function scrollThrough(page) {
  // Trigger lazy images and scroll-reveal animations. Smooth scrolling would leave the page mid-way.
  await page.addStyleTag({ content: "html,body{scroll-behavior:auto!important}" });
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < Math.min(document.body.scrollHeight, 6000); y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

async function capture(browser, slug, url) {
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() =>
      page.goto(url, { waitUntil: "load", timeout: 45000 }),
    );
    await page.waitForTimeout(2000);
    await dismissOverlays(page);
    await scrollThrough(page);
    await dismissOverlays(page);
    const hero = await page.screenshot({ type: "png" });
    const full = await page.screenshot({ type: "png", fullPage: true });
    await sharp(hero).resize({ width: 1200 }).webp({ quality: 78 }).toFile(path.join(OUT, `${slug}-hero.webp`));
    const meta = await sharp(full).metadata();
    const tallHeight = Math.min(meta.height ?? HEIGHT, MAX_TALL);
    await sharp(full)
      .extract({ left: 0, top: 0, width: meta.width ?? WIDTH, height: tallHeight })
      .resize({ width: 960 })
      .webp({ quality: 72 })
      .toFile(path.join(OUT, `${slug}.webp`));
    console.log(`ok   ${slug}  (${meta.width}x${tallHeight})`);
  } catch (err) {
    console.log(`fail ${slug}: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await context.close();
  }
}

const wanted = process.argv.slice(2);
const entries = Object.entries(SITES).filter(([slug]) => wanted.length === 0 || wanted.includes(slug));
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [slug, url] of entries) await capture(browser, slug, url);
await browser.close();
