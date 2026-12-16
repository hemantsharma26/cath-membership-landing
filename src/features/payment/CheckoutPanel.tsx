import { Button } from '@/components/ui/Button';
import { site } from '@/config/site';
import { formatRupees } from '@/lib/format';
import type { Checkout } from './useCheckout';
import styles from './CheckoutPanel.module.css';

const OUTCOMES = {
  success: ['Payment received.', 'Keep the order number; the club desk will confirm your membership.'],
  failed: ['Payment did not go through.', 'No membership has been booked. You can try again.'],
  cancelled: ['Payment cancelled.', 'Nothing has been booked. You can try again when you are ready.'],
  error: ['We could not confirm this payment.', 'Please do not pay again. Check with the club desk first.'],
} as const;

interface Props {
  checkout: Exclude<Checkout, { step: 'idle' }>;
  amount: number;
  onBack: () => void;
}

export function CheckoutPanel({ checkout, amount, onBack }: Props) {
  const back = (
    <Button variant="quiet" onClick={onBack}>
      Back
    </Button>
  );

  if (checkout.step === 'starting') return <p role="status">Opening CCAvenue…</p>;

  if (checkout.step === 'paying') {
    return (
      <>
        <div className={styles.bar}>
          <strong id="review-title">Pay {formatRupees(amount)}</strong>
          <button type="button" onClick={onBack}>
            Cancel
          </button>
        </div>
        <iframe className={styles.frame} src={checkout.url} title="CCAvenue secure checkout" allow="payment" />
      </>
    );
  }

  const [title, text] =
    checkout.step === 'done'
      ? OUTCOMES[checkout.result.status]
      : checkout.step === 'unavailable'
        ? [
            'Online payment is not switched on yet.',
            `The CCAvenue window opens here once the club's merchant account is connected. Until then, call ${site.phones[0].label}.`,
          ]
        : ['We could not start the payment.', 'Please check your connection and try again.'];

  return (
    <div role="status">
      <h3 id="review-title" className={styles.title}>
        {title}
      </h3>
      <p>{text}</p>
      {checkout.step === 'done' && checkout.result.orderId && (
        <p className={styles.reference}>
          Order {checkout.result.orderId}
          {checkout.result.trackingId && ` · Reference ${checkout.result.trackingId}`}
        </p>
      )}
      <div className={styles.actions}>{back}</div>
    </div>
  );
}
