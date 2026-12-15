/** Contact details and navigation, as printed on the CATH membership form. */
export const site = {
  name: 'Club At The Hyatt',
  property: 'Hyatt Regency Delhi',
  since: 1994,
  email: 'cath.hrdelhi@hyatt.com',
  whatsapp: '917065143939',
  phones: [
    { label: '+91 11 6677 1336 / 1435', dial: '+911166771336' },
    { label: '+91 70651 43939', dial: '+917065143939' },
    { label: '+91 70650 00886', dial: '+917065000886' },
    { label: '+91 70426 69499', dial: '+917042669499' },
  ],
  instagram: { handle: '@hyattregencydelhi', url: 'https://www.instagram.com/hyattregencydelhi/' },
  nav: [
    { href: '#about', label: 'About' },
    { href: '#membership', label: 'Membership' },
    { href: '#dining', label: 'Dining privileges' },
    { href: '#vouchers', label: 'Vouchers' },
  ],
} as const;
