import type { AdminAppointment, AppointmentStatus } from '../../lib/types';

export interface AppointmentFilters {
  query: string;
  status: AppointmentStatus | '';
  doctorId: string;
}

/** Lowercase and without accents, so "jose" finds "José". */
function fold(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

const digits = (value: string) => value.replace(/\D/g, '');

/**
 * Every word of the search must appear in the patient's name, email, the
 * service or the doctor. A search that is mostly a number is matched against
 * the phone ignoring spaces and dashes, so "60001234" finds "6000-1234".
 */
export function matchesQuery(appointment: AdminAppointment, query: string): boolean {
  const trimmed = query.trim();
  if (!trimmed) return true;

  const queryDigits = digits(trimmed);
  if (queryDigits.length >= 3 && queryDigits.length >= trimmed.replace(/\s/g, '').length - 2) {
    return digits(appointment.patient.phone).includes(queryDigits);
  }

  const haystack = fold(
    [
      appointment.patient.fullName,
      appointment.patient.email ?? '',
      appointment.service.name,
      appointment.doctor.displayName,
    ].join(' '),
  );
  return fold(trimmed)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/** Search and doctor only: the status counts are worked out from this. */
export function filterBeforeStatus(
  appointments: AdminAppointment[],
  { query, doctorId }: Pick<AppointmentFilters, 'query' | 'doctorId'>,
): AdminAppointment[] {
  return appointments.filter(
    (a) => (!doctorId || a.doctor.id === doctorId) && matchesQuery(a, query),
  );
}

export function countByStatus(appointments: AdminAppointment[]) {
  const counts: Partial<Record<AppointmentStatus, number>> = {};
  for (const a of appointments) counts[a.status] = (counts[a.status] ?? 0) + 1;
  return counts;
}
