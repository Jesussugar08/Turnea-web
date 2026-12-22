import type { ReactNode } from 'react';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Spinner } from '../../components/Spinner';
import type { AppointmentStatus } from '../../lib/types';

export function PageHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-6">
      <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight first-letter:uppercase sm:text-5xl">
        {title}
      </h1>
      {hint && <p className="mt-2 text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function LoadingBlock() {
  return (
    <div className="flex justify-center py-16" role="status">
      <span className="sr-only">{es.common.loading}</span>
      <Spinner className="h-8 w-8 text-primary" />
    </div>
  );
}

export function ErrorBlock({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="border-l-4 border-destructive py-2 pl-4" role="alert">
      <p className="font-semibold">{es.admin.error}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-3" onClick={onRetry}>
          {es.common.retry}
        </Button>
      )}
    </div>
  );
}

export function EmptyBlock({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-l-4 border-border py-2 pl-4">
      <p className="font-semibold">{title}</p>
      {hint && <p className="mt-1 text-muted-foreground">{hint}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  PENDING: es.admin.statusPending,
  CONFIRMED: es.admin.statusConfirmed,
  CANCELLED: es.admin.statusCancelled,
  COMPLETED: es.admin.statusCompleted,
  NO_SHOW: es.admin.statusNoShow,
};

/* Hollow = still needs someone to act; filled = settled. */
const STATUS_DOT: Record<AppointmentStatus, string> = {
  PENDING: 'border-warning',
  CONFIRMED: 'border-primary bg-primary',
  CANCELLED: 'border-destructive bg-destructive',
  COMPLETED: 'border-muted-foreground bg-muted-foreground',
  NO_SHOW: 'border-warning bg-warning',
};

const STATUS_TEXT: Record<AppointmentStatus, string> = {
  PENDING: 'text-warning',
  CONFIRMED: 'text-primary',
  CANCELLED: 'text-destructive',
  COMPLETED: 'text-muted-foreground',
  NO_SHOW: 'text-warning',
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${STATUS_TEXT[status]}`}
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full border-2 ${STATUS_DOT[status]}`}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}
