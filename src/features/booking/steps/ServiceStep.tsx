import type { PublicService } from '../../../lib/types';
import { formatDuration, formatPrice } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Skeleton } from '../../../components/Skeleton';

interface ServiceStepProps {
  services: PublicService[] | undefined;
  isLoading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ServiceStep({
  services,
  isLoading,
  selectedId,
  onSelect,
  onNext,
  onBack,
}: ServiceStepProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-6" role="status" aria-label={es.common.loading}>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="card flex flex-col gap-3 p-4">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold">{es.booking.chooseService}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {es.booking.chooseServiceHint}
        </p>
      </div>

      {services && services.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-2">
          {services.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(service.id)}
                className={`card card-interactive flex flex-col p-4 text-left ${
                  isSelected
                    ? 'border-accent shadow-card-hover ring-2 ring-accent/20'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-card-foreground">
                    {service.name}
                  </h3>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                      isSelected ? 'border-accent' : 'border-border'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && (
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    )}
                  </span>
                </div>
                {service.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-medium text-muted-foreground">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v4.5c0 .199.079.39.22.53l3 3a.75.75 0 101.06-1.06l-2.78-2.78V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {formatDuration(service.durationMinutes, es.common.minutes)}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 font-semibold text-accent">
                    {formatPrice(service.priceUsd, es.common.free)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="card p-6 text-center">
          <p className="font-semibold text-card-foreground">
            {es.booking.noServices}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {es.booking.noServicesHint}
          </p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="ghost" className="w-full sm:w-auto" onClick={onBack}>
          {es.common.back}
        </Button>
        <Button className="w-full sm:w-auto" onClick={onNext} disabled={!selectedId}>
          {es.common.next}
        </Button>
      </div>
    </div>
  );
}
