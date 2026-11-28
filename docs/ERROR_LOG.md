# Error & Performance Log

## 2026-11-28 — Initial Load Delay, Open Delay & Transition Black Screen

### Symptoms
1. Noticeable delay on initial page load and ~2.3s delay after tapping the envelope to reveal the invitation.
2. When initially testing `React.lazy` splitting + crossfade `opacity: 0` transition, opening the envelope briefly showed a solid black screen while the lazy chunk resolved and layers crossfaded.

### Root Causes Identified
1. **Render-blocking Google Fonts CSS `@import`** (`src/index.css:1`):
   - `@import url('https://fonts.googleapis.com/...')` created a sequential waterfall (`HTML -> JS -> CSS -> Google Fonts CSS -> woff2`) and blocked CSSOM/rendering, while requesting unused `Cinzel` and unused font weights.
2. **Oversized & Competing Assets**:
   - `public/assets/bismillah.png` was `985,246 B` (`916x851` PNG for a `260px` container) and preloaded with `fetchpriority="high"` in `index.html`, competing with JS/CSS before the envelope mounted.
   - `public/assets/seal.png` was `692,292 B` (`1024x1024` JPEG saved as `.png`) loaded as the favicon.
   - `src/components/AudioToggle.jsx` used `preload="auto"` on `/shukran_allah_remix.mp3` (`358,608 B`) and initialized `isPlaying` to `true`, stealing initial load bandwidth and flashing state on autoplay block.
3. **Artificial Animation & Timer Delays**:
   - `src/components/EnvelopeOverlay.jsx`: `1.2s` container intro, `0.5s` delay + `0.8s` seal animation (`1.3s`), `1.0s` delay + `1.0s` `"Tap to Open"` fade (`2.0s`), and `setTimeout(onReveal, 900)` on tap.
   - `src/App.jsx` & hero content: `1.0s` overlay exit + `1.0s` content fade-in + `0.4s` delayed `1.0s` hero fade-in (`~2.3s+` total delay).
   - `src/components/BismillahCalligraphy.jsx`: Always initialized `loaded = false` with a spinner and `duration-700` fade even when cached.
   - `src/components/Countdown.jsx`: Initialized state to `null` (`00:00:00:00` flash before `useEffect`).
4. **Transition Black Screen Cause**:
   - Wrapping post-reveal UI in `React.lazy` + `<Suspense fallback={<div className="min-h-dvh bg-midnight" />}>` alongside `initial={{ opacity: 0 }}` on the revealed wrapper and fading out `EnvelopeOverlay` caused a solid black fallback/dip during reveal.

### Root-Cause Fix Applied
- Moved Google Fonts to `index.html` using non-blocking `<link rel="preload" as="style" ... onload="...">` + `<noscript>` fallback, trimmed to used weights of `Cormorant Garamond` and `Inter`.
- Added `scripts/optimize-assets.mjs` (`sharp`) and compressed `public/assets/bismillah.png` (`985,246 B -> 109,068 B`, `520x483` PNG) and `public/assets/seal.png` (`692,292 B JPEG -> 24,652 B` true `180x180` PNG).
- Moved `@emailjs/browser` to lazy `import('@emailjs/browser')` inside `submitRsvp()` (`src/lib/email.js`) so it stays off the initial bundle without causing any UI suspension.
- Kept `src/components/InvitationContent.jsx` statically imported and rendered synchronously at `opacity: 1` underneath the exiting `EnvelopeOverlay` (`src/App.jsx`), eliminating any `Suspense` black fallback or crossfade dip.
- Added `src/lib/preload.js` (`preloadBismillah` / `isBismillahReady`) to pre-fetch and off-thread decode `/assets/bismillah.png` in idle time right after the envelope mounts.
- Removed intro delays (`0.5s` seal, `1.0s` hint text), shortened open timer (`900ms -> 140ms`) and exit fade (`1.0s -> 0.22s`), initialized `Countdown` synchronously, mounted `ScrollProgress` only after reveal, and changed `<audio>` to `preload="none"` with `isPlaying` initialized to `false`.

### Verification
- `npm run lint`: passed (`eslint .`, exit code `0`).
- `npm run build`: passed (`dist/assets/index-De0yZBSe.js` `379.05 kB`, `dist/assets/es-DaAWlbeh.js` `3.49 kB` EmailJS chunk, `dist/assets/index-CcJ4WfaN.css` `20.11 kB`).
- Headless Chrome CDP verification (`http://localhost:5173/`): `0` runtime/console errors, instant envelope render with zero delay on seal/hint, immediate synchronous hero mount (`h1Opacity: "1"`) with zero black screen gap during reveal.
