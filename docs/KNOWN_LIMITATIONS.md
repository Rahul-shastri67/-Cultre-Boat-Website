# Verified, unverified and open items

## Tested in the build environment
Real Chromium (Playwright). The official portfolio images could not be downloaded in the build environment, so the test harness served generated stand-in images for `/media/*`. The logo, nautical graphics and fonts are the real files.
- **Responsive:** 10 routes (nested + unknown included) at 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, no console errors or warnings, no failed requests; navbar stays on one line; footer layout correct for each width.
- **Brand:** header logo and footer lockup load without distortion (rendered aspect ratio matches the artwork); nautical icons keep their proportions.
- **Footer:** all internal links resolve; verified social links open in a new tab with `rel="noopener"`; "Services" scrolls to `/#services` exactly (also after lazy-mounted sections change the page height); desktop columns aligned; mobile icon buttons are touch-sized.
- **Entrance and motion:** curtain plays once per session and never blocks; skipped on refresh and under reduced motion; direct load of inner pages animates; with the animation chunk blocked every element still becomes visible; wheel scrolling works.
- **Media:** srcset/intrinsic sizes come from the media index and phones pick the smaller variant; videos use `preload="none"`, play only in view, never more than one at once, pause when scrolled away, do not autoplay under reduced motion (Play button offered), broken videos fall back to the poster; no broken-image icons. The pipeline (`scripts/optimize-media.mjs`) was run on generated photos and a generated video (WebP variants, H.264 + WebM + poster, captions, idempotent re-run).
- **Accessibility:** axe-core (WCAG 2 A/AA + best practice), 9 pages at 1440 px and 390 px: 0 violations.
- **Backend:** health, projects (all / featured / category / slug / 404), services, contact options and validation, honeypot, rate limiting, CORS (dev and production mode), invalid JSON; contact fails honestly without a database or SMTP.
- **Lighthouse** (production build served locally with gzip and long-cache headers; Lighthouse 12 default presets, simulated throttling; generated stand-in images):
  - With responsive image variants (what `npm run assets` / `npm run media:optimize` produce): **mobile** performance 76 and 84 on two runs (LCP 3.1 to 3.6 s, TBT 380 to 550 ms, CLS 0), **desktop** 98 to 99 (LCP 0.9 s); accessibility, best practices and SEO were 100 in every run.
  - Without image variants (full-size images only): mobile performance 64, LCP 10.6 s, 2.2 MB transferred. Run `npm run assets` or `npm run media:optimize` before deploying.
  - About 1.2 s of the mobile LCP is the intentional entrance sequence on a first visit. Scores vary between runs and will differ on your real images and host; re-run Lighthouse on the deployed site.

## NOT verified
- **MongoDB persistence:** no MongoDB was available. Models, indexes, upserting seed and saving inquiries are written but untested. The no-database fallback path IS tested.
- **Email delivery:** needs real SMTP credentials. Only the "not configured" path was exercised.
- **Official portfolio images:** not downloadable in the build environment. Run `npm run assets` on your machine and review the result visually; the layout with the real images was not seen.
- **Google Drive folder:** not accessible from the build environment (the folder page is JavaScript-rendered and drive.google.com is not reachable), so none of its photos or videos are included. The pipeline above is ready for them; see the README section "Photos and videos".
- axe was run on desktop width with reduced motion only; screen-reader testing and real-device touch testing were not done.
- Image optimisation: the official images are not available to the build environment, so no resizing/re-encoding was possible. Responsive `srcset` variants are not generated.
- Deployment to Vercel/Render and iOS/Android real-device behaviour were not run.

## Content decisions (conservative)
- **Clients:** 52 names copied from cultreboat.com/social-scroll. The page does not publish a category per client as text, so `/social` filters stay hidden until you add `categories` in `client/src/data/site.js`.
- **Projects:** 8 entries built only from the titles/sections on the official Design page. Clients are named only where the page names them (Kalki Fashion, Gur Organics). No results, press or statistics are claimed.
- **Team section:** omitted. Add verified profiles to `TEAM` in `client/src/pages/About.jsx`.
- **Process labels:** Discover / Think / Create / Launch as requested; descriptions paraphrase the official four steps.
- Not built: custom cursor and GSAP (not needed; Framer Motion covers every animation).
- **Collaborations page:** written as opportunities and capabilities with original copy. It names no clients, partners, press or results. Replace/extend it only with verified content.
- The favicon is the supplied anchor graphic (coral on midnight), not the full logo.

## Source material
The supplied Emergent files (b.txt, c.txt) were only the default FastAPI/CRA scaffold, with none of the generated components, `site.js` or seed data. This project is therefore built from scratch against the brief and the official website. The Emergent preview URL is a JavaScript app that could not be read.
