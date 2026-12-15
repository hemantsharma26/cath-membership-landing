'use client';

import { BrandMark } from '@/components/ui/BrandMark';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { site } from '@/config/site';
import { PLAN_COPY } from '@/content/plans';
import { PLAN_IDS, PLANS } from '@/domain/membership';
import { cx } from '@/lib/cx';
import { formatRupees } from '@/lib/format';
import { usePlanSelection } from './PlanSelection';
import styles from './MembershipPlans.module.css';

export function MembershipPlans() {
  const { selectPlan } = usePlanSelection();

  return (
    <Section id="membership" tone="sand">
      <SectionHeading
        sectionId="membership"
        eyebrow="Membership"
        title="Choose your card."
        intro="Both cards carry the same dining discounts. Privilege adds a booklet of vouchers for cake, wine, a room night and more."
      />
      <Reveal variant="rise">
        <div className={styles.plans}>
          {PLAN_IDS.map((id) => {
            const { name, price } = PLANS[id];
            const { priceNote, highlights } = PLAN_COPY[id];

            return (
              <article className={styles.plan} key={id}>
                <div className={cx(styles.card, styles[id])}>
                  <div className={styles.cardTop}>
                    <BrandMark />
                    <small>Since {site.since}</small>
                  </div>
                  <div>
                    <p className={styles.tier}>{name}</p>
                    <small>{site.name}</small>
                  </div>
                </div>
                <div className={styles.body}>
                  <h3>{name} Membership</h3>
                  <p className={styles.price}>
                    {formatRupees(price)}
                    <small>{priceNote}</small>
                  </p>
                  <ul className={styles.highlights}>
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <ButtonLink
                    className={styles.choose}
                    variant={id === 'classic' ? 'outline' : 'solid'}
                    href="#apply"
                    onClick={() => selectPlan(id)}
                  >
                    Choose {name}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
      <p className={styles.difference}>
        The twenty vouchers come to you for {formatRupees(PLANS.privilege.price - PLANS.classic.price)} over the Classic
        price.
      </p>
    </Section>
  );
}
