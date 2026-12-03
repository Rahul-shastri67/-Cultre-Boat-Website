import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import FilterBar from '../components/FilterBar';
import ProjectCard from '../components/ProjectCard';
import { Skeletons, ErrorState, EmptyState } from '../components/State';
import Archive from '../components/Archive';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';

const FILTERS = ['All', 'Social', 'Branding', 'Design', 'Photography', 'PR', 'Collaborations'];

export default function Work() {
  const [cat, setCat] = useState('All');
  const { data, loading, error, retry } = useApi(() => api.projects({ category: cat }), [cat]);
  const items = data?.items || [];
  return (
    <>
      <Seo title="Work" path="/work" description="Brand identity, creative direction, photography and print design by Cultre Boat, shaped brand by brand." />
      <PageHero kicker="A little more than good-looking." title="Work with a point of view." intro="Identity, direction, photography and print, shaped brand by brand." />
      <section className="sec-sm bg-ivory">
        <div className="wrap">
          <FilterBar options={FILTERS} value={cat} onChange={setCat} label="Filter projects by category" />
          <div className="mt-10" aria-live="polite">
            <h2 className="sr-only">Projects</h2>
            {loading && <Skeletons />}
            {error && <ErrorState error={error} onRetry={retry} />}
            {!loading && !error && !items.length && (
              <EmptyState title={`No ${cat} projects are published yet.`}>
                {cat === 'Social' && <>See the brands we have built on social in <Link className="text-coral-deep underline" to="/social">Social</Link>.</>}
                {(cat === 'PR' || cat === 'Collaborations') && <>Explore what we offer in <Link className="text-coral-deep underline" to="/pr-collaborations">PR &amp; Collaborations</Link>.</>}
                {!['Social', 'PR', 'Collaborations'].includes(cat) && 'Try another category.'}
              </EmptyState>
            )}
            {!loading && !error && !!items.length && (
              <m.ul layout className="grid grid-flow-dense gap-4 sm:grid-cols-2 lg:auto-rows-[clamp(300px,30vw,500px)] lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {items.map((p, i) => (
                    <m.li key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }} className={i % 5 === 0 ? 'lg:col-span-2' : ''}>
                      <ProjectCard project={p} className="aspect-[4/5] lg:aspect-auto" eager={i < 2} delay={(i % 3) * 0.07} />
                    </m.li>
                  ))}
                </AnimatePresence>
              </m.ul>
            )}
          </div>
        </div>
      </section>
      <Archive />
    </>
  );
}
