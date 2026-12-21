/**
 * Formatting helpers for the booking flow.
 *
 * Slots arrive as UTC ISO strings, so every date/time formatter takes the
 * clinic's IANA timezone. Rendering in the browser's local zone would show the
 * wrong hour to a patient travelling abroad.
 */

const priceFormatter = new Intl.NumberFormat('es-PA', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
});

function partsOf(
  date: Date,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
): Record<string, string> {
  const parts = new Intl.DateTimeFormat('es-PA', {
    timeZone,
    ...options,
  }).formatToParts(date);
  const result: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') result[part.type] = part.value;
  }
  return result;
}

/** "lunes, 8 de diciembre" in the clinic timezone. */
export function formatDateLong(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('es-PA', {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(iso));
}

/** "lun, 8 dic" in the clinic timezone. */
export function formatDateShort(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('es-PA', {
    timeZone,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(iso));
}

/** "9:00 a. m." in the clinic timezone. */
export function formatTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('es-PA', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso));
}

/** Hour of day (0-23) in the clinic timezone. */
export function hourInZone(iso: string, timeZone: string): number {
  const { hour } = partsOf(new Date(iso), timeZone, { hour: '2-digit', hourCycle: 'h23' });
  return Number(hour);
}

/** "09:05" (24 h) in the clinic timezone, as time inputs expect. */
export function clockInZone(iso: string, timeZone: string): string {
  const { hour, minute } = partsOf(new Date(iso), timeZone, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return `${hour}:${(minute ?? '').padStart(2, '0')}`;
}

/** "$35.00" or "Gratis" when there is no price. */
export function formatPrice(usd: number | null, freeLabel: string): string {
  if (usd === null || usd === 0) return freeLabel;
  return priceFormatter.format(usd);
}

/** "45 min" or "1 h 15 min" from a minute count. */
export function formatDuration(minutes: number, minLabel: string): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} ${minLabel}`;
  if (mins === 0) return `${hours} h`;
  return `${hours} h ${mins} ${minLabel}`;
}

/** YYYY-MM-DD for an instant, in the given timezone. */
export function dateKeyInZone(date: Date, timeZone: string): string {
  const { year, month, day } = partsOf(date, timeZone, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return `${year}-${month}-${day}`;
}

export interface DayOption {
  /** YYYY-MM-DD in clinic local time. */
  key: string;
  /** Short weekday label, e.g. "lun". */
  weekday: string;
  /** Day of month, e.g. "8". */
  day: string;
  /** Short month label, e.g. "dic". */
  month: string;
}

/**
 * The next `count` days (starting today) in the clinic timezone.
 * Day math is done at UTC noon so DST and offset changes never shift the date.
 */
export function buildDays(
  count: number,
  timeZone: string,
  now: Date = new Date(),
): DayOption[] {
  const todayKey = dateKeyInZone(now, timeZone);
  const days: DayOption[] = [];

  for (let index = 0; index < count; index++) {
    const base = new Date(`${todayKey}T12:00:00.000Z`);
    base.setUTCDate(base.getUTCDate() + index);
    const key = base.toISOString().slice(0, 10);

    const label = partsOf(base, 'UTC', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

    days.push({
      key,
      weekday: (label.weekday ?? '').replace('.', ''),
      day: label.day ?? '',
      month: (label.month ?? '').replace('.', ''),
    });
  }

  return days;
}

/** Spanish weekday name for a Prisma weekday (0 = Sunday). */
const WEEKDAY_NAMES = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
];

export function formatWeekdayLong(weekday: number): string {
  return WEEKDAY_NAMES[weekday] ?? '';
}

/** Add calendar days to a YYYY-MM-DD key without timezone drift. */
export function addDaysToKey(key: string, days: number): string {
  const base = new Date(`${key}T12:00:00.000Z`);
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}
