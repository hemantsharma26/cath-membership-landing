export interface FlatRate {
  title: string;
  note?: string;
  percent: number;
}

export const FLAT_RATES: readonly FlatRate[] = [
  { title: 'Polo Lounge Happy Hours', note: 'Monday to Sunday, 11 AM to 8 PM, alcoholic beverages only', percent: 25 },
  { title: 'Beverages', note: 'Soft beverages and alcohol', percent: 20 },
  { title: 'Sunday Brunch and lunch', percent: 20 },
  { title: 'Lunch and dinner buffet, set menu', percent: 20 },
  { title: 'Sidewalk and Sidewalk Pastry Shop', percent: 20 },
  { title: 'Club Olympus and Salon', percent: 20 },
  { title: 'Laundry and Fiori Flower Shop', percent: 20 },
];
