/** Formats whole rupees with Indian digit grouping, e.g. ₹1,05,000. */
export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
