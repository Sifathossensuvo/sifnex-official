Put your SIFNEX installers in this folder, using EXACTLY these file names
(they are what `electron-builder` produces for version 0.1.0):

  SIFNEX-Setup-0.1.0-x64.exe            Windows installer
  SIFNEX-0.1.0-portable-x64.exe         Windows portable
  SIFNEX-0.1.0-mac-arm64.dmg            macOS, Apple Silicon
  SIFNEX-0.1.0-mac-x64.dmg              macOS, Intel
  SIFNEX-0.1.0-linux-x86_64.AppImage    Linux AppImage
  SIFNEX-0.1.0-linux-amd64.deb          Linux .deb

Then edit src/config/site.ts (version, sizes, sha256 checksums) and rebuild.
Large files? Host them on GitHub Releases instead and set `downloadBase` in src/config/site.ts to the release URL.
