// Re-renders the social share image (public/og.jpg) from the OgCard composition.
import { spawnSync } from "node:child_process";
const args = ["remotion", "still", "src/remotion/index.ts", "OgCard", "public/og.jpg", "--frame", "80", "--image-format=jpeg", "--jpeg-quality=90"];
if (process.env.BROWSER) args.push(`--browser-executable=${process.env.BROWSER}`);
const r = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
process.exit(r.status ?? 1);
