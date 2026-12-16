'use client';

import { useEffect, useRef } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { site } from '@/config/site';
import { composeEnquiry, describeMembership, mailtoLink, whatsappLink, type Application } from '@/domain/application';
import { membershipTotal } from '@/domain/membership';
import { cx } from '@/lib/cx';
import { formatRupees } from '@/lib/format';
import { CheckoutPanel } from '@/features/payment/CheckoutPanel';
import { useCheckout } from '@/features/payment/useCheckout';
import styles from './ReviewDialog.module.css';

interface Props {
  application: Application | null;
  onClose: () => void;
}

export function ReviewDialog({ application, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { checkout, start, reset } = useCheckout();

  useEffect(() => {
    if (application) ref.current?.showModal();
    else ref.current?.close();
  }, [application]);

  const message = application ? composeEnquiry(application) : '';
  const total = application ? membershipTotal(application.plan, application.withSpouseCard) : 0;
  const close = () => {
    reset();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className={cx(styles.dialog, (checkout.step === 'paying' || checkout.step === 'unavailable') && styles.paying)}
      onClose={close}
      aria-labelledby="review-title"
      data-lenis-prevent
    >
      {application && checkout.step !== 'idle' && <CheckoutPanel checkout={checkout} amount={total} onBack={reset} />}
      {application && checkout.step === 'idle' && (
        <>
          <h3 id="review-title">Almost there.</h3>
          <p>
            {application.name.trim()}, you are applying for{' '}
            {describeMembership(application.plan, application.withSpouseCard)}:{' '}
            {formatRupees(membershipTotal(application.plan, application.withSpouseCard))}.
          </p>
          <p className={styles.hint}>
            Pay online through CCAvenue, or send your request to the club desk. Please carry a passport size photo.
          </p>
          <div className={styles.actions}>
            <Button onClick={() => start(application)}>Pay {formatRupees(total)}</Button>
            <ButtonLink
              variant="quiet"
              href={whatsappLink(site.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send on WhatsApp
            </ButtonLink>
            <ButtonLink variant="quiet" href={mailtoLink(site.email, 'CATH membership application', message)}>
              Send e-mail
            </ButtonLink>
            <Button variant="quiet" onClick={close}>
              Edit form
            </Button>
          </div>
        </>
      )}
    </dialog>
  );
}
