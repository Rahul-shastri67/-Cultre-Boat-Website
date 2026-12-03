import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import Img from './Img';
import ImageReveal from './ImageReveal';
import { BrandIcon, WaveEdge, Wave } from './Nautical';
import { IMAGES } from '../data/site';
import { useMedia } from '../hooks/useMedia';
import { ease, introDelay } from '../animations/variants';

const LINES = ['Every story', 'has a', 'current.'];
const fade = (reduce, delay) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.8, ease } });

export default function Hero() {
  const reduce = useReducedMotion();
  const wide = useMedia('(min-width: 1024px)');
  const d = introDelay(); // wait for the entrance curtain on the first visit of a session
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -50]);
  const y2 = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -110]);
  const y3 = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -25]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-midnight pb-24 pt-28 text-white md:pb-28 md:pt-32">
      <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="t-hero">
            <span className="sr-only">Every story has a current.</span>
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden whitespace-nowrap pb-[0.1em] [margin-bottom:-0.1em]" aria-hidden="true">
                <m.span className={`block ${i === 2 ? 'text-coral' : ''}`} initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: d + i * 0.12 }}>{l}</m.span>
              </span>
            ))}
          </h1>
          <m.p className="lede mt-8 max-w-[52ch] text-white/80" {...fade(reduce, d + 0.55)}>An independent creative studio in New Delhi, bringing brand strategy, thoughtful design and digital storytelling together for brands ready to make a mark.</m.p>
          <m.div className="mt-9 flex flex-wrap gap-3" {...fade(reduce, d + 0.7)}>
            <Link to="/work" className="btn btn-coral">See the work <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" className="btn btn-ghost text-white">Let’s talk</Link>
          </m.div>
        </div>

        {wide ? (
          <div className="relative mx-auto h-[560px] w-full max-w-md" aria-hidden="true">
            <m.div style={{ y: y1 }} className="absolute left-0 top-0 w-[58%]"><ImageReveal immediate delay={d + 0.25} className="rounded-card"><Img src={IMAGES.hero[0]} alt="" ratio="3 / 4" eager sizes="(min-width:1024px) 16vw, 45vw" className="w-full" /></ImageReveal></m.div>
            <m.div style={{ y: y2 }} className="absolute right-0 top-24 w-[50%]"><ImageReveal immediate delay={d + 0.4} className="rounded-card"><Img src={IMAGES.hero[1]} alt="" ratio="4 / 5" eager sizes="(min-width:1024px) 14vw, 45vw" className="w-full" /></ImageReveal></m.div>
            <m.div style={{ y: y3 }} className="absolute bottom-0 left-[18%] w-[46%]"><ImageReveal immediate delay={d + 0.55} className="rounded-card"><Img src={IMAGES.hero[2]} alt="" ratio="1 / 1" eager sizes="(min-width:1024px) 14vw, 45vw" className="w-full" /></ImageReveal></m.div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3" aria-hidden="true">
            <ImageReveal immediate delay={d + 0.3} className="rounded-card"><Img src={IMAGES.hero[0]} alt="" ratio="3 / 4" eager sizes="45vw" className="w-full" /></ImageReveal>
            <ImageReveal immediate delay={d + 0.45} className="mt-8 rounded-card"><Img src={IMAGES.hero[1]} alt="" ratio="3 / 4" eager sizes="45vw" className="w-full" /></ImageReveal>
          </div>
        )}
      </div>

      <m.a href="#manifesto" aria-label="Scroll to the next section" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm text-white/70 hover:text-white md:flex" {...fade(reduce, d + 1)}>
        <span>Scroll</span><ArrowDown className="h-4 w-4 animate-bounce" />
      </m.a>
      <BrandIcon name="bubbles" size={46} animate className="absolute bottom-[18%] right-[5vw] hidden opacity-70 xl:inline-block" />
      <Wave className="absolute bottom-[clamp(24px,4.4vw,64px)] left-0 animate-drift text-white/15" />
      <WaveEdge position="bottom" className="text-ivory" />
    </section>
  );
}
