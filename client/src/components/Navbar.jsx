import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { NAV } from '../data/site';
import { ease, introDelay } from '../animations/variants';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const btn = useRef(null);
  const menu = useRef(null);
  const reduce = useReducedMotion();
  const enter = reduce ? {} : { initial: { y: -28, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { delay: introDelay() + 0.1, duration: 0.8, ease } };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    menu.current?.querySelector('a')?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const link = ({ isActive }) => `link-u mx-2 py-2 font-display text-sm font-semibold transition-colors ${isActive ? 'text-coral' : 'text-white/85 hover:text-white'}`;

  return (
    <m.header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6" {...enter}>
      <nav aria-label="Main" className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full bg-midnight/75 py-2 pl-5 pr-2">
        <Link to="/" aria-label="Cultre Boat, home" className="flex min-h-[44px] items-center"><Logo className="h-8 sm:h-9" /></Link>
        <ul className="hidden items-center md:flex">
          {NAV.map((n) => <li key={n.to}><NavLink to={n.to} className={link}>{n.label}</NavLink></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-coral hidden !min-h-[44px] !px-5 lg:inline-flex">Let’s talk</Link>
          <button ref={btn} type="button" className="grid h-11 w-11 place-items-center rounded-full text-white md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <m.div id="mobile-menu" ref={menu} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-card bg-midnight/80 p-4 md:hidden">
            <ul className="flex flex-col">
              {[{ to: '/', label: 'Home' }, ...NAV, { to: '/contact', label: 'Contact' }].map((n) => (
                <li key={n.to}><NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block min-h-[48px] rounded-lg px-4 py-3 font-display text-lg font-semibold ${isActive ? 'text-coral' : 'text-white'}`}>{n.label}</NavLink></li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
