'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, Section } from '@/components/ui/Section';
import type { Application } from '@/domain/application';
import { MEMBERSHIP_DAYS } from '@/domain/membership';
import { usePlanSelection } from '@/features/membership/PlanSelection';
import { MembershipFieldset } from './MembershipFieldset';
import { PersonalDetailsFieldset } from './PersonalDetailsFieldset';
import { PreferencesFieldset } from './PreferencesFieldset';
import { ReviewDialog } from './ReviewDialog';
import { useApplicationForm } from './useApplicationForm';
import styles from './ApplicationForm.module.css';

export function ApplicationSection() {
  const { planId, selectPlan } = usePlanSelection();
  const [review, setReview] = useState<Application | null>(null);
  const { withSpouseCard, setWithSpouseCard, errors, handleSubmit, handleBlur, handleChange } = useApplicationForm(
    planId,
    setReview,
  );
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <Section id="apply" className={styles.section}>
      <div className={styles.layout}>
        <aside className={styles.aside}>
          <Eyebrow>Application form</Eyebrow>
          <Reveal variant="mask">
            <h2 id="apply-title">Join the CATH family.</h2>
          </Reveal>
          <p>
            Fill this once, then send it to the club desk. Our team will confirm your membership and payment with you.
          </p>
          <ul>
            <li>Membership runs for {MEMBERSHIP_DAYS} days</li>
            <li>The membership card is non-transferable</li>
            <li>The voucher booklet is transferable, but cannot be replaced if lost or stolen</li>
            <li>Carry a passport size photo</li>
          </ul>
        </aside>

        <Reveal variant="rise">
          <form className={styles.form} noValidate onSubmit={handleSubmit} onBlur={handleBlur} onChange={handleChange}>
            <MembershipFieldset
              planId={planId}
              onPlanChange={selectPlan}
              withSpouseCard={withSpouseCard}
              onSpouseCardChange={setWithSpouseCard}
            />
            <PersonalDetailsFieldset errors={errors} />
            <PreferencesFieldset />

            <p className={styles.privacy}>
              Your privacy matters to us. We will never share your personal details without your explicit consent,
              except where required or permitted by law. Our terms tell you what information we collect, how we use it
              and when we might contact you.
            </p>
            <label className={styles.consent}>
              <input type="checkbox" name="acceptedTerms" aria-invalid={errors.acceptedTerms ? true : undefined} />
              <span>I accept the Terms and Conditions of Club At The Hyatt membership.</span>
            </label>
            <Button type="submit">Review and send</Button>
            <p className={styles.status} role="alert">
              {hasErrors &&
                (errors.acceptedTerms && Object.values(errors).filter(Boolean).length === 1
                  ? errors.acceptedTerms
                  : 'Please complete the highlighted fields.')}
            </p>
          </form>
        </Reveal>
      </div>
      <ReviewDialog application={review} onClose={() => setReview(null)} />
    </Section>
  );
}
