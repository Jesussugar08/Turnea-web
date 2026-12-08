interface StepIndicatorProps {
  steps: string[];
  current: number;
}

/**
 * Horizontal progress indicator for the booking wizard. The current step is
 * highlighted, completed steps show a check, upcoming steps are muted.
 */
export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <ol className="flex w-full items-center" aria-label="Progreso">
      {steps.map((label, index) => {
        const isDone = index < current;
        const isActive = index === current;
        return (
          <li
            key={label}
            className={`flex items-start ${index < steps.length - 1 ? 'flex-1' : ''}`}
          >
            <div className="flex flex-col items-center gap-2">
              <span
                aria-current={isActive ? 'step' : undefined}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ease-smooth ${
                  isDone
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : isActive
                      ? 'bg-primary text-primary-foreground shadow-sm ring-4 ring-primary/15'
                      : 'border border-border bg-card text-muted-foreground'
                }`}
              >
                {isDone ? (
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
                  index + 1
                )}
              </span>
              <span
                className={`hidden text-xs sm:block ${
                  isActive
                    ? 'font-semibold text-foreground'
                    : isDone
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                }`}
              >
                {label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`mx-2 mt-4 h-px flex-1 rounded ${
                  isDone ? 'bg-accent' : 'bg-border'
                }`}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
