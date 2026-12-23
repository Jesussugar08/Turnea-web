import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAdminDoctors, fetchAdminServices, updateDoctor } from '../../lib/api';
import type { AdminDoctor, AdminService, AdminWorkingHours } from '../../lib/types';
import { formatWeekdayLong } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { PlusIcon } from './icons';
import { ErrorBlock, LoadingBlock, PageHeader } from './ui';
import { WorkingHoursEditor } from './WorkingHoursEditor';
import { DoctorForm } from './DoctorForm';
import { useCanEditSetup } from './formFields';

const t = es.catalog;

/** Blocks grouped per weekday, Monday first, as "08:00 a 12:00". */
function scheduleByDay(blocks: AdminWorkingHours[]) {
  return [1, 2, 3, 4, 5, 6, 0]
    .map((weekday) => ({
      weekday,
      hours: blocks
        .filter((block) => block.weekday === weekday)
        .map((block) => `${block.startTime} a ${block.endTime}`),
    }))
    .filter((day) => day.hours.length > 0);
}

export function DoctorsPage() {
  const canEdit = useCanEditSetup();
  const [adding, setAdding] = useState(false);
  const [editingInfoId, setEditingInfoId] = useState<string | null>(null);
  const [editingHoursId, setEditingHoursId] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const doctors = useQuery({
    queryKey: ['admin', 'doctors'],
    queryFn: fetchAdminDoctors,
  });
  const services = useQuery({
    queryKey: ['admin', 'services'],
    queryFn: fetchAdminServices,
    enabled: canEdit,
  });

  if (doctors.isLoading) return <LoadingBlock />;
  if (doctors.isError || !doctors.data) {
    return <ErrorBlock onRetry={() => doctors.refetch()} />;
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <PageHeader title={es.admin.doctorsTitle} hint={es.admin.doctorsHint} />
        {canEdit && !adding && services.data && (
          <Button className="mb-6" onClick={() => setAdding(true)}>
            <PlusIcon className="h-5 w-5" />
            {t.addDoctor}
          </Button>
        )}
      </div>

      {adding && services.data && (
        <section className="sheet mb-6 p-4 sm:p-5">
          <h2 className="mb-4 font-display text-2xl font-bold">{t.newDoctor}</h2>
          <DoctorForm
            services={services.data}
            onDone={(doctor) => {
              setAdding(false);
              // A new doctor has no hours yet: open them right away.
              setJustAddedId(doctor.id);
              setEditingHoursId(doctor.id);
            }}
            onCancel={() => setAdding(false)}
          />
        </section>
      )}

      <div className="sheet divide-y divide-border">
        {doctors.data.map((doctor) => (
          <DoctorRow
            key={doctor.id}
            doctor={doctor}
            services={services.data}
            canEdit={canEdit}
            justAdded={justAddedId === doctor.id}
            editingInfo={editingInfoId === doctor.id}
            editingHours={editingHoursId === doctor.id}
            onEditInfo={(open) => setEditingInfoId(open ? doctor.id : null)}
            onEditHours={(open) => {
              setEditingHoursId(open ? doctor.id : null);
              if (!open) setJustAddedId(null);
            }}
          />
        ))}
      </div>
    </div>
  );
}

function DoctorRow({
  doctor,
  services,
  canEdit,
  justAdded,
  editingInfo,
  editingHours,
  onEditInfo,
  onEditHours,
}: {
  doctor: AdminDoctor;
  services: AdminService[] | undefined;
  canEdit: boolean;
  justAdded: boolean;
  editingInfo: boolean;
  editingHours: boolean;
  onEditInfo: (open: boolean) => void;
  onEditHours: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const rowRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (justAdded) rowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [justAdded]);
  const toggle = useMutation({
    mutationFn: () => updateDoctor(doctor.id, { isBookable: !doctor.isBookable }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });

  return (
    <article
      ref={rowRef}
      className="scroll-mt-4 grid gap-x-10 gap-y-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]"
    >
      {editingInfo && services ? (
        <div>
          <h2 className="mb-4 font-display text-2xl font-bold">{t.editDoctor}</h2>
          <DoctorForm
            doctor={doctor}
            services={services}
            onDone={() => onEditInfo(false)}
            onCancel={() => onEditInfo(false)}
          />
        </div>
      ) : (
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight">{doctor.displayName}</h2>
          {doctor.specialty && <p className="text-muted-foreground">{doctor.specialty}</p>}
          {!doctor.isBookable && (
            <>
              <p className="mt-1 font-semibold text-warning">{es.admin.notBookable}</p>
              <p className="text-sm text-warning">{t.doctorOffHint}</p>
            </>
          )}
          <h3 className="mt-4 text-muted-foreground">{es.admin.offers}</h3>
          {doctor.services.length === 0 ? (
            <p>{es.admin.noServices}</p>
          ) : (
            <ul>
              {doctor.services.map((service) => (
                <li key={service.id} className="font-semibold">
                  {service.name}
                  {!service.isActive && (
                    <span className="font-normal text-warning"> ({t.inactiveService})</span>
                  )}
                </li>
              ))}
            </ul>
          )}
          {canEdit && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={!services}
                onClick={() => onEditInfo(true)}
              >
                {t.editDoctor}
                <span className="sr-only"> {doctor.displayName}</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={toggle.isPending}
                onClick={() => toggle.mutate()}
              >
                {toggle.isPending ? t.working : doctor.isBookable ? t.deactivate : t.activate}
                <span className="sr-only"> {doctor.displayName}</span>
              </Button>
              {toggle.isError && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {t.toggleError}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <div>
        {justAdded && editingHours && (
          <p role="status" className="mb-3 border-l-4 border-primary py-1 pl-3 font-semibold">
            {t.newDoctorHours}
          </p>
        )}
        <div className="flex min-h-10 items-center justify-between gap-3">
          <h3 className="text-muted-foreground">{es.admin.hours}</h3>
          {canEdit && !editingHours && (
            <Button variant="secondary" size="sm" onClick={() => onEditHours(true)}>
              {es.admin.editHours}
              <span className="sr-only"> {doctor.displayName}</span>
            </Button>
          )}
        </div>
        {editingHours ? (
          <WorkingHoursEditor doctor={doctor} onClose={() => onEditHours(false)} />
        ) : doctor.workingHours.length === 0 ? (
          <p className="mt-1">{es.admin.noWorkingHours}</p>
        ) : (
          <dl className="mt-2 divide-y divide-border border-y border-border">
            {scheduleByDay(doctor.workingHours).map((day) => (
              <div key={day.weekday} className="flex justify-between gap-4 py-2">
                <dt className="first-letter:uppercase">{formatWeekdayLong(day.weekday)}</dt>
                <dd className="text-right font-semibold tabular-nums">
                  {day.hours.map((hours) => (
                    <span key={hours} className="block sm:ml-5 sm:inline">
                      {hours}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
