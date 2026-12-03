# UI/UX, animation and performance upgrade: report

## Bugs found and fixed (from a visual and automated audit)
- **Headings overlapped the content below them on every page.** The custom `.h-1`/`.h-2` classes collided with Tailwind's `h-1`/`h-2` (height) utilities. Renamed to `.t-1`/`.t-2`/`.t-hero`/`.t-display`.
- **Navbar was almost invisible over light sections** (white glass on ivory). It now uses a midnight glass.
- **Contrast:** white text on coral buttons (2.9:1) now midnight on coral; coral text on ivory now `coral-deep`; small coral text on navy now `coral-soft`; muted text darkened. axe: 0 violations.
- **Uneven card heights** in the Work grid and home bento: rewritten with fixed row heights and `h-full` cards.
- **Console warnings:** React Router v7 future flags, `fetchPriority` (React 18 needs lowercase), framer-motion non-static scroll container.
- **Heading order** on /work (h1 to h3).
- **Mobile hero was empty; desktop-only hero images were downloaded on phones.** Mobile now gets its own two-image visual; the desktop collage is not rendered below 1024px.
- Dev CORS rejected `127.0.0.1` (fixed in the previous release) and server now listens before the DB connects.

## Added
- Entrance curtain + staggered hero/navbar entrance; masked headings; image mask reveals; refined card hover (arrow, overlay); footer and final CTA reveals. Reduced-motion and animation-failure safe.
- **Collaborations page** rebuilt: editorial statement, five opportunity cards, "how it begins" steps, CTA panel with a pre-selected contact form (`/contact?type=collaboration`) and a new "Collaboration or partnership" project type (server and client).
- Design tokens (`.sec`, type scale, buttons, `rounded-card`).

## Performance
- Route-level code splitting (already present) plus on-demand `LazyMotion` features and Lenis; Lenis skipped on touch devices; single shared scroll listener for the floating buttons; `React.memo` on `Img` and `ProjectCard`.
- Initial JS: 375 kB (121 kB gzip) to 282 kB (93 kB gzip).

## Key files changed
`client/index.html`, `client/tailwind.config.js`, `client/src/styles/index.css`, `client/src/main.jsx`, `components/{Hero,PageHero,Navbar,FloatingUI,Img,ProjectCard,Reveal,RevealText,ImageReveal,SelectedWork,Manifesto,Services,Process,BehindTheScenes,FinalCTA,Footer,FilterBar}.jsx`, `hooks/{useLenis,useMedia}.js`, `animations/{variants,features}.js`, `pages/{Work,ProjectDetail,Design,About,Social,Contact,PRCollaborations}.jsx`, `server/src/seed/data.js`, `server/src/index.js`.
