import { randomBytes } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { DELIVERY_OPTIONS, validateApplication, type Application } from '@/domain/application';
import { isPlanId } from '@/domain/membership';
import { orderParams } from '@/domain/payment';
import { ccavenueConfig, checkoutUrl } from '@/server/ccavenue';

const TEXT_FIELDS = ['name', 'dob', 'occupation', 'nationality', 'mobile', 'email', 'address'] as const;

/** Never trust the browser: rebuild the application field by field before it is used. */
function parseApplication(body: unknown): Application | null {
  if (!body || typeof body !== 'object') return null;
  const data = body as Record<string, unknown>;
  if (!isPlanId(data.plan) || TEXT_FIELDS.some((field) => typeof data[field] !== 'string')) return null;

  const application: Application = {
    ...(Object.fromEntries(TEXT_FIELDS.map((field) => [field, data[field]])) as Record<
      (typeof TEXT_FIELDS)[number],
      string
    >),
    plan: data.plan,
    withSpouseCard: data.withSpouseCard === true,
    delivery: DELIVERY_OPTIONS.find((option) => option === data.delivery) ?? DELIVERY_OPTIONS[0],
    acceptedTerms: data.acceptedTerms === true,
  };
  return Object.keys(validateApplication(application)).length ? null : application;
}

/** Starts a payment: answers with the address of CCAvenue's checkout for the iFrame. */
export async function POST(request: NextRequest) {
  const application = parseApplication(await request.json().catch(() => null));
  if (!application) return NextResponse.json({ error: 'invalid-application' }, { status: 400 });

  const config = ccavenueConfig();
  if (!config) return NextResponse.json({ error: 'not-configured' }, { status: 503 });

  const base = process.env.SITE_URL ?? process.env.RENDER_EXTERNAL_URL ?? request.nextUrl.origin;
  const orderId = `CATH${Date.now().toString(36)}${randomBytes(3).toString('hex')}`.toUpperCase();
  const params = orderParams(application, {
    merchantId: config.merchantId,
    orderId,
    returnUrl: new URL('/api/payment/response', base).toString(),
  });

  return NextResponse.json({ url: checkoutUrl(config, params), gateway: config.gateway, orderId });
}
