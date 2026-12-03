# Final production pass: summary

**Brand**: official logo cut out of the supplied artwork (transparent, cropped, two crops: wordmark for the header, lockup with the anchor/bubbles/lighthouse row for the footer); supplied nautical graphics used as small animated marks (hero, studio intro, statement band, final CTA, process steps, footer, 404, intro sequence); favicon from the anchor. The earlier placeholder logo logic (three images treated as the logo) was wrong and is gone.

**Entrance**: new branded sequence (current line, wordmark rising from the waterline, bubbles, panel lift), once per session, about 1.7s, non-blocking.

**Motion**: one cohesive system (masked headings, image mask reveals, curved section edges, parallax only in the hero and studio intro, animated underlines, hover micro-interactions).

**Copy**: rewritten site-wide in British English with a distinct line per section (no repeated slogans). No invented clients, results, press or testimonials.

**Pages**: new Studio intro and statement band on Home; Collaborations rebuilt with six capability cards, a glimpse of the studio's own work and a pre-filled contact flow; About rewritten.

**Footer**: new 4-column desktop layout (brand, explore, connect, contact) with a closing statement; mobile keeps its previous structure.

**Media**: self-hosted fonts; responsive image pipeline (`npm run media:optimize`) for photos and videos with video reel, archive gallery, posters and graceful fallbacks.

**Fixes found in testing**: heading classes colliding with Tailwind height utilities (previous release), navbar contrast on light sections, `aria-label` on non-interactive text, scroll-highlight contrast, link name mismatches, Lenis anchor handling breaking `/#services`, video error fallback, pipeline treating `mailer-1.webp` etc. as variants, unneeded Google Fonts requests.
