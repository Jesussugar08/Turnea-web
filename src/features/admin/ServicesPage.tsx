import { useQuery } from '@tanstack/react-query';
import { fetchAdminServices } from '../../lib/api';
import { formatDuration, formatPrice } from '../../lib/format';
import { es } from '../../i18n/es';
import { ErrorBlock, LoadingBlock, PageHeader } from './ui';

export function ServicesPage() {
  const services = useQuery({
    queryKey: ['admin', 'services'],
    queryFn: fetchAdminServices,
  });

  if (services.isLoading) return <LoadingBlock />;
  if (services.isError || !services.data) {
    return <ErrorBlock onRetry={() => services.refetch()} />;
  }

  return (
    <div>
      <PageHeader title={es.admin.servicesTitle} hint={es.admin.servicesHint} />

      <div className="grid gap-4 md:grid-cols-2">
        {services.data.map((service) => (
          <article
            key={service.id}
            className="card p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{service.name}</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                  service.isActive
                    ? 'bg-emerald-50 text-emerald-800 ring-emerald-600/20'
                    : 'bg-slate-100 text-slate-700 ring-slate-500/20'
                }`}
              >
                {service.isActive ? es.admin.active : es.admin.inactive}
              </span>
            </div>

            {service.description && (
              <p className="mt-1 text-sm text-muted-foreground">
                {service.description}
              </p>
            )}

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm min-[380px]:grid-cols-3">
              <div>
                <dt className="text-xs text-muted-foreground">
                  {es.admin.duration}
                </dt>
                <dd className="font-semibold">
                  {formatDuration(service.durationMinutes, es.common.minutes)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {es.admin.buffer}
                </dt>
                <dd className="font-semibold">
                  {formatDuration(service.bufferMinutes, es.common.minutes)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {es.admin.price}
                </dt>
                <dd className="font-semibold">
                  {formatPrice(service.priceUsd, es.common.free)}
                </dd>
              </div>
            </dl>

            {service.instructions && (
              <p className="mt-4 rounded-btn border border-border bg-muted px-3.5 py-2.5 text-sm">
                {service.instructions}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
