'use client';

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Reveal.module.css';

type Variant = 'fade' | 'rise' | 'mask';

interface RevealProps {
  variant?: Variant;
  /** Seconds to wait once the block scrolls into view. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Brings a block in the first time it scrolls into view. Content is visible by default, so nothing
 * is hidden before hydration, without JavaScript, or when the block is already on screen at load.
 */
export function Reveal({ variant = 'fade', delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    element.dataset.state = 'hidden';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.state = 'shown';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ '--reveal-delay': `${delay}s` } as CSSProperties) : undefined;

  return (
    <div ref={ref} className={cx(styles.reveal, styles[variant], className)} style={style}>
      {variant === 'mask' ? <div className={styles.inner}>{children}</div> : children}
    </div>
  );
}
