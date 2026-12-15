'use client';

import 'lenis/dist/lenis.css';
import { ReactLenis } from 'lenis/react';
import { useSyncExternalStore } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/**
 * Eases wheel scrolling and in-page links. Touch screens keep native scrolling,
 * and visitors who ask for reduced motion get the browser default.
 */
export function SmoothScroll() {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );

  if (reducedMotion) return null;
  return <ReactLenis root options={{ lerp: 0.11, anchors: true, stopInertiaOnNavigate: true }} />;
}
