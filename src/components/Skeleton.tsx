/** Neutral placeholder block used while content loads. */
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-btn bg-muted ${className}`}
    />
  );
}
