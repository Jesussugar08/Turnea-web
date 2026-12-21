import type { ReactNode } from 'react';
import type { AdminAppointment } from '../../lib/types';
import { formatTime } from '../../lib/format';
import { TimeText } from '../../components/TimeText';
import { StatusBadge } from './ui';

interface AgendaListProps {
  appointments: AdminAppointment[];
  timezone: string;
  renderActions?: (appointment: AdminAppointment) => ReactNode;
}

/** A day's appointments, led by the hour. Same markup on phone and desktop. */
export function AgendaList({ appointments, timezone, renderActions }: AgendaListProps) {
  return (
    <ul className="sheet divide-y divide-border">
      {appointments.map((appointment) => {
        const isClosed = !['PENDING', 'CONFIRMED'].includes(appointment.status);
        const actions = renderActions?.(appointment);
        return (
          <li
            key={appointment.id}
            className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-x-3 gap-y-3 px-4 py-4 sm:px-5 xl:grid-cols-[7.5rem_minmax(0,1fr)_auto] xl:items-center"
          >
            <p className={`pt-0.5 text-3xl ${isClosed ? 'text-muted-foreground' : ''}`}>
              <TimeText value={formatTime(appointment.startsAt, timezone)} />
            </p>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <p className="text-lg font-semibold leading-snug">
                  {appointment.patient.fullName}
                </p>
                <StatusBadge status={appointment.status} />
              </div>
              <p className="text-muted-foreground">
                {appointment.service.name} con {appointment.doctor.displayName}
              </p>
              <a
                href={`tel:${appointment.patient.phone}`}
                className="inline-block py-0.5 text-primary underline-offset-4 hover:underline"
              >
                {appointment.patient.phone}
              </a>
            </div>
            {actions && <div className="col-span-2 xl:col-span-1">{actions}</div>}
          </li>
        );
      })}
    </ul>
  );
}
