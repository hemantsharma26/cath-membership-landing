export type VoucherType = 'complimentary' | 'offer';
export type VoucherFilter = VoucherType | 'all';

export interface Voucher {
  type: VoucherType;
  quantity: number;
  title: string;
  detail: string;
}

export function filterVouchers(vouchers: readonly Voucher[], filter: VoucherFilter): Voucher[] {
  return vouchers.filter((voucher) => filter === 'all' || voucher.type === filter);
}

/** Number of physical vouchers, not the number of distinct offers. */
export function countVouchers(vouchers: readonly Voucher[], filter: VoucherFilter = 'all'): number {
  return filterVouchers(vouchers, filter).reduce((sum, voucher) => sum + voucher.quantity, 0);
}
