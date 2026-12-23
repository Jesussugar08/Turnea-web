import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchAdminDoctors, fetchAdminServices, updateService } from '../../lib/api';
import type { AdminService } from '../../lib/types';
import { formatDuration, formatPrice } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { PlusIcon } from './icons';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader } from './ui';
import { ServiceForm } from './ServiceForm';
import { useCanEditSetup } from './formFields';

const t = es.catalog;

export function ServicesPage() {
  const canEdit = useCanEditSetup();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const services = useQuery({
    queryKey: ['admin', 'services'],
    queryFn: fetchAdminServices,
  });
  const doctors = useQuery({
    queryKey: ['admin', 'doctors'],
    queryFn: fetchAdminDoctors,
  });

  if (services.isLoading) return <LoadingBlock />;
  if (services.isError || !services.data) {
    return <ErrorBlock onRetry={() => services.refetch()} />;
  }

  // Services some active doctor offers; the rest never reach patients.
  const offered = new Set(
    (doctors.data ?? [])
      .filter((doctor) => doctor.isBookable)
      .flatMap((doctor) => doctor.services.map((s) => s.id)),
  );

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <PageHeader title={es.admin.servicesTitle} hint={es.admin.servicesHint} />
        {canEdit && !adding && (
          <Button className="mb-6" onClick={() => setAdding(true)}>
            <PlusIcon className="h-5 w-5" />
            {t.addService}
          </Button>
        )}
      </div>

      {adding && (
        <section className="sheet mb-6 p-4 sm:p-5">
          <h2 className="mb-4 font-display text-2xl font-bold">{t.newService}</h2>
          <ServiceForm onDone={() => setAdding(false)} onCancel={() => setAdding(false)} />
        </section>
      )}

      {services.data.length === 0 ? (
        !adding && <EmptyBlock title={es.admin.emptyServices} />
      ) : (
        <ul className="sheet divide-y divide-border">
          {services.data.map((service) =>
            editingId === service.id ? (
              <li key={service.id} className="px-4 py-5 sm:px-5">
                <h2 className="mb-4 font-display text-2xl font-bold">{t.editService}</h2>
                <ServiceForm
                  service={service}
                  onDone={() => setEditingId(null)}
                  onCancel={() => setEditingId(null)}
                />
              </li>
            ) : (
              <ServiceRow
                key={service.id}
                service={service}
                canEdit={canEdit}
                unoffered={doctors.isSuccess && service.isActive && !offered.has(service.id)}
                onEdit={() => setEditingId(service.id)}
              />
            ),
          )}
        </ul>
      )}
    </div>
  );
}

function ServiceRow({
  service,
  canEdit,
  unoffered,
  onEdit,
}: {
  service: AdminService;
  canEdit: boolean;
  unoffered: boolean;
  onEdit: () => void;
}) {
  const queryClient = useQueryClient();
  const toggle = useMutation({
    mutationFn: () => updateService(service.id, { isActive: !service.isActive }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });

  return (
    <li className="grid gap-x-8 gap-y-3 px-4 py-5 sm:px-5 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h2 className="text-lg font-semibold leading-snug">
          {service.name}
          {!service.isActive && (
            <span className="ml-2 text-sm text-warning">{es.admin.inactive}</span>
          )}
        </h2>
        {service.description && <p className="text-muted-foreground">{service.description}</p>}
        {service.instructions && (
          <p className="mt-2 max-w-prose">
            <span className="text-muted-foreground">{es.admin.instructions}: </span>
            {service.instructions}
          </p>
        )}
        {!service.isActive && <p className="mt-2 text-sm text-warning">{t.serviceOffHint}</p>}
        {unoffered && <p className="mt-2 text-sm text-warning">{t.noDoctorHint}</p>}
      </div>
      <div className="flex flex-col gap-4 lg:w-80">
        <dl className="grid grid-cols-3 gap-4">
          {[
            [es.admin.price, formatPrice(service.priceUsd, es.common.free)],
            [es.admin.duration, formatDuration(service.durationMinutes, es.common.minutes)],
            [es.admin.buffer, formatDuration(service.bufferMinutes, es.common.minutes)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-display text-xl font-bold leading-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        {canEdit && (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onEdit}>
              {t.edit}
              <span className="sr-only"> {service.name}</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={toggle.isPending}
              onClick={() => toggle.mutate()}
            >
              {toggle.isPending ? t.working : service.isActive ? t.deactivate : t.activate}
              <span className="sr-only"> {service.name}</span>
            </Button>
            {toggle.isError && (
              <p role="alert" className="text-sm font-semibold text-destructive">
                {t.toggleError}
              </p>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
