# Asset audit

## Supplied by the client (used as-is)
| File | Use | Notes |
|---|---|---|
| `docs/brand-source/cultre-boat-logo-original.png` | source of the logo | 1017x1017, coral lettering on navy. Kept untouched. |
| `client/public/brand/logo-wordmark.{png,webp}`, `-380.webp` | header | Cut-out of the original: navy background converted to transparency (colour-to-alpha), lettering only. Not redrawn. |
| `client/public/brand/logo-lockup.{png,webp}`, `-380.webp` | footer | Same cut-out including the anchor / bubbles / lighthouse row. |
| `Vector 4.png` -> `brand/anchor.png` | decorative mark, favicon | White on transparent, 60x65 px. Used at small sizes only. |
| `Group 2.png` -> `brand/bubbles.png` | decorative mark, intro | 63x73 px. |
| `Vector 3.png` -> `brand/lighthouse.png` | decorative mark | 64x73 px. |

## Official portfolio images (downloaded by `npm run assets`, 19 files)
Source: the official site cultreboat.com (/design, /Mailer, /BTSimages). The list with URLs is `scripts/assets.manifest.mjs`.
Status in the build environment: **not downloaded** (no access); the URLs were read from the live pages. Run `npm run assets` and `npm run check`.

## Google Drive folder
https://drive.google.com/drive/folders/17JmHVVKSaqWezNNzoVNAgEBmqpqMST4v
Status: **not accessible** from the build environment, so nothing from it is included. Use the "Photos and videos" workflow in the README (`media-source/` then `npm run media:optimize`).

## Not used
The 14 numbered client logos at /brands/png/ on the official site (unlabelled, cannot be attributed to a named client).
