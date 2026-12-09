import { useEffect, useRef, useState } from 'react';
import type {
  BookingConfirmation,
  PublicDoctor,
  PublicService,
  Slot,
} from '../../../lib/types';
import { formatDateLong, formatTime } from '../../../lib/format';
import { downloadAppointmentIcs } from '../../../lib/calendar';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';

interface ConfirmationStepProps {
  clinicName: string;
  service: PublicService;
  doctor: PublicDoctor;
  slot: Slot;
  timezone: string;
  confirmation: BookingConfirmation;
  onReset: () => void;
}

export function ConfirmationStep({
  clinicName,
  service,
  doctor,
  slot,
  timezone,
  confirmation,
  onReset,
}: ConfirmationStepProps) {
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  const handleCopy = async () => {
    const token = confirmation.confirmationToken;
    let copiedOk = false;

    try {
      await navigator.clipboard.writeText(token);
      copiedOk = true;
    } catch {
      // Clipboard API needs a permission or a secure context: use a fallback.
      try {
        const area = document.createElement('textarea');
        area.value = token;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        copiedOk = document.execCommand('copy');
        area.remove();
      } catch {
        copiedOk = false;
      }
    }

    if (!copiedOk) return;
    setCopied(true);
    window.clearTimeout(copyTimeout.current);
    copyTimeout.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleAddToCalendar = () => {
    downloadAppointmentIcs({
      appointmentId: confirmation.appointmentId,
      title: `${service.name} · ${clinicName}`,
      description: `${es.booking.doctor}: ${doctor.displayName}\n${es.booking.tokenLabel}: ${confirmation.confirmationToken}`,
      location: clinicName,
      startsAt: slot.startsAt,
      endsAt: slot.endsAt,
    });
  };

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <span
        className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm ring-8 ring-accent/10"
        aria-hidden="true"
      >
        <svg
          className="h-8 w-8"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4l2.3 2.29 6.3-6.29a1 1 0 011.4 0z"
            clipRule="evenodd"
          />
        </svg>
      </span>

      <div>
        <h2 className="text-2xl font-bold">{es.booking.confirmTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {es.booking.confirmHint}
        </p>
      </div>

      <div className="card w-full p-5 text-left">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {es.booking.yourAppointment}
        </h3>
        <dl className="mt-3 flex flex-col gap-3 text-sm">
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.service}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-card-foreground">
              {service.name}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.doctor}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-card-foreground">
              {doctor.displayName}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.date}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-card-foreground">
              {formatDateLong(slot.startsAt, timezone)}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.time}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-card-foreground">
              {formatTime(slot.startsAt, timezone)}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 border-t border-border pt-3">
            <dt className="text-muted-foreground">{es.app.name}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-card-foreground">
              {clinicName}
            </dd>
          </div>
        </dl>

        <div className="mt-4 border-t border-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {es.booking.tokenLabel}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <code
              className="min-w-0 flex-1 truncate rounded-btn bg-muted px-3 py-2 font-mono text-sm font-semibold text-card-foreground"
              data-testid="confirmation-token"
            >
              {confirmation.confirmationToken}
            </code>
            <Button variant="secondary" onClick={handleCopy}>
              {copied ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4l2.3 2.29 6.3-6.29a1 1 0 011.4 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7 3a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V8.4a2 2 0 00-.6-1.4l-2.4-2.4A2 2 0 0010.6 4H7zm0 1.5h3.5V7a1 1 0 001 1H14v5a.5.5 0 01-.5.5h-6A.5.5 0 017 13V5a.5.5 0 01.5-.5z" />
                  <path d="M5 7a1 1 0 00-1 1v8a1 1 0 001 1h7a1 1 0 001-1v-1h-1.5v.5h-6v-7H6V8a1 1 0 00-1-1z" />
                </svg>
              )}
              {copied ? es.booking.copiedToken : es.booking.copyToken}
            </Button>
          </div>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? es.booking.copiedToken : ''}
          </span>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {es.booking.confirmNote}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button className="w-full sm:w-auto" onClick={handleAddToCalendar}>
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M6 2a1 1 0 011 1v1h6V3a1 1 0 112 0v1h1a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h1V3a1 1 0 011-1zm10 6H4v7h12V8z"
              clipRule="evenodd"
            />
          </svg>
          {es.booking.addToCalendar}
        </Button>
        <Button
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={onReset}
        >
          {es.booking.bookAnother}
        </Button>
      </div>
    </div>
  );
}
