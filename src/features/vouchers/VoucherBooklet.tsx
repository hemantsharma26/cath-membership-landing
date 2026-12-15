'use client';

import { useState } from 'react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { VOUCHERS } from '@/content/vouchers';
import { countVouchers, filterVouchers, type VoucherFilter } from '@/domain/vouchers';
import styles from './VoucherBooklet.module.css';

const FILTERS: ReadonlyArray<{ id: VoucherFilter; label: string }> = [
  { id: 'all', label: `All ${countVouchers(VOUCHERS)}` },
  { id: 'complimentary', label: `Complimentary (${countVouchers(VOUCHERS, 'complimentary')})` },
  { id: 'offer', label: `Offers (${countVouchers(VOUCHERS, 'offer')})` },
];

export function VoucherBooklet() {
  const [filter, setFilter] = useState<VoucherFilter>('all');

  return (
    <Section id="vouchers" className={styles.booklet}>
      <SectionHeading
        sectionId="vouchers"
        eyebrow="Privilege only"
        title="Your voucher booklet."
        intro="Twenty vouchers for birthdays, anniversaries and the evenings you don't need a reason for."
      />
      <div className={styles.filters} role="group" aria-label="Voucher type">
        {FILTERS.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <ul key={filter} className={styles.ledger}>
        {filterVouchers(VOUCHERS, filter).map((voucher) => (
          <li key={voucher.title}>
            <span className={styles.quantity}>
              {voucher.quantity}
              <small>×</small>
            </span>
            <div>
              <h3>{voucher.title}</h3>
              <p>{voucher.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.footnote}>
        Alcohol is not served to guests below 25 years of age. The voucher booklet has the full details of each offer.
      </p>
    </Section>
  );
}
