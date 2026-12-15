import type { SVGProps } from 'react';

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M63 17C55 12 43 11 33 16C18 23 9 38 11 55C13 74 29 89 49 89C66 89 80 79 85 65C86 61 83 59 80 62C74 70 65 76 53 76C38 76 27 65 26 51C25 38 33 26 45 23C51 22 57 22 61 24C66 26 68 20 63 17Z"
      />
      <circle cx="81" cy="21" r="9" fill="#d4506a" />
    </svg>
  );
}
