import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Handshake, Mail, Megaphone, Newspaper, Smartphone, Camera } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import RevealText from '../components/RevealText';
import Img from '../components/Img';
import ImageReveal from '../components/ImageReveal';
import { BrandIcon, Wave, WaveEdge } from '../components/Nautical';
import { SITE } from '../data/site';

// What the studio can do WITH partners. No client, partner, press placement or result is claimed anywhere on this page.
const OPPORTUNITIES = [
  { n: '01', Icon: Handshake, title: 'Brand Partnerships', text: 'Two brands, one idea. We shape partnerships that feel natural to both audiences and give each side something worth talking about.', tags: ['Co-created concepts', 'Brand alignment', 'Partnership strategy'] },
  { n: '02', Icon: Megaphone, title: 'Creative Campaigns', text: 'One story, carried through design, content and social, so a campaign feels like a single idea rather than a set of posts.', tags: ['Concept', 'Art direction', 'Launch content'] },
  { n: '03', Icon: Smartphone, title: 'Social & Content', text: 'Content made with creators and for platforms, designed to be shared, saved and remembered, not just scrolled past.', tags: ['Creator content', 'Social formats', 'Content planning'] },
  { n: '04', Icon: Camera, title: 'Photography & Styling', text: 'Shoots where styling, set and light all work for the story, from fashion looks to the smallest product detail.', tags: ['Fashion', 'Product', 'Styling'] },
  { n: '05', Icon: Newspaper, title: 'PR & Cultural Collaborations', text: 'Moments that put a brand in conversation with press, creators and culture, planned with a clear reason for people to care.', tags: ['PR strategy', 'Press outreach', 'Cultural moments'] },
  { n: '06', Icon: Compass, title: 'Creative Direction', text: 'A point of view that holds everything together: the look, the voice and the thinking behind a launch or a long-term brand.', tags: ['Visual direction', 'Tone of voice', 'Brand thinking'] },
];

const STEPS = [
  { t: 'Say hello', d: 'Tell us who you are and the idea you have in mind. A line or two is enough to begin.' },
  { t: 'Shape the idea', d: 'We come back with a direction: what it could look like, who it is for and what it needs.' },
  { t: 'Make it real', d: 'We plan, create and launch together, with design, content and PR moving as one.' },
];

const OPEN_TO = ['Fashion', 'Lifestyle', 'Beauty', 'Luxury', 'Accessories', 'Consumer brands', 'Creators'];

// The studio's own work, from its official Design page. Shown as a glimpse of craft, not as partner or client work.
const MOSAIC = [
  { src: '/media/mailer-1.webp', alt: 'Mailer design by Cultre Boat', span: 'col-span-6 md:col-span-4', ratio: '3 / 4' },
  { src: '/media/fashion-photography.webp', alt: 'Fashion photography by Cultre Boat', span: 'col-span-6 md:col-span-5', ratio: '4 / 5' },
  { src: '/media/print-1.webp', alt: 'Print design by Cultre Boat', span: 'col-span-6 md:col-span-3', ratio: '3 / 4' },
  { src: '/media/visual-vocabulary-1.webp', alt: 'Visual vocabulary design by Cultre Boat', span: 'col-span-6 md:col-span-3', ratio: '4 / 3' },
  { src: '/media/product-photography.webp', alt: 'Product photography by Cultre Boat', span: 'col-span-12 md:col-span-5', ratio: '16 / 10' },
  { src: '/media/mailer-4.webp', alt: 'Mailer design by Cultre Boat', span: 'col-span-12 md:col-span-4', ratio: '16 / 10' },
];

