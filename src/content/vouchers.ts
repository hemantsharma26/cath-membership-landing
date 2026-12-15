import type { Voucher } from '@/domain/vouchers';

export const VOUCHERS: readonly Voucher[] = [
  { type: 'complimentary', quantity: 1, title: 'Royal Escape', detail: 'Complimentary room night in a King Room' },
  { type: 'complimentary', quantity: 2, title: 'Signature Chocolate Truffle Cake', detail: 'Complimentary, 1 kg each' },
  {
    type: 'complimentary',
    quantity: 1,
    title: 'Treat for Two at Café',
    detail: 'Lunch buffet for two, Monday to Saturday',
  },
  { type: 'complimentary', quantity: 2, title: 'Celebrating Women', detail: 'Cosmopolitan cocktail at Polo Lounge' },
  { type: 'complimentary', quantity: 1, title: 'Bottle of house wine', detail: 'Complimentary' },
  {
    type: 'offer',
    quantity: 3,
    title: 'Friends & Family',
    detail: 'Share your membership benefits with friends and family',
  },
  { type: 'offer', quantity: 2, title: 'Ultimate Escape', detail: '30% off on spa and salon services' },
  {
    type: 'offer',
    quantity: 2,
    title: "Women Kitty / Gentlemen's Club Party",
    detail: 'Three course set menu at La Piazza or Syrah at a special price, lunch, Monday to Friday',
  },
  {
    type: 'offer',
    quantity: 1,
    title: 'TCK Unforgettable Experience',
    detail: '30% off on food and soft beverages, up to 10 guests',
  },
  {
    type: 'offer',
    quantity: 1,
    title: 'Birthday Month at Café',
    detail: '50% off on food and soft beverages, up to 10 guests',
  },
  { type: 'offer', quantity: 1, title: 'Birthday Month at La Piazza', detail: '50% off on food, up to 6 guests' },
  { type: 'offer', quantity: 1, title: 'Welcome to Syrah', detail: '50% off on food, up to 8 guests' },
  { type: 'offer', quantity: 1, title: 'Splendid Sunday Brunch', detail: '30% off on food, up to 6 guests' },
  {
    type: 'offer',
    quantity: 1,
    title: '30th Year of Bonanza',
    detail: '30% off on food and soft beverages at any F&B outlet, up to 8 guests, Monday to Thursday',
  },
];
