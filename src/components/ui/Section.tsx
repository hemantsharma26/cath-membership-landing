import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  tone?: 'paper' | 'sand' | 'dark';
  className?: string;
  children: ReactNode;
}

export function Section({ id, tone = 'paper', className, children }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, styles[tone], className)} aria-labelledby={`${id}-title`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  onDark,
  className,
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return <p className={cx(styles.label, onDark && styles.onDark, className)}>{children}</p>;
}

interface SectionHeadingProps {
  /** Matches the parent section id, so the section is labelled by this heading. */
  sectionId: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
}

export function SectionHeading({ sectionId, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className={styles.head}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Reveal variant="mask">
          <h2 id={`${sectionId}-title`}>{title}</h2>
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <p className={styles.intro}>{intro}</p>
      </Reveal>
    </div>
  );
}
