import type { PublicDoctor, PublicService, Slot } from '../../lib/types';
import { formatDateShort, formatDuration, formatPrice, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';

interface BookingSummaryProps {
  service: PublicService | null;
  doctor: PublicDoctor | null;
  slot: Slot | null;
  timezone: string;
  currentStep: number;
  onEdit?: (step: number) => void;
  showHeader?: boolean;
}

interface SummaryRowProps {
  label: string;
  value: string;
  hint?: string;
  onEdit?: () => void;
}

function SummaryRow({ label, value, hint, onEdit }: SummaryRowProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right">
        <span className="block break-words font-medium text-card-foreground">
          {value}
        </span>
        {hint && (
          <span className="block text-xs text-muted-foreground">{hint}</span>
        )}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="mt-0.5 cursor-pointer text-xs font-semibold text-primary underline-offset-2 transition-colors duration-200 hover:underline"
          >
            {es.booking.summaryEdit}
          </button>
        )}
      </dd>
    </div>
  );
}

/**
 * Persistent recap of the appointment. It answers "what am I booking?" at
 * every step, which is the main source of hesitation in a wizard.
 */
export function BookingSummary({
  service,
  doctor,
  slot,
  timezone,
  currentStep,
  onEdit,
  showHeader = true,
}: BookingSummaryProps) {
  const canEdit = currentStep < 3 && !!onEdit;
  const isEmpty = !service && !doctor && !slot;

  return (
    <div className="flex flex-col gap-4">
      {showHeader && (
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {es.booking.summaryTitle}
          </h2>
          <span className="text-xs font-medium text-muted-foreground">
            {currentStep + 1} / 5
          </span>
        </div>
      )}

      {isEmpty ? (
        <p className="text-sm text-muted-foreground">{es.booking.summaryEmpty}</p>
      ) : (
        <dl className="flex flex-col gap-3 text-sm">
          {service && (
            <SummaryRow
              label={es.booking.service}
              value={service.name}
              hint={formatDuration(service.durationMinutes, es.common.minutes)}
              onEdit={canEdit ? () => onEdit?.(0) : undefined}
            />
          )}
          {doctor && (
            <SummaryRow
              label={es.booking.doctor}
              value={doctor.displayName}
              hint={doctor.specialty ?? undefined}
              onEdit={canEdit ? () => onEdit?.(1) : undefined}
            />
          )}
          {slot && (
            <>
              <SummaryRow
                label={es.booking.date}
                value={formatDateShort(slot.startsAt, timezone)}
                onEdit={canEdit ? () => onEdit?.(2) : undefined}
              />
              <SummaryRow
                label={es.booking.time}
                value={formatTime(slot.startsAt, timezone)}
              />
            </>
          )}
        </dl>
      )}

      {service && (
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3 text-sm">
          <span className="text-muted-foreground">{es.booking.summaryTotal}</span>
          <span className="font-bold text-card-foreground">
            {formatPrice(service.priceUsd, es.common.free)}
          </span>
        </div>
      )}
    </div>
  );
}
