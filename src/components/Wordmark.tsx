/**
 * Single place for the Turnea wordmark: a small paper "turno" next to the name.
 * The name inherits the text color so it works on light and dark surfaces.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex select-none items-center gap-[0.35em] leading-none ${
        className ?? 'text-3xl'
      }`}
    >
      <svg className="h-[0.95em] w-[0.75em] shrink-0" viewBox="0 0 24 30" aria-hidden="true">
        <path
          d="M2 0h20a2 2 0 0 1 2 2v17a2 2 0 0 0 0 4v5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-5a2 2 0 0 0 0-4V2a2 2 0 0 1 2-2Z"
          fill="rgb(var(--color-ticket))"
        />
        <path
          d="M6 6.5h12M12 6.5v10"
          stroke="rgb(var(--color-on-ticket))"
          strokeWidth="3.4"
          strokeLinecap="square"
        />
      </svg>
      <span className="font-display font-extrabold tracking-tight">Turnea</span>
    </span>
  );
}
