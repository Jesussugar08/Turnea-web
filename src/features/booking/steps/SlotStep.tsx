import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSlots } from '../../../lib/api';
import type { Slot } from '../../../lib/types';
import { buildDays, dateKeyInZone, formatDateLong, formatTime, hourInZone } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Skeleton } from '../../../components/Skeleton';
import { TimeText } from '../../../components/TimeText';
import { StepActions, StepEmpty, StepHeading } from '../StepLayout';

interface SlotStepProps {
  slug: string;
  timezone: string;
  doctorId: string;
  serviceId: string;
  /** The time chosen before, when coming back to this step. */
  initialSlot: Slot | null;
  onConfirm: (slot: Slot) => void;
  onBack: () => void;
}

export function SlotStep({
  slug,
  timezone,
  doctorId,
  serviceId,
  initialSlot,
  onConfirm,
  onBack,
}: SlotStepProps) {
  const days = buildDays(14, timezone);
  const [selectedKey, setSelectedKey] = useState<string>(() =>
    initialSlot
      ? dateKeyInZone(new Date(initialSlot.startsAt), timezone)
      : (days[0]?.key ?? ''),
  );
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(initialSlot);

  const slotsQuery = useQuery({
    queryKey: ['slots', slug, doctorId, serviceId, selectedKey],
    queryFn: () => fetchSlots({ slug, doctorId, serviceId, date: selectedKey }),
    enabled: selectedKey !== '',
  });

  const selectDay = (key: string) => {
    setSelectedKey(key);
    setSelectedSlot(null);
  };

  const slots = slotsQuery.data ?? [];
  const periods = [
    {
      label: es.booking.morning,
      slots: slots.filter((slot) => hourInZone(slot.startsAt, timezone) < 12),
    },
    {
      label: es.booking.afternoon,
      slots: slots.filter((slot) => hourInZone(slot.startsAt, timezone) >= 12),
    },
  ].filter((period) => period.slots.length > 0);

  const nextDay = days[days.findIndex((day) => day.key === selectedKey) + 1];

  return (
    <div className="flex flex-col gap-6">
      <StepHeading title={es.booking.chooseDate} hint={es.booking.localTime} />

      {/* Two weeks, seven per row, so each column is always the same weekday. */}
      <div
        className="grid grid-cols-7 gap-1 sm:gap-2"
        role="tablist"
        aria-label={es.booking.chooseDate}
      >
        {days.map((day, index) => {
          const isSelected = day.key === selectedKey;
          return (
            <button
              key={day.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={formatDateLong(`${day.key}T12:00:00.000Z`, 'UTC')}
              onClick={() => selectDay(day.key)}
              className={`flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-btn border transition-colors duration-150 ${
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-transparent bg-card hover:border-primary'
              }`}
            >
              <span className="text-sm leading-tight">
                {index === 0 ? es.booking.today.toLowerCase() : day.weekday}
              </span>
              <span className="font-display text-2xl font-bold leading-tight tabular-nums">
                {day.day}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        <h2 className="font-display text-2xl font-bold first-letter:uppercase">
          {formatDateLong(`${selectedKey}T12:00:00.000Z`, 'UTC')}
        </h2>

        <div className="mt-3">
          {slotsQuery.isLoading ? (
            <div
              className="grid grid-cols-3 gap-2 sm:grid-cols-4"
              role="status"
              aria-label={es.common.loading}
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </div>
          ) : slotsQuery.isError ? (
            <StepEmpty
              title={es.booking.errors.slots}
              action={
                <Button variant="secondary" onClick={() => slotsQuery.refetch()}>
                  {es.common.retry}
                </Button>
              }
            />
          ) : periods.length > 0 ? (
            <div className="flex flex-col gap-5">
              {periods.map((period) => (
                <section key={period.label}>
                  <h3 className="mb-2 text-muted-foreground">{period.label}</h3>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {period.slots.map((slot) => {
                      const isSelected = slot.startsAt === selectedSlot?.startsAt;
                      return (
                        <button
                          key={slot.startsAt}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedSlot(slot)}
                          className={`min-h-12 cursor-pointer rounded-btn border text-2xl transition-colors duration-150 ${
                            isSelected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-input bg-card hover:border-primary hover:bg-primary-soft'
                          }`}
                        >
                          <TimeText value={formatTime(slot.startsAt, timezone)} />
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <StepEmpty
              title={es.booking.noSlots}
              hint={es.booking.noSlotsHint}
              action={
                nextDay && (
                  <Button variant="secondary" onClick={() => selectDay(nextDay.key)}>
                    {es.booking.nextDay}
                  </Button>
                )
              }
            />
          )}
        </div>
      </div>

      <StepActions
        onBack={onBack}
        onNext={() => selectedSlot && onConfirm(selectedSlot)}
        nextDisabled={!selectedSlot}
      />
    </div>
  );
}
