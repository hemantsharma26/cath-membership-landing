import { describe, expect, it } from 'vitest';
import {
  composeEnquiry,
  validateApplication,
  whatsappLink,
  type Application,
  isEmailAddress,
  isMobileNumber,
} from './application';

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

describe('mobile and e-mail', () => {
  it.each(['98765 43210', '+91 98765 43210', '09876543210', '+44 20 7946 0958'])('accepts %s', (value) => {
    expect(isMobileNumber(value)).toBe(true);
  });

  it.each(['12345 67890', '98765', '987654321012', 'abcdefghij', '+91 12345 67890'])('rejects %s', (value) => {
    expect(isMobileNumber(value)).toBe(false);
  });

  it('wants a real looking address', () => {
    expect(isEmailAddress('a.rao+club@example.co.in')).toBe(true);
    for (const value of ['a@b', 'a@@b.com', 'a..b@c.com', 'name@domain.c', ' ']) {
      expect(isEmailAddress(value)).toBe(false);
    }
  });
});
