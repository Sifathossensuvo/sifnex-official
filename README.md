# SIFNEX website

The official website for [SIFNEX](https://github.com/YOUR-USERNAME/sifnex), the open-source AI coding agent.
React 19 + TypeScript + Vite + Tailwind, with **live Remotion animations** playing inside the page, an English and a Bangla (বাংলা) version, and a real download system.

Created by Sifat Hossen Shuvo · MIT License

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check and build the site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Unit tests (translations complete, OS detection, download logic) |
| `npm run studio` | Open **Remotion Studio** to edit and preview the animations |
| `npm run render:all` | Render the animations to MP4 files in `out/` |
| `npm run render:hero` | Render only the hero animation |
| `npm run og` | Re-render the social-share image `public/og.jpg` |

## What is on the site

- **Home**: hero with a live product animation, providers strip, interactive modes (with a real capability matrix), safety section, model switching animation, feature grid, real app screenshots, scroll-linked "how it works", architecture and counters, final call to action, FAQ.
- **Download** (`/download`): all builds, install steps per system, checksum verification, build-from-source.
- **Docs** (`/docs`), **Changelog** (`/changelog`), 404 page.
- English and Bangla, with a language toggle (remembered per visitor).
- Accessible: skip link, keyboard-operable tabs/accordion/menu, pause button on every animation, `prefers-reduced-motion` respected (animations do not auto-play), visible focus rings.

## Adding the real app (the installers)

1. Copy your installers into `public/downloads/` using **exactly** the file names listed in `public/downloads/README.txt` (they match what the SIFNEX app's `electron-builder` produces).
2. Open `src/config/site.ts` and set `version`, `releaseDate`, the file `sizeMB` and `sha256` values. Set `signed: true` once your installers are code-signed.
3. `npm run build` and deploy `dist/`.

The Download button picks the visitor's system (Windows, macOS with Apple Silicon/Intel detection, Linux) and downloads the file. If a file has not been uploaded yet, the visitor sees a clear message instead of a broken download (single-page-app hosts answer unknown URLs with `index.html`; this site detects that and refuses to save it as an installer).

Installers are large (100 MB+). If your host limits file size, upload them to **GitHub Releases** and set `downloadBase` in `src/config/site.ts` to the release download URL.

## Before you publish

Search the project for these placeholders and replace them:

- `YOUR-USERNAME` (GitHub account) in `src/config/site.ts`, `README.md`
- `https://sifnex.example.com` (your real domain) in `index.html`, `public/robots.txt`, `public/sitemap.xml`
- The real-app screenshots in `public/screenshots/` come from a test project named `sifnex-e2e-proj-…`. Retake them with a nicer project name when you have time.

## Editing content

- All visible text lives in `src/i18n/en.ts` and `src/i18n/bn.ts`. A test fails if the two files ever get out of sync.
- Colours and type are defined once in `src/styles.css` (`@theme`) and `src/remotion/theme.ts`.
- Facts on the site (17 tools, 4 modes, 6 providers, 200+ tests, security claims) describe SIFNEX 0.1.0. Update them when the app changes.

## Remotion animations

Four compositions live in `src/remotion/` and are used in two ways from the same code:

1. **Live in the page** through `@remotion/player` (lazy-loaded, plays only when visible, pre-rendered posters for instant display).
2. **As video files** through the Remotion CLI (`npm run render:all`).

| Composition | Used for |
|---|---|
| `SessionDemo` (20 s) | Hero: the agent works, you approve |
| `ModelSwitch` (12 s) | Switching between AI providers |
| `Guard` (14.5 s) | How requests are checked and blocked |
| `BrandSting` (6 s) | Logo reveal near the download call to action |
| `OgCard` (still) | Social-share image |

If you change an animation, regenerate its poster frame (`public/posters/*.webp`) with `npx remotion still src/remotion/index.ts <Id> out/poster.png --frame <n>` and convert it to WebP.

> **Remotion licensing:** Remotion has its own license terms (free for individuals and small teams; larger companies need a company license). Check <https://www.remotion.dev/license> for your situation.

## Deploying

It is a static site. Build with `npm run build` and publish the `dist/` folder.

- **Netlify**: drag and drop `dist/` onto app.netlify.com/drop, or connect the repository (build command `npm run build`, publish directory `dist`). `public/_redirects` is included.
- **Vercel**: import the repository. `vercel.json` is included.
- **Cloudflare Pages**: build command `npm run build`, output `dist`. Add `/* /index.html 200` as a redirect.
- **GitHub Pages**: works, but add a copy of `index.html` named `404.html` so deep links such as `/download` load.

## Project structure

```
src/
  remotion/      Animations (theme, kit, compositions, registry)
  components/    Header, Hero, sections, download system, player wrapper
  pages/         Home, Download, Docs, Changelog, NotFound
  i18n/          English and Bangla text
  config/site.ts Version, links, installer list
  lib/           OS detection, download checks, scrolling, hooks
public/          Posters, screenshots, favicon, SEO files, downloads/
scripts/         render-all, make-og, screenshots, check-downloads
tests/           Vitest tests
```

## License

MIT © 2026 Sifat Hossen Shuvo. Fonts (Bricolage Grotesque, Instrument Sans, Noto Sans Bengali, JetBrains Mono) are open source under the SIL Open Font License, served locally through Fontsource.
