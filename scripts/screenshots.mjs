// Takes real-browser screenshots of the built site. Usage: node scripts/screenshots.mjs [desktop|mobile|bn]
import { chromium } from "playwright-core";
import fs from "node:fs";

const mode = process.argv[2] ?? "desktop";
const exe = process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const base = process.env.BASE ?? "http://localhost:4173";
const out = process.env.OUT ?? "out/shots"; fs.mkdirSync(out, { recursive: true });
const vp = mode === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 };

const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mode === "mobile", hasTouch: mode === "mobile" });
const page = await ctx.newPage();
const problems = [];
page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(`${m.type()}: ${m.text()}`); });
page.on("pageerror", (e) => problems.push(`PAGEERROR: ${e.message}`));
page.on("requestfailed", (r) => problems.push(`REQFAIL: ${r.url()}`));

if (mode === "bn") await ctx.addInitScript(() => localStorage.setItem("sifnex-lang", "bn"));
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(1800);

const ids = mode === "desktop" ? ["hero", "modes", "safety", "models", "features", "see-it", "how", "dev", "get", "faq"] : mode === "mobile" ? ["hero", "modes", "safety", "models", "features", "how", "get"] : ["hero", "modes", "safety"];
for (const id of ids) {
  await page.evaluate((i) => { const el = document.getElementById(i); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - (i === "hero" ? 0 : 70)); }, id);
  await page.waitForTimeout(id === "hero" ? 600 : 1500);
  await page.screenshot({ path: `${out}/${mode}-${id}.png` });
}
if (mode === "mobile") {
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Menu" }).click(); await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/mobile-menu.png` });
}
// horizontal overflow check: the page must never scroll sideways
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log(`${mode}: horizontal overflow = ${overflow}px`);
console.log("problems:", problems.filter((p) => !/Autofill/.test(p)));
await browser.close();
