export const ease = [0.22, 1, 0.36, 1];

/** Seconds to wait before the first on-screen animations, so they play AFTER the entrance curtain.
 *  Read live (not cached): the curtain flag is cleared ~1.7s after the first visit of a session. */
export const introDelay = () => (typeof document !== 'undefined' && document.documentElement.hasAttribute('data-intro') ? 0.9 : 0.05);

export const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' };
