import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import RevealText from './RevealText';
import { Skeletons, ErrorState, EmptyState } from './State';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';

// Bento placement on md+: a fixed row height keeps every card in a row the same height.
const PLACE = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4'];

export default function SelectedWork() {
  const { data, loading, error, retry } = useApi(() => api.projects({ featured: 'true' }), []);
  const items = (data?.items || []).slice(0, 6);
  return (
    <section className="cv-auto bg-ivory pb-[var(--sec)]">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div><p className="accent text-2xl text-coral-deep">Selected work</p><RevealText className="t-1 mt-1 text-navy">Stories we’ve shaped</RevealText></div>
          <Reveal><Link to="/work" className="group inline-flex min-h-[44px] items-center gap-2 font-display font-semibold text-navy hover:text-coral-deep"><span className="link-u">View all work</span><ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Link></Reveal>
        </div>
        {loading && <Skeletons n={4} />}
        {error && <ErrorState error={error} onRetry={retry} />}
        {!loading && !error && !items.length && <EmptyState title="Projects are on their way." />}
        {!!items.length && (
          <div className="grid gap-4 md:auto-rows-[clamp(200px,17vw,320px)] md:grid-cols-12">
            {items.map((p, i) => (
              <div key={p.slug} className={PLACE[i] || 'md:col-span-4'}>
                <ProjectCard project={p} delay={(i % 3) * 0.08} className="aspect-[4/5] md:aspect-auto" sizes={i < 2 ? "(min-width:768px) 55vw, 100vw" : "(min-width:768px) 33vw, 100vw"} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
