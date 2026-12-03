import { m, useReducedMotion } from 'framer-motion';
import { ease, VIEWPORT } from '../animations/variants';

const parent = (delay) => ({ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } });
const word = { hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.85, ease } } };

/** Word-by-word masked heading reveal. Screen readers get the plain text via aria-label. */
export default function RevealText({ as: Tag = 'h2', children, className = '', delay = 0, immediate = false }) {
  const reduce = useReducedMotion();
  const text = String(children);
  if (reduce) return <Tag className={className}>{text}</Tag>;
  const M = m[Tag] || m.h2;
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT };
  return (
    <M className={className} variants={parent(delay)} initial="hidden" {...trigger}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && ' '}
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom [margin-bottom:-0.14em]"><m.span className="inline-block" variants={word}>{w}</m.span></span>
        </span>
      ))}
    </M>
  );
}
