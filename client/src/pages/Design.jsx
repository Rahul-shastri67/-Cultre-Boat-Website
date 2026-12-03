import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import ImageReveal from '../components/ImageReveal';
import RevealText from '../components/RevealText';
import { IMAGES } from '../data/site';

function Block({ title, note, images, cols = 'sm:grid-cols-2', ratio = '4 / 5', tone = 'bg-ivory text-navy' }) {
  return (
    <section className={`${tone} sec-sm`}>
      <div className="wrap">
        <div className="mb-10 max-w-2xl"><RevealText className="t-2">{title}</RevealText>{note && <p className="accent mt-3 text-2xl opacity-70">{note}</p>}</div>
        <div className={`grid gap-4 ${cols}`}>
          {images.map((im, i) => <ImageReveal key={im.src} delay={(i % 3) * 0.07} className="rounded-card"><Img src={im.src} alt={im.alt} ratio={ratio} className="w-full" /></ImageReveal>)}
        </div>
      </div>
    </section>
  );
}

export default function Design() {
  return (
    <>
      <Seo title="Design" path="/design" description="Brand identity, creative direction, visual vocabulary, print and digital design by Cultre Boat." />
      <PageHero kicker="Decoding branding" title="Design that earns its place." intro="Identity, visual vocabulary, print and digital design, all drawn from one considered system." />
      <Block title="Brand identity design" note="Tone of voice" images={IMAGES.identity} cols="sm:grid-cols-2 lg:grid-cols-3" />
      <Block title="Creative direction and strategy" note="Brand positioning" images={IMAGES.direction} tone="bg-navy text-white" />
      <Block title="Visual vocabulary" note="Exhibition guidelines" images={IMAGES.visual} ratio="4 / 3" />
      <Block title="Print and digital design" note="Collaterals" images={IMAGES.print} tone="bg-midnight text-white" />
      <Block title="Mailers" note="Gallery" images={IMAGES.mailers} cols="sm:grid-cols-2 lg:grid-cols-4" ratio="3 / 4" />
      <section className="sec-sm bg-ivory text-center">
        <Link to="/work" className="btn btn-coral">See the full archive</Link>
      </section>
    </>
  );
}
