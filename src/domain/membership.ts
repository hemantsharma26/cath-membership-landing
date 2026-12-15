export const PLAN_IDS = ['classic', 'privilege'] as const;

export type PlanId = (typeof PLAN_IDS)[number];

export interface Plan {
  id: PlanId;
  name: string;
  /** Annual price in rupees. */
  price: number;
  /** Price of the spouse / add-on card in rupees. */
  spousePrice: number;
  /** Vouchers that come with the spouse card. */
  spouseVouchers: number;
}

export const PLANS: Readonly<Record<PlanId, Plan>> = {
  classic: { id: 'classic', name: 'Classic', price: 14_020, spousePrice: 7_010, spouseVouchers: 0 },
  privilege: { id: 'privilege', name: 'Privilege', price: 19_999, spousePrice: 10_299, spouseVouchers: 10 },
};

export const MEMBERSHIP_DAYS = 365;

export function membershipTotal(planId: PlanId, withSpouseCard: boolean): number {
  const plan = PLANS[planId];
  return plan.price + (withSpouseCard ? plan.spousePrice : 0);
}

export function isPlanId(value: unknown): value is PlanId {
  return PLAN_IDS.includes(value as PlanId);
}
