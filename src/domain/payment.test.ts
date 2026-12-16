import { describe, expect, it } from 'vitest';
import type { Application } from './application';
import { orderParams, readPaymentResult } from './payment';

const application: Application = {
  plan: 'classic',
  withSpouseCard: true,
  name: 'Asha & Rao=',
  dob: '1990-01-01',
  occupation: 'Designer',
  nationality: 'Indian',
  mobile: '+91 98765 43210',
  email: 'asha@example.com',
  address: '12, Ring Road',
  delivery: 'Courier',
  acceptedTerms: true,
};

describe('orderParams', () => {
  const params = orderParams(application, { merchantId: '1', orderId: 'CATH1', returnUrl: 'https://x.test/r' });

  it('prices the order from the plan', () => {
    expect(params.amount).toBe('21030.00');
  });

  it('strips characters that would break the parameter string', () => {
    expect(params.billing_name).toBe('Asha Rao');
    expect(params.billing_tel).toBe('919876543210');
  });
});

describe('readPaymentResult', () => {
  const reply = (status: string, amount: string) =>
    `order_id=CATH1&tracking_id=9&order_status=${status}&amount=${amount}&merchant_param1=classic&merchant_param2=spouse`;

  it('accepts a success for the right amount only', () => {
    expect(readPaymentResult(reply('Success', '21030.00')).status).toBe('success');
    expect(readPaymentResult(reply('Success', '1.00')).status).toBe('error');
  });

  it('tells cancelled apart from failed', () => {
    expect(readPaymentResult(reply('Aborted', '21030.00')).status).toBe('cancelled');
    expect(readPaymentResult(reply('Failure', '21030.00')).status).toBe('failed');
  });
});
