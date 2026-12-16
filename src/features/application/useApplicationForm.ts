import { useState, type FocusEvent, type FormEvent } from 'react';
import {
  validateApplication,
  VALIDATED_FIELDS,
  type Application,
  type ApplicationErrors,
  type Delivery,
  type ValidatedField,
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
    hasOtherInterest: data.has('hasOtherInterest'),
    otherInterests: text('otherInterests'),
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

  /** Re-checks one field and shows or clears its message, leaving the others alone. */
  function check(form: HTMLFormElement, field: ValidatedField) {
    const message = validateApplication(readApplication(form, planId, withSpouseCard))[field];
    setErrors((current) => (current[field] === message ? current : { ...current, [field]: message }));
  }

  const fieldOf = (target: EventTarget) => {
    const { name, value } = target as HTMLInputElement;
    return VALIDATED_FIELDS.includes(name as ValidatedField) ? { field: name as ValidatedField, value } : null;
  };

  // a mistake is pointed out on leaving a filled field; blanks wait for the submit
  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const touched = fieldOf(event.target);
    if (touched?.value.trim()) check(event.currentTarget, touched.field);
  }

  // and the message goes away as soon as it is put right
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    const field = name === 'hasOtherInterest' ? 'otherInterests' : fieldOf(event.target)?.field;
    if (field && errors[field]) check(event.currentTarget, field);
  }

  return { withSpouseCard, setWithSpouseCard, errors, handleSubmit, handleBlur, handleChange };
}
