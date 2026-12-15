import { describe, expect, it } from 'vitest';
import { isPlanId, membershipTotal } from './membership';

describe('membershipTotal', () => {
  it('charges the card price alone', () => {
    expect(membershipTotal('classic', false)).toBe(14_020);
    expect(membershipTotal('privilege', false)).toBe(19_999);
  });

  it('adds the spouse card of the same plan', () => {
    expect(membershipTotal('classic', true)).toBe(21_030);
    expect(membershipTotal('privilege', true)).toBe(30_298);
  });
});

describe('isPlanId', () => {
  it('rejects unknown values', () => {
    expect(isPlanId('classic')).toBe(true);
    expect(isPlanId('gold')).toBe(false);
  });
});
