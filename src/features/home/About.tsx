import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, Section } from '@/components/ui/Section';
import { site } from '@/config/site';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about">
      <div className={styles.grid}>
        <div>
          <Eyebrow>About us</Eyebrow>
          <Reveal variant="mask">
            <h2 id="about-title">
              Good company
              <br />
              since {site.since}.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div>
            <p className={styles.lead}>
              More than a membership, it is a celebration of taste, service and timeless hospitality.
            </p>
            <div className={styles.columns}>
              <p>
                Rooted in the philosophy of care, it is designed to create bespoke, unforgettable moments that become
                lasting memories. It is an exclusive haven for discerning gourmands with a passion for refined culinary
                artistry.
              </p>
              <p>
                Members are invited on a gastronomic journey through the award-winning restaurants of {site.property}, a
                landmark that has redefined the city&apos;s culinary landscape.
              </p>
              <p>
                With exclusive dining privileges, special discounts across premium services and carefully curated
                vouchers, the membership opens the door to a world of experiences.
              </p>
            </div>
            <p className={styles.note}>A property specific membership, valid only at {site.property}.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
