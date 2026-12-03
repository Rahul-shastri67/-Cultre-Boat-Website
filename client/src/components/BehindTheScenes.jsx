import Img from './Img';
import ImageReveal from './ImageReveal';
import RevealText from './RevealText';
import { WaveEdge } from './Nautical';
import { IMAGES } from '../data/site';

export default function BehindTheScenes() {
  return (
    <section className="sec cv-auto relative bg-navy text-white">
      <WaveEdge position="top" className="text-ivory" />
      <div className="wrap">
        <RevealText className="t-1">Behind the frame</RevealText>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {IMAGES.bts.map((b, i) => (
            <ImageReveal key={b.src} delay={i * 0.1} className={`rounded-card ${i === 1 ? 'md:mt-12' : ''}`}>
              <Img src={b.src} alt={b.alt} ratio="3 / 4" sizes="(min-width:768px) 33vw, 100vw" className="w-full" />
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
