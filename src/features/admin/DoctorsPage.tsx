import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAdminDoctors } from '../../lib/api';
import type { AdminWorkingHours } from '../../lib/types';
import { formatWeekdayLong } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { useSession } from '../auth/useSession';
import { ErrorBlock, LoadingBlock, PageHeader } from './ui';
import { WorkingHoursEditor } from './WorkingHoursEditor';

const SCHEDULE_EDITOR_ROLES = ['OWNER', 'ADMIN'];

/** Blocks grouped per weekday, Monday first, as "08:00 a 12:00". */
function scheduleByDay(blocks: AdminWorkingHours[]) {
  return [1, 2, 3, 4, 5, 6, 0]
    .map((weekday) => ({
      weekday,
      hours: blocks
        .filter((block) => block.weekday === weekday)
        .map((block) => `${block.startTime} a ${block.endTime}`),
    }))
    .filter((day) => day.hours.length > 0);
}

export function DoctorsPage() {
  const session = useSession();
  const [editingId, setEditingId] = useState<string | null>(null);
  const canEditSchedules = SCHEDULE_EDITOR_ROLES.includes(
    session.data?.user.role ?? '',
  );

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

      <div className="sheet divide-y divide-border">
        {doctors.data.map((doctor) => (
          <article
            key={doctor.id}
            className="grid gap-x-10 gap-y-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]"
          >
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight">
                {doctor.displayName}
              </h2>
              {doctor.specialty && (
                <p className="text-muted-foreground">{doctor.specialty}</p>
              )}
              {!doctor.isBookable && (
                <p className="mt-1 font-semibold text-warning">{es.admin.notBookable}</p>
              )}
              <h3 className="mt-4 text-muted-foreground">{es.admin.offers}</h3>
              {doctor.services.length === 0 ? (
                <p>{es.admin.noServices}</p>
              ) : (
                <ul>
                  {doctor.services.map((service) => (
                    <li key={service.id} className="font-semibold">
                      {service.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <div className="flex min-h-10 items-center justify-between gap-3">
                <h3 className="text-muted-foreground">{es.admin.hours}</h3>
                {canEditSchedules && editingId !== doctor.id && (
                  <Button variant="secondary" size="sm" onClick={() => setEditingId(doctor.id)}>
                    {es.admin.editHours}
                  </Button>
                )}
              </div>
              {editingId === doctor.id ? (
                <WorkingHoursEditor doctor={doctor} onClose={() => setEditingId(null)} />
              ) : doctor.workingHours.length === 0 ? (
                <p className="mt-1">{es.admin.noWorkingHours}</p>
              ) : (
                <dl className="mt-2 divide-y divide-border border-y border-border">
                  {scheduleByDay(doctor.workingHours).map((day) => (
                    <div key={day.weekday} className="flex justify-between gap-4 py-2">
                      <dt className="first-letter:uppercase">{formatWeekdayLong(day.weekday)}</dt>
                      <dd className="text-right font-semibold tabular-nums">
                        {day.hours.map((hours) => (
                          <span key={hours} className="block sm:ml-5 sm:inline">
                            {hours}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
