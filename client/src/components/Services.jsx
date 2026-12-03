import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Skeletons, ErrorState } from './State';
import RevealText from './RevealText';
import Reveal from './Reveal';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import { WaveEdge } from './Nautical';

export default function Services() {
  const { data, loading, error, retry } = useApi(() => api.services(), []);
  const [open, setOpen] = useState(0);
  const items = data?.items || [];
  return (
    <section className="sec relative bg-midnight text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <RevealText className="t-1">What we make</RevealText>
          <Reveal delay={0.15}><p className="lede mt-6 text-white/75">Seven disciplines. One connected story.</p></Reveal>
        </div>
        <div>
          {loading && <Skeletons n={4} className="h-16" />}
          {error && <ErrorState error={error} onRetry={retry} />}
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {items.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.key}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`svc-${s.key}`} onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left font-display text-xl font-bold md:text-3xl">
                      <span className={isOpen ? 'text-coral' : ''}>{s.title}</span>
                      <Plus className={`h-6 w-6 shrink-0 text-coral transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div id={`svc-${s.key}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                        <p className="max-w-[55ch] pb-3 text-white/75">{s.summary}</p>
                        <ul className="flex flex-wrap gap-2 pb-6">
                          {s.points.map((p) => <li key={p} className="rounded-full border border-white/25 px-4 py-1.5 text-sm text-white/80">{p}</li>)}
                        </ul>
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <WaveEdge position="bottom" className="text-ivory" />
    </section>
  );
}
