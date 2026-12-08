import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchOverview } from '../../lib/api';
import { formatDateLong, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';
import { useSession } from '../auth/useSession';
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  ServicesIcon,
  UsersIcon,
} from './icons';
import { ErrorBlock, LoadingBlock, PageHeader, StatusBadge } from './ui';

export function OverviewPage() {
  const session = useSession();
  const slug = session.data?.clinic.slug ?? '';
  const overview = useQuery({
    queryKey: ['admin', 'overview'],
    queryFn: fetchOverview,
  });

  if (overview.isLoading) return <LoadingBlock />;
  if (overview.isError || !overview.data) {
    return <ErrorBlock onRetry={() => overview.refetch()} />;
  }

  const data = overview.data;
  const kpis = [
    {
      label: es.admin.kpiToday,
      value: data.todayAppointments,
      icon: CalendarIcon,
    },
    {
      label: es.admin.kpiPending,
      value: data.pendingAppointments,
      icon: ClockIcon,
    },
    {
      label: es.admin.kpiWeek,
      value: data.upcomingAppointments,
      icon: CheckIcon,
    },
    {
      label: es.admin.kpiDoctors,
      value: data.activeDoctors,
      icon: UsersIcon,
    },
    {
      label: es.admin.kpiServices,
      value: data.activeServices,
      icon: ServicesIcon,
    },
  ];

  return (
    <div>
      <PageHeader title={es.admin.overviewTitle} hint={es.admin.overviewHint} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {kpis.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="card p-4"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-btn bg-primary-soft text-primary ring-1 ring-primary/10">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-2xl font-bold tabular-nums">{value}</p>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              {label}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{es.admin.nextAppointment}</h2>
          <Link
            to="/panel/citas"
            className="text-sm font-medium text-primary hover:underline"
          >
            {es.admin.seeAppointments}
          </Link>
        </div>

        {data.nextAppointment ? (
          <div className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted-foreground">
                  {formatDateLong(data.nextAppointment.startsAt, data.timezone)}
                </p>
                <p className="mt-1 text-xl font-bold">
                  {formatTime(data.nextAppointment.startsAt, data.timezone)}
                  <span className="ml-2 text-base font-medium text-muted-foreground">
                    {data.nextAppointment.patient.fullName}
                  </span>
                </p>
                <p className="mt-1 text-sm">
                  {data.nextAppointment.service.name} ·{' '}
                  {data.nextAppointment.doctor.displayName}
                </p>
                <a
                  href={`tel:${data.nextAppointment.patient.phone}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {data.nextAppointment.patient.phone}
                </a>
              </div>
              <StatusBadge status={data.nextAppointment.status} />
            </div>
          </div>
        ) : (
          <div className="card border-dashed p-8 text-center">
            <p className="font-semibold">{es.admin.noNextAppointment}</p>
            {slug && (
              <Link
                to={`/reservar/${slug}`}
                className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
              >
                {es.admin.navPublic}
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
