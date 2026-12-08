import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSlots } from '../../../lib/api';
import type { Slot } from '../../../lib/types';
import { buildDays, formatDateShort, formatTime } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Spinner } from '../../../components/Spinner';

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
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2"
        role="tablist"
        aria-label={es.booking.chooseDate}
      >
        {days.map((day) => {
          const isSelected = day.key === selectedKey;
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
              className={`flex min-w-[3.5rem] shrink-0 cursor-pointer flex-col items-center gap-1 rounded-lg border px-3 py-2 shadow-sm transition-colors duration-200 ${
                isSelected
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-border bg-card text-card-foreground hover:border-primary/50 hover:bg-primary-soft'
              }`}
            >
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
        </p>
      </div>

      {slotsQuery.isLoading ? (
        <div className="flex justify-center py-10" role="status">
          <Spinner className="h-7 w-7 text-primary" />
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
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
          {slotsQuery.data.map((slot) => {
            const isSelected = slot.startsAt === selectedSlot?.startsAt;
            return (
              <button
                key={slot.startsAt}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSlot(slot)}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold shadow-sm transition-colors duration-200 ${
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

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          {es.common.back}
        </Button>
        <Button
          onClick={() => selectedSlot && onConfirm(selectedSlot)}
          disabled={!selectedSlot}
        >
          {es.common.next}
        </Button>
      </div>
    </div>
  );
}
