/**
 * Renders "9:00 a. m." with a large numeral and a small day period, so times
 * line up and scan like the numbers on a waiting-room display.
 */
export function TimeText({ value }: { value: string }) {
  const match = /^(\S+)\s+(.+)$/.exec(value);
  return (
    <span className="whitespace-nowrap font-display font-extrabold leading-none tabular-nums">
      {match?.[1] ?? value}
      {match && (
        <span className="ml-[0.2em] text-[max(0.42em,0.875rem)] font-bold">{match[2]}</span>
      )}
    </span>
  );
}
