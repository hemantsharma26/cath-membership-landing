import { membershipTotal, PLANS, type PlanId } from './membership';
import { formatRupees } from '../lib/format';

export const DELIVERY_OPTIONS = ['Collect from concierge', 'Courier'] as const;
export type Delivery = (typeof DELIVERY_OPTIONS)[number];

export interface Application {
  plan: PlanId;
  withSpouseCard: boolean;
  name: string;
  dob: string;
  occupation: string;
  nationality: string;
  mobile: string;
  email: string;
  address: string;
  delivery: Delivery;
  acceptedTerms: boolean;
  /** The "Other" interest box, and what was written for it. */
  hasOtherInterest?: boolean;
  otherInterests?: string;
}

/** Fields that can be rejected, in the order they appear on the form. */
export const VALIDATED_FIELDS = [
  'name',
  'dob',
  'occupation',
  'nationality',
  'mobile',
  'email',
  'address',
  'otherInterests',
  'acceptedTerms',
] as const;

export type ValidatedField = (typeof VALIDATED_FIELDS)[number];
export type ApplicationErrors = Partial<Record<ValidatedField, string>>;

const EMAIL = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
const PHONE_CHARACTERS = /^\+?[\d\s()-]+$/;
const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const NAME = /^\p{L}[\p{L}\p{M} .'-]+$/u;

/** A ten-digit Indian mobile (with or without +91 or 0), or a foreign number written with its + code. */
export function isMobileNumber(value: string): boolean {
  const text = value.trim();
  if (!PHONE_CHARACTERS.test(text)) return false;

  let digits = text.replace(/\D/g, '');
  if (text.startsWith('+') && !digits.startsWith('91')) return digits.length >= 8 && digits.length <= 15;

  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return INDIAN_MOBILE.test(digits);
}

export function isEmailAddress(value: string): boolean {
  const text = value.trim();
  return EMAIL.test(text) && !text.includes('..') && !text.startsWith('.') && !text.includes('.@');
}

export function validateApplication(application: Application, today = new Date()): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const { name, dob, occupation, nationality, mobile, email, address, acceptedTerms } = application;

  if (!name.trim()) errors.name = 'Please enter your name.';
  else if (!NAME.test(name.trim())) errors.name = 'Please use letters only, at least two.';
  if (!dob) errors.dob = 'Please enter your date of birth.';
  else if (new Date(dob) > today) errors.dob = 'Date of birth cannot be in the future.';
  if (!occupation.trim()) errors.occupation = 'Please enter your occupation.';
  if (!nationality.trim()) errors.nationality = 'Please enter your nationality.';
  if (!mobile.trim()) errors.mobile = 'Please enter your mobile number.';
  else if (!isMobileNumber(mobile)) errors.mobile = 'Enter a 10 digit mobile number, such as 98765 43210.';
  if (!email.trim()) errors.email = 'Please enter your e-mail address.';
  else if (!isEmailAddress(email)) errors.email = 'Enter a valid e-mail, such as name@example.com.';
  if (!address.trim()) errors.address = 'Please enter your address.';
  if (application.hasOtherInterest && !application.otherInterests?.trim()) {
    errors.otherInterests = 'Please tell us your other interest.';
  }
  if (!acceptedTerms) errors.acceptedTerms = 'Please accept the Terms and Conditions.';

  return errors;
}

export function describeMembership(planId: PlanId, withSpouseCard: boolean): string {
  const addOn = withSpouseCard ? ' with a spouse card' : '';
  return `${PLANS[planId].name} membership${addOn}`;
}

/** Only the details the club desk needs to call back; the rest is collected in person. */
export function composeEnquiry(application: Application): string {
  const { plan, withSpouseCard, name, mobile, email, delivery } = application;
  const total = formatRupees(membershipTotal(plan, withSpouseCard));

  return [
    `Hello, I would like to apply for CATH ${describeMembership(plan, withSpouseCard)} (${total}).`,
    `Name: ${name.trim()}`,
    `Mobile: ${mobile.trim()}`,
    `E-mail: ${email.trim()}`,
    `Package: ${delivery}`,
  ].join('\n');
}

export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(address: string, subject: string, body: string): string {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
