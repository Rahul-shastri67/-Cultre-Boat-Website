import { memo, useEffect, useRef, useState } from 'react';
import mediaIndex from '../data/media-index.json';

// media-index.json is written by `npm run media:optimize` / `npm run assets`. When an image is listed there we get
// responsive variants (srcset) and its intrinsic size (so the browser reserves space and nothing jumps).
function srcSetFor(src, entry) {
  if (!entry?.variants?.length) return undefined;
  const base = src.replace(/\.(webp|jpe?g|png)$/i, '');
  return [...entry.variants.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${entry.w}w`].join(', ');
}

/** Image with fade-in on load and a visible, honest fallback tile if the file is missing.
 *  Size it from the parent / `ratio`. `sizes` should describe the rendered width (default: full width). */
function Img({ src, alt, className = '', eager = false, ratio, position = 'center', sizes = '(min-width: 768px) 50vw, 100vw' }) {
  const [state, setState] = useState('loading');
  const ref = useRef(null);
  const entry = mediaIndex[src];
  const style = ratio ? { aspectRatio: ratio } : undefined;

  useEffect(() => {
    setState('loading');
    const el = ref.current; // cached images can finish before React attaches onLoad
    if (el && el.complete) setState(el.naturalWidth ? 'ok' : 'failed');
  }, [src]);

  if (state === 'failed') {
    return (
      <div role="img" aria-label={alt} style={style} className={`flex items-end bg-gradient-to-br from-navy to-midnight p-4 text-xs text-white/70 ${className}`}>
        <span>Image not available</span>
      </div>
    );
  }
  return (
    <img ref={ref} src={src} srcSet={srcSetFor(src, entry)} sizes={entry?.variants?.length ? sizes : undefined}
      width={entry?.w} height={entry?.h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : undefined}
      onLoad={() => setState('ok')} onError={() => setState('failed')} style={{ ...style, objectPosition: position }}
      className={`bg-navy/10 object-cover transition-opacity duration-500 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${className}`} />
  );
}
export default memo(Img);
