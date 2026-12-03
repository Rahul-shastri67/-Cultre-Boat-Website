import { useEffect } from 'react';

/** Smooth scrolling for fine-pointer, motion-OK devices only. Lenis is loaded on demand. */
export function useLenis() {
  useEffect(() => {
    const skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches;
    if (skip) return undefined;
    let lenis; let id; let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      window.__lenis = lenis;
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    return () => { cancelled = true; cancelAnimationFrame(id); lenis?.destroy(); window.__lenis = null; };
  }, []);
}

export const scrollToTop = () => {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
};
