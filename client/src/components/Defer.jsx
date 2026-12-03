import { useEffect, useRef, useState } from 'react';

/** Mounts its children only when the placeholder gets within `margin` of the viewport.
 *  Keeps the first render (and its JavaScript cost) small. The wrapper keeps `id` so #hash links still resolve. */
export default function Defer({ children, minHeight = 600, margin = '900px 0px', id }) {
  const ref = useRef(null);
  const [show, setShow] = useState(typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (show) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show, margin]);
  return <div ref={ref} id={id} style={show ? undefined : { minHeight }}>{show ? children : null}</div>;
}
