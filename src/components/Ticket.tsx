import type { ReactNode } from 'react';
import { TimeText } from './TimeText';

export interface TicketRow {
  label: string;
  value: string;
  hint?: string;
  action?: ReactNode;
}

interface TicketProps {
  /** Small line at the top: whose turno this is. */
  heading: string;
  /** Already formatted time. When missing, the ticket shows it as pending. */
  time?: string;
  date?: string;
  emptyLabel?: string;
  dateAction?: ReactNode;
  rows: TicketRow[];
  footer?: ReactNode;
  className?: string;
}

/**
 * The paper "turno": the one bold element of the interface. It is reserved for
 * a single appointment (being booked, just booked, or next in line).
 */
export function Ticket({
  heading,
  time,
  date,
  emptyLabel,
  dateAction,
  rows,
  footer,
  className = '',
}: TicketProps) {
  return (
    <div className={`text-ticket-foreground ${className}`}>
      <div className="ticket-top bg-ticket px-5 pb-5 pt-4">
        <p className="text-sm font-semibold">{heading}</p>
        {time ? (
          <p className="mt-3 text-6xl">
            <TimeText value={time} />
          </p>
        ) : (
          <p
            className="mt-3 font-display text-6xl font-extrabold leading-none opacity-25"
            aria-hidden="true"
          >
            --:--
          </p>
        )}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <p className="text-base font-semibold first-letter:uppercase">
            {date ?? emptyLabel}
          </p>
          {dateAction}
        </div>
      </div>
      <div className="ticket-bottom bg-ticket px-5 pb-5">
        <div
          className="mb-4 border-t-2 border-dashed border-ticket-foreground/35"
          aria-hidden="true"
        />
        {rows.length > 0 && (
          <dl className="flex flex-col gap-3">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-sm text-ticket-foreground/80">{row.label}</dt>
                <dd className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 break-words font-semibold leading-snug">
                    {row.value}
                    {row.hint && (
                      <span className="block text-sm font-normal">{row.hint}</span>
                    )}
                  </span>
                  {row.action}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {footer}
      </div>
    </div>
  );
}
