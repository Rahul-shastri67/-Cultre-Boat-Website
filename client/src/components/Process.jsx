import Reveal from './Reveal';
import RevealText from './RevealText';
import { BrandIcon } from './Nautical';
import { PROCESS } from '../data/site';

export default function Process() {
  return (
    <section className="sec cv-auto bg-ivory">
      <div className="wrap">
        <RevealText className="t-1 text-navy">From first spark to launch</RevealText>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-navy/25 md:left-0 md:top-[11px] md:h-px md:w-full" />
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative pl-10 md:pl-0 md:pt-10">
              <span className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full bg-coral text-white"><BrandIcon name="anchor" size={13} color="bg-midnight" /></span>
              <h3 className="font-display text-2xl font-bold text-navy">{s.title}</h3>
              <p className="mt-2 max-w-[34ch] text-navy/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
