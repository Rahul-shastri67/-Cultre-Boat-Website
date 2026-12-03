import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Img from './Img';

// Only one video plays at a time, and only while it is mostly on screen.
let active = null;

/** Muted, looping, inline video with a poster. `preload="none"`: nothing but the poster is fetched until it scrolls
 *  into view. Honours reduced motion and Save-Data (poster only, with a Play button). Falls back to the poster if the
 *  video cannot load. */
export default function VideoBlock({ video, label, className = '', ratio }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mayAutoplay] = useState(() =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const pause = () => { el.pause(); setPlaying(false); };
    if (!mayAutoplay) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio >= 0.5) {
        if (active && active !== el) active.pause();
        active = el;
        el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else if (!e.isIntersecting) { pause(); if (active === el) active = null; }
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => { io.disconnect(); el.pause(); if (active === el) active = null; };
  }, [mayAutoplay]);

  const toggle = () => {
    const el = ref.current; if (!el) return;
    if (el.paused) { if (active && active !== el) active.pause(); active = el; el.play().then(() => setPlaying(true)).catch(() => {}); }
    else { el.pause(); setPlaying(false); }
  };

  if (failed) return <Img src={video.poster} alt={label} ratio={ratio || `${video.w} / ${video.h}`} className={`w-full ${className}`} />;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio || `${video.w} / ${video.h}` }}>
      <video ref={ref} className="h-full w-full object-cover" muted loop playsInline preload="none" poster={video.poster}
        aria-label={label}>
        {/* Errors fire on <source>, not <video>. The last source failing means every source failed -> poster fallback. */}
        <source src={video.src} type="video/mp4" onError={video.webm ? undefined : () => setFailed(true)} />
        {video.webm && <source src={video.webm} type="video/webm" onError={() => setFailed(true)} />}
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}
        className="glass absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-midnight/60 text-white hover:text-coral">
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </div>
  );
}
