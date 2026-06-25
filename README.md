# Queens Puzzle — Landing Page

Marketing landing page for **Queens Puzzle: Crown Logic** (iOS).

🔗 Live: https://ayazmon.github.io/QueensPuzzle/
📱 App Store: https://apps.apple.com/app/id6783742028

## What this is

A hand-built **static** site (plain HTML/CSS/JS — no build step, no framework). GitHub
Pages serves it directly; a `.nojekyll` file disables Jekyll processing.

Goals: explain how the game works, rank in organic search (SEO), and drive App Store
installs. Includes a playable in-browser 5×5 demo, the App Store preview video,
screenshots, an FAQ, and the Privacy Policy / Terms of Use.

## Structure

```
index.html        Landing page (hero, video, how-to-play, demo, features, gallery, FAQ, CTA)
demo.js           Interactive 5×5 demo (curated levels 1–4, live rule validation)
privacy.html      Privacy Policy
terms.html        Terms of Use
404.html          Branded not-found page
styles.css        Brand-matched styles (gold/purple theme, Cinzel + Nunito)
site.webmanifest  PWA manifest
robots.txt        Crawl directives + sitemap pointer
sitemap.xml       URL list
assets/           icons, screenshots (shots/), fonts, video (mp4 + poster), og-image
```

## Assets

All assets are generated in the app repo (`Apps/QueensPuzzle/scripts/…`) and copied here:

- **Screenshots** — `scripts/screenshots/out/{light,dark}/en-US/` → `assets/shots/`
- **App icon** — `scripts/app-icon/out/icon-*-1024.png` → `assets/icons/`
- **Promo video** — `scripts/promo-video/out/QueensPuzzle-preview.mov`, remuxed to
  `assets/video/preview.mp4` (AVFoundation passthrough; poster from `keyframes/scene-01.png`)
- **Fonts** — app `Resources/Fonts/` (Cinzel + Nunito) → `assets/fonts/`
- **og-image** — rendered with headless Chrome from a brand card (1200×630)
- **Brand colors** — `DesignSystem/Tokens/AppColors.swift` / `RegionPalette.swift`

## Local preview

```bash
cd /path/to/QueensPuzzle
python3 -m http.server 8000
# open http://localhost:8000/
```

## SEO

Semantic HTML, canonical URLs, Open Graph + Twitter cards, JSON-LD
(`SoftwareApplication`, `FAQPage`, `WebSite`), `sitemap.xml`, `robots.txt`, an iOS Smart
App Banner, self-hosted fonts, and lazy-loaded images.
