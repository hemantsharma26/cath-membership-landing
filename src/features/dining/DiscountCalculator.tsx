'use client';

import { useState } from 'react';
import { PARTY_DISCOUNTS } from '@/domain/dining';
import styles from './DiningPrivileges.module.css';

const DEFAULT_INDEX = 1; // a table for two

export function DiscountCalculator() {
  const [selected, setSelected] = useState(DEFAULT_INDEX);
  const { percent, description } = PARTY_DISCOUNTS[selected];

  return (
    <>
      <div className={styles.party} role="group" aria-label="Number of diners">
        {PARTY_DISCOUNTS.map((option, index) => (
          <button key={option.label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {option.label}
          </button>
        ))}
      </div>
      <p className={styles.result} aria-live="polite">
        <strong key={`p${selected}`}>{percent}%</strong>
        <span key={`d${selected}`}>{description}</span>
      </p>
    </>
  );
}
