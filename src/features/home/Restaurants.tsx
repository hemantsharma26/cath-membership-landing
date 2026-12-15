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
            {RESTAURANTS.map(({ name, lettering }) => (
              <li key={name} className={styles[lettering]}>
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
