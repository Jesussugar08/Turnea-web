import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAdminAppointments, fetchAdminDoctors, updateAppointmentStatus } from '../../lib/api';
import type { AdminAppointment, AppointmentStatus } from '../../lib/types';
import { addDaysToKey, dateKeyInZone, formatDateLong } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { useSession } from '../auth/useSession';
import { AgendaList } from './AgendaList';
import { countByStatus, filterBeforeStatus } from './appointmentFilters';
import { SearchIcon } from './icons';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader, STATUS_LABELS } from './ui';

type RangeKey = 'today' | 'week' | 'twoWeeks';

const STATUSES = Object.keys(STATUS_LABELS) as AppointmentStatus[];

/** Filters live in the address, so they survive a reload or going back. */
function useFilterParams() {
  const [params, setParams] = useSearchParams();
  const rangeParam = params.get('rango');
  const statusParam = params.get('estado');
  const values = {
    range: (rangeParam && rangeParam in RANGE_DAYS ? rangeParam : 'week') as RangeKey,
    query: params.get('q') ?? '',
    status: (STATUSES.find((s) => s === statusParam) ?? '') as AppointmentStatus | '',
    doctorId: params.get('doctor') ?? '',
  };
  const keys = { range: 'rango', query: 'q', status: 'estado', doctorId: 'doctor' } as const;
  const set = (changes: Partial<typeof values>) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        for (const [name, value] of Object.entries(changes)) {
          const key = keys[name as keyof typeof keys];
          if (value && !(name === 'range' && value === 'week')) next.set(key, value);
          else next.delete(key);
        }
        return next;
      },
      { replace: true },
    );
  return [values, set] as const;
}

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
  const [filters, setFilters] = useFilterParams();
  const { range, query, status, doctorId } = filters;

  const from = today;
  const to = addDaysToKey(today, RANGE_DAYS[range]);

  const appointments = useQuery({
    queryKey: ['admin', 'appointments', from, to],
    queryFn: () => fetchAdminAppointments({ from, to }),
  });
  const doctors = useQuery({
    queryKey: ['admin', 'doctors'],
    queryFn: fetchAdminDoctors,
  });

  const beforeStatus = useMemo(
    () => filterBeforeStatus(appointments.data ?? [], { query, doctorId }),
    [appointments.data, query, doctorId],
  );
  const counts = countByStatus(beforeStatus);
  const shown = status ? beforeStatus.filter((a) => a.status === status) : beforeStatus;
  const isFiltering = Boolean(query.trim() || status || doctorId);
  const hasDoctorFilter = (doctors.data?.length ?? 0) > 1;
  const clearFilters = () => setFilters({ query: '', status: '', doctorId: '' });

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
    updateStatus.isPending && updateStatus.variables?.appointment.id === appointment.id;

  const onAction = (appointment: AdminAppointment, status: AppointmentStatus) =>
    updateStatus.mutate({ appointment, status });

  return (
    <div>
      <PageHeader title={es.admin.appointmentsTitle} hint={es.admin.appointmentsHint} />

      <div
        className="mb-5 flex flex-wrap gap-2"
        role="tablist"
        aria-label={es.admin.appointmentsTitle}
      >
        {(Object.keys(RANGE_LABELS) as RangeKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={range === key}
            onClick={() => setFilters({ range: key })}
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

      <div
        role="search"
        className="mb-3 grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_11rem_13rem]"
      >
        <div className="col-span-2 lg:col-span-1">
          <label htmlFor="appointments-search" className="font-semibold">
            {es.admin.searchLabel}
          </label>
          <div className="relative mt-1">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              id="appointments-search"
              type="search"
              autoComplete="off"
              className="input pl-11"
              placeholder={es.admin.searchPlaceholder}
              value={query}
              onChange={(e) => setFilters({ query: e.target.value })}
            />
          </div>
        </div>
        <div className={hasDoctorFilter ? '' : 'col-span-2 lg:col-span-1'}>
          <label htmlFor="appointments-status" className="font-semibold">
            {es.admin.filterStatus}
          </label>
          <select
            id="appointments-status"
            className="input mt-1"
            value={status}
            onChange={(e) => setFilters({ status: e.target.value as AppointmentStatus | '' })}
          >
            <option value="">
              {es.admin.filterAllStatuses} ({beforeStatus.length})
            </option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]} ({counts[s] ?? 0})
              </option>
            ))}
          </select>
        </div>
        {hasDoctorFilter && (
          <div>
            <label htmlFor="appointments-doctor" className="font-semibold">
              {es.admin.filterDoctor}
            </label>
            <select
              id="appointments-doctor"
              className="input mt-1"
              value={doctorId}
              onChange={(e) => setFilters({ doctorId: e.target.value })}
            >
              <option value="">{es.admin.filterAllDoctors}</option>
              {doctors.data?.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.displayName}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mb-8 flex min-h-11 flex-wrap items-center gap-x-4" aria-live="polite">
        {isFiltering && appointments.data && (
          <>
            <p className="text-muted-foreground">
              {shown.length} {es.admin.resultsOf} {appointments.data.length}{' '}
              {es.admin.resultsAppointments}
            </p>
            {shown.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                {es.admin.clearFilters}
              </Button>
            )}
          </>
        )}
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
        <EmptyBlock title={es.admin.emptyAppointments} hint={es.admin.emptyAppointmentsHint} />
      ) : shown.length === 0 ? (
        <EmptyBlock
          title={es.admin.noMatches}
          hint={es.admin.noMatchesHint}
          action={
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              {es.admin.clearFilters}
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-8">
          {groupByDay(shown, timezone).map((day) => (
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
                      onAction={(next) => onAction(appointment, next)}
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
