export interface PartyDiscount {
  /** Label shown on the selector, e.g. "6+". */
  label: string;
  percent: number;
  description: string;
}

/** Food discount by number of diners. Buffets, brunch and set menus are excluded. */
export const PARTY_DISCOUNTS: readonly PartyDiscount[] = [
  { label: '1', percent: 10, description: 'off when you dine alone' },
  { label: '2', percent: 50, description: 'off for a table of two' },
  { label: '3', percent: 33, description: 'off for a table of three' },
  { label: '4', percent: 25, description: 'off for a table of four' },
  { label: '5', percent: 20, description: 'off for a table of five' },
  { label: '6+', percent: 15, description: 'off for six or more' },
];

export const MAX_PARTY_DISCOUNT = Math.max(...PARTY_DISCOUNTS.map((d) => d.percent));
