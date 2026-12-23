import type { ReactNode } from 'react';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';

export function StepHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div>
      <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
        {title}
      </h1>
      {hint && <p className="mt-2 text-muted-foreground">{hint}</p>}
    </div>
  );
}

interface StepActionsProps {
  /** Leave out to hide the back button, as on the first step. */
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  /** Use inside a form: the main button submits it. */
  submit?: boolean;
}

/** Back and continue. Pinned to the bottom on phones so it is always in reach. */
export function StepActions({
  onBack,
  onNext,
  nextLabel = es.common.next,
  nextDisabled,
  submit = false,
}: StepActionsProps) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 flex items-center gap-2 border-t border-border bg-background px-4 py-3 sm:static sm:mx-0 sm:justify-between sm:border-0 sm:p-0">
      {onBack && (
        <Button variant="ghost" className="px-3 sm:-ml-3" onClick={onBack}>
          {es.common.back}
        </Button>
      )}
      <Button
        className="flex-1 sm:ml-auto sm:min-w-44 sm:flex-none"
        type={submit ? 'submit' : 'button'}
        onClick={onNext}
        disabled={nextDisabled}
      >
        {nextLabel}
      </Button>
    </div>
  );
}

export function StepEmpty({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-l-4 border-border py-2 pl-4">
      <p className="font-semibold">{title}</p>
      {hint && <p className="mt-1 text-muted-foreground">{hint}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

/** Radio-style mark shared by the option lists. */
export function OptionMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150 ${
        selected ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card'
      }`}
    >
      {selected && (
        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
          <path
            d="m3 8.5 3.2 3.2L13 5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

export function optionClass(selected: boolean): string {
  return `flex w-full cursor-pointer items-center gap-4 px-4 py-4 text-left transition-colors duration-150 sm:px-5 ${
    selected ? 'bg-primary-soft' : 'hover:bg-background'
  }`;
}
