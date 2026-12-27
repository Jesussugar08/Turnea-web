import { useState } from 'react';
import { es } from '../../i18n/es';

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="min-h-11 shrink-0 cursor-pointer px-2 font-semibold text-primary underline-offset-4 hover:underline"
      onClick={() => {
        void navigator.clipboard?.writeText(value).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {/* The visible word starts the name, so voice control can use it. */}
      <span aria-live="polite">{copied ? es.platform.copied : es.platform.copy}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}

/**
 * Login details for a clinic owner, with a temporary password that is shown
 * only here, once.
 */
export function OneTimeCredentials({
  email,
  password,
  slug,
}: {
  email: string;
  password: string;
  slug?: string;
}) {
  const origin = window.location.origin;
  const rows = [
    { label: es.platform.panelUrl, value: `${origin}/login` },
    ...(slug ? [{ label: es.platform.bookingUrl, value: `${origin}/reservar/${slug}` }] : []),
    { label: es.platform.user, value: email },
    { label: es.platform.temporaryPassword, value: password, strong: true },
  ];
  return (
    <div className="border-l-4 border-primary bg-card py-3 pl-4 pr-2">
      <p className="text-muted-foreground">{es.platform.createdHint}</p>
      <dl className="mt-3 divide-y divide-border">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center gap-x-3 py-1.5">
            <dt className="w-full shrink-0 font-semibold sm:w-40">{row.label}</dt>
            <dd className="flex min-w-0 flex-1 items-center justify-between gap-x-3">
              <span
                className={`min-w-0 break-all ${row.strong ? 'font-display text-2xl font-bold tracking-wide' : ''}`}
              >
                {row.value}
              </span>
              <CopyButton value={row.value} label={row.label} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-muted-foreground">{es.platform.mustChangeNote}</p>
    </div>
  );
}
