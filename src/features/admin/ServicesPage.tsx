import { useQuery } from '@tanstack/react-query';
import { fetchAdminServices } from '../../lib/api';
import { formatDuration, formatPrice } from '../../lib/format';
import { es } from '../../i18n/es';
import { EmptyBlock, ErrorBlock, LoadingBlock, PageHeader } from './ui';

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

      {services.data.length === 0 ? (
        <EmptyBlock title={es.admin.emptyServices} />
      ) : (
        <ul className="sheet divide-y divide-border">
          {services.data.map((service) => (
            <li
              key={service.id}
              className="grid gap-x-8 gap-y-3 px-4 py-5 sm:px-5 lg:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <h2 className="text-lg font-semibold leading-snug">
                  {service.name}
                  {!service.isActive && (
                    <span className="ml-2 text-sm text-warning">{es.admin.inactive}</span>
                  )}
                </h2>
                {service.description && (
                  <p className="text-muted-foreground">{service.description}</p>
                )}
                {service.instructions && (
                  <p className="mt-2 max-w-prose">
                    <span className="text-muted-foreground">{es.admin.instructions}: </span>
                    {service.instructions}
                  </p>
                )}
              </div>
              <dl className="grid grid-cols-3 gap-4 lg:w-80">
                {[
                  [es.admin.price, formatPrice(service.priceUsd, es.common.free)],
                  [es.admin.duration, formatDuration(service.durationMinutes, es.common.minutes)],
                  [es.admin.buffer, formatDuration(service.bufferMinutes, es.common.minutes)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-display text-xl font-bold leading-tight tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
