import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { createDoctor, updateDoctor } from '../../lib/api';
import type { AdminDoctor, AdminService } from '../../lib/types';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Field } from './formFields';

const t = es.catalog;

const formSchema = z.object({
  displayName: z.string().trim().min(1, t.required).max(120),
  specialty: z.string().trim().max(120),
  serviceIds: z.array(z.string()).min(1, t.pickService),
});
type FormValues = z.infer<typeof formSchema>;

interface DoctorFormProps {
  /** Left out to add a new doctor. */
  doctor?: AdminDoctor;
  services: AdminService[];
  onDone: (doctor: AdminDoctor) => void;
  onCancel: () => void;
}

export function DoctorForm({ doctor, services, onDone, onCancel }: DoctorFormProps) {
  const queryClient = useQueryClient();
  const prefix = `doctor-${doctor?.id ?? 'new'}`;
  const linked = new Set(doctor?.services.map((s) => s.id));
  // Active services, plus inactive ones the doctor still has so they can be unticked.
  const choices = services.filter((s) => s.isActive || linked.has(s.id));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      displayName: doctor?.displayName ?? '',
      specialty: doctor?.specialty ?? '',
      serviceIds: doctor?.services.map((s) => s.id) ?? [],
    },
  });

  const save = useMutation({
    mutationFn: (values: FormValues) => {
      const input = {
        displayName: values.displayName,
        specialty: values.specialty || null,
        serviceIds: values.serviceIds,
      };
      return doctor ? updateDoctor(doctor.id, input) : createDoctor(input);
    },
    onSuccess: (saved) => {
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      onDone(saved);
    },
  });

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      aria-label={doctor ? t.editDoctor : t.newDoctor}
      onSubmit={handleSubmit((values) => save.mutate(values))}
    >
      <Field
        id={`${prefix}-name`}
        label={t.doctorName}
        hint={t.doctorNameHint}
        error={errors.displayName}
        maxLength={120}
        autoFocus
        input={register('displayName')}
      />
      <Field
        id={`${prefix}-specialty`}
        label={t.specialty}
        error={errors.specialty}
        maxLength={120}
        input={register('specialty')}
      />

      <Controller
        control={control}
        name="serviceIds"
        render={({ field }) => (
          <fieldset aria-describedby={errors.serviceIds ? `${prefix}-services-error` : undefined}>
            <legend className="font-semibold">{t.doctorServices}</legend>
            {choices.length === 0 ? (
              <p className="mt-1 text-muted-foreground">{t.noServicesYet}</p>
            ) : (
              <div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-x-6">
                {choices.map((service) => (
                  <label
                    key={service.id}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      className="h-5 w-5 shrink-0 accent-primary"
                      checked={field.value.includes(service.id)}
                      onChange={(event) =>
                        field.onChange(
                          event.target.checked
                            ? [...field.value, service.id]
                            : field.value.filter((id) => id !== service.id),
                        )
                      }
                      onBlur={field.onBlur}
                    />
                    <span className="min-w-0">
                      {service.name}
                      {!service.isActive && (
                        <span className="text-warning"> ({t.inactiveService})</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            )}
            {errors.serviceIds && (
              <p id={`${prefix}-services-error`} className="mt-1 font-semibold text-destructive">
                {errors.serviceIds.message}
              </p>
            )}
          </fieldset>
        )}
      />

      {save.isError && (
        <p role="alert" className="font-semibold text-destructive">
          {t.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending || choices.length === 0}>
          {save.isPending ? t.saving : doctor ? t.save : t.create}
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          {es.common.cancel}
        </Button>
      </div>
    </form>
  );
}
