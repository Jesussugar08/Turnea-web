import type { ReactNode } from 'react';
import type { PublicDoctor, PublicService, Slot } from '../../lib/types';
import { formatDateLong, formatDuration, formatPrice, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';
import { Ticket } from '../../components/Ticket';
import type { TicketRow } from '../../components/Ticket';

interface BookingSummaryProps {
  clinicName: string;
  service: PublicService | null;
  doctor: PublicDoctor | null;
  slot: Slot | null;
  timezone: string;
  currentStep: number;
  onEdit: (step: number) => void;
}

/** The turno being filled in: it answers "what am I booking?" at every step. */
export function BookingSummary({
  clinicName,
  service,
  doctor,
  slot,
  timezone,
  currentStep,
  onEdit,
}: BookingSummaryProps) {
  const editButton = (step: number, label: string): ReactNode =>
    step < currentStep ? (
      <button
        type="button"
        onClick={() => onEdit(step)}
        aria-label={`${es.booking.summaryEdit} ${label.toLowerCase()}`}
        className="-my-2 shrink-0 cursor-pointer py-2 text-sm font-semibold underline underline-offset-4 hover:no-underline"
      >
        {es.booking.summaryEdit}
      </button>
    ) : undefined;

  const rows: TicketRow[] = [
    {
      label: es.booking.service,
      value: service?.name ?? es.booking.summaryPending,
      hint: service
        ? `${formatDuration(service.durationMinutes, es.common.minutes)}, ${formatPrice(service.priceUsd, es.common.free)}`
        : undefined,
      action: service && editButton(0, es.booking.service),
    },
    {
      label: es.booking.doctor,
      value: doctor?.displayName ?? es.booking.summaryPending,
      hint: doctor?.specialty ?? undefined,
      action: doctor && editButton(1, es.booking.doctor),
    },
  ];

  return (
    <Ticket
      heading={clinicName}
      time={slot ? formatTime(slot.startsAt, timezone) : undefined}
      date={slot ? formatDateLong(slot.startsAt, timezone) : undefined}
      emptyLabel={es.booking.summaryNoTime}
      dateAction={slot && editButton(2, es.booking.stepSchedule)}
      rows={rows}
    />
  );
}
