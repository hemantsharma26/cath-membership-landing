import { useCallback, useEffect, useState } from 'react';
import type { Application } from '@/domain/application';
import type { PaymentResult } from '@/domain/payment';

export type Checkout =
  | { step: 'idle' }
  | { step: 'starting' }
  | { step: 'paying'; url: string }
  | { step: 'unavailable' }
  | { step: 'problem' }
  | { step: 'done'; result: PaymentResult };

export function useCheckout() {
  const [checkout, setCheckout] = useState<Checkout>({ step: 'idle' });
  const reset = useCallback(() => setCheckout({ step: 'idle' }), []);

  const start = useCallback(async (application: Application) => {
    setCheckout({ step: 'starting' });
    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(application),
      });
      if (response.status === 503) return setCheckout({ step: 'unavailable' });
      if (!response.ok) return setCheckout({ step: 'problem' });
      const { url } = (await response.json()) as { url: string };
      setCheckout({ step: 'paying', url });
    } catch {
      setCheckout({ step: 'problem' });
    }
  }, []);

  // the outcome arrives from our own response page inside the iFrame, and from nowhere else
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== 'cath-payment') return;
      setCheckout({ step: 'done', result: event.data as PaymentResult });
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return { checkout, start, reset };
}
