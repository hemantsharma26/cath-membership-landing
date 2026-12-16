import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';
import styles from './Button.module.css';

type Variant = 'solid' | 'ghost' | 'outline' | 'quiet';

interface StyleProps {
  variant?: Variant;
  compact?: boolean;
}

function buttonClass({ variant = 'solid', compact }: StyleProps, extra?: string) {
  return cx(styles.button, variant !== 'solid' && styles[variant], compact && styles.compact, extra);
}

export function ButtonLink({
  variant,
  compact,
  className,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClass({ variant, compact }, className)} data-ripple {...props} />;
}

export function Button({
  variant,
  compact,
  className,
  type = 'button',
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass({ variant, compact }, className)} data-ripple {...props} />;
}
