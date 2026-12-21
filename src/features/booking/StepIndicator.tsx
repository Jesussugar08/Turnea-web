import { es } from '../../i18n/es';

interface StepIndicatorProps {
  steps: string[];
  current: number;
}

/** Slim progress: which step this is, plus one segment per step. */
export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">
        {es.booking.stepProgress} {current + 1} {es.booking.stepOf} {steps.length}:{' '}
        <span className="font-semibold text-foreground">{steps[current]}</span>
      </p>
      <ol className="mt-2 flex gap-1" aria-label={es.booking.progressLabel}>
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={index === current ? 'step' : undefined}
            className={`h-1.5 flex-1 transition-colors duration-300 ${
              index <= current ? 'bg-primary' : 'bg-border'
            }`}
          >
            <span className="sr-only">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
