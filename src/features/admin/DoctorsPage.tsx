import { useQuery } from '@tanstack/react-query';
import { fetchAdminDoctors } from '../../lib/api';
import { formatWeekday } from '../../lib/format';
import { es } from '../../i18n/es';
import { ErrorBlock, LoadingBlock, PageHeader } from './ui';

export function DoctorsPage() {
  const doctors = useQuery({
    queryKey: ['admin', 'doctors'],
    queryFn: fetchAdminDoctors,
  });

  if (doctors.isLoading) return <LoadingBlock />;
  if (doctors.isError || !doctors.data) {
    return <ErrorBlock onRetry={() => doctors.refetch()} />;
  }

  return (
    <div>
      <PageHeader title={es.admin.doctorsTitle} hint={es.admin.doctorsHint} />

      <div className="grid gap-4 md:grid-cols-2">
        {doctors.data.map((doctor) => (
          <article
            key={doctor.id}
            className="card p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{doctor.displayName}</h2>
                {doctor.specialty && (
                  <p className="text-sm text-muted-foreground">
                    {doctor.specialty}
                  </p>
                )}
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                  doctor.isBookable
                    ? 'bg-emerald-50 text-emerald-800 ring-emerald-600/20'
                    : 'bg-slate-100 text-slate-700 ring-slate-500/20'
                }`}
              >
                {doctor.isBookable ? es.admin.bookable : es.admin.notBookable}
              </span>
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {es.booking.stepSchedule}
              </h3>
              {doctor.workingHours.length === 0 ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {es.admin.noWorkingHours}
                </p>
              ) : (
                <ul className="mt-1 space-y-1 text-sm">
                  {doctor.workingHours.map((block) => (
                    <li key={`${block.weekday}-${block.startTime}`}>
                      <span className="inline-block w-10 capitalize text-muted-foreground">
                        {formatWeekday(block.weekday)}
                      </span>
                      {block.startTime}–{block.endTime}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {es.admin.tableService}
              </h3>
              {doctor.services.length === 0 ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {es.admin.noServices}
                </p>
              ) : (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {doctor.services.map((service) => (
                    <li
                      key={service.id}
                      className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium"
                    >
                      {service.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
