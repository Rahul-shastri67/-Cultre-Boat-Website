import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const TEXT = 'Everybody loves a good story. We love bringing them to life.';
const WORDS = TEXT.split(' ');

function Word({ word, i, progress, reduce }) { // eslint-disable-line
  const start = i / WORDS.length;
  const opacity = useTransform(progress, [start, start + 1 / WORDS.length], [0.58, 1]);
  return <span aria-hidden="true">{i > 0 && ' '}<m.span style={reduce ? undefined : { opacity }} className="inline-block">{word}</m.span></span>;
}

export default function Manifesto() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
  return (
    <section id="manifesto" ref={ref} className="sec relative bg-ivory">
      <div className="wrap">
        <p className="accent mb-5 text-2xl text-coral-deep">Who we are</p>
        <p className="t-1 max-w-[20ch] text-navy">
          <span className="sr-only">{TEXT}</span>
          {WORDS.map((w, i) => <Word key={i} word={w} i={i} progress={scrollYProgress} reduce={reduce} />)}
        </p>
      </div>
    </section>
  );
}
