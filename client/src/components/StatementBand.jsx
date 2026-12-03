import RevealText from './RevealText';
import { BrandIcon } from './Nautical';

/** A single, large editorial line. Used sparingly to break up long pages. */
export default function StatementBand({ text, className = 'bg-ivory text-navy' }) {
  return (
    <section className={`sec-sm relative overflow-hidden ${className}`}>
      <div className="wrap flex items-center justify-center gap-6 text-center">
        <RevealText as="p" className="accent max-w-[18ch] text-[clamp(2.4rem,7.5vw,6.5rem)] leading-[1.02] md:max-w-none">{text}</RevealText>
        <BrandIcon name="bubbles" size={48} animate color="bg-coral" className="hidden md:inline-block" />
      </div>
    </section>
  );
}
