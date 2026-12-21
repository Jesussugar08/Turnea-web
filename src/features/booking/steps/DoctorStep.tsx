import type { PublicDoctor } from '../../../lib/types';
import { es } from '../../../i18n/es';
import { Skeleton } from '../../../components/Skeleton';
import { OptionMark, StepActions, StepEmpty, StepHeading, optionClass } from '../StepLayout';

interface DoctorStepProps {
  doctors: PublicDoctor[] | undefined;
  isLoading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function DoctorStep({
  doctors,
  isLoading,
  selectedId,
  onSelect,
  onNext,
  onBack,
}: DoctorStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeading title={es.booking.chooseDoctor} />

      {isLoading ? (
        <div className="flex flex-col gap-2" role="status" aria-label={es.common.loading}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full" />
          ))}
        </div>
      ) : doctors && doctors.length > 0 ? (
        <ul className="sheet divide-y divide-border">
          {doctors.map((doctor) => {
            const isSelected = doctor.id === selectedId;
            return (
              <li key={doctor.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(doctor.id)}
                  className={optionClass(isSelected)}
                >
                  <OptionMark selected={isSelected} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold leading-snug">
                      {doctor.displayName}
                    </span>
                    {doctor.specialty && (
                      <span className="block text-muted-foreground">{doctor.specialty}</span>
                    )}
                  </span>
                  {doctor.photoUrl && (
                    <img
                      src={doctor.photoUrl}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-btn object-cover"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <StepEmpty title={es.booking.noDoctors} hint={es.booking.noDoctorsHint} />
      )}

      <StepActions onBack={onBack} onNext={onNext} nextDisabled={!selectedId} />
    </div>
  );
}
