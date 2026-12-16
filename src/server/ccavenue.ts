import { createCipheriv, createDecipheriv, createHash } from 'node:crypto';

/**
 * CCAvenue's redirect/iFrame protocol, as in their integration kit: AES-128-CBC with the MD5 of the
 * working key, a fixed IV, hex on the wire. Server only; the working key must never reach a browser.
 */
export interface CcavenueConfig {
  merchantId: string;
  accessCode: string;
  workingKey: string;
  gateway: string;
}

const GATEWAYS = { test: 'https://test.ccavenue.com', live: 'https://secure.ccavenue.com' } as const;
const IV = Buffer.from(Array.from({ length: 16 }, (_, index) => index));

const keyFrom = (workingKey: string) => createHash('md5').update(workingKey).digest();

/** `null` until all three merchant credentials are present, so the site runs without them. */
export function ccavenueConfig(env: Record<string, string | undefined> = process.env): CcavenueConfig | null {
  const { CCAVENUE_MERCHANT_ID, CCAVENUE_ACCESS_CODE, CCAVENUE_WORKING_KEY, CCAVENUE_ENV } = env;
  if (!CCAVENUE_MERCHANT_ID || !CCAVENUE_ACCESS_CODE || !CCAVENUE_WORKING_KEY) return null;

  return {
    merchantId: CCAVENUE_MERCHANT_ID,
    accessCode: CCAVENUE_ACCESS_CODE,
    workingKey: CCAVENUE_WORKING_KEY,
    // anything but an explicit "live" stays on the test gateway
    gateway: CCAVENUE_ENV === 'live' ? GATEWAYS.live : GATEWAYS.test,
  };
}

export function encrypt(plain: string, workingKey: string): string {
  const cipher = createCipheriv('aes-128-cbc', keyFrom(workingKey), IV);
  return Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]).toString('hex');
}

export function decrypt(hex: string, workingKey: string): string {
  const decipher = createDecipheriv('aes-128-cbc', keyFrom(workingKey), IV);
  return Buffer.concat([decipher.update(Buffer.from(hex, 'hex')), decipher.final()]).toString('utf8');
}

export function checkoutUrl(config: CcavenueConfig, params: Record<string, string>): string {
  const query = new URLSearchParams({
    command: 'initiateTransaction',
    merchant_id: config.merchantId,
    encRequest: encrypt(new URLSearchParams(params).toString(), config.workingKey),
    access_code: config.accessCode,
  });
  return `${config.gateway}/transaction/transaction.do?${query}`;
}
