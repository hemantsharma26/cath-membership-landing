'use client';

import { useEffect, useState } from 'react';
import { site } from '@/config/site';
import { cx } from '@/lib/cx';
import { formatRupees } from '@/lib/format';
import styles from './TestCheckout.module.css';

const METHODS = [
  { id: 'upi', label: 'UPI', note: 'Google Pay, PhonePe, Paytm', choices: ['Google Pay', 'PhonePe', 'Paytm'] },
  { id: 'card', label: 'Card', note: 'Credit or debit', choices: ['Test Visa card', 'Test RuPay card'] },
  { id: 'bank', label: 'Net banking', note: 'All major banks', choices: ['HDFC Bank', 'ICICI Bank', 'State Bank'] },
  { id: 'wallet', label: 'Wallet', note: 'Mobile wallets', choices: ['Paytm Wallet', 'Mobikwik'] },
] as const;

type Method = (typeof METHODS)[number];

type Screen =
  | { at: 'methods' }
  | { at: 'choices'; method: Method }
  | { at: 'confirm'; method: Method; choice: string }
  | { at: 'processing'; paid: boolean }
  | { at: 'result'; paid: boolean; reference: string };

interface Props {
  amount: number;
  onClose: () => void;
}

/**
 * A rehearsal of the payment step, shown while no merchant account is connected. It asks for no
 * card, UPI or bank details and contacts no one, and every screen says that it is a test.
 */
export function TestCheckout({ amount, onClose }: Props) {
  const [screen, setScreen] = useState<Screen>({ at: 'methods' });

  useEffect(() => {
    if (screen.at !== 'processing') return;
    const { paid } = screen;
    const timer = setTimeout(
      () => setScreen({ at: 'result', paid, reference: `TEST-${Date.now().toString(36).toUpperCase()}` }),
      1400,
    );
    return () => clearTimeout(timer);
  }, [screen]);

  const back = () => setScreen(screen.at === 'confirm' ? { at: 'choices', method: screen.method } : { at: 'methods' });

  return (
    <div className={styles.checkout}>
      <p className={styles.flag}>Test mode · no money is taken</p>
      <header className={styles.head}>
        <div>
          <small>{site.name}</small>
          <strong id="review-title">{formatRupees(amount)}</strong>
        </div>
        <button type="button" onClick={onClose} aria-label="Close payment">
          ✕
        </button>
      </header>

      <div className={styles.body}>
        {(screen.at === 'choices' || screen.at === 'confirm') && (
          <button type="button" className={styles.back} onClick={back}>
            ← Back
          </button>
        )}

        {screen.at === 'methods' && (
          <>
            <h4>Choose how to pay</h4>
            <ul className={styles.list}>
              {METHODS.map((method) => (
                <li key={method.id}>
                  <button type="button" onClick={() => setScreen({ at: 'choices', method })}>
                    <span>
                      <strong>{method.label}</strong>
                      <small>{method.note}</small>
                    </span>
                    <span aria-hidden="true">›</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {screen.at === 'choices' && (
          <>
            <h4>{screen.method.label}</h4>
            <ul className={styles.list}>
              {screen.method.choices.map((choice) => (
                <li key={choice}>
                  <button type="button" onClick={() => setScreen({ at: 'confirm', method: screen.method, choice })}>
                    <strong>{choice}</strong>
                    <span aria-hidden="true">›</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {screen.at === 'confirm' && (
          <>
            <h4>{screen.choice}</h4>
            <p>This is a test payment. Pick the outcome you want to see.</p>
            <div className={styles.outcomes}>
              <button type="button" className={styles.pass} onClick={() => setScreen({ at: 'processing', paid: true })}>
                Success
              </button>
              <button
                type="button"
                className={styles.fail}
                onClick={() => setScreen({ at: 'processing', paid: false })}
              >
                Failure
              </button>
            </div>
          </>
        )}

        {screen.at === 'processing' && (
          <div className={styles.status} role="status">
            <span className={styles.spinner} />
            <p>Processing test payment…</p>
          </div>
        )}

        {screen.at === 'result' && (
          <div className={styles.status} role="status">
            <span className={cx(styles.mark, !screen.paid && styles.failed)}>{screen.paid ? '✓' : '✕'}</span>
            <h4>{screen.paid ? 'Test payment successful' : 'Test payment failed'}</h4>
            <p>No money was taken and no membership was booked.</p>
            <p className={styles.reference}>{screen.reference}</p>
            <button
              type="button"
              className={styles.done}
              onClick={screen.paid ? onClose : () => setScreen({ at: 'methods' })}
            >
              {screen.paid ? 'Done' : 'Try again'}
            </button>
          </div>
        )}
      </div>

      <p className={styles.foot}>CCAvenue checkout opens here once the merchant account is connected.</p>
    </div>
  );
}
