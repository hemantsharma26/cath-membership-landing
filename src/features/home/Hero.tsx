import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Section';
import { site } from '@/config/site';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.copy}>
        <Eyebrow onDark className={styles.enter}>
          Since {site.since} · {site.property}
        </Eyebrow>
        <h1>
          <span className={styles.line}>
            <span>A table that</span>
          </span>
          <span className={styles.line}>
            <span>
              remembers <em>you.</em>
            </span>
          </span>
        </h1>
        <p className={`${styles.lead} ${styles.enter}`}>
          {site.name} is one of New Delhi&apos;s most enduring food and beverage membership programmes, made for people
          who take their dining seriously.
        </p>
        <div className={`${styles.actions} ${styles.enter}`}>
          <ButtonLink href="#apply" className={styles.invite}>
            Become a member
          </ButtonLink>
          <ButtonLink href="#membership" variant="ghost">
            See what&apos;s included
          </ButtonLink>
        </div>
      </div>
      <div className={styles.photo}>
        <Image
          src="/hero-dinner.jpg"
          alt="A couple at dinner with red wine in a warmly lit restaurant"
          fill
          preload
          sizes="(max-width: 960px) 100vw, 55vw"
          quality={90}
        />
      </div>
    </div>
  );
}
