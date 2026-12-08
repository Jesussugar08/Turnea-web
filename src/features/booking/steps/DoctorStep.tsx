import type { PublicDoctor } from '../../../lib/types';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Spinner } from '../../../components/Spinner';

interface DoctorStepProps {
  doctors: PublicDoctor[] | undefined;
  isLoading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function DoctorStep({
  doctors,
  isLoading,
  selectedId,
  onSelect,
  onNext,
  onBack,
}: DoctorStepProps) {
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
        <h2 className="text-xl font-bold">{es.booking.chooseDoctor}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {es.booking.chooseDoctorHint}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {doctors?.map((doctor) => {
          const isSelected = doctor.id === selectedId;
          return (
            <button
              key={doctor.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(doctor.id)}
              className={`card card-interactive flex items-center gap-3 p-4 text-left ${
                isSelected
                  ? 'border-accent shadow-card-hover ring-2 ring-accent/20'
                  : ''
              }`}
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary ring-1 ring-primary/10"
                aria-hidden="true"
              >
                {doctor.photoUrl ? (
                  <img
                    src={doctor.photoUrl}
                    alt=""
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  initials(doctor.displayName)
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-card-foreground">
                  {doctor.displayName}
                </span>
                {doctor.specialty && (
                  <span className="block truncate text-sm text-muted-foreground">
                    {doctor.specialty}
                  </span>
                )}
              </span>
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
