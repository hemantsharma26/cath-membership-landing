import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { FLAT_RATES } from '@/content/dining';
import { DiscountCalculator } from './DiscountCalculator';
import styles from './DiningPrivileges.module.css';

export function DiningPrivileges() {
  return (
    <Section id="dining" tone="dark">
      <SectionHeading
        sectionId="dining"
        eyebrow="Dining privileges"
        title={
          <>
            Bring one guest,
            <br />
            or bring six.
          </>
        }
        intro="Your food discount follows the size of your table. Pick the number of diners to see it."
      />
      <Reveal>
        <div className={styles.grid}>
          <div className={styles.column}>
            <h3>Food discount</h3>
            <p className={styles.hint}>How many are dining, including you?</p>
            <DiscountCalculator />
            <p className={styles.fine}>
              Excludes Sunday Brunch, lunch and dinner buffets and set menus, which have their own 20%. *The 50% for two
              diners needs a minimum order; please confirm it with the club desk.
            </p>
          </div>
          <div className={styles.column}>
            <h3>Everything else</h3>
            <p className={styles.hint}>For Classic and Privilege members alike.</p>
            <dl className={styles.rates}>
              {FLAT_RATES.map((rate) => (
                <div key={rate.title}>
                  <dt>
                    {rate.title}
                    {rate.note && <small>{rate.note}</small>}
                  </dt>
                  <dd>{rate.percent}%</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
