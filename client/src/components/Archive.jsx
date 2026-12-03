import Img from './Img';
import ImageReveal from './ImageReveal';
import RevealText from './RevealText';
import { ARCHIVE } from '../data/media';

/** "From the archive": every photo added through `npm run media:optimize`. Renders nothing until there is at least one. */
export default function Archive() {
  if (!ARCHIVE.length) return null;
  return (
    <section className="sec-sm bg-ivory pt-0">
      <div className="wrap">
        <p className="accent text-2xl text-coral-deep">Behind the work</p>
        <RevealText className="t-2 mt-1 text-navy">From the archive</RevealText>
        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {ARCHIVE.map((im, i) => (
            <li key={im.src} className="mb-4 break-inside-avoid">
              <ImageReveal delay={(i % 3) * 0.07} className="rounded-card">
                <Img src={im.src} alt={im.alt} ratio={`${im.w} / ${im.h}`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="w-full" />
              </ImageReveal>
              {im.caption && <p className="mt-2 text-sm text-navy/75">{im.caption}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
