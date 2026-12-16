import { describeMembership, type Application } from './application';
import { isPlanId, membershipTotal } from './membership';

export type PaymentStatus = 'success' | 'failed' | 'cancelled' | 'error';

export interface PaymentResult {
  status: PaymentStatus;
  orderId: string;
  trackingId: string;
  amount: string;
}

/** CCAvenue splits its parameters on `&` and `=`, and rejects most punctuation in billing fields. */
const clean = (value: string, max: number) =>
  value
    .replace(/[^\p{L}\p{N} .,@/_+-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

interface OrderContext {
  merchantId: string;
  orderId: string;
  returnUrl: string;
}

/** The price is worked out here from the plan; no amount sent by the browser is ever used. */
export function orderParams(application: Application, { merchantId, orderId, returnUrl }: OrderContext) {
  const { plan, withSpouseCard, name, mobile, email, address } = application;

  return {
    merchant_id: merchantId,
    order_id: orderId,
    currency: 'INR',
    amount: membershipTotal(plan, withSpouseCard).toFixed(2),
    redirect_url: returnUrl,
    cancel_url: returnUrl,
    language: 'EN',
    integration_type: 'iframe_normal',
    billing_name: clean(name, 60),
    billing_address: clean(address, 150),
    billing_tel: mobile.replace(/\D/g, ''),
    billing_email: email.trim(),
    billing_country: 'India',
    merchant_param1: plan,
    merchant_param2: withSpouseCard ? 'spouse' : 'single',
    merchant_param3: describeMembership(plan, withSpouseCard),
  };
}

/** Reads the decrypted reply. A "Success" for the wrong amount is not a success. */
export function readPaymentResult(reply: string): PaymentResult {
  const fields = new URLSearchParams(reply);
  const plan = fields.get('merchant_param1');
  const amount = fields.get('amount') ?? '';
  const orderStatus = fields.get('order_status');

  const expected = isPlanId(plan) ? membershipTotal(plan, fields.get('merchant_param2') === 'spouse') : null;
  let status: PaymentStatus = 'failed';
  if (orderStatus === 'Aborted') status = 'cancelled';
  if (orderStatus === 'Success') status = Number(amount) === expected ? 'success' : 'error';

  return { status, amount, orderId: fields.get('order_id') ?? '', trackingId: fields.get('tracking_id') ?? '' };
}
