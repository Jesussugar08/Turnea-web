import type { PublicService } from '../../../lib/types';
import { formatDuration, formatPrice } from '../../../lib/format';
import { es } from '../../../i18n/es';
import { Skeleton } from '../../../components/Skeleton';
import { OptionMark, StepActions, StepEmpty, StepHeading, optionClass } from '../StepLayout';

interface ServiceStepProps {
  services: PublicService[] | undefined;
  isLoading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNext: () => void;
  /** Only while changing the service from a later step. */
  onBack?: () => void;
}

export function ServiceStep({
  services,
  isLoading,
  selectedId,
  onSelect,
  onNext,
  onBack,
}: ServiceStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeading title={es.booking.chooseService} />

      {isLoading ? (
        <div className="flex flex-col gap-2" role="status" aria-label={es.common.loading}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full" />
          ))}
        </div>
      ) : services && services.length > 0 ? (
        <ul className="sheet divide-y divide-border">
          {services.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <li key={service.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(service.id)}
                  className={optionClass(isSelected)}
                >
                  <OptionMark selected={isSelected} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold leading-snug">
                      {service.name}
                    </span>
                    {service.description && (
                      <span className="block text-muted-foreground">
                        {service.description}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-2xl font-bold leading-tight tabular-nums">
                      {formatPrice(service.priceUsd, es.common.free)}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {formatDuration(service.durationMinutes, es.common.minutes)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <StepEmpty title={es.booking.noServices} hint={es.booking.noServicesHint} />
      )}

      <StepActions onBack={onBack} onNext={onNext} nextDisabled={!selectedId} />
    </div>
  );
}
