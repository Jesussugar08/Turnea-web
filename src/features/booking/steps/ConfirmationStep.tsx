import type {
  BookingConfirmation,
  PublicDoctor,
  PublicService,
  Slot,
} from '../../../lib/types';
import { formatDateLong, formatTime } from '../../../lib/format';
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
        <h2 className="text-xl font-bold">{es.booking.confirmTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {es.booking.confirmHint}
        </p>
      </div>

      <div className="card w-full p-5 text-left">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {es.booking.yourAppointment}
        </h3>
        <dl className="mt-3 flex flex-col gap-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.service}</dt>
            <dd className="text-right font-medium text-card-foreground">
              {service.name}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.doctor}</dt>
            <dd className="text-right font-medium text-card-foreground">
              {doctor.displayName}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.date}</dt>
            <dd className="text-right font-medium text-card-foreground">
              {formatDateLong(slot.startsAt, timezone)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{es.booking.time}</dt>
            <dd className="text-right font-medium text-card-foreground">
              {formatTime(slot.startsAt, timezone)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-3">
            <dt className="text-muted-foreground">{es.app.name}</dt>
            <dd className="text-right font-medium text-card-foreground">
              {clinicName}
            </dd>
          </div>
        </dl>
      </div>

      <p className="text-xs text-muted-foreground" data-testid="confirmation-token">
        {es.app.name} · {confirmation.confirmationToken}
      </p>

      <Button onClick={onReset}>{es.booking.backToHome}</Button>
    </div>
  );
}
