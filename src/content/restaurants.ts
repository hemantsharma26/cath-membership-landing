/**
 * Restaurant logos as printed on the membership form, in its order (rows of three, two, three).
 * `print` is each logo's width on the form, which keeps their sizes in proportion to one another.
 */
export const RESTAURANTS = [
  { id: 'la-piazza', name: 'La Piazza', print: 363, width: 706, height: 359 },
  { id: 'tks', name: "TK's Oriental Grill", print: 265, width: 514, height: 458 },
  { id: 'syrah', name: 'Syrah', print: 228, width: 456, height: 464 },
  { id: 'aangan-reloaded', name: 'Aangan Reloaded', print: 415, width: 835, height: 291 },
  { id: 'the-china-kitchen', name: 'The China Kitchen', print: 825, width: 1641, height: 135 },
  { id: 'cafe', name: 'Café', print: 285, width: 561, height: 305 },
  { id: 'polo-lounge', name: 'Polo Lounge', print: 295, width: 598, height: 440 },
  { id: 'sidewalk', name: 'Sidewalk', print: 460, width: 922, height: 223 },
] as const;
