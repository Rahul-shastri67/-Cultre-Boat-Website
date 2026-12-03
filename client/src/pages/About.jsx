import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import RevealText from '../components/RevealText';
import Img from '../components/Img';
import ImageReveal from '../components/ImageReveal';
import { BrandIcon, WaveEdge } from '../components/Nautical';
import { PROCESS, IMAGES } from '../data/site';

const PEOPLE = ['Marketers', 'Copywriters', 'Thinkers', 'Social media enthusiasts', 'Visual designers', 'Communicators'];

// TEAM: add verified profiles here when available, e.g. { name, role, photo, alt }.
// The section stays hidden while this list is empty.
const TEAM = [];

export default function About() {
  return (
    <>
      <Seo title="About" path="/about" description="Cultre Boat is an independent creative studio of marketers, copywriters, thinkers, social media enthusiasts and visual designers." />
      <PageHero kicker="Who we are" title="Built on ideas. Driven by stories." />

      <section className="sec bg-ivory">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="lede text-navy">We’re an independent creative studio bringing together brand strategy, thoughtful design and digital storytelling.</p>
            <p className="lede mt-6 text-navy/80">We keep close to the people behind every brand, because the best work comes from real conversation. That’s how ideas become identities, and moments become experiences worth sharing.</p>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Who works here">
              {PEOPLE.map((p) => <li key={p} className="rounded-full border border-navy/25 px-5 py-2 font-display text-sm font-semibold text-navy">{p}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-8 border-t border-navy/20 pt-8">
              <div><dt className="text-navy/75">Years in the making</dt><dd className="t-1 text-coral-deep">10+</dd></div>
              <div><dt className="text-navy/75">Brands served</dt><dd className="t-1 text-coral-deep">50+</dd></div>
            </dl>
            <div className="mt-10 flex items-end gap-6"><BrandIcon name="anchor" size={40} animate /><BrandIcon name="bubbles" size={40} animate /><BrandIcon name="lighthouse" size={40} animate /></div>
          </Reveal>
        </div>
      </section>

      <section className="sec relative bg-navy text-white">
        <WaveEdge position="top" className="text-ivory" />
        <div className="wrap">
          <RevealText className="t-1">How we work</RevealText>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card bg-white/15 md:grid-cols-2">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 0.08} className="bg-navy p-8 md:p-10">
                <span className="font-display text-sm text-coral-soft">Step {i + 1}</span><h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3><p className="mt-2 text-white/80">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec bg-ivory">
        <div className="wrap"><RevealText className="t-2 text-navy">In the studio</RevealText>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{IMAGES.bts.map((b, i) => <ImageReveal key={b.src} delay={i * 0.1} className="rounded-card"><Img src={b.src} alt={b.alt} ratio="3 / 4" sizes="(min-width:768px) 33vw, 100vw" className="w-full" /></ImageReveal>)}</div></div>
      </section>

      {TEAM.length > 0 && (
        <section className="bg-ivory pb-20"><div className="wrap"><h2 className="t-2 text-navy">Team</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{TEAM.map((m) => <li key={m.name}><Img src={m.photo} alt={m.alt || m.name} ratio="3 / 4" className="w-full rounded-card" /><p className="mt-3 font-display font-bold">{m.name}</p><p className="text-navy/75">{m.role}</p></li>)}</ul></div></section>
      )}
      <section className="sec-sm bg-midnight text-center text-white"><Link to="/contact" className="btn btn-coral">Start a conversation <ArrowRight className="h-4 w-4" /></Link></section>
    </>
  );
}
