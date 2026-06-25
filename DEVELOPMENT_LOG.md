# Development Log — Queens Puzzle Landing Page

## 2026-06-25 — Initial site

Built a standalone marketing landing page for **Queens Puzzle: Crown Logic** as a separate
static site published via GitHub Pages at `https://ayazmon.github.io/QueensPuzzle/`.

### Decisions
- **Static HTML/CSS/JS**, no framework or build step. `.nojekyll` so Pages serves files
  verbatim. Chosen over Jekyll for full SEO control and zero build dependency.
- **Owner:** personal account `Ayazmon` (sibling to the existing SMS-Forwarder landing page).
- Brand tokens lifted from the app (`AppColors.swift`, `RegionPalette.swift`); self-hosted
  Cinzel + Nunito fonts.

### Sections (`index.html`)
Hero → preview video → how-to-play (3 rules + logic) → **interactive 5×5 demo** → features →
screenshot gallery → why-you'll-love-it → FAQ → final CTA → footer (Privacy / Terms / Support).

### Interactive demo (`demo.js`)
Vanilla JS, no deps. Uses the app's machine-verified curated levels 1–4 (region maps from
`CuratedLevels.swift`) — each uniquely solvable by pure logic. Click/tap places or removes a
queen; right-click / long-press toggles an "X" note. Live validation highlights any queen that
breaks a rule (same row/column/region or touching, including diagonally). Solving (5 queens, 0
conflicts) reveals a "Get the full game" App Store CTA; "Play again" cycles to the next board.
Keyboard accessible (arrow-key focus movement, Enter/Space to place) with per-cell aria-labels.

### Assets
- Screenshots (en-US light + dark) and app icons copied from `scripts/…/out/`.
- Promo video remuxed `.mov → .mp4` via a small AVFoundation passthrough tool (no ffmpeg
  available); poster from the first promo keyframe.
- `og-image.png` (1200×630) rendered with headless Chrome from a branded card.

### SEO
Canonical URLs, Open Graph + Twitter cards, JSON-LD (`SoftwareApplication`, `FAQPage`,
`WebSite`), `sitemap.xml`, `robots.txt`, iOS Smart App Banner (`apple-itunes-app`),
self-hosted fonts, lazy images, semantic headings.

### Follow-ups (app repo)
- Replace `https://example.com/*` placeholders in `SettingsConfiguration.swift` and the
  fastlane metadata (`privacy_url.txt`, `support_url.txt`, `marketing_url.txt`) with the live
  URLs: `/`, `/privacy.html`, `/terms.html`.
