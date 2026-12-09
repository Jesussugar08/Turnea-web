import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSlots } from '../../../lib/api';
import type { Slot } from '../../../lib/types';
import { buildDays, formatDateShort, formatTime } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Skeleton } from '../../../components/Skeleton';

interface SlotStepProps {
  slug: string;
  timezone: string;
  doctorId: string;
  serviceId: string;
  onConfirm: (slot: Slot) => void;
  onBack: () => void;
}

export function SlotStep({
  slug,
  timezone,
  doctorId,
  serviceId,
  onConfirm,
  onBack,
}: SlotStepProps) {
  const days = buildDays(14, timezone);
  const [selectedKey, setSelectedKey] = useState<string>(
    days[0]?.key ?? '',
  );
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  const slotsQuery = useQuery({
    queryKey: ['slots', slug, doctorId, serviceId, selectedKey],
    queryFn: () =>
      fetchSlots({
        slug,
        doctorId,
        serviceId,
        date: selectedKey,
      }),
    enabled: selectedKey !== '',
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold">{es.booking.chooseDate}</h2>
      </div>

      <div
        className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6"
        role="tablist"
        aria-label={es.booking.chooseDate}
      >
        {days.map((day, index) => {
          const isSelected = day.key === selectedKey;
          const relativeLabel =
            index === 0
              ? es.booking.today
              : index === 1
                ? es.booking.tomorrow
                : '\u00A0';
          return (
            <button
              key={day.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedKey(day.key);
                setSelectedSlot(null);
              }}
              className={`flex min-w-[3.75rem] shrink-0 snap-start cursor-pointer flex-col items-center gap-0.5 rounded-lg border px-3 py-2 shadow-sm transition-colors duration-200 ${
                isSelected
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-border bg-card text-card-foreground hover:border-primary/50 hover:bg-primary-soft'
              }`}
            >
              <span
                className={`text-[10px] font-semibold uppercase tracking-wide ${
                  isSelected ? 'text-accent-foreground/80' : 'text-muted-foreground'
                }`}
              >
                {relativeLabel}
              </span>
              <span className="text-xs font-medium">{day.weekday}</span>
              <span className="text-lg font-bold leading-none">{day.day}</span>
              <span className="text-xs">{day.month}</span>
            </button>
          );
        })}
      </div>

      <div>
        <h3 className="font-semibold">{es.booking.chooseTime}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {formatDateShort(`${selectedKey}T12:00:00.000Z`, timezone)}
          <span aria-hidden="true"> · </span>
          <span className="text-xs">{es.booking.localTime}</span>
        </p>
      </div>

      {slotsQuery.isLoading ? (
        <div
          className="grid grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5"
          role="status"
          aria-label={es.common.loading}
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton key={index} className="h-11 w-full" />
          ))}
        </div>
      ) : slotsQuery.isError ? (
        <div className="card p-6 text-center">
          <p className="font-semibold text-card-foreground">
            {es.booking.errors.slots}
          </p>
          <Button
            variant="secondary"
            className="mt-3"
            onClick={() => slotsQuery.refetch()}
          >
            {es.common.retry}
          </Button>
        </div>
      ) : slotsQuery.data && slotsQuery.data.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5">
          {slotsQuery.data.map((slot) => {
            const isSelected = slot.startsAt === selectedSlot?.startsAt;
            return (
              <button
                key={slot.startsAt}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSlot(slot)}
                className={`min-h-11 cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold shadow-sm transition-colors duration-200 ${
                  isSelected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-card text-card-foreground hover:border-primary/50 hover:bg-primary-soft'
                }`}
              >
                {formatTime(slot.startsAt, timezone)}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="card p-6 text-center">
          <p className="font-semibold text-card-foreground">
            {es.booking.noSlots}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {es.booking.noSlotsHint}
          </p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="ghost" className="w-full sm:w-auto" onClick={onBack}>
          {es.common.back}
        </Button>
        <Button
          className="w-full sm:w-auto"
          onClick={() => selectedSlot && onConfirm(selectedSlot)}
          disabled={!selectedSlot}
        >
          {es.common.next}
        </Button>
      </div>
    </div>
  );
}
