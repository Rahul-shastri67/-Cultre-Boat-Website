import Reveal from './Reveal';
import RevealText from './RevealText';
import VideoBlock from './VideoBlock';
import { WaveEdge } from './Nautical';
import { VIDEOS } from '../data/media';

/** Renders nothing until at least one video has been added with `npm run media:optimize`. */
export default function Reel() {
  if (!VIDEOS.length) return null;
  const [lead, ...rest] = VIDEOS.slice(0, 3);
  return (
    <section className="sec relative bg-midnight text-white">
      <WaveEdge position="top" className="text-ivory" />
      <div className="wrap pt-6">
        <RevealText as="h2" className="t-1">In motion</RevealText>
        <Reveal delay={0.1} className="mt-10"><VideoBlock video={lead} label="Cultre Boat studio reel" className="rounded-card" /></Reveal>
        {!!rest.length && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {rest.map((v, i) => <Reveal key={v.src} delay={i * 0.08}><VideoBlock video={v} label={`Cultre Boat video ${i + 2}`} className="rounded-card" /></Reveal>)}
          </div>
        )}
      </div>
    </section>
  );
}
