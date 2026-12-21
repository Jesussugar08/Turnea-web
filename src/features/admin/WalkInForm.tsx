import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { createStaffAppointment } from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import type { AdminAppointment, FreeGap } from '../../lib/types';
import { clockInZone, formatDuration, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';

const walkInSchema = z.object({
  serviceId: z.string().min(1),
  time: z.string().regex(/^\d{2}:\d{2}$/, es.admin.walkInTimeError),
  fullName: z.string().trim().min(1, es.admin.walkInNameError).max(160),
  phone: z.string().trim().min(6, es.booking.errors.phone).max(30),
});
type WalkInValues = z.infer<typeof walkInSchema>;

const toMinutes = (clock: string) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3));

interface WalkInFormProps {
  doctorId: string;
  gap: FreeGap;
  timezone: string;
  onDone: (appointment: AdminAppointment, typedName: string) => void;
  onCancel: () => void;
}

/** Registers a patient without an appointment in a doctor's free space. */
export function WalkInForm({ doctorId, gap, timezone, onDone, onCancel }: WalkInFormProps) {
  const queryClient = useQueryClient();
  const gapStart = clockInZone(gap.startsAt, timezone);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<WalkInValues>({
    resolver: zodResolver(walkInSchema),
    defaultValues: {
      serviceId: gap.services[0]?.id ?? '',
      time: gapStart,
      fullName: '',
      phone: '',
    },
  });

  const create = useMutation({
    mutationFn: createStaffAppointment,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });

  const onSubmit = handleSubmit((values) => {
    const offset = toMinutes(values.time) - toMinutes(gapStart);
    const service = gap.services.find((option) => option.id === values.serviceId);
    if (offset < 0 || offset + (service?.durationMinutes ?? 0) > gap.minutes) {
      setError(
        'time',
        { message: `${es.admin.walkInDoesNotFit} ${formatTime(gap.endsAt, timezone)}` },
        { shouldFocus: true },
      );
      return;
    }
    create.mutate(
      {
        doctorId,
        serviceId: values.serviceId,
        startsAt: new Date(new Date(gap.startsAt).getTime() + offset * 60_000).toISOString(),
        patient: { fullName: values.fullName, phone: values.phone },
      },
      { onSuccess: (appointment) => onDone(appointment, values.fullName) },
    );
  });

  const field = (name: keyof WalkInValues) => ({
    id: `walkin-${name}`,
    className: 'input mt-1',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `walkin-${name}-error` : undefined,
    ...register(name),
  });
  const errorOf = (name: keyof WalkInValues) =>
    errors[name] && (
      <p id={`walkin-${name}-error`} className="mt-1 font-semibold text-destructive">
        {errors[name]?.message}
      </p>
    );

  return (
    <form className="mt-3" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_9rem]">
        <div>
          <label htmlFor="walkin-fullName" className="font-semibold">
            {es.admin.walkInName}
          </label>
          {/* Opened on purpose by a button, so typing can start right away. */}
          <input {...field('fullName')} type="text" autoComplete="off" autoFocus />
          {errorOf('fullName')}
        </div>
        <div>
          <label htmlFor="walkin-phone" className="font-semibold">
            {es.booking.phone}
          </label>
          <input {...field('phone')} type="tel" autoComplete="off" />
          {errorOf('phone')}
        </div>
        <div>
          <label htmlFor="walkin-serviceId" className="font-semibold">
            {es.booking.service}
          </label>
          <select {...field('serviceId')}>
            {gap.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} ({formatDuration(service.durationMinutes, es.common.minutes)})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="walkin-time" className="font-semibold">
            {es.admin.walkInTime}
          </label>
          <input {...field('time')} type="time" />
          {errorOf('time')}
        </div>
      </div>

      {create.isError && (
        <p role="alert" className="mt-4 font-semibold text-destructive">
          {create.error instanceof ApiError && create.error.code === 'SLOT_UNAVAILABLE'
            ? es.admin.walkInTaken
            : es.admin.walkInError}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button type="submit" disabled={create.isPending}>
          {create.isPending ? es.admin.walkInSaving : es.admin.walkInSave}
        </Button>
        <Button variant="ghost" className="px-3" onClick={onCancel} disabled={create.isPending}>
          {es.common.cancel}
        </Button>
      </div>
    </form>
  );
}
