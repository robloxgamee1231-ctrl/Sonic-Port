MIT License

Copyright (c) 2021 BinBashBanana

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

Upstream: https://github.com/BinBashBanana/webretro
Copyright (c) 2021 BinBashBanana — MIT license, text above.

# Modifications in this repo (Sonic Port)

- Removed the cloud-upload integration (Google Drive / Dropbox / OneDrive via uauth).
- Removed the jsdelivr asset-bundle CDN fetch; the bundle is vendored locally in `bundle/`
  and served from the same directory as this page.
- Removed the jsdelivr version-check ping.
- Changed the bundled core to `genesis_plus_gx` (Genesis / Mega Drive / Master System)
  and added `.bin` to the accepted Genesis ROM file extensions.
- Re-branded the page as Sonic Port.

# Core provenance

`genesis_plus_gx_libretro.js` / `genesis_plus_gx_libretro.wasm` and the menu/UI assets
under `bundle/` are unmodified from upstream webretro. The genesis-plus-gx core itself
(RetroArch/libretro-genesis-plus-gx) is covered by the upstream license.

The ROM files and BIOS are NOT included and are not distributed: the Mega Drive TMSS
BIOS is copyrighted and is not shipped with this tool. Genesis Plus GX runs many ROMs
without the BIOS file; games that require it will fail to boot.
