import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { m } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ScrollProgress, FloatingUI } from '../components/FloatingUI';
import { useLenis, scrollToTop } from '../hooks/useLenis';

export default function RootLayout() {
  const { pathname, hash } = useLocation();
  useLenis();
  useEffect(() => {
    if (!hash) { scrollToTop(); return undefined; }
    // /#services: wait for the lazy route to mount, scroll to the element, then keep re-aligning until the layout settles
    // (images and API content above it change the page height). Any user scroll input cancels it.
    let cancelled = false; let timer; let tries = 0; let settled = 0;
    const stop = () => { cancelled = true; clearTimeout(timer); };
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    events.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
    const go = (el, immediate) => {
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate }); else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
    };
    const tick = () => {
      if (cancelled) return;
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) { if (++tries < 30) timer = setTimeout(tick, 100); return; }
      const off = el.getBoundingClientRect().top - 80;
      if (Math.abs(off) <= 6) { if (++settled >= 3) return; } else { settled = 0; go(el, tries++ > 0); }
      if (tries < 60) timer = setTimeout(tick, 250);
    };
    tick();
    return () => { stop(); events.forEach((e) => window.removeEventListener(e, stop)); };
  }, [pathname, hash]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-coral focus:px-5 focus:py-3 focus:text-midnight">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <m.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Suspense fallback={<div className="min-h-screen bg-midnight" />}><Outlet /></Suspense>
      </m.main>
      <Footer />
      <FloatingUI />
    </>
  );
}
