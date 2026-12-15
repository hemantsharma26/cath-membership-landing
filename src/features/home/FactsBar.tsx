import { VOUCHERS } from '@/content/vouchers';
import { MAX_PARTY_DISCOUNT } from '@/domain/dining';
import { MEMBERSHIP_DAYS, PLANS } from '@/domain/membership';
import { countVouchers } from '@/domain/vouchers';
import { formatRupees } from '@/lib/format';
import styles from './FactsBar.module.css';

const FACTS = [
  { value: `${MAX_PARTY_DISCOUNT}% off`, label: 'on food when two dine together*' },
  { value: `${countVouchers(VOUCHERS)} vouchers`, label: 'with Privilege membership' },
  { value: `${MEMBERSHIP_DAYS} days`, label: 'of membership' },
  { value: formatRupees(PLANS.classic.price), label: 'onwards' },
];

export function FactsBar() {
  return (
    <div className={styles.bar}>
      <ul className={`container ${styles.list}`}>
        {FACTS.map((fact) => (
          <li key={fact.label}>
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
