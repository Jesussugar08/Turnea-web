/**
 * Single place for the Turnea wordmark. A logo can replace this later without
 * touching other components.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`font-bold tracking-tight ${className ?? 'text-3xl'}`}
      aria-label="Turnea"
    >
      <span className="text-accent">Turnea</span>
    </span>
  );
}
