import type { OS } from "../config/site";

export type Platform = OS | "mobile" | "unknown";

interface NavLike { userAgent?: string; platform?: string; maxTouchPoints?: number; userAgentData?: { platform?: string } }

/** Detects the visitor's operating system. Phones and tablets are "mobile": SIFNEX is a desktop app. */
export function detectOS(nav: NavLike = typeof navigator === "undefined" ? {} : (navigator as NavLike)): Platform {
  const ua = (nav.userAgent ?? "").toLowerCase();
  const plat = (nav.userAgentData?.platform ?? nav.platform ?? "").toLowerCase();
  if (/iphone|ipad|ipod|android/.test(ua)) return "mobile";
  // iPadOS reports itself as a Mac but has a touch screen.
  if (/mac/.test(plat + ua) && (nav.maxTouchPoints ?? 0) > 1) return "mobile";
  if (/win/.test(plat) || /windows/.test(ua)) return "windows";
  if (/mac/.test(plat) || /macintosh|mac os x/.test(ua)) return "mac";
  if (/linux|x11|cros/.test(plat + ua)) return "linux";
  return "unknown";
}

/** Best-effort Apple Silicon vs Intel detection (browsers do not always expose it). */
export async function detectMacArch(): Promise<"arm64" | "x64" | "unknown"> {
  try {
    const uad = (navigator as unknown as { userAgentData?: { getHighEntropyValues(h: string[]): Promise<{ architecture?: string }> } }).userAgentData;
    const r = await uad?.getHighEntropyValues(["architecture"]);
    if (r?.architecture === "arm") return "arm64";
    if (r?.architecture === "x86") return "x64";
  } catch { /* not available */ }
  return "unknown";
}