export default function PRCollaborations() {
  return (
    <>
      <Seo title="PR & Collaborations" path="/pr-collaborations" description="Brand partnerships, creative campaigns, content, photography, PR and creative direction: how Cultre Boat collaborates." />
      <PageHero kicker="PR & Collaborations" title="Better stories, made together." intro="For brands ready to make a mark. Here’s how we like to build with others." />

      <section className="sec bg-ivory">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <RevealText className="t-1 text-navy">A collaboration is a story with more than one author.</RevealText>
          <Reveal delay={0.1}>
            <p className="lede text-navy/80">We work with brands and creative partners whose ideas deserve a sharper story. From first concept to launch, strategy, design, content and PR sit at the same table.</p>
            <div className="mt-5 flex items-center gap-4"><BrandIcon name="lighthouse" size={40} animate /><span className="accent text-2xl text-coral-deep">Every story needs a guiding light.</span></div>
          </Reveal>
        </div>
      </section>

      <section className="sec relative overflow-hidden bg-navy text-white">
        <WaveEdge position="top" className="text-ivory" />
        <div className="wrap relative pt-4">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <RevealText as="h2" className="t-1 max-w-[16ch]">Where we can collaborate</RevealText>
            <Reveal><p className="lede max-w-[40ch] text-white/80">Six ways to work with us. Each one starts from the same place: the story.</p></Reveal>
          </div>
          <ul id="opps" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OPPORTUNITIES.map((o, i) => (
              <Reveal as="li" key={o.n} delay={(i % 3) * 0.08}>
                <Link to="/contact?type=collaboration" aria-label={`${o.title}: start a collaboration`}
                  className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-card border border-white/15 bg-midnight/60 p-7 transition-colors duration-500 hover:border-coral/70 hover:bg-midnight md:p-8">
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-coral transition-transform duration-700 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-coral transition-colors duration-500 group-hover:border-coral group-hover:bg-coral group-hover:text-midnight"><o.Icon className="h-5 w-5" /></span>
                    <span className="font-display text-sm font-semibold tracking-widest text-coral-soft">{o.n}</span>
                  </div>
                  <div className="mt-10">
                    <h3 className="flex items-center gap-2 font-display text-2xl font-bold">{o.title}<ArrowUpRight aria-hidden="true" className="h-5 w-5 -translate-x-1 text-coral opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" /></h3>
                    <p className="mt-3 text-white/80">{o.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">{o.tags.map((t) => <li key={t} className="rounded-full border border-white/20 px-3.5 py-1 text-sm text-white/85">{t}</li>)}</ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec relative bg-ivory">
        <WaveEdge position="top" className="text-navy" />
        <div className="wrap pt-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <RevealText as="h2" className="t-2 max-w-[18ch] text-navy">A glimpse of the studio’s own work</RevealText>
            <Link to="/work" className="group inline-flex min-h-[44px] items-center gap-2 font-display font-semibold text-navy hover:text-coral-deep"><span className="link-u">See the full archive</span><ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Link>
          </div>
          <div id="glimpse" className="grid grid-cols-12 items-start gap-3 md:gap-4">
            {MOSAIC.map((im, i) => (
              <ImageReveal key={im.src} delay={(i % 3) * 0.08} className={`rounded-card ${im.span} ${i % 2 ? 'md:mt-10' : ''}`}>
                <Img src={im.src} alt={im.alt} ratio={im.ratio} sizes="(min-width:768px) 40vw, 50vw" className="w-full" />
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-ivory pt-0">
        <div className="wrap">
          <RevealText as="h2" className="t-1 text-navy">How a collaboration begins</RevealText>
          <ol id="begins" className="mt-14 grid gap-px overflow-hidden rounded-card bg-navy/15 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.08} className="bg-ivory p-8 md:p-10">
                <span aria-hidden="true" className="font-display text-6xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgba(30,53,83,0.35)]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">{s.t}</h3>
                <p className="mt-2 text-navy/80">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec relative overflow-hidden bg-midnight text-white">
        <WaveEdge position="top" className="text-ivory" />
        <Wave className="absolute bottom-0 left-0 animate-drift text-white/10" />
        <div className="wrap relative grid gap-12 pt-4 lg:grid-cols-2 lg:items-center">
          <div>
            <BrandIcon name="anchor" size={44} animate />
            <RevealText as="h2" className="t-1 mt-5">Have something in mind?</RevealText>
            <Reveal delay={0.1}><p className="lede mt-5 text-white/80">We’re open to working with brands and creative partners across the spaces we know best.</p></Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Spaces we work in">{OPEN_TO.map((t) => <li key={t} className="rounded-full border border-white/25 px-4 py-1.5 text-sm text-white/90">{t}</li>)}</ul>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="rounded-card border border-white/15 bg-navy/60 p-8 md:p-10">
            <p className="accent text-3xl text-white">Let’s build one together.</p>
            <p className="mt-3 text-white/80">Tell us about your brand and the idea. We read every message.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact?type=collaboration" className="btn btn-coral">Start a collaboration <ArrowRight className="h-4 w-4" /></Link>
              <a href={`mailto:${SITE.email}?subject=Collaboration`} className="btn btn-ghost text-white"><Mail className="h-4 w-4" />Email us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
