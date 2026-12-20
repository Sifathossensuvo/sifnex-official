// Verifies the download button in a real browser: (A) missing build -> clear dialog, (B) present build -> real file download.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";

const base = process.env.BASE ?? "http://127.0.0.1:4173";
const exe = process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const file = "dist/downloads/SIFNEX-0.1.0-linux-x86_64.AppImage";
fs.rmSync(file, { force: true });

const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox", "--disable-gpu"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
await page.goto(base, { waitUntil: "networkidle" });

console.log("A) build NOT uploaded: the host would answer with index.html; we must show a dialog, not save a fake file");
let gotDownload = false; page.on("download", () => { gotDownload = true; });
await page.getByRole("button", { name: /Download for Linux/ }).first().click();
const dialog = page.getByRole("dialog", { name: /isn’t uploaded yet/ });
await dialog.waitFor({ timeout: 8000 });
assert.ok(await dialog.getByText("SIFNEX-0.1.0-linux-x86_64.AppImage").isVisible());
assert.equal(gotDownload, false, "no file may be downloaded when the build is missing");
await page.screenshot({ path: "out/shots/download-dialog.png" });
await dialog.getByRole("button", { name: "Close" }).click();
await dialog.waitFor({ state: "hidden" });

console.log("B) build uploaded: a real download must start with the right file name");
fs.mkdirSync("dist/downloads", { recursive: true });
fs.writeFileSync(file, Buffer.alloc(2048, 7));
const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 8000 }), page.getByRole("button", { name: /Download for Linux/ }).first().click()]);
assert.equal(dl.suggestedFilename(), "SIFNEX-0.1.0-linux-x86_64.AppImage");
await dl.saveAs("out/downloaded.bin");
assert.equal(fs.statSync("out/downloaded.bin").size, 2048);
fs.rmSync(file, { force: true });

console.log("C) the dedicated download page lists all six builds");
await page.goto(base + "/download", { waitUntil: "networkidle" });
assert.equal(await page.getByRole("button", { name: /^Download$/ }).count(), 6);
await page.screenshot({ path: "out/shots/download-page.png", fullPage: false });
await browser.close();
console.log("DOWNLOAD CHECKS PASSED");
