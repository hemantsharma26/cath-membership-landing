import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';
import styles from './ApplicationForm.module.css';

interface FieldProps {
  label: string;
  name: string;
  error?: string;
  fullWidth?: boolean;
}

function FieldShell({ label, name, error, fullWidth, children }: FieldProps & { children: ReactNode }) {
  return (
    <label className={cx(styles.field, fullWidth && styles.full)}>
      {label}
      {children}
      {error && (
        <span id={`${name}-error`} className={styles.fieldError}>
          {error}
        </span>
      )}
    </label>
  );
}

const errorProps = (name: string, error?: string) => ({
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${name}-error` : undefined,
});

export function TextField({
  label,
  name,
  error,
  fullWidth,
  ...input
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell label={label} name={name} error={error} fullWidth={fullWidth}>
      <input name={name} {...errorProps(name, error)} {...input} />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  name,
  error,
  fullWidth,
  ...textarea
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell label={label} name={name} error={error} fullWidth={fullWidth}>
      <textarea name={name} {...errorProps(name, error)} {...textarea} />
    </FieldShell>
  );
}

export function Checkbox({ children, ...input }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label>
      <input type="checkbox" {...input} />
      <span>{children}</span>
    </label>
  );
}
