import { describe, expect, it } from 'vitest';
import { composeEnquiry, validateApplication, whatsappLink, type Application } from './application';

const valid: Application = {
  plan: 'classic',
  withSpouseCard: true,
  name: 'Test Guest',
  dob: '1990-01-01',
  occupation: 'Tester',
  nationality: 'Indian',
  mobile: '+91 90000 00000',
  email: 'test@example.com',
  address: 'Test address',
  delivery: 'Courier',
  acceptedTerms: true,
};

const today = new Date('2026-12-15');

describe('validateApplication', () => {
  it('accepts a complete application', () => {
    expect(validateApplication(valid, today)).toEqual({});
  });

  it('reports every missing field', () => {
    const empty: Application = {
      ...valid,
      name: ' ',
      dob: '',
      occupation: '',
      nationality: '',
      mobile: '',
      email: '',
      address: '',
      acceptedTerms: false,
    };
    expect(Object.keys(validateApplication(empty, today))).toHaveLength(8);
  });

  it.each(['12345', 'call me', '9'.repeat(16)])('rejects the mobile number %s', (mobile) => {
    expect(validateApplication({ ...valid, mobile }, today).mobile).toBeDefined();
  });

  it('rejects a malformed e-mail and a future date of birth', () => {
    const errors = validateApplication({ ...valid, email: 'test@', dob: '2030-01-01' }, today);
    expect(Object.keys(errors)).toEqual(['dob', 'email']);
  });
});

describe('enquiry', () => {
  it('states the plan, total and contact details', () => {
    expect(composeEnquiry(valid)).toContain('Classic membership with a spouse card (₹21,030)');
    expect(composeEnquiry(valid)).toContain('Package: Courier');
  });

  it('is URL encoded for WhatsApp', () => {
    expect(whatsappLink('91', 'a b&c')).toBe('https://wa.me/91?text=a%20b%26c');
  });
});
