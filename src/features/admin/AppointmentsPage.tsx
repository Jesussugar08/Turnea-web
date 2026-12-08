import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAdminAppointments, updateAppointmentStatus } from '../../lib/api';
import type { AdminAppointment, AppointmentStatus } from '../../lib/types';
import {
  addDaysToKey,
  dateKeyInZone,
  formatDateLong,
  formatDateShort,
  formatTime,
} from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { useSession } from '../auth/useSession';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader, StatusBadge } from './ui';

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
        { status: 'COMPLETED', label: es.admin.actionComplete, variant: 'primary' },
        { status: 'NO_SHOW', label: es.admin.actionNoShow, variant: 'secondary' },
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
  if (actions.length === 0) {
    return <span className="text-xs text-muted-foreground">—</span>;
  }
  return (
    <div className="flex flex-wrap justify-end gap-1.5">
      {actions.map((action) => (
        <Button
          key={action.status}
          variant={action.variant}
          className="px-2.5 py-1.5 text-xs"
          disabled={isUpdating}
          onClick={() => onAction(action.status)}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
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
        className="mb-4 flex flex-wrap gap-2"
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
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm transition-colors duration-200 ${
              range === key
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border bg-card text-foreground hover:bg-muted'
            }`}
          >
            {RANGE_LABELS[key]}
          </button>
        ))}
      </div>

      {updateStatus.isError && (
        <p role="alert" className="mb-3 text-sm text-destructive">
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
        <>
          {/* Mobile: cards */}
          <ul className="flex flex-col gap-3 lg:hidden">
            {appointments.data.map((appointment) => (
              <li
                key={appointment.id}
                className="card p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      {formatTime(appointment.startsAt, timezone)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateLong(appointment.startsAt, timezone)}
                    </p>
                  </div>
                  <StatusBadge status={appointment.status} />
                </div>

                <p className="mt-3 font-medium">
                  {appointment.patient.fullName}
                </p>
                <a
                  href={`tel:${appointment.patient.phone}`}
                  className="text-sm text-muted-foreground hover:underline"
                >
                  {appointment.patient.phone}
                </a>
                <p className="mt-2 text-sm">
                  {appointment.service.name} · {appointment.doctor.displayName}
                </p>

                <div className="mt-3 border-t border-border/60 pt-3">
                  <AppointmentActions
                    appointment={appointment}
                    isUpdating={isUpdating(appointment)}
                    onAction={(status) => onAction(appointment, status)}
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="card hidden overflow-x-auto lg:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {es.admin.tableDateTime}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {es.admin.tablePatient}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {es.admin.tableService}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {es.admin.tableDoctor}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {es.admin.tableStatus}
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    {es.admin.tableActions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {appointments.data.map((appointment) => (
                  <tr
                    key={appointment.id}
                    className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40"
                  >
                    <td className="whitespace-nowrap px-4 py-3">
                      <p className="font-semibold">
                        {formatTime(appointment.startsAt, timezone)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateShort(appointment.startsAt, timezone)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{appointment.patient.fullName}</p>
                      <a
                        href={`tel:${appointment.patient.phone}`}
                        className="text-xs text-muted-foreground hover:underline"
                      >
                        {appointment.patient.phone}
                      </a>
                    </td>
                    <td className="px-4 py-3">{appointment.service.name}</td>
                    <td className="px-4 py-3">{appointment.doctor.displayName}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={appointment.status} />
                    </td>
                    <td className="px-4 py-3">
                      <AppointmentActions
                        appointment={appointment}
                        isUpdating={isUpdating(appointment)}
                        onAction={(status) => onAction(appointment, status)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
