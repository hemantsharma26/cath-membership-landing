import { PLANS, type PlanId } from '@/domain/membership';
import { formatRupees } from '@/lib/format';

export interface PlanCopy {
  priceNote: string;
  formNote: string;
  highlights: readonly string[];
}

export const PLAN_COPY: Readonly<Record<PlanId, PlanCopy>> = {
  classic: {
    priceNote: 'card only',
    formNote: 'Card only',
    highlights: [
      'Up to 50% off on food',
      '20% off on beverages, buffets and brunch',
      '25% off at Polo Lounge Happy Hours',
      `Spouse / add-on card at ${formatRupees(PLANS.classic.spousePrice)}`,
    ],
  },
  privilege: {
    priceNote: 'card + 20 vouchers',
    formNote: 'Card and vouchers',
    highlights: [
      'Every Classic discount',
      'One King Room night (Royal Escape)',
      'Two 1 kg signature chocolate truffle cakes',
      `Spouse / add-on card at ${formatRupees(PLANS.privilege.spousePrice)} with ${PLANS.privilege.spouseVouchers} vouchers`,
    ],
  },
};
