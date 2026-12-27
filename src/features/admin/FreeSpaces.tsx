import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchAvailability } from '../../lib/api';
import type { FreeGap } from '../../lib/types';
import { formatDuration, formatTime } from '../../lib/format';
import { es } from '../../i18n/es';
import { TimeText } from '../../components/TimeText';
import { Button } from '../../components/Button';
import { WalkInForm } from './WalkInForm';
import { EmptyBlock, ErrorBlock, LoadingBlock } from './ui';

function Gap({
  gap,
  timezone,
  onRegister,
}: {
  gap: FreeGap;
  timezone: string;
  onRegister?: () => void;
}) {
  return (
    <li className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-x-3 gap-y-2 py-2 sm:grid-cols-[6.25rem_minmax(0,1fr)_auto] lg:grid-cols-[6.25rem_minmax(0,1fr)] xl:grid-cols-[6.25rem_minmax(0,1fr)_auto]">
      <p className={gap.isNow ? 'pt-0.5 font-semibold text-primary' : 'text-2xl'}>
        {gap.isNow ? es.admin.freeNow : <TimeText value={formatTime(gap.startsAt, timezone)} />}
      </p>
      <div className="min-w-0">
        <p className="font-semibold">
          {es.admin.freeUntil} {formatTime(gap.endsAt, timezone)}{' '}
          <span className="font-normal text-muted-foreground">
            ({formatDuration(gap.minutes, es.common.minutes)})
          </span>
        </p>
        <p className="text-muted-foreground">
          {es.admin.freeFits}: {gap.services.map((service) => service.name).join(', ')}
        </p>
      </div>
      {onRegister && (
        <Button
          variant="secondary"
          size="sm"
          className="col-start-2 self-start justify-self-start sm:col-start-3 lg:col-start-2 xl:col-start-3"
          onClick={onRegister}
        >
          {es.admin.walkInAdd}
        </Button>
      )}
    </li>
  );
}

/** Who can see a patient who walks in, and for how long. */
export function FreeSpaces({ timezone, slug }: { timezone: string; slug: string }) {
  // Kept apart from the live list, which changes every minute under the form.
  const [registering, setRegistering] = useState<{ doctorId: string; gap: FreeGap } | null>(
    null,
  );
  const [saved, setSaved] = useState<string | null>(null);

  const availability = useQuery({
    queryKey: ['admin', 'availability'],
    queryFn: fetchAvailability,
    // "Free now" goes stale by itself as time passes.
    refetchInterval: 60_000,
  });

  const doctors = availability.data?.doctors ?? [];
  // Whoever is free soonest goes first; doctors without space go last.
  const sorted = [...doctors].sort((a, b) =>
    (a.gaps[0]?.startsAt ?? '9').localeCompare(b.gaps[0]?.startsAt ?? '9'),
  );
  const hasSpace = doctors.some((doctor) => doctor.gaps.length > 0);

  return (
    <section>
      <h2 className="font-display text-2xl font-bold">{es.admin.freeTitle}</h2>
      <p className="mb-3 text-muted-foreground">{es.admin.freeHint}</p>

      <p role="status" className={saved ? 'mb-3 font-semibold text-primary' : 'sr-only'}>
        {saved}
      </p>

      {availability.isLoading ? (
        <LoadingBlock />
      ) : !availability.data ? (
        <ErrorBlock onRetry={() => availability.refetch()} />
      ) : !hasSpace && !registering ? (
        <EmptyBlock
          title={es.admin.freeNobody}
          hint={es.admin.freeNobodyHint}
          action={
            <Link
              to={`/reservar/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              {es.admin.navPublic}
            </Link>
          }
        />
      ) : (
        <ul className="sheet divide-y divide-border">
          {sorted.map((doctor) => (
            <li key={doctor.id} className="px-4 py-4 sm:px-5">
              <h3 className="text-lg font-semibold leading-snug">{doctor.displayName}</h3>
              {registering?.doctorId === doctor.id ? (
                <>
                  <ul className="mt-1">
                    <Gap gap={registering.gap} timezone={timezone} />
                  </ul>
                  <WalkInForm
                    doctorId={doctor.id}
                    gap={registering.gap}
                    timezone={timezone}
                    onCancel={() => setRegistering(null)}
                    onDone={(appointment, typedName) => {
                      const { fullName } = appointment.patient;
                      const time = formatTime(appointment.startsAt, timezone);
                      setSaved(
                        `${es.admin.walkInSaved} ${fullName}, ${time}${
                          fullName === typedName
                            ? ''
                            : ` ${es.admin.walkInOtherName} ${typedName}.`
                        }`,
                      );
                      setRegistering(null);
                    }}
                  />
                </>
              ) : doctor.gaps.length === 0 ? (
                <p className="text-muted-foreground">{es.admin.freeNone}</p>
              ) : (
                <ul className="mt-1">
                  {doctor.gaps.map((gap) => (
                    <Gap
                      key={gap.startsAt}
                      gap={gap}
                      timezone={timezone}
                      onRegister={() => {
                        setSaved(null);
                        setRegistering({ doctorId: doctor.id, gap });
                      }}
                    />
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
