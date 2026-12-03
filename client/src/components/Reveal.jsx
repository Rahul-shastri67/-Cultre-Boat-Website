import { m, useReducedMotion } from 'framer-motion';
import { ease, VIEWPORT } from '../animations/variants';

/** Scroll-triggered fade/rise. Plays once. Renders plain content when reduced m is on. */
export default function Reveal({ children, delay = 0, y = 24, as = 'div', className = '' }) {
  const reduce = useReducedMotion();
  const Tag = m[as] || m.div;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </Tag>
  );
}
