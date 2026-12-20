// Renders the Remotion compositions to MP4 files in ./out (for social media, ads, README, etc.).
//   node scripts/render-all.mjs            -> all four
//   node scripts/render-all.mjs Guard      -> only Guard
// Optional env: SCALE=0.5 (faster, smaller), BROWSER=/path/to/chrome-headless-shell
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const ALL = ["SessionDemo", "ModelSwitch", "Guard", "BrandSting"];
const want = process.argv.slice(2);
const list = want.length ? want : ALL;
fs.mkdirSync("out", { recursive: true });

for (const id of list) {
  if (!ALL.includes(id)) { console.error(`Unknown composition "${id}". Choose from: ${ALL.join(", ")}`); process.exit(1); }
  const args = ["remotion", "render", "src/remotion/index.ts", id, `out/${id}.mp4`, "--codec", "h264", "--crf", "18"];
  if (process.env.SCALE) args.push("--scale", process.env.SCALE);
  if (process.env.BROWSER) args.push(`--browser-executable=${process.env.BROWSER}`);
  console.log(`\n▶ Rendering ${id} ...`);
  const r = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) { console.error(`Render of ${id} failed.`); process.exit(r.status ?? 1); }
  console.log(`✓ out/${id}.mp4`);
}
