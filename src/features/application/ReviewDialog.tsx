'use client';

import { useEffect, useRef } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { site } from '@/config/site';
import { composeEnquiry, describeMembership, mailtoLink, whatsappLink, type Application } from '@/domain/application';
import { membershipTotal } from '@/domain/membership';
import { formatRupees } from '@/lib/format';
import styles from './ReviewDialog.module.css';

interface Props {
  application: Application | null;
  onClose: () => void;
}

export function ReviewDialog({ application, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (application) ref.current?.showModal();
    else ref.current?.close();
  }, [application]);

  const message = application ? composeEnquiry(application) : '';

  return (
    <dialog ref={ref} className={styles.dialog} onClose={onClose} aria-labelledby="review-title" data-lenis-prevent>
      {application && (
        <>
          <h3 id="review-title">Almost there.</h3>
          <p>
            {application.name.trim()}, you are applying for{' '}
            {describeMembership(application.plan, application.withSpouseCard)}:{' '}
            {formatRupees(membershipTotal(application.plan, application.withSpouseCard))}.
          </p>
          <p className={styles.hint}>
            Send your request to the club desk. Please carry a passport size photo when you meet them.
          </p>
          <div className={styles.actions}>
            <ButtonLink href={whatsappLink(site.whatsapp, message)} target="_blank" rel="noopener noreferrer">
              Send on WhatsApp
            </ButtonLink>
            <ButtonLink variant="quiet" href={mailtoLink(site.email, 'CATH membership application', message)}>
              Send e-mail
            </ButtonLink>
            <Button variant="quiet" onClick={onClose}>
              Edit form
            </Button>
          </div>
        </>
      )}
    </dialog>
  );
}
