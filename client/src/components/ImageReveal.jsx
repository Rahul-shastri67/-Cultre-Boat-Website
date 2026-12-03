import { m, useReducedMotion } from 'framer-motion';
import { ease, VIEWPORT } from '../animations/variants';

const wrap = { hidden: { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 }, show: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transition: { duration: 1, ease } } };
const inner = { hidden: { scale: 1.14 }, show: { scale: 1, transition: { duration: 1.5, ease } } };

/** Mask + settle reveal for images. `immediate` animates on mount (above the fold); otherwise on scroll. */
export default function ImageReveal({ children, className = '', delay = 0, immediate = false }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={`overflow-hidden ${className}`}>{children}</div>;
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT };
  return (
    <m.div className={`overflow-hidden ${className}`} variants={wrap} initial="hidden" {...trigger} transition={{ delay }}>
      <m.div className="h-full w-full" variants={inner} transition={{ delay }}>{children}</m.div>
    </m.div>
  );
}
