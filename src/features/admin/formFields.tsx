import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { useSession } from '../auth/useSession';

const SETUP_EDITOR_ROLES = ['OWNER', 'ADMIN'];

/** The owner and admins set up doctors, services and hours; reception only looks. */
export function useCanEditSetup() {
  const session = useSession();
  return SETUP_EDITOR_ROLES.includes(session.data?.user.role ?? '');
}

/** Empty number fields become undefined, so the form can tell "blank" from 0. */
export const toNumber = (value: unknown) =>
  value === '' || value == null ? undefined : Number(value);

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: FieldError;
  input: UseFormRegisterReturn;
  className?: string;
  multiline?: boolean;
  type?: string;
  inputMode?: 'numeric' | 'decimal';
  step?: string;
  maxLength?: number;
  autoFocus?: boolean;
}

export function Field({
  id,
  label,
  hint,
  error,
  input,
  className = '',
  multiline = false,
  ...rest
}: FieldProps) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  const common = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': described || undefined,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          {...common}
          rows={2}
          maxLength={rest.maxLength}
          className="input mt-1 py-2.5"
          {...input}
        />
      ) : (
        <input {...common} type="text" className="input mt-1" {...rest} {...input} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 font-semibold text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}
