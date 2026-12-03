import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import RevealText from './RevealText';
import Reveal from './Reveal';
import { BrandIcon, WaveEdge } from './Nautical';

export default function FinalCTA() {
  return (
    <section className="sec relative overflow-hidden bg-midnight text-white">
      <WaveEdge position="top" className="text-navy" />
      <div className="wrap relative text-center">
        <Reveal><BrandIcon name="lighthouse" size={56} animate className="mx-auto mb-6" /></Reveal>
        <RevealText as="h2" className="t-1 mx-auto max-w-[14ch]">Let’s make something memorable.</RevealText>
        <Reveal delay={0.2}><p className="lede mx-auto mt-5 text-white/80">Tell us about your brand. We’d love to hear the story.</p></Reveal>
        <Reveal delay={0.3}><Link to="/contact" className="btn btn-coral mt-9">Start a conversation <ArrowRight className="h-4 w-4" /></Link></Reveal>
      </div>
    </section>
  );
}
