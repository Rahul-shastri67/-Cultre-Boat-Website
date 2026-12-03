import { useMemo, useState } from 'react';
import { Instagram } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import FilterBar from '../components/FilterBar';
import Reveal from '../components/Reveal';
import { CLIENTS, SOCIAL_CATEGORIES, SITE } from '../data/site';

export default function Social() {
  const [cat, setCat] = useState('All');
  // Only offer a filter when at least one client has been assigned to it.
  const cats = useMemo(() => ['All', ...SOCIAL_CATEGORIES.filter((c) => CLIENTS.some((cl) => cl.categories.includes(c)))], []);
  const list = cat === 'All' ? CLIENTS : CLIENTS.filter((c) => c.categories.includes(cat));
  return (
    <>
      <Seo title="Social" path="/social" description="Brands Cultre Boat has built on social media: fashion, accessories, lifestyle, beauty, food, decor and creators." />
      <PageHero kicker="Social" title="The brands behind the feeds." intro="Fashion, accessories, lifestyle, beauty, food, decor and creators: the names we’ve worked with on social." />
      <section className="sec-sm bg-ivory">
        <div className="wrap">
          {cats.length > 1 && <div className="mb-12"><FilterBar options={cats} value={cat} onChange={setCat} label="Filter clients by category" /></div>}
          <Reveal as="ul" className="columns-1 gap-10 sm:columns-2 lg:columns-3" key={cat}>
            {list.map((c) => (
              <li key={c.name} className="break-inside-avoid border-b border-navy/15 py-4 font-display text-xl font-bold text-navy transition-colors hover:text-coral-deep md:text-2xl">
                {c.name}
              </li>
            ))}
          </Reveal>
          <div className="mt-16 flex flex-wrap gap-3">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-coral"><Instagram className="h-4 w-4" />See us on Instagram</a>
            <a href="https://www.cultreboat.com/social-scroll" target="_blank" rel="noopener noreferrer" className="btn border border-navy text-navy hover:bg-navy hover:text-white">Open the social portfolio</a>
          </div>
        </div>
      </section>
    </>
  );
}
