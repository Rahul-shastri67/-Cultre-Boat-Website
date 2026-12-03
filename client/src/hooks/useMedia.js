import { useSyncExternalStore } from 'react';

/** Subscribes to a CSS media query. Lets us skip rendering (and downloading) desktop-only images on phones. */
export function useMedia(query) {
  return useSyncExternalStore(
    (cb) => { const mq = window.matchMedia(query); mq.addEventListener('change', cb); return () => mq.removeEventListener('change', cb); },
    () => window.matchMedia(query).matches,
    () => false
  );
}
