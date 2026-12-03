# Cultre Boat: studio website (MERN)

Premium editorial portfolio site for **Cultre Boat**, a creative studio in New Delhi.
React + Vite client, Express + MongoDB server. JavaScript/JSX only.

## Stack
- **Client:** React 18, Vite, React Router, Tailwind CSS, Framer Motion, Lenis, Lucide, React Helmet Async, Sonner
- **Server:** Node.js, Express, Mongoose, Nodemailer, Validator, Helmet, CORS, express-rate-limit, dotenv
- **Database:** MongoDB (local or Atlas)

## Structure
```
Cultre-Boat-Complete/
├── client/            React app (src/pages, components, hooks, services, data, animations, layouts)
├── server/            Express API (config, models, controllers, routes, middleware, services, seed)
├── media-source/      drop your own photos/videos here, then `npm run media:optimize`
├── scripts/           fetch-assets.mjs, optimize-media.mjs, check-assets.mjs, assets.manifest.mjs
├── docs/              ASSET_AUDIT.md, KNOWN_LIMITATIONS.md, SHOPIFY.md
└── package.json       npm workspaces: one install, one dev command
```

## Prerequisites (Windows 11)
- Node.js 18 or newer (https://nodejs.org, LTS). Check: `node -v`
- Optional: MongoDB Community Server, or a free MongoDB Atlas cluster

## Quick start (PowerShell)
```powershell
cd Cultre-Boat-Complete
npm install
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
npm run assets      # downloads the official portfolio images from cultreboat.com and makes responsive variants
npm run dev         # client http://localhost:5173  +  API http://localhost:5000
```
The site works **without MongoDB**: the API serves the bundled projects and services, and the
contact form tells the visitor honestly if their message could not be recorded (see Contact).

Separate commands: `npm run dev:client`, `npm run dev:server`, `npm run build`, `npm start` (API only), `npm run seed`, `npm run check`, `npm run media:optimize`.

## Motion and performance design
- **Entrance:** a static navy curtain in `client/index.html` (pure CSS, so it plays even if JavaScript fails) shows once per browser session for ~1.5s. The hero and navbar wait for it, then animate in. It is skipped on refresh within the session and for `prefers-reduced-motion`.
- **Scroll:** `Reveal` (fade/rise), `RevealText` (masked word-by-word headings), `ImageReveal` (mask + settle for images) in `client/src/components`. All play once, use Framer Motion's shared IntersectionObserver, and render plain content under reduced motion.
- **Failsafe:** if the animation chunk cannot load within 4s, `html.no-anim` forces every element visible (see `client/src/styles/index.css`).
- **Loading:** `LazyMotion` loads Framer's feature set on demand; Lenis loads only on fine-pointer, motion-OK devices; every page is a lazy route chunk; images below the fold use `loading="lazy"`, the hero uses `eager` + `fetchpriority="high"`, and the desktop-only hero collage is not rendered (or downloaded) on phones.
- **Design tokens:** `client/tailwind.config.js` and `client/src/styles/index.css` (`.sec` section rhythm, `.t-1/.t-2/.t-hero` type scale, `.btn*`, `rounded-card`). Use `text-coral-deep` for coral text on light backgrounds and `text-coral-soft` for small coral text on navy.

## Brand assets
The official logo and nautical graphics are supplied by the client and live in `client/public/brand` (originals in `docs/brand-source`).
- `logo-wordmark.*` (header) and `logo-lockup.*` (footer) are cut out of the supplied logo file by colour-to-alpha extraction: the artwork is not redrawn, only the navy background was made transparent. Proportions and colour are unchanged.
- `anchor.png`, `bubbles.png`, `lighthouse.png` are the supplied graphics (white on transparent, about 60 px wide). They are used as small decorative marks only (CSS masks, see `components/Nautical.jsx`), never enlarged.

## Photos and videos
**Official site images:** `npm run assets` downloads the portfolio images from cultreboat.com into `client/public/media` and creates responsive variants.

**Google Drive folder (your own photos and videos):**
1. Download the folder from Drive (Windows: right-click the folder, Download) and unzip it.
2. Copy the photos/videos into `media-source/` (sub-folders are fine).
3. Optional: add `media-source/captions.json` to give photos alt text and captions:
   `{ "IMG_0412.JPG": { "alt": "Model in a navy coat on set", "caption": "Shoot day" } }`
4. Run `npm run media:optimize`. Install ffmpeg first if you have videos (https://ffmpeg.org, or `winget install Gyan.FFmpeg`).
   - Photos become WebP (max 1920px) with 480/960/1440px variants; the site picks the right size via `srcset`.
   - Videos become H.264 mp4 (720p, no audio) + WebM + a poster frame.
5. Restart `npm run dev` / rebuild. Photos appear under "From the archive" on `/work`; the first videos appear in the "In motion" reel on the home page. Videos use `preload="none"`, play muted only while on screen, one at a time, never autoplay under reduced motion, and fall back to their poster.

Run `npm run check` to confirm every referenced image exists. Only publish assets you have the rights to use.

## Motion and performance design
- **Entrance:** a short branded sequence defined in `client/index.html` (pure CSS, so it plays even if JavaScript is slow): a coral line draws across the navy screen, the wordmark rises out of it, bubbles drift up, and the panel lifts (about 1.7s, once per browser session, never blocks input, skipped for reduced motion). The navbar and hero then animate in.
- **Scroll:** `Reveal` (fade/rise), `RevealText` (masked word-by-word headings), `ImageReveal` (mask + settle) in `client/src/components`. They play once and render plainly under reduced motion. Section edges use `WaveEdge` curves.
- **Failsafe:** if the animation chunk cannot load within 4s, `html.no-anim` forces every element visible.
- **Loading:** Framer Motion's feature set (`LazyMotion`) and Lenis load on demand (Lenis is skipped on touch devices); every page is a lazy route; below-the-fold home sections mount when they approach the viewport (`components/Defer.jsx`); images use `srcset`/`sizes`, intrinsic sizes and `loading="lazy"` (the hero uses `eager` + `fetchpriority="high"`); fonts are self-hosted (`@fontsource`), so there are no third-party requests.
- **Design tokens:** `client/tailwind.config.js` and `client/src/styles/index.css` (`.sec` rhythm, `.t-1/.t-2/.t-hero` type scale, `.btn*`, `rounded-card`). Use `text-coral-deep` for coral text on light backgrounds and `text-coral-soft` for small coral text on navy.

## Environment variables
**server/.env**

| Variable | Purpose |
|---|---|
| `PORT` | API port (default 5000; Render sets it) |
| `NODE_ENV` | `production` on the host |
| `CLIENT_ORIGIN` | Allowed frontend origin(s), comma-separated, e.g. `https://your-site.vercel.app` |
| `MONGODB_URI` | MongoDB connection string |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Email notifications (optional) |
| `CONTACT_RECEIVER` | Where inquiries are emailed (default `sanya@cultreboat.com`) |

**client/.env**

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend URL in production, no trailing slash. Leave empty locally. |
| `VITE_SITE_URL` | Public site URL for canonical/Open Graph tags |

## MongoDB
- **Local:** install MongoDB Community, then set `MONGODB_URI=mongodb://127.0.0.1:27017/cultreboat`.
- **Atlas:** create a free cluster, add a database user, allow your IP (or 0.0.0.0/0 for Render), copy the connection string into `MONGODB_URI`.

The server seeds projects and services automatically on startup when connected. To run it manually (idempotent): `npm run seed`.

## Contact form and email
`POST /api/contact` validates (client and server), sanitises, rate-limits (5 per 15 min per IP) and uses a hidden honeypot field.
- Saved to MongoDB when connected; emailed to `CONTACT_RECEIVER` when SMTP is configured.
- Saved but no SMTP: visitor sees "received and saved" (no claim of email).
- Neither works: visitor gets an error with the studio email address. No false success.
- Gmail example: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=you@gmail.com`, `SMTP_PASS=<app password>`.

## API
`GET /api/health` · `GET /api/projects[?featured=true][&category=Design]` · `GET /api/projects/:slug` (adds related, prev, next) · `GET /api/services` · `GET /api/contact/options` · `POST /api/contact`

## Deploy
**Backend on Render:** New Web Service, root directory `server`, build `npm install`, start `npm start`.
Set `NODE_ENV=production`, `MONGODB_URI`, `CLIENT_ORIGIN` (your Vercel URL), SMTP variables. Health check path: `/api/health`.

**Frontend on Vercel:** root directory `client`, framework Vite, build `npm run build`, output `dist`.
Set `VITE_API_URL` to the Render URL and `VITE_SITE_URL`. `client/vercel.json` already rewrites all routes to `index.html`, so `/work/some-project` works on direct load.
Before launch, run `npm run assets` so `client/public` contains the images (commit them), and update `public/sitemap.xml` / `robots.txt` if the domain differs.

## Troubleshooting
- *Images show "Image not available":* run `npm run assets` (needs internet), then `npm run check`.
- *Contact form says it could not record the message:* no MongoDB and no SMTP are configured. Set one.
- *CORS error in production:* `CLIENT_ORIGIN` must exactly match the site origin (scheme + host, no trailing slash).
- *Port in use:* change `PORT` in `server/.env` and the proxy target in `client/vite.config.js`.
- *PowerShell blocks npm scripts:* `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

See `docs/KNOWN_LIMITATIONS.md` for what is verified and what still needs credentials or content.
