import { describe, expect, it } from 'vitest';
import { VOUCHERS } from '../content/vouchers';
import { countVouchers } from './vouchers';

// Guards the content against the printed form: the Privilege booklet holds 20 vouchers.
describe('voucher booklet', () => {
  it('holds 20 vouchers', () => {
    expect(countVouchers(VOUCHERS)).toBe(20);
  });

  it('splits into complimentary and offer vouchers', () => {
    expect(countVouchers(VOUCHERS, 'complimentary')).toBe(7);
    expect(countVouchers(VOUCHERS, 'offer')).toBe(13);
  });
});
