import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Img from './Img';
import ImageReveal from './ImageReveal';
import Reveal from './Reveal';
import RevealText from './RevealText';
import { BrandIcon } from './Nautical';
import { IMAGES } from '../data/site';

export default function StudioIntro() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 50, reduce ? 0 : -50]);
  const yB = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -30, reduce ? 0 : 60]);
  return (
    <section ref={ref} className="sec relative bg-ivory pt-0">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:pr-10">
          <Reveal><p className="accent text-2xl text-coral-deep">Our studio</p></Reveal>
          <RevealText as="h2" className="t-1 mt-3 text-navy">Ideas with a point of view. Stories with a soul.</RevealText>
          <Reveal delay={0.1}>
            <p className="lede mt-6 text-navy/80">We bring brand strategy, thoughtful design and digital storytelling to one table. We work closely with people who care about what they create, turning ideas into identities and moments into meaningful digital experiences.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-9 flex gap-12">
              <div><dt className="text-sm text-navy/75">Years in the making</dt><dd className="t-1 text-coral-deep">10+</dd></div>
              <div><dt className="text-sm text-navy/75">Brands served</dt><dd className="t-1 text-coral-deep">50+</dd></div>
            </dl>
            <Link to="/about" className="group mt-9 inline-flex min-h-[44px] items-center gap-2 font-display font-semibold text-navy hover:text-coral-deep">
              <span className="link-u">Meet the studio</span><ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <m.div style={{ y: yA }} className="col-span-7"><ImageReveal className="rounded-card"><Img src={IMAGES.bts[0].src} alt={IMAGES.bts[0].alt} ratio="3 / 4" sizes="(min-width:1024px) 28vw, 60vw" className="w-full" /></ImageReveal></m.div>
            <m.div style={{ y: yB }} className="col-span-5 mt-16"><ImageReveal delay={0.12} className="rounded-card"><Img src={IMAGES.bts[2].src} alt={IMAGES.bts[2].alt} ratio="3 / 5" sizes="(min-width:1024px) 20vw, 40vw" className="w-full" /></ImageReveal></m.div>
          </div>
          <BrandIcon name="bubbles" size={52} animate color="bg-coral" className="absolute -bottom-6 left-[38%] hidden opacity-80 md:inline-block" />
        </div>
      </div>
    </section>
  );
}
