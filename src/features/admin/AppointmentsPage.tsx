import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAdminAppointments, updateAppointmentStatus } from '../../lib/api';
import type { AdminAppointment, AppointmentStatus } from '../../lib/types';
import {
  addDaysToKey,
  dateKeyInZone,
  formatDateLong,
} from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { useSession } from '../auth/useSession';
import { AgendaList } from './AgendaList';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader } from './ui';

type RangeKey = 'today' | 'week' | 'twoWeeks';

const RANGE_LABELS: Record<RangeKey, string> = {
  today: es.admin.filterToday,
  week: es.admin.filterWeek,
  twoWeeks: es.admin.filterTwoWeeks,
};

const RANGE_DAYS: Record<RangeKey, number> = {
  today: 0,
  week: 6,
  twoWeeks: 13,
};

interface ActionSpec {
  status: AppointmentStatus;
  label: string;
  variant: 'primary' | 'secondary' | 'ghost';
}

function actionsFor(status: AppointmentStatus): ActionSpec[] {
  switch (status) {
    case 'PENDING':
      return [
        { status: 'CONFIRMED', label: es.admin.actionConfirm, variant: 'primary' },
        { status: 'CANCELLED', label: es.admin.actionCancel, variant: 'ghost' },
      ];
    case 'CONFIRMED':
      return [
        { status: 'COMPLETED', label: es.admin.actionComplete, variant: 'secondary' },
        { status: 'NO_SHOW', label: es.admin.actionNoShow, variant: 'ghost' },
        { status: 'CANCELLED', label: es.admin.actionCancel, variant: 'ghost' },
      ];
    default:
      return [];
  }
}

function AppointmentActions({
  appointment,
  isUpdating,
  onAction,
}: {
  appointment: AdminAppointment;
  isUpdating: boolean;
  onAction: (status: AppointmentStatus) => void;
}) {
  const actions = actionsFor(appointment.status);
  return (
    <div className="flex flex-wrap items-center gap-1">
      {actions.map((action) => (
        <Button
          key={action.status}
          variant={action.variant}
          size="sm"
          disabled={isUpdating}
          onClick={() => onAction(action.status)}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}

/** Appointments arrive sorted, so consecutive ones share a day. */
function groupByDay(appointments: AdminAppointment[], timezone: string) {
  const days: { key: string; appointments: AdminAppointment[] }[] = [];
  for (const appointment of appointments) {
    const key = dateKeyInZone(new Date(appointment.startsAt), timezone);
    const last = days[days.length - 1];
    if (last?.key === key) last.appointments.push(appointment);
    else days.push({ key, appointments: [appointment] });
  }
  return days;
}

export function AppointmentsPage() {
  const session = useSession();
  const timezone = session.data?.clinic.timezone ?? 'America/Panama';
  const today = dateKeyInZone(new Date(), timezone);
  const [range, setRange] = useState<RangeKey>('week');

  const from = today;
  const to = addDaysToKey(today, RANGE_DAYS[range]);

  const appointments = useQuery({
    queryKey: ['admin', 'appointments', from, to],
    queryFn: () => fetchAdminAppointments({ from, to }),
  });

  const queryClient = useQueryClient();
  const updateStatus = useMutation({
    mutationFn: ({
      appointment,
      status,
    }: {
      appointment: AdminAppointment;
      status: AppointmentStatus;
    }) => updateAppointmentStatus(appointment.id, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
  });

  const dayTitle = (key: string) => {
    const date = formatDateLong(`${key}T12:00:00.000Z`, 'UTC');
    if (key === today) return `${es.admin.today}, ${date}`;
    if (key === addDaysToKey(today, 1)) return `${es.admin.tomorrow}, ${date}`;
    return date;
  };

  const isUpdating = (appointment: AdminAppointment) =>
    updateStatus.isPending &&
    updateStatus.variables?.appointment.id === appointment.id;

  const onAction = (appointment: AdminAppointment, status: AppointmentStatus) =>
    updateStatus.mutate({ appointment, status });

  return (
    <div>
      <PageHeader
        title={es.admin.appointmentsTitle}
        hint={es.admin.appointmentsHint}
      />

      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label={es.admin.appointmentsTitle}
      >
        {(Object.keys(RANGE_LABELS) as RangeKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={range === key}
            onClick={() => setRange(key)}
            className={`min-h-11 cursor-pointer rounded-btn border px-4 font-semibold transition-colors duration-150 ${
              range === key
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-input bg-card hover:border-primary'
            }`}
          >
            {RANGE_LABELS[key]}
          </button>
        ))}
      </div>

      {updateStatus.isError && (
        <p role="alert" className="mb-4 font-semibold text-destructive">
          {es.admin.updateError}
        </p>
      )}

      {appointments.isLoading ? (
        <LoadingBlock />
      ) : appointments.isError || !appointments.data ? (
        <ErrorBlock onRetry={() => appointments.refetch()} />
      ) : appointments.data.length === 0 ? (
        <EmptyBlock
          title={es.admin.emptyAppointments}
          hint={es.admin.emptyAppointmentsHint}
        />
      ) : (
        <div className="flex flex-col gap-8">
          {groupByDay(appointments.data, timezone).map((day) => (
            <section key={day.key}>
              <h2 className="mb-3 font-display text-2xl font-bold first-letter:uppercase">
                {dayTitle(day.key)}
              </h2>
              <AgendaList
                appointments={day.appointments}
                timezone={timezone}
                renderActions={(appointment) =>
                  actionsFor(appointment.status).length > 0 && (
                    <AppointmentActions
                      appointment={appointment}
                      isUpdating={isUpdating(appointment)}
                      onAction={(status) => onAction(appointment, status)}
                    />
                  )
                }
              />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
