import type { PublicService } from '../../../lib/types';
import { formatDuration, formatPrice } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Spinner } from '../../../components/Spinner';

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
      <div className="flex justify-center py-16" role="status">
        <Spinner className="h-8 w-8 text-primary" />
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

      <div className="grid gap-3 md:grid-cols-2">
        {services?.map((service) => {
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
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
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
                <p className="mt-1 text-sm text-muted-foreground">
                  {service.description}
                </p>
              )}
              <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
                <span>
                  {formatDuration(
                    service.durationMinutes,
                    es.common.minutes,
                  )}
                </span>
                <span aria-hidden="true">•</span>
                <span className="font-medium text-foreground">
                  {formatPrice(service.priceUsd, es.common.free)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          {es.common.back}
        </Button>
        <Button onClick={onNext} disabled={!selectedId}>
          {es.common.next}
        </Button>
      </div>
    </div>
  );
}
