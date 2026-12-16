import type { NextRequest } from 'next/server';
import { readPaymentResult, type PaymentResult } from '@/domain/payment';
import { ccavenueConfig, decrypt } from '@/server/ccavenue';

const UNREADABLE: PaymentResult = { status: 'error', orderId: '', trackingId: '', amount: '' };

/**
 * CCAvenue posts the encrypted outcome here, inside the iFrame. Only a reply encrypted with our
 * working key decrypts, so the result can be handed to the page that opened the checkout.
 */
export async function POST(request: NextRequest) {
  const config = ccavenueConfig();
  let result = UNREADABLE;
  try {
    const encResp = (await request.formData()).get('encResp');
    if (config && typeof encResp === 'string') result = readPaymentResult(decrypt(encResp, config.workingKey));
  } catch {
    // a garbled or forged reply is reported as an error, never as a payment
  }

  // "<" is escaped so no field can close the script element
  const message = JSON.stringify({ type: 'cath-payment', ...result }).replace(/</g, '\\u003c');
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>Payment</title><p style="font:16px system-ui;padding:24px">Returning to Club At The Hyatt…</p><script>parent.postMessage(${message}, location.origin)</script>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}
