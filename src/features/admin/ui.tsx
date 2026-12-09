import type { ReactNode } from 'react';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Spinner } from '../../components/Spinner';
import type { AppointmentStatus } from '../../lib/types';

export function PageHeader({
  title,
  hint,
  actions,
}: {
  title: string;
  hint?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      {actions && <div className="w-full sm:w-auto">{actions}</div>}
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
    <div className="card p-6 text-center">
      <p className="font-semibold">{es.admin.error}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-3" onClick={onRetry}>
          {es.common.retry}
        </Button>
      )}
    </div>
  );
}

export function EmptyBlock({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="card border-dashed p-8 text-center">
      <p className="font-semibold">{title}</p>
      {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  PENDING: es.admin.statusPending,
  CONFIRMED: es.admin.statusConfirmed,
  CANCELLED: es.admin.statusCancelled,
  COMPLETED: es.admin.statusCompleted,
  NO_SHOW: es.admin.statusNoShow,
};

const STATUS_CLASSES: Record<AppointmentStatus, string> = {
  PENDING: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  CONFIRMED: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
  CANCELLED: 'bg-red-50 text-red-700 ring-red-600/20',
  COMPLETED: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  NO_SHOW: 'bg-orange-50 text-orange-800 ring-orange-600/20',
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_CLASSES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
