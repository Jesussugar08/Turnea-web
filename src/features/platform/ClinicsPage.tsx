import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  fetchPlatformClinics,
  reactivateClinic,
  resetOwnerPassword,
  setClinicBooking,
  suspendClinic,
} from '../../lib/api';
import type { OwnerPasswordReset, PlatformClinic } from '../../lib/types';
import { formatDateLong } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader } from '../admin/ui';
import { PlusIcon } from '../admin/icons';
import { OneTimeCredentials } from './OneTimeCredentials';
import { BrandingEditor } from './BrandingEditor';

const CLINICS_KEY = ['platform', 'clinics'] as const;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

type Action = 'reset' | 'pause' | 'suspend';

const confirmText: Record<Action, string> = {
  reset: es.platform.resetConfirm,
  pause: es.platform.pauseConfirm,
  suspend: es.platform.suspendConfirm,
};

const confirmButton: Record<Action, string> = {
  reset: es.platform.resetPassword,
  pause: es.platform.pause,
  suspend: es.platform.suspend,
};

function ClinicRow({ clinic }: { clinic: PlatformClinic }) {
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState<Action | null>(null);
  const [credentials, setCredentials] = useState<OwnerPasswordReset | null>(null);
  const [editingBrand, setEditingBrand] = useState(false);

  const refresh = () => queryClient.invalidateQueries({ queryKey: CLINICS_KEY });
  const reset = useMutation({
    mutationFn: () => resetOwnerPassword(clinic.id),
    onSuccess: (result) => {
      setCredentials(result);
      setConfirming(null);
      void refresh();
    },
  });
  const booking = useMutation({
    mutationFn: (enabled: boolean) => setClinicBooking(clinic.id, enabled),
    onSuccess: () => {
      setConfirming(null);
      void refresh();
    },
  });

  const account = useMutation({
    mutationFn: (suspend: boolean) =>
      suspend ? suspendClinic(clinic.id) : reactivateClinic(clinic.id),
    onSuccess: () => {
      setConfirming(null);
      void refresh();
    },
  });

  const pending = reset.isPending || booking.isPending || account.isPending;
  const failed = reset.isError || booking.isError || account.isError;
  const since = formatDateLong(clinic.createdAt, 'America/Panama');
  const suspended = clinic.suspendedAt !== null;

  const confirm = () => {
    if (confirming === 'reset') reset.mutate();
    else if (confirming === 'pause') booking.mutate(false);
    else account.mutate(true);
  };

  return (
    <li className="px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-xl font-semibold">{clinic.name}</h2>
        {suspended ? (
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-destructive">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border-2 border-destructive bg-destructive"
            />
            {es.platform.suspended} {lowerFirst(formatDateLong(clinic.suspendedAt!, 'America/Panama'))}
          </p>
        ) : (
          <p
            className={`inline-flex items-center gap-1.5 text-sm font-semibold ${clinic.bookingEnabled ? 'text-primary' : 'text-warning'}`}
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full border-2 ${clinic.bookingEnabled ? 'border-primary bg-primary' : 'border-warning'}`}
            />
            {clinic.bookingEnabled ? es.platform.active : es.platform.paused}
          </p>
        )}
      </div>
      <a
        href={`/reservar/${clinic.slug}`}
        target="_blank"
        rel="noreferrer"
        className="inline-block py-0.5 text-primary underline-offset-4 hover:underline"
      >
        /reservar/{clinic.slug}
      </a>
      <p className="text-muted-foreground">
        {es.platform.owner}:{' '}
        {clinic.owner ? `${clinic.owner.name}, ${clinic.owner.email}` : es.platform.noOwner}
      </p>
      {clinic.owner?.mustChangePassword && (
        <p className="text-sm font-semibold text-warning">{es.platform.pendingPassword}</p>
      )}
      <p className="text-sm text-muted-foreground">
        {count(clinic.doctors, es.platform.doctor, es.platform.doctors)},{' '}
        {count(clinic.services, es.platform.service, es.platform.services)},{' '}
        {count(clinic.appointments, es.platform.appointment, es.platform.appointments)}.{' '}
        {es.platform.since} <span className="first-letter:lowercase">{since}</span>
      </p>

      {confirming ? (
        <div className="mt-3 border-l-4 border-border py-1 pl-3">
          <p>{confirmText[confirming]}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" disabled={pending} onClick={confirm}>
              {confirmButton[confirming]}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={pending}
              onClick={() => setConfirming(null)}
            >
              {es.common.cancel}
            </Button>
          </div>
        </div>
      ) : (
        <div className="-ml-3 mt-2 flex flex-wrap gap-x-2">
          {clinic.owner && (
            <Button
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => {
                setCredentials(null);
                setConfirming('reset');
              }}
            >
              {es.platform.resetPassword}
            </Button>
          )}
          {suspended ? (
            <Button
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => account.mutate(false)}
            >
              {es.platform.reactivate}
            </Button>
          ) : clinic.bookingEnabled ? (
            <Button
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => setConfirming('pause')}
            >
              {es.platform.pause}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => booking.mutate(true)}
            >
              {es.platform.resume}
            </Button>
          )}
          {!suspended && (
            <Button
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => setConfirming('suspend')}
            >
              {es.platform.suspend}
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            aria-expanded={editingBrand}
            onClick={() => setEditingBrand((open) => !open)}
          >
            {es.platform.branding}
          </Button>
        </div>
      )}

      {editingBrand && (
        <BrandingEditor
          clinic={clinic}
          onClose={() => setEditingBrand(false)}
          onSaved={() => void refresh()}
        />
      )}

      {failed && (
        <p role="alert" className="mt-2 font-semibold text-destructive">
          {es.platform.actionError}
        </p>
      )}
      {credentials && (
        <div className="mt-3">
          <OneTimeCredentials email={credentials.email} password={credentials.temporaryPassword} />
        </div>
      )}
    </li>
  );
}

export function ClinicsPage() {
  const clinics = useQuery({ queryKey: CLINICS_KEY, queryFn: fetchPlatformClinics });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-4">
        <PageHeader title={es.platform.clinicsTitle} hint={es.platform.clinicsHint} />
        <Link
          to="/plataforma/nueva"
          className="mb-6 inline-flex min-h-12 items-center gap-2 rounded-btn bg-primary px-5 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
        >
          <PlusIcon className="h-5 w-5" />
          {es.platform.newClinic}
        </Link>
      </div>

      {clinics.isLoading ? (
        <LoadingBlock />
      ) : clinics.isError || !clinics.data ? (
        <ErrorBlock onRetry={() => clinics.refetch()} />
      ) : clinics.data.length === 0 ? (
        <EmptyBlock title={es.platform.emptyClinics} />
      ) : (
        <ul className="sheet divide-y divide-border">
          {clinics.data.map((clinic) => (
            <ClinicRow key={clinic.id} clinic={clinic} />
          ))}
        </ul>
      )}
    </div>
  );
}

export { CLINICS_KEY };
