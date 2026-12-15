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
  'acceptedTerms',
] as const;

export type ValidatedField = (typeof VALIDATED_FIELDS)[number];
export type ApplicationErrors = Partial<Record<ValidatedField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARACTERS = /^\+?[\d\s()-]+$/;

function isPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_CHARACTERS.test(value) && digits >= 10 && digits <= 15;
}

export function validateApplication(application: Application, today = new Date()): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const { name, dob, occupation, nationality, mobile, email, address, acceptedTerms } = application;

  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!dob) errors.dob = 'Please enter your date of birth.';
  else if (new Date(dob) > today) errors.dob = 'Date of birth cannot be in the future.';
  if (!occupation.trim()) errors.occupation = 'Please enter your occupation.';
  if (!nationality.trim()) errors.nationality = 'Please enter your nationality.';
  if (!isPhoneNumber(mobile.trim())) errors.mobile = 'Please enter a valid mobile number.';
  if (!EMAIL.test(email.trim())) errors.email = 'Please enter a valid e-mail address.';
  if (!address.trim()) errors.address = 'Please enter your address.';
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
