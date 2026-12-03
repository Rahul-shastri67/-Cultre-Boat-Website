import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Manifesto from '../components/Manifesto';
import SelectedWork from '../components/SelectedWork';
import Marquee from '../components/Marquee';
import Services from '../components/Services';
import Process from '../components/Process';
import BehindTheScenes from '../components/BehindTheScenes';
import FinalCTA from '../components/FinalCTA';
import StudioIntro from '../components/StudioIntro';
import StatementBand from '../components/StatementBand';
import Reel from '../components/Reel';
import Defer from '../components/Defer';
import { CLIENTS, SITE } from '../data/site';

const ORG = {
  '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, email: SITE.email,
  address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN' },
  sameAs: Object.values(SITE.social),
};

export default function Home() {
  return (
    <>
      <Seo path="/" jsonLd={ORG} />
      <Hero />
      <Manifesto />
      <Defer minHeight={820}><StudioIntro /></Defer>
      <Defer minHeight={1100}><SelectedWork /></Defer>
      <Defer minHeight={0}><Reel /></Defer>
      <Defer minHeight={140}><section className="bg-navy py-10" aria-label="Clients"><Marquee items={CLIENTS.map((c) => c.name)} /></section></Defer>
      <Defer id="services" minHeight={800}><Services /></Defer>
      <Defer minHeight={300}><StatementBand text="Make waves, not noise." /></Defer>
      <Defer minHeight={520}><Process /></Defer>
      <Defer minHeight={820}><BehindTheScenes /></Defer>
      <Defer minHeight={620}><FinalCTA /></Defer>
    </>
  );
}
