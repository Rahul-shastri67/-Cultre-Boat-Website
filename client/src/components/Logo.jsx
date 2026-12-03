import { useState } from 'react';

// Official Cultre Boat artwork, cut out of the supplied logo file (see docs/brand-source). Never restyled or redrawn.
//  wordmark: lettering only (compact header)   lockup: lettering + anchor / bubbles / lighthouse row (footer)
const FILES = {
  wordmark: { base: '/brand/logo-wordmark', w: 775, h: 264 },
  lockup: { base: '/brand/logo-lockup', w: 775, h: 365 },
};

export default function Logo({ variant = 'wordmark', className = 'h-9', eager = true }) {
  const [failed, setFailed] = useState(false);
  const f = FILES[variant];
  if (failed) return <span className="font-display font-extrabold tracking-wide text-coral">Cultre Boat</span>;
  return (
    <picture>
      <source type="image/webp" srcSet={`${f.base}-380.webp 380w, ${f.base}.webp ${f.w}w`} sizes="(min-width: 768px) 260px, 200px" />
      <img src={`${f.base}.png`} width={f.w} height={f.h} alt="Cultre Boat" className={`w-auto ${className}`}
        loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
    </picture>
  );
}
