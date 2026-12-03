// Decorative nautical elements built from the supplied brand graphics (anchor, bubbles, lighthouse).
// The PNGs are white on transparent, so they are used as CSS masks: colour comes from the background utility,
// transparency and proportions are preserved, and they are never stretched.
const ICONS = {
  anchor: { src: '/brand/anchor.png', w: 60, h: 65, motion: 'hover:animate-sway' },
  bubbles: { src: '/brand/bubbles.png', w: 63, h: 73, motion: 'animate-float' },
  lighthouse: { src: '/brand/lighthouse.png', w: 64, h: 73, motion: 'animate-beam' },
};

/** `size` is the rendered HEIGHT in px (kept at or below ~1.5x the natural size so the artwork stays crisp). */
export function BrandIcon({ name, size = 36, color = 'bg-coral', animate = false, className = '' }) {
  const i = ICONS[name];
  const mask = `url(${i.src}) center / contain no-repeat`;
  return (
    <span aria-hidden="true" className={`inline-block shrink-0 ${color} ${animate ? i.motion : ''} ${className}`}
      style={{ width: Math.round((size * i.w) / i.h), height: size, WebkitMask: mask, mask }} />
  );
}

export function Anchor({ className = '', size = 28, color = 'bg-coral' }) {
  return <BrandIcon name="anchor" size={size} color={color} className={className} />;
}

/** Soft wave lines (decorative). */
export function Wave({ className = '', stroke = 'currentColor', lines = 3 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" className={`h-10 w-full ${className}`} fill="none" stroke={stroke} strokeWidth="1.2">
      {Array.from({ length: lines }).map((_, i) => (
        <path key={i} opacity={1 - i * 0.28} d={`M0 ${20 + i * 10} C150 ${2 + i * 10}, 300 ${38 + i * 10}, 450 ${20 + i * 10} S750 ${2 + i * 10}, 900 ${20 + i * 10} S1100 ${38 + i * 10}, 1200 ${20 + i * 10}`} />
      ))}
    </svg>
  );
}

/** Curved section boundary. Place inside a `relative` section; `fill` is the colour of the ADJACENT section. */
export function WaveEdge({ position = 'bottom', className = 'text-ivory' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 64" preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-[1] block h-[clamp(24px,4.4vw,64px)] w-full ${position === 'bottom' ? '-bottom-px' : '-top-px rotate-180'} ${className}`}>
      <path fill="currentColor" d="M0 64V34C160 8 320 4 520 22s420 34 620 14C1260 24 1360 14 1440 22V64Z" />
    </svg>
  );
}
