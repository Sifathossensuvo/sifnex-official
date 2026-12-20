/**
 * Everything you are likely to edit when you publish the real app lives in this file.
 * 1. Put installers in /public/downloads (see the README there) or point `downloadBase` at GitHub Releases.
 * 2. Update `version`, sizes and sha256 checksums below.
 */
export const SITE = {
  name: "SIFNEX",
  url: "https://sifnex.example.com",
  repo: "https://github.com/YOUR-USERNAME/sifnex",
  releases: "https://github.com/YOUR-USERNAME/sifnex/releases",
  creator: "Sifat Hossen Shuvo",
  version: "0.1.0",
  releaseDate: "2026-11-22",
  /** Where the files are served from. "/downloads" = this site's public/downloads folder. */
  downloadBase: "/downloads",
  /** Set to true once your installers are code-signed, to hide the "unsigned" notes. */
  signed: false,
} as const;

export type OS = "windows" | "mac" | "linux";

export interface Build {
  id: string;
  os: OS;
  /** Short label for the artifact kind. */
  kind: string;
  /** Exact file name produced by electron-builder. */
  file: string;
  arch: string;
  /** Size in MB (shown when known). */
  sizeMB?: number;
  /** SHA-256 of the file (shown in "Verify your download" when set). */
  sha256?: string;
}

const v = SITE.version;
export const BUILDS: Build[] = [
  { id: "win-setup", os: "windows", kind: "Installer", file: `SIFNEX-Setup-${v}-x64.exe`, arch: "x64" },
  { id: "win-portable", os: "windows", kind: "Portable", file: `SIFNEX-${v}-portable-x64.exe`, arch: "x64" },
  { id: "mac-arm64", os: "mac", kind: "Apple Silicon", file: `SIFNEX-${v}-mac-arm64.dmg`, arch: "arm64" },
  { id: "mac-x64", os: "mac", kind: "Intel", file: `SIFNEX-${v}-mac-x64.dmg`, arch: "x64" },
  { id: "linux-appimage", os: "linux", kind: "AppImage", file: `SIFNEX-${v}-linux-x86_64.AppImage`, arch: "x64" },
  { id: "linux-deb", os: "linux", kind: ".deb", file: `SIFNEX-${v}-linux-amd64.deb`, arch: "x64" },
];

export const buildUrl = (b: Build) => `${SITE.downloadBase.replace(/\/$/, "")}/${b.file}`;
export const primaryBuild = (os: OS, macArch: "arm64" | "x64" | "unknown" = "unknown"): Build =>
  (os === "mac" ? BUILDS.find((b) => b.id === (macArch === "x64" ? "mac-x64" : "mac-arm64")) : BUILDS.find((b) => b.os === os))!;
