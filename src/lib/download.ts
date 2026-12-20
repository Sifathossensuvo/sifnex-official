import { buildUrl, type Build } from "../config/site";

/**
 * Checks that a download really exists. Single-page-app hosts answer unknown paths with index.html and
 * status 200, which would make the browser save a web page named "SIFNEX.exe". We reject HTML responses.
 */
export async function isAvailable(url: string, fetcher: typeof fetch = fetch): Promise<boolean> {
  try {
    const res = await fetcher(url, { method: "HEAD", cache: "no-store" });
    if (!res.ok) return false;
    const type = res.headers.get("content-type") ?? "";
    return !/text\/html/i.test(type);
  } catch {
    return false;
  }
}

/** Triggers the browser download with a temporary link. */
export function triggerDownload(url: string, fileName: string): void {
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export type DownloadResult = "started" | "unavailable";

export async function startDownload(b: Build, fetcher: typeof fetch = fetch): Promise<DownloadResult> {
  const url = buildUrl(b);
  if (!(await isAvailable(url, fetcher))) return "unavailable";
  triggerDownload(url, b.file);
  return "started";
}

export const formatSize = (mb?: number) => (mb === undefined ? "" : mb >= 1000 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`);
