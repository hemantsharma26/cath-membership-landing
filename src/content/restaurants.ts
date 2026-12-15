export type Lettering = 'serif' | 'script' | 'caps';

export const RESTAURANTS: ReadonlyArray<{ name: string; lettering: Lettering }> = [
  { name: 'La Piazza', lettering: 'script' },
  { name: 'The China Kitchen', lettering: 'caps' },
  { name: 'Aangan Reloaded', lettering: 'script' },
  { name: "TK's", lettering: 'serif' },
  { name: 'Café', lettering: 'serif' },
  { name: 'Polo Lounge', lettering: 'caps' },
  { name: 'Sidewalk', lettering: 'script' },
  { name: 'Syrah', lettering: 'serif' },
];
