import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <m.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-coral" />;
}

export function FloatingUI() {
  const [show, setShow] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 700)); // setState bails out unless the value flips
  useEffect(() => { // hide the CTA pill while the footer (which has its own CTA) is on screen
    const footer = document.querySelector('footer');
    if (!footer) return undefined;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { threshold: 0.05 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);
  const up = () => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }));
  if (!show) return null;
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] md:right-6">
      {pathname !== '/contact' && !atFooter && (
        <Link to="/contact" className="glass flex min-h-[48px] items-center gap-2 rounded-full bg-midnight/90 px-5 font-display text-sm font-semibold text-white hover:text-coral">
          <MessageCircle className="h-4 w-4" />Let’s talk
        </Link>
      )}
      <button type="button" onClick={up} aria-label="Back to top" className="glass grid h-12 w-12 place-items-center rounded-full bg-midnight/90 text-white hover:text-coral"><ArrowUp className="h-5 w-5" /></button>
    </div>
  );
}
