import { describe, expect, it } from 'vitest';
import { ccavenueConfig, checkoutUrl, decrypt, encrypt } from './ccavenue';

const env = { CCAVENUE_MERCHANT_ID: '1', CCAVENUE_ACCESS_CODE: 'AC', CCAVENUE_WORKING_KEY: 'not-a-real-key' };

describe('ccavenue', () => {
  it('stays off until every credential is set, and defaults to the test gateway', () => {
    expect(ccavenueConfig({ ...env, CCAVENUE_WORKING_KEY: '' })).toBeNull();
    expect(ccavenueConfig(env)?.gateway).toBe('https://test.ccavenue.com');
  });

  it('round-trips the encrypted request', () => {
    const hex = encrypt('order_id=1&amount=2.00', env.CCAVENUE_WORKING_KEY);
    expect(decrypt(hex, env.CCAVENUE_WORKING_KEY)).toBe('order_id=1&amount=2.00');
  });

  it('never puts the working key in the checkout address', () => {
    const url = checkoutUrl(ccavenueConfig(env)!, { amount: '2.00' });
    expect(url).not.toContain(env.CCAVENUE_WORKING_KEY);
    expect(url).toContain('command=initiateTransaction');
  });
});
