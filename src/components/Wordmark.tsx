/**
 * Single place for the Turnea wordmark. A logo can replace this later without
 * touching other components.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex select-none items-center gap-2 leading-none ${
        className ?? 'text-3xl'
      }`}
    >
      <span
        className="inline-flex h-[1.2em] w-[1.2em] shrink-0 items-center justify-center rounded-[0.36em] bg-accent text-accent-foreground shadow-sm"
        aria-hidden="true"
      >
        <svg
          className="h-[0.68em] w-[0.68em]"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 5.5v13M5.5 12h13"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-bold tracking-tight text-foreground">Turnea</span>
    </span>
  );
}
