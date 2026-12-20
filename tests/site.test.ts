import { describe, expect, it } from "vitest";
import { BUILDS, SITE, buildUrl, primaryBuild } from "../src/config/site";
import { en } from "../src/i18n/en";
import { bn } from "../src/i18n/bn";
import { detectOS } from "../src/lib/os";
import { isAvailable, startDownload } from "../src/lib/download";

/** Recursively lists key paths and array lengths so the two languages can be compared. */
const shape = (v: unknown, p = ""): string[] =>
  Array.isArray(v) ? [`${p}[${v.length}]`, ...v.flatMap((x, i) => shape(x, `${p}[${i}]`))]
  : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => shape(x, `${p}.${k}`))
  : [`${p}:${typeof v}`];

describe("i18n", () => {
  it("English and Bangla have exactly the same structure (no missing translations)", () => {
    expect(shape(bn)).toEqual(shape(en));
  });
  it("no string is empty, and no Bangla string is a copy of the English one (except names)", () => {
    // [path, value] pairs. Intentionally empty: code-sample blank lines and counter suffixes.
    const pairs = (v: unknown, p = ""): [string, string][] =>
      typeof v === "string" ? [[p, v]] : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => pairs(x, `${p}.${k}`)) : [];
    const allowedEmpty = (p: string) => /mdSample|\.s$/.test(p);
    const B = pairs(bn), E = pairs(en);
    expect(B.filter(([p, s]) => s.length === 0 && !allowedEmpty(p)).map(([p]) => p)).toEqual([]);
    const names = /^(OpenAI|Anthropic|Google Gemini|OpenRouter|Ollama|GitHub|Windows|macOS|Linux|SIFNEX|Windows, macOS, Linux|Get-FileHash|shasum|sha256sum|sudo)/;
    const identifiers = /\.(id|src)$|modes\.items\.\d\.name$/; // ids, file paths and in-app mode labels stay in English
    const same = B.filter(([p, s], i) => s === E[i]?.[1] && /[a-z]{4,}/i.test(s) && !names.test(s) && !identifiers.test(p)).map(([p]) => p);
    expect(same).toEqual([]);
  });
});

describe("detectOS", () => {
  const ua = (userAgent: string, platform = "", extra = {}) => detectOS({ userAgent, platform, ...extra });
  it("recognises desktop systems", () => {
    expect(ua("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Win32")).toBe("windows");
    expect(ua("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", { maxTouchPoints: 0 })).toBe("mac");
    expect(ua("Mozilla/5.0 (X11; Linux x86_64)", "Linux x86_64")).toBe("linux");
    expect(ua("Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)", "")).toBe("linux");
  });
  it("treats phones and tablets (including iPadOS posing as a Mac) as mobile", () => {
    expect(ua("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)", "iPhone")).toBe("mobile");
    expect(ua("Mozilla/5.0 (Linux; Android 14; Pixel 8)", "Linux armv8l")).toBe("mobile");
    expect(ua("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", { maxTouchPoints: 5 })).toBe("mobile");
  });
  it("prefers userAgentData and falls back to unknown", () => {
    expect(detectOS({ userAgent: "", userAgentData: { platform: "Windows" } })).toBe("windows");
    expect(detectOS({ userAgent: "", platform: "" })).toBe("unknown");
  });
});

describe("downloads", () => {
  const res = (ok: boolean, type: string) => (async () => ({ ok, headers: { get: () => type } }) as unknown as Response) as typeof fetch;
  it("a missing file that the host answers with index.html is NOT treated as available", async () => {
    expect(await isAvailable("/downloads/x.exe", res(true, "text/html; charset=utf-8"))).toBe(false);
    expect(await isAvailable("/downloads/x.exe", res(false, "application/octet-stream"))).toBe(false);
    expect(await isAvailable("/downloads/x.exe", (async () => { throw new Error("offline"); }) as typeof fetch)).toBe(false);
    expect(await isAvailable("/downloads/x.exe", res(true, "application/octet-stream"))).toBe(true);
  });
  it("startDownload reports unavailable without touching the DOM", async () => {
    expect(await startDownload(BUILDS[0]!, res(true, "text/html"))).toBe("unavailable");
  });
  it("file names match what electron-builder produces for this version", () => {
    const v = SITE.version;
    expect(BUILDS.map((b) => b.file)).toEqual([`SIFNEX-Setup-${v}-x64.exe`, `SIFNEX-${v}-portable-x64.exe`, `SIFNEX-${v}-mac-arm64.dmg`, `SIFNEX-${v}-mac-x64.dmg`, `SIFNEX-${v}-linux-x86_64.AppImage`, `SIFNEX-${v}-linux-amd64.deb`]);
    expect(new Set(BUILDS.map((b) => b.file)).size).toBe(BUILDS.length);
    expect(buildUrl(BUILDS[0]!)).toBe(`/downloads/SIFNEX-Setup-${v}-x64.exe`);
  });
  it("picks the right Mac build by architecture", () => {
    expect(primaryBuild("mac", "arm64").id).toBe("mac-arm64");
    expect(primaryBuild("mac", "x64").id).toBe("mac-x64");
    expect(primaryBuild("windows").id).toBe("win-setup");
    expect(primaryBuild("linux").id).toBe("linux-appimage");
  });
});
