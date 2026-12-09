import type { PublicDoctor } from '../../../lib/types';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';
import { Skeleton } from '../../../components/Skeleton';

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
      <div className="flex flex-col gap-6" role="status" aria-label={es.common.loading}>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-44" />
          <Skeleton className="h-4 w-60" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="card flex items-center gap-3 p-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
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

      {doctors && doctors.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {doctors.map((doctor) => {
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
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary ring-1 ring-primary/10"
                  aria-hidden="true"
                >
                  {doctor.photoUrl ? (
                    <img
                      src={doctor.photoUrl}
                      alt=""
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    initials(doctor.displayName)
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-card-foreground">
                    {doctor.displayName}
                  </span>
                  {doctor.specialty && (
                    <span className="block truncate text-sm text-muted-foreground">
                      {doctor.specialty}
                    </span>
                  )}
                </span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                    isSelected ? 'border-accent' : 'border-border'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="card p-6 text-center">
          <p className="font-semibold text-card-foreground">
            {es.booking.noDoctors}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {es.booking.noDoctorsHint}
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
