'use client';

import { useEffect } from 'react';

/**
 * A ripple from the exact point a button is pressed. One delegated listener serves every element
 * marked `data-ripple`, so the buttons themselves can stay server components.
 */
export function ButtonRipple() {
  useEffect(() => {
    const onPress = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>('[data-ripple]');
      if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const box = target.getBoundingClientRect();
      const size = Math.hypot(box.width, box.height) * 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - box.left - size / 2}px`;
      ripple.style.top = `${event.clientY - box.top - size / 2}px`;
      ripple.addEventListener('animationend', () => ripple.remove());
      target.append(ripple);
    };

    document.addEventListener('pointerdown', onPress);
    return () => document.removeEventListener('pointerdown', onPress);
  }, []);

  return null;
}
