# archy-site — the landing page for Archy

Archy is a free, open-source (Apache-2.0), local-first game clipper for Windows:
https://github.com/hasthij/Archy. This repo is ONLY its website, hosted on
**Vercel** (static, no build; the user moved off GitHub Pages and Cloudflare Pages in Nov 2026).
Live URL: `https://archy-site-eta.vercel.app/` (project `hasthi-j/archy-site`). Canonical, OG, sitemap and
JSON-LD use it; swap them (and recompute the JSON-LD CSP hash) if a custom domain is added.

## The brief (decided with the user)

- Direction **B · "Zero frames lost"**: light, editorial, spec-sheet look. The
  approved mockup is `design/zero-frames-mockup.dc.html` (a Design-canvas file:
  read it as HTML/CSS reference; `{{accent}}` = `#2F6FEB`, `<sc-for>` = repeat the
  block for each item in the lists at the bottom). Match it closely, then make
  it production quality.
- The user wants **motion design** that looks professional and "not like vibe-coded
  slop": purposeful, smooth (transform/opacity only, 60 fps), every animation
  explains the product. Respect `prefers-reduced-motion`.
- Plain static site: HTML + CSS + a little vanilla JS. No framework, no build step,
  no trackers, no cookies. Fast (aim for Lighthouse 100) and accessible (real
  buttons/links, alt text, 4.5:1 contrast, keyboard friendly).
- Works from 360 px phones to wide desktops.
- Light theme is the main look; add a matching dark theme via
  `prefers-color-scheme` (dark panel colours already in the mockup).

## Design tokens (from the mockup)

