import { useState, type FormEvent } from 'react';
import {
  validateApplication,
  VALIDATED_FIELDS,
  type Application,
  type ApplicationErrors,
  type Delivery,
} from '@/domain/application';
import type { PlanId } from '@/domain/membership';

function readApplication(form: HTMLFormElement, planId: PlanId, withSpouseCard: boolean): Application {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? '');

  return {
    plan: planId,
    withSpouseCard,
    name: text('name'),
    dob: text('dob'),
    occupation: text('occupation'),
    nationality: text('nationality'),
    mobile: text('mobile'),
    email: text('email'),
    address: text('address'),
    delivery: text('delivery') as Delivery,
    acceptedTerms: data.has('acceptedTerms'),
  };
}

/** Validates on submit and hands a complete application to `onValid`. */
export function useApplicationForm(planId: PlanId, onValid: (application: Application) => void) {
  const [withSpouseCard, setWithSpouseCard] = useState(false);
  const [errors, setErrors] = useState<ApplicationErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const application = readApplication(form, planId, withSpouseCard);
    const nextErrors = validateApplication(application);
    setErrors(nextErrors);

    const firstInvalid = VALIDATED_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    onValid(application);
  }

  return { withSpouseCard, setWithSpouseCard, errors, handleSubmit };
}
