import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { createService, updateService } from '../../lib/api';
import type { ServiceInput } from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import type { AdminService } from '../../lib/types';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Field, toNumber } from './formFields';

const t = es.catalog;

const formSchema = z.object({
  name: z.string().trim().min(1, t.required).max(120),
  description: z.string().trim().max(500),
  durationMinutes: z
    .number({ required_error: t.durationRequired, invalid_type_error: t.durationRequired })
    .int(t.durationRange)
    .min(5, t.durationRange)
    .max(480, t.durationRange),
  bufferMinutes: z
    .number({ invalid_type_error: t.bufferRange })
    .int(t.bufferRange)
    .min(0, t.bufferRange)
    .max(120, t.bufferRange)
    .optional(),
  priceUsd: z
    .number({ invalid_type_error: t.priceRange })
    .min(0, t.priceRange)
    .max(100_000, t.priceRange)
    .optional(),
  instructions: z.string().trim().max(500),
});
type FormValues = z.infer<typeof formSchema>;

interface ServiceFormProps {
  /** Left out to add a new service. */
  service?: AdminService;
  onDone: (service: AdminService) => void;
  onCancel: () => void;
}

export function ServiceForm({ service, onDone, onCancel }: ServiceFormProps) {
  const queryClient = useQueryClient();
  const prefix = `service-${service?.id ?? 'new'}`;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: service?.name ?? '',
      description: service?.description ?? '',
      durationMinutes: service?.durationMinutes,
      bufferMinutes: service?.bufferMinutes ?? 0,
      priceUsd: service?.priceUsd ?? undefined,
      instructions: service?.instructions ?? '',
    },
  });

  const save = useMutation({
    mutationFn: (values: FormValues) => {
      const input: ServiceInput = {
        name: values.name,
        description: values.description || null,
        durationMinutes: values.durationMinutes,
        bufferMinutes: values.bufferMinutes ?? 0,
        priceUsd: values.priceUsd ?? null,
        instructions: values.instructions || null,
      };
      return service ? updateService(service.id, input) : createService(input);
    },
    onSuccess: (saved) => {
      // Doctors list the service names and the overview counts services.
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      onDone(saved);
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === 'SERVICE_NAME_TAKEN') {
        setError('name', { message: t.nameTaken }, { shouldFocus: true });
      }
    },
  });

  const nameTaken = save.error instanceof ApiError && save.error.code === 'SERVICE_NAME_TAKEN';

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      aria-label={service ? t.editService : t.newService}
      onSubmit={handleSubmit((values) => save.mutate(values))}
    >
      <Field
        id={`${prefix}-name`}
        label={t.serviceName}
        error={errors.name}
        maxLength={120}
        autoFocus
        input={register('name')}
      />
      <Field
        id={`${prefix}-description`}
        label={t.description}
        hint={t.descriptionHint}
        error={errors.description}
        maxLength={500}
        input={register('description')}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          id={`${prefix}-duration`}
          label={t.duration}
          type="number"
          inputMode="numeric"
          step="5"
          error={errors.durationMinutes}
          input={register('durationMinutes', { setValueAs: toNumber })}
        />
        <Field
          id={`${prefix}-buffer`}
          label={t.buffer}
          type="number"
          inputMode="numeric"
          step="5"
          error={errors.bufferMinutes}
          input={register('bufferMinutes', { setValueAs: toNumber })}
        />
        <Field
          id={`${prefix}-price`}
          label={t.price}
          type="number"
          inputMode="decimal"
          step="0.01"
          error={errors.priceUsd}
          input={register('priceUsd', { setValueAs: toNumber })}
        />
      </div>
      <p className="-mt-2 text-sm text-muted-foreground">{t.bufferHint}</p>
      <Field
        id={`${prefix}-instructions`}
        label={t.instructions}
        hint={t.instructionsHint}
        error={errors.instructions}
        maxLength={500}
        multiline
        input={register('instructions')}
      />

      {save.isError && !nameTaken && (
        <p role="alert" className="font-semibold text-destructive">
          {t.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending}>
          {save.isPending ? t.saving : service ? t.save : t.create}
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          {es.common.cancel}
        </Button>
      </div>
    </form>
  );
}