- Fonts: **Archivo** (variable, width 62–125; headings use wide 112–118 % and
  weight 900, uppercase, tight tracking) + **IBM Plex Mono** (labels, numbers).
  Self-host them (both are OFL) in `fonts/` as woff2 — no Google Fonts request
  (Archy's whole pitch is privacy). Ask the user before downloading font files.
- Light: page `#F4F6F9`, white bands `#FFFFFF`, ink `#0E1320`, body text `#3D4659`,
  labels `#4F5A70`, rules `#DCE1EA` / `#D2D8E3`.
- Accent `#2F6FEB` (alternates offered: `#E8590C`, `#0B7F6C`, `#6A55F0`).
- Dark HUD panel: `#0E1320`, text `#E9EEF7`, captions `#B9C3D6`, muted `#8B96AD`,
  rules `#222B3D`, recording red `#FF4D5E`.
- Square corners (no border radius), 2 px ink borders on secondary buttons.

## Sections (in order, as in the mockup)

1. Header: `ARCHY.` wordmark (accent dot), Specs · How it works · Source, black
   "Download · Windows" button.
2. Hero: "ZERO / FRAMES / LOST." + one paragraph + Download free / Read the specs.
   Right: the dark HUD panel — FPS counter ticking 144/143/144/142, frame-time
   graph drawing "game alone" vs "with Archy" lines, scan line, blinking
   ARCHY RECORDING.
3. Steps 01/02/03 (outlined numerals): Open a game · Hit F8, or just say it ·
   Trim it, send it.
4. Specs table (see facts below).
5. Accent band: "CLIP IT. KEEP PLAYING." + Download Archy.
6. Add: a short FAQ (anti-cheat safe? where do clips go? does it upload anything?
   which GPUs?), a footer (GitHub, releases, licence, "made by Hasthi").

## Facts you may use (all true; never invent numbers)

- Download URL (always the newest installer):
  `https://github.com/hasthij/Archy/releases/latest/download/Archy-Setup.exe`
  (~37 MB; the installer also fetches FFmpeg and the voice model).
- Windows 10 version 2004 or newer, 64-bit. No account. Nothing uploaded; the only
  network use is an optional update check against GitHub.
- Encodes on the GPU's own video engine: Intel Quick Sync, NVIDIA NVENC, AMD AMF.
  Measured in Roblox on an Intel iGPU: about 2–3% FPS cost.
- H.264, HEVC or AV1 in MP4; 360p–1440p; 24–144 fps. ~25 MB per 30 s at 720p. A built-in compressor shrinks big clips; call it "compressor", no size limits or numbers.
- F8 saves the last 30 s, Shift+F8 the last 60 s; saves in about a second. No unverifiable claims about other clippers.
- Voice clipping ("Archer, clip that"): on-device keyword spotting, hold-to-talk
  calibration, a live test with a confidence rating.
- Up to 4 audio tracks: everything, game, Discord, mic — separate volumes.
- Editor: trim, per-source volume, up to 3 text / image / video / audio tracks,
  export MP4 or GIF, save or copy to clipboard.
- Windows Graphics Capture; never injects into games (do not claim "anti-cheat safe").
- Light and dark app themes (v0.4.0).
- Real screenshots/benchmark chart don't exist yet: leave clearly marked
  placeholders like `[Screenshot: clip library]` for the user to fill.

Brand: Archy's app icon is `design/archy.png` (blue `#4D8DFF` triangle "A").

- Theme: `theme.js` (in `<head>`, not deferred) sets `data-theme` on `<html>` from the saved choice or the
  system setting and adds the header light/dark button. Style dark mode with `:root[data-theme="dark"]`,
  not `prefers-color-scheme` media queries.

## Deploying

Vercel project imports `hasthij/archy-site`, Framework preset "Other", no build command, output
directory = repo root. Every push to `main` deploys. The site now lives at the domain root, so
`404.html` uses absolute `/...` paths; other pages use relative links. Web Analytics is enabled in
the Vercel project (Analytics tab); `main.js` injects `/_vercel/insights/script.js` on every host
except localhost. Privacy page and CSP (`connect-src 'self'`) were updated for it, so the old
"no trackers" wording is now "no cookies, no ads, anonymous visit counts".

## Nov 2026 marketing rework (supersedes the mockup-matching brief above)

The user wanted a page that sells and markets the product, not a mockup copy. Headline is now
"Never miss the clip."; hero is an animated demo (game -> rolling buffer -> F8 -> "Clip saved"
toast), then a ticker, a bento feature grid (performance trace, voice waveform, audio meters,
compressor, capture method, editor timeline, privacy), a struck-through "Free means
free" band, steps, specs, CTA, FAQ. Copy reflects released versions only (1.1.7 as of Dec 2026): check
`changelog.html` and the app repo before claiming a feature. Animation base styles are the finished still
state, keyframes play the loop, `[data-live]` blocks pause off screen.
- Download links: exe stays `releases/latest/download/Archy-Setup.exe`. The zip is not attached to
  every release (v0.7.2 has none), so `main.js` asks `api.github.com` (CSP `connect-src`, disclosed
  in privacy.html) for the newest release that has a zip and rewrites every `a[data-asset="zip"]`;
  it also fills `[data-latest]` spans with version and sizes. Fallback hrefs point at `/releases/latest`.
- `og.png` is rendered from `design/og-card.html` with headless Chrome (`--window-size=1200,630 --screenshot`); keep it in sync with the tagline.

## What's built (Oct 2026)

- `index.html`, `styles.css`, `main.js` at the root; `privacy.html` (privacy policy)
  and `404.html` reuse the same CSS.
- Fonts are self-hosted in `fonts/` (Latin subsets, OFL texts alongside; the user
  approved the one-time download). `styles.css` also defines metric-matched
  local fallbacks ("Archivo Fallback" on Arial, "Plex Mono Fallback" on Consolas).
- SEO: meta description, canonical, Open Graph/Twitter card (`og.png`, rendered
  from `design/og-card.html` with headless Chrome), JSON-LD SoftwareApplication,
  `sitemap.xml`, `robots.txt`, `llms.txt` (keep its facts in step with the pages). The index JSON-LD includes a FAQPage copy of the on-page FAQ: update both together. All absolute URLs use `https://archy-site-eta.vercel.app/`;
  change them (index, privacy, 404, sitemap) if a custom domain is added.
- GitHub Pages can't set response headers, so each page carries its CSP in a
  `<meta http-equiv>` tag. The CSP in index.html allows the JSON-LD block by its
  sha256 hash: **if you edit the JSON-LD in index.html, recompute the hash.**
- Motion is pure CSS keyframes + IntersectionObserver class toggles. With
  `prefers-reduced-motion: reduce` (e.g. Windows "Animation effects" off) the page
  shows the finished still state. To preview motion on such a PC, run headless
  Chrome with `--force-prefers-no-reduced-motion`.
- Steps 01/02/03 show short silent loops in `media/` (mp4 + webp poster), cut with ffmpeg
  from the mock-UI scenes of `C:/Main/Archy/promo/archy-promo-desktop.mp4`. `main.js`
  plays them only on screen and never with reduced motion (poster stays). CSP has `media-src 'self'`.
  Swap in real app recordings later at the same 5:4 size (750×600).
- Home page also has Why Archy (three points; the comparison table was removed as unverifiable), How to use (hotkey card), Trust (no fake testimonials: open-source proof) and Testers wanted sections (Dec 2026).
- Dec 2026: the home Specs table and text-only editor list were replaced by a screenshot showcase (`#editor`);
  the full editor tour lives in `editor.html`, which is the "Editor" nav tab on every page (there is no Specs tab).
  Its `media/editor-*.webp` shots are the real app UI running a sample clip; reshoot them when the editor changes.
- Local preview: `python -m http.server 8787` in the repo root.

## 3D (Dec 2026, user asked for a livelier, more professional page with 3D)

- CSS 3D plus a little JS, no libraries (CSP). The "3D" block at the end of `styles.css`: angled, layered hero
  demo with buffered frames behind it, pointer tilt on cards/steps (`.tilt`, added by `main.js` on mouse only),
  scroll-driven `[data-rise]` screenshot, extruded F8 key in the CTA.
- Reduced motion keeps the still 3D angle and drops all movement. Keep `overflow`, `isolation`, `clip-path` and
  `filter` off `preserve-3d` elements: each flattens the depth.

## Working rules

- Commit with plain imperative messages; ask before pushing anything new public.
- Keep this file current when decisions change.
