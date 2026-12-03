import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, ArrowRight, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import Reveal from './Reveal';
import { Wave, BrandIcon } from './Nautical';
import { SITE } from '../data/site';

const EXPLORE = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Studio' },
  { to: '/work', label: 'Work' },
  { to: '/social', label: 'Social' },
  { to: '/design', label: 'Design' },
  { to: '/#services', label: 'Services' },
  { to: '/pr-collaborations', label: 'Collaborations' },
  { to: '/contact', label: 'Contact' },
];
const CONNECT = [
  { Icon: Instagram, label: 'Instagram', href: SITE.social.instagram },
  { Icon: Linkedin, label: 'LinkedIn', href: SITE.social.linkedin },
  { Icon: Facebook, label: 'Facebook', href: SITE.social.facebook },
];
const head = 'font-display text-sm font-semibold uppercase tracking-[0.14em] text-white/60';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <Wave className="text-white/15" />

      {/* Desktop only: closing statement */}
      <Reveal className="wrap hidden items-end justify-between gap-12 border-b border-white/15 pb-14 pt-10 lg:flex" y={16}>
        <p className="accent max-w-[22ch] text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[1.08] text-white/95">Creative thinking. Meaningful connections. Lasting impressions.</p>
        <div className="group flex items-end gap-8 pb-2" aria-hidden="true">
          <BrandIcon name="anchor" size={44} animate color="bg-coral" />
          <BrandIcon name="bubbles" size={44} animate color="bg-coral" />
          <BrandIcon name="lighthouse" size={44} animate color="bg-coral" />
        </div>
      </Reveal>

      <Reveal className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20" y={16}>
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Cultre Boat, home" className="inline-block"><Logo variant="lockup" className="h-24 lg:h-28" eager={false} /></Link>
          <p className="accent mt-6 max-w-sm text-2xl text-white/85 lg:hidden">Creative thinking. Meaningful connections. Lasting impressions.</p>
          <p className="mt-6 hidden max-w-xs text-white/70 lg:block">An independent creative studio in New Delhi, for brands ready to make a mark.</p>
        </div>

        {/* Explore */}
        <nav aria-label="Footer" className="lg:col-span-3">
          <p className={head}>Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:gap-x-8">
            {EXPLORE.map((n) => (
              <li key={n.to}><Link to={n.to} className="link-u inline-block min-h-[40px] py-2 text-white/90 hover:text-coral">{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:order-4 lg:col-span-3">
          <p className={head}>Contact</p>
          <a href={`mailto:${SITE.email}`} className="link-u mt-4 inline-block break-all py-2 font-display text-lg font-semibold hover:text-coral">{SITE.email}</a>
          <p className="text-white/70">{SITE.location}</p>
          <Link to="/contact" className="btn btn-coral mt-6 hidden lg:inline-flex">Start a conversation <ArrowRight className="h-4 w-4" /></Link>
        </div>

        {/* Connect */}
        <div className="lg:order-3 lg:col-span-2">
          <p className={`${head} hidden lg:block`}>Connect</p>
          <ul className="flex gap-3 lg:mt-4 lg:flex-col lg:gap-0">
            {CONNECT.map(({ Icon, label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Cultre Boat on ${label} (opens in a new tab)`}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:border-coral hover:text-coral lg:inline-flex lg:h-auto lg:w-auto lg:justify-start lg:gap-3 lg:rounded-none lg:border-0 lg:py-2">
                  <Icon className="h-5 w-5" />
                  <span className="link-u sr-only lg:not-sr-only">{label}</span>
                  <ArrowUpRight className="hidden h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100 lg:block" />
                </a>
              </li>
            ))}
            <li className="hidden lg:block">
              <a href="https://www.cultreboat.com/social-scroll" target="_blank" rel="noopener noreferrer" className="link-u mt-2 inline-flex min-h-[40px] items-center gap-2 py-2 text-white/70 hover:text-coral">Social portfolio <ArrowUpRight className="h-4 w-4" /></a>
            </li>
          </ul>
        </div>
      </Reveal>

      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 pr-20 text-sm text-white/60 lg:pr-24">
        <span>© {new Date().getFullYear()} Cultre Boat. All rights reserved.</span>
        <BrandIcon name="anchor" size={22} color="bg-coral" className="lg:hidden" />
      </div>
    </footer>
  );
}
