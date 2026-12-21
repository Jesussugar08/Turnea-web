import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchAdminAppointments, fetchOverview } from '../../lib/api';
import { formatDateLong, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';
import { Ticket } from '../../components/Ticket';
import { useSession } from '../auth/useSession';
import { AgendaList } from './AgendaList';
import { FreeSpaces } from './FreeSpaces';
import { PhoneIcon } from './icons';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader } from './ui';

export function OverviewPage() {
  const session = useSession();
  const slug = session.data?.clinic.slug ?? '';
  const overview = useQuery({
    queryKey: ['admin', 'overview'],
    queryFn: fetchOverview,
  });
  const today = overview.data?.today ?? '';
  const agenda = useQuery({
    queryKey: ['admin', 'appointments', today, today],
    queryFn: () => fetchAdminAppointments({ from: today, to: today }),
    enabled: today !== '',
  });

  if (overview.isLoading) return <LoadingBlock />;
  if (overview.isError || !overview.data) {
    return <ErrorBlock onRetry={() => overview.refetch()} />;
  }

  const data = overview.data;
  const next = data.nextAppointment;
  const counts = [
    { label: es.admin.kpiToday, value: data.todayAppointments },
    { label: es.admin.kpiPending, value: data.pendingAppointments },
    { label: es.admin.kpiWeek, value: data.upcomingAppointments },
  ];

  return (
    <div>
      <PageHeader title={formatDateLong(`${data.today}T12:00:00.000Z`, 'UTC')} />

      <dl className="mb-8 flex flex-wrap gap-x-10 gap-y-3 border-y border-border py-4">
        {counts.map(({ label, value }) => (
          <div key={label} className="flex flex-row-reverse items-baseline justify-end gap-2">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-display text-3xl font-extrabold leading-none tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <section className="lg:order-last">
          <h2 className="mb-3 font-display text-2xl font-bold">{es.admin.nextAppointment}</h2>
          {next ? (
            <Ticket
              heading={next.patient.fullName}
              time={formatTime(next.startsAt, data.timezone)}
              date={formatDateLong(next.startsAt, data.timezone)}
              rows={[
                { label: es.booking.service, value: next.service.name },
                { label: es.booking.doctor, value: next.doctor.displayName },
              ]}
              footer={
                <a
                  href={`tel:${next.patient.phone}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 hover:no-underline"
                >
                  <PhoneIcon className="h-5 w-5" />
                  {es.admin.call} {next.patient.phone}
                </a>
              }
            />
          ) : (
            <EmptyBlock
              title={es.admin.noNextAppointment}
              hint={es.admin.shareLinkHint}
              action={
                slug && (
                  <Link
                    to={`/reservar/${slug}`}
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {es.admin.navPublic}
                  </Link>
                )
              }
            />
          )}
        </section>

        <div className="flex min-w-0 flex-col gap-10">
          <FreeSpaces timezone={data.timezone} slug={slug} />

          <section>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-bold">{es.admin.todayAgenda}</h2>
              <Link
                to="/panel/citas"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {es.admin.seeAppointments}
              </Link>
            </div>
            {agenda.isError ? (
              <ErrorBlock onRetry={() => agenda.refetch()} />
            ) : !agenda.data ? (
              <LoadingBlock />
            ) : agenda.data.length === 0 ? (
              <EmptyBlock title={es.admin.emptyToday} />
            ) : (
              <AgendaList appointments={agenda.data} timezone={data.timezone} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
