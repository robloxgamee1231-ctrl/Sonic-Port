# Sonic Port

A self-contained browser launcher that boots any Genesis / Mega Drive `.bin`
ROM — regular, modded or renamed — in the browser via
[genesis-plus-gx](https://github.com/libretro/genesis-plus-gx) running as
WebAssembly. There is no build step and no emulator download: serve one folder
and open it.

> This is a ROM *runner*, not a ROM source. No ROM files (and no BIOS) are
> included in this repository. You bring your own ROMs.

## Quick start

```bash
npm start          # zero-dependency; needs Node.js
# or: python3 -m http.server 8000 --bind 0.0.0.0
```

Then open `http://localhost:8000/` (or the preview URL the server prints)
in a browser. Chrome/Edge and other Chromium browsers render best.

## How to use

1. Drag a ROM file onto the page, or click **Choose File**.
   - `.bin` is accepted (and all other Genesis/Mega Drive extensions:
     `.mdx .md .smd .gen .sms .gg .sg .68k .chd`).
   - `.zip` archives of Genesis ROMs are also accepted.
2. The ROM boots immediately (no menu, nothing to configure).
3. Controls depend on where you are:
   - **Desktop / keyboard:** D-pad = arrow keys, A/B/X/Y = H/G/Y/T, Start = Enter,
     Select = Space, L/R triggers = R/O, L/R shoulders = E/P, left stick = WASD,
     right stick = IJKL. F1 opens the RetroArch menu (pause, saves, states),
     F2/F3 for save/load state.
   - **Gamepad:** any connected controller works through the Web Gamepad API — the
     core samples the pad natively. A status chip in the top-right reports
     connections, and touch controls hide while a pad is connected.
   - **Phone / tablet (touch):** on coarse-pointer devices (touch screens)
     on-screen controls appear at the bottom — D-pad, A/B, Start, Select.
     They dispatch the same key events as the keyboard. Rotate to landscape
     for the best layout.
4. Save data is stored per ROM name in this browser's IndexedDB
   (keep the same filename to keep your save; renaming a ROM loses its save).

## What it works with

Any .bin that is a Genesis / Mega Drive ROM — original, modded, or a *corrupt*
/ trimmed file. The emulator simply runs whatever bytes are given; a corrupt
ROM will error or show garbage as the emulator reports. There is no validation
of ROM contents beyond the file extension, by design.

## Hosting on GitHub Pages

The launcher site is served at
<https://robloxgamee1231-ctrl.github.io/Sonic-Port/>.

- The Pages site config (repo Settings -> Pages) is set to **"Deploy from a
  branch: `main`, `/`** (legacy/branch-based deployment). GitHub serves the
  static files from the repo root directly — no Actions workflow required.
- `.github/workflows/pages.yml` exists for the optional "GitHub Actions"
  build type: if the site is switched back to workflow-based deploys, the
  workflow builds a `_site/` artifact from only the runtime files
  (`index.html`, `assets/`, `bundle/`, the genesis-plus-gx core) and deploys
  it. Under the current legacy source it does not run.
- First build can take 1-2 minutes after a Pages setting change; the URL
  stays the same once the build finishes.

## Not included / not verified

- Touch controls and the gamepad chip are implemented but **unverified in a real
  browser** — this sandbox has no browser, no gamepad and no touch screen. The
  gamepad path is the core's native Web Gamepad API sampling (unchanged from
  upstream); the touch buttons dispatch standard KeyboardEvents.

- No ROMs, no BIOS. The Mega Drive TMSS BIOS is copyrighted and is not shipped.
  Many Genesis ROMs boot without it; a few games need it.
- Not verified in a real game in this build environment — this page was built
  and statically checked in a sandbox with no browser. Worth one manual boot
  in-browser with a real ROM before trusting it in a session.

## Architecture

```
index.html                 Page + launcher UI (drag/drop or file picker)
assets/base.js             Frontend driver (webretro, MIT) — core loader, IDB saves
assets/base.css            Page styling (webretro)
assets/jswindow.js         Console window chrome
assets/charToCodeMap.js    Text-input map
assets/md5.min.js          md5 helper (core integrity)
assets/zip-2.2.26.min.js   .zip ROM extraction
assets/controller_layout.png, terminal.svg, bar.png, jswindow.css
genesis_plus_gx_libretro.js / .wasm   genesis_plus_gx core (unmodified, vendored)
bundle/                    Menu/UI assets (ozone + xmb) used by the RetroArch menu
server.js                  Zero-dependency static file server (npm start)
```

The frontend is derived from
[BinBashBanana/webretro](https://github.com/BinBashBanana/webretro) (MIT).
See `LICENSE.webretro.md` for the upstream license and what was changed.

## Limitations

- Requires a WebGL-capable browser; works best in Chromium-based browsers
  (the emulator does not use threads).
- Serve over HTTP/HTTPS — `file://` cannot load IndexedDB, the WASM and the
  bundle assets.
- Single instance per tab: the core is a full RetroArch port, so this runs
  one ROM at a time.
