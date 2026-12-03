import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Img from '../components/Img';
import ImageReveal from '../components/ImageReveal';
import RevealText from '../components/RevealText';
import ProjectCard from '../components/ProjectCard';
import { ErrorState } from '../components/State';
import { Wave } from '../components/Nautical';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data, loading, error, retry } = useApi(() => api.project(slug), [slug]);

  if (error?.status === 404) {
    return (
      <section className="grid min-h-[70vh] place-items-center bg-midnight px-6 pt-28 text-center text-white">
        <div><h1 className="t-1">Project not found</h1><Link to="/work" className="btn btn-coral mt-8">Back to work</Link></div>
      </section>
    );
  }
  if (error) return <section className="bg-midnight px-6 pb-20 pt-40"><div className="wrap"><ErrorState error={error} onRetry={retry} /></div></section>;
  if (loading || !data) return <section className="min-h-screen bg-midnight pt-40" aria-busy="true"><div className="wrap"><div className="skeleton h-24 max-w-xl rounded-lg" /></div></section>;

  const { project: p, related, next, prev } = data;
  const meta = [['Client', p.client], ['Category', p.categories.join(', ')], ['Discipline', p.discipline]].filter(([, v]) => v);
  return (
    <>
      <Seo title={p.title} path={`/work/${p.slug}`} description={p.summary} image={p.cover} />
      <section className="relative overflow-hidden bg-midnight pb-16 pt-36 text-white md:pt-48">
        <div className="wrap relative z-10">
          <Link to="/work" className="inline-flex min-h-[44px] items-center gap-2 text-white/70 hover:text-coral"><ArrowLeft className="h-4 w-4" />All work</Link>
          <RevealText as="h1" className="t-1 mt-4" immediate delay={0.05}>{p.title}</RevealText>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {meta.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="mt-1 font-display font-semibold">{v}</dd></div>)}
          </dl>
        </div>
        <Wave className="absolute bottom-0 left-0 text-white/15" />
      </section>

      <section className="sec-sm bg-ivory">
        <div className="wrap">
          <ImageReveal immediate className="rounded-card"><Img src={p.cover} alt={p.coverAlt || p.title} eager className="max-h-[80vh] w-full" ratio="16 / 10" /></ImageReveal>
          <div className="mt-14 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div><RevealText className="t-2 text-navy">Overview</RevealText><p className="lede mt-4 text-navy/80">{p.overview || p.summary}</p></div>
            {!!p.deliverables?.length && (
              <div><h2 className="font-display text-lg font-bold text-navy">Deliverables</h2>
                <ul className="mt-4 divide-y divide-navy/15 border-y border-navy/15">{p.deliverables.map((d) => <li key={d} className="py-3">{d}</li>)}</ul></div>
            )}
          </div>
          {p.gallery?.length > 1 && (
            <div className="mt-16 grid gap-4 sm:grid-cols-2">
              {p.gallery.map((g, i) => { const wide = i === 0 && p.gallery.length % 2; return (
                <ImageReveal key={g.src} delay={(i % 2) * 0.08} className={`rounded-card ${wide ? 'sm:col-span-2' : ''}`}><Img src={g.src} alt={g.alt || p.title} className="w-full" ratio={wide ? '16 / 9' : '4 / 5'} /></ImageReveal>); })}
            </div>
          )}
        </div>
      </section>

      {!!related.length && (
        <section className="bg-ivory pb-20">
          <div className="wrap"><h2 className="t-2 text-navy">Related projects</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProjectCard key={r.slug} project={r} />)}</div></div>
        </section>
      )}

      <section className="sec-sm bg-navy text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-6 font-display font-semibold">
            {prev && <Link to={`/work/${prev.slug}`} className="inline-flex min-h-[44px] items-center gap-2 hover:text-coral"><ArrowLeft className="h-4 w-4" />{prev.title}</Link>}
            {next && <Link to={`/work/${next.slug}`} className="inline-flex min-h-[44px] items-center gap-2 hover:text-coral">{next.title}<ArrowRight className="h-4 w-4" /></Link>}
          </div>
          <Link to="/contact" className="btn btn-coral">Talk to the studio</Link>
        </div>
      </section>
    </>
  );
}
