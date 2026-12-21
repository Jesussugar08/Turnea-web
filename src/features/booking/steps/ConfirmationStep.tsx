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
import { Ticket } from '../../../components/Ticket';
import { StepHeading } from '../StepLayout';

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
    <div className="flex flex-col gap-8 pb-10">
      <StepHeading title={es.booking.confirmTitle} hint={es.booking.confirmHint} />

      <Ticket
        className="ticket-print"
        heading={clinicName}
        time={formatTime(slot.startsAt, timezone)}
        date={formatDateLong(slot.startsAt, timezone)}
        rows={[
          { label: es.booking.service, value: service.name },
          { label: es.booking.doctor, value: doctor.displayName },
        ]}
        footer={
          <div className="mt-4 border-t-2 border-dashed border-ticket-foreground/35 pt-4">
            <p className="text-sm text-ticket-foreground/80">{es.booking.tokenLabel}</p>
            <p
              className="mt-0.5 break-all font-semibold leading-snug"
              data-testid="confirmation-token"
            >
              {confirmation.confirmationToken}
            </p>
            <p className="mt-2 text-sm">{es.booking.confirmNote}</p>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-1 min-h-11 cursor-pointer font-semibold underline underline-offset-4 hover:no-underline"
            >
              {copied ? es.booking.copiedToken : es.booking.copyToken}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? es.booking.copiedToken : ''}
            </span>
          </div>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="sm:flex-1" onClick={handleAddToCalendar}>
          {es.booking.addToCalendar}
        </Button>
        <Button variant="secondary" className="sm:flex-1" onClick={onReset}>
          {es.booking.bookAnother}
        </Button>
      </div>
    </div>
  );
}
