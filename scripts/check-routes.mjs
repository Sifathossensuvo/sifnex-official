// Opens every route in a real browser and reports console errors, failed requests and sideways scrolling.
import { chromium } from "playwright-core";
const base = process.env.BASE ?? "http://127.0.0.1:4173";
const exe = process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox", "--disable-gpu"] });
let bad = 0;
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 })).newPage();
  const problems = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(m.text().slice(0, 140)); });
  page.on("pageerror", (e) => problems.push("PAGEERROR " + e.message));
  page.on("requestfailed", (r) => problems.push("REQFAIL " + r.url()));
  for (const route of ["/", "/download", "/docs", "/changelog", "/this-page-does-not-exist"]) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent?.slice(0, 40), overflow: document.documentElement.scrollWidth - innerWidth }));
    const ok = info.overflow <= 0 && !!info.h1 && problems.length === 0;
    if (!ok) bad++;
    console.log(`${ok ? "✓" : "✗"} ${w}px ${route.padEnd(28)} title="${info.title.slice(0, 38)}" h1="${info.h1}" overflow=${info.overflow}`);
    if (w === 1440 && route === "/docs") await page.screenshot({ path: "out/shots/docs.png" });
  }
  if (problems.length) console.log("problems:", problems);
}
await browser.close();
process.exit(bad ? 1 : 0);
