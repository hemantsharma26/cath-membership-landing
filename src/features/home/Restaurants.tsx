import Image from 'next/image';
import type { CSSProperties } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { RESTAURANTS } from '@/content/restaurants';
import styles from './Restaurants.module.css';

export function Restaurants() {
  return (
    <section className={styles.restaurants} aria-labelledby="restaurants-title">
      <div className="container">
        <Reveal variant="mask">
          <h2 id="restaurants-title">Where members sit down</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <ul className={styles.names}>
            {RESTAURANTS.map(({ id, name, print, width, height }) => (
              <li key={id} style={{ '--print': print } as CSSProperties}>
                <Image src={`/restaurants/${id}.png`} alt={name} width={width} height={height} sizes="460px" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
