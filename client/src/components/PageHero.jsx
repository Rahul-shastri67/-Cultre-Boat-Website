import { m, useReducedMotion } from 'framer-motion';
import RevealText from './RevealText';
import { Wave } from './Nautical';
import { ease, introDelay } from '../animations/variants';

export default function PageHero({ title, intro, kicker }) {
  const reduce = useReducedMotion();
  const d = introDelay();
  const fade = (delay) => (reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7, ease } });
  return (
    <section className="relative overflow-hidden bg-midnight pb-24 pt-36 text-white md:pb-32 md:pt-48">
      <div className="wrap relative z-10">
        {kicker && <m.p className="accent mb-4 text-2xl text-coral" {...fade(d)}>{kicker}</m.p>}
        <RevealText as="h1" className="t-1 max-w-[20ch]" immediate delay={d + 0.05}>{title}</RevealText>
        {intro && <m.p className="lede mt-6 text-white/80" {...fade(d + 0.35)}>{intro}</m.p>}
      </div>
      <Wave className="absolute bottom-0 left-0 animate-drift text-white/15" />
    </section>
  );
}
