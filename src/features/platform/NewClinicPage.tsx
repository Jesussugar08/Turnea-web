import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import type { FieldError, Path, UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { createPlatformClinic } from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import type { NewClinicResult } from '../../lib/types';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { PageHeader } from '../admin/ui';
import { PlusIcon } from '../admin/icons';
import { CLINICS_KEY } from './ClinicsPage';
import { OneTimeCredentials } from './OneTimeCredentials';

const required = (max: number) => z.string().trim().min(1, es.platform.required).max(max);
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || undefined);
/** Number inputs: empty means not filled in (undefined), never 0 or NaN. */
const toNumber = (v: unknown) => (v === '' || v == null ? undefined : Number(v));

const formSchema = z
  .object({
    clinic: z.object({
      name: required(120),
      slug: z
        .string()
        .trim()
        .min(3, 'Usa al menos 3 caracteres')
        .max(40)
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Solo minúsculas, números y guiones'),
      phone: z.string().trim().min(6, 'Escribe un teléfono válido').max(30),
      whatsappNumber: optional(30),
      address: optional(200),
    }),
    owner: z.object({
      name: required(120),
      email: z.string().trim().toLowerCase().email('Escribe un correo válido'),
    }),
    services: z
      .array(
        z.object({
          key: z.string(),
          name: required(120),
          durationMinutes: z
            .number({
              required_error: es.platform.required,
              invalid_type_error: es.platform.required,
            })
            .int()
            .min(5, 'Mínimo 5')
            .max(480, 'Máximo 480'),
          bufferMinutes: z.number().int().min(0).max(120, 'Máximo 120').optional(),
          priceUsd: z.number().min(0, 'No puede ser negativo').max(100_000).optional(),
        }),
      )
      .min(1),
    doctors: z
      .array(
        z.object({
          displayName: required(120),
          specialty: optional(120),
          serviceKeys: z.array(z.string()).min(1, es.platform.pickService),
        }),
      )
      .min(1),
  })
  .superRefine((value, ctx) => {
    const names = value.services.map((s) => s.name.toLowerCase());
    names.forEach((name, i) => {
      if (names.indexOf(name) !== i) {
        ctx.addIssue({
          code: 'custom',
          path: ['services', i, 'name'],
          message: es.platform.repeatedService,
        });
      }
    });
  });

type FormInput = z.input<typeof formSchema>;
type FormOutput = z.output<typeof formSchema>;

const newKey = () => Math.random().toString(36).slice(2, 10);

function slugify(name: string) {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/, '');
}

function Field({
  id,
  label,
  hint,
  error,
  input,
  type = 'text',
  className = '',
  ...rest
}: {
  id: string;
  label: string;
  hint?: string;
  error?: FieldError;
  input: UseFormRegisterReturn;
  type?: string;
  className?: string;
  inputMode?: 'numeric' | 'decimal';
  autoComplete?: string;
  step?: string;
}) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      <input
        id={id}
        type={type}
        className="input mt-1"
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        {...rest}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 font-semibold text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl font-bold">{title}</h2>
      <div className="sheet p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function NewClinicPage() {
  const queryClient = useQueryClient();
  const [result, setResult] = useState<NewClinicResult | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const firstKey = useState(newKey)[0];

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    setError,
    getValues,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clinic: { name: '', slug: '', phone: '', whatsappNumber: '', address: '' },
      owner: { name: '', email: '' },
      services: [{ key: firstKey, name: '', durationMinutes: 30 }],
      doctors: [{ displayName: '', specialty: '', serviceKeys: [firstKey] }],
    },
  });
  const services = useFieldArray({ control, name: 'services' });
  const doctors = useFieldArray({ control, name: 'doctors' });
  const serviceValues = watch('services');

  const create = useMutation({
    mutationFn: (values: FormOutput) => {
      const nameOf = new Map(values.services.map((s) => [s.key, s.name]));
      return createPlatformClinic({
        clinic: values.clinic,
        owner: values.owner,
        services: values.services.map(({ key: _key, ...service }) => service),
        doctors: values.doctors.map(({ serviceKeys, ...doctor }) => ({
          ...doctor,
          services: serviceKeys.flatMap((k) => nameOf.get(k) ?? []),
        })),
      });
    },
    onSuccess: (created) => {
      setResult(created);
      void queryClient.invalidateQueries({ queryKey: CLINICS_KEY });
      window.scrollTo({ top: 0 });
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === 'CLINIC_CONFLICT') {
        if (/enlace/i.test(error.message)) {
          setError('clinic.slug', { message: 'Ese enlace ya lo usa otra clínica' });
        }
        if (/correo/i.test(error.message)) {
          setError('owner.email', { message: 'Ese correo ya tiene una cuenta' });
        }
      }
    },
  });

  if (result) {
    return (
      <div className="max-w-2xl">
        <PageHeader title={es.platform.created} hint={result.clinic.name} />
        <OneTimeCredentials
          email={result.ownerEmail}
          password={result.temporaryPassword}
          slug={result.clinic.slug}
        />
        <Link
          to="/plataforma"
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
        >
          {es.platform.backToClinics}
        </Link>
      </div>
    );
  }

  const fieldError = (path: Path<FormInput>) => {
    let node: unknown = errors;
    for (const part of path.split('.'))
      node = (node as Record<string, unknown> | undefined)?.[part];
    return node as FieldError | undefined;
  };
  const text = (
    path: Path<FormInput>,
    label: string,
    extra: Partial<Parameters<typeof Field>[0]> = {},
  ) => (
    <Field
      id={`new-${path.replace(/\./g, '-')}`}
      label={label}
      error={fieldError(path)}
      input={register(path)}
      {...extra}
    />
  );
  const number = (path: Path<FormInput>, label: string, step = '1') => (
    <Field
      id={`new-${path.replace(/\./g, '-')}`}
      label={label}
      type="number"
      inputMode={step === '1' ? 'numeric' : 'decimal'}
      step={step}
      error={fieldError(path)}
      input={register(path, { setValueAs: toNumber })}
    />
  );

  const conflict = create.error instanceof ApiError && create.error.code === 'CLINIC_CONFLICT';

  return (
    <div className="max-w-3xl">
      <PageHeader title={es.platform.formTitle} hint={es.platform.formHint} />
      <form
        className="flex flex-col gap-8"
        noValidate
        onSubmit={handleSubmit((values) => create.mutate(values))}
      >
        <Section title={es.platform.sectionClinic}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="new-clinic-name"
              label={es.platform.clinicName}
              error={errors.clinic?.name}
              className="sm:col-span-2"
              input={register('clinic.name', {
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  if (!slugTouched) setValue('clinic.slug', slugify(e.target.value));
                },
              })}
            />
            <Field
              id="new-clinic-slug"
              label={es.platform.slug}
              hint={es.platform.slugHint}
              error={errors.clinic?.slug}
              className="sm:col-span-2"
              input={register('clinic.slug', { onChange: () => setSlugTouched(true) })}
            />
            {text('clinic.phone', es.platform.phone, { type: 'tel', autoComplete: 'off' })}
            {text('clinic.whatsappNumber', es.platform.whatsapp, {
              type: 'tel',
              autoComplete: 'off',
            })}
            {text('clinic.address', es.platform.address, { className: 'sm:col-span-2' })}
          </div>
        </Section>

        <Section title={es.platform.sectionOwner}>
          <div className="grid gap-4 sm:grid-cols-2">
            {text('owner.name', es.platform.ownerName, { autoComplete: 'off' })}
            {text('owner.email', es.platform.ownerEmail, { type: 'email', autoComplete: 'off' })}
          </div>
        </Section>

        <Section title={es.platform.sectionServices}>
          <ul className="flex flex-col gap-5">
            {services.fields.map((field, i) => (
              <li
                key={field.id}
                className="grid grid-cols-2 gap-3 border-b border-border pb-5 sm:grid-cols-[minmax(0,1fr)_7rem_7rem_8rem] sm:items-start"
              >
                {text(`services.${i}.name`, es.platform.serviceName, {
                  className: 'col-span-2 sm:col-span-1',
                })}
                {number(`services.${i}.durationMinutes`, es.platform.duration)}
                {number(`services.${i}.bufferMinutes`, es.platform.buffer)}
                {number(`services.${i}.priceUsd`, es.platform.price, '0.01')}
                {services.fields.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="col-span-2 justify-self-start sm:col-span-4"
                    onClick={() => {
                      const key = getValues(`services.${i}.key`);
                      services.remove(i);
                      getValues('doctors').forEach((d, di) =>
                        setValue(
                          `doctors.${di}.serviceKeys`,
                          d.serviceKeys.filter((k) => k !== key),
                        ),
                      );
                    }}
                  >
                    {es.platform.remove}{' '}
                    {serviceValues[i]?.name || es.platform.serviceName.toLowerCase()}
                  </Button>
                )}
              </li>
            ))}
          </ul>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={() => services.append({ key: newKey(), name: '', durationMinutes: 30 })}
          >
            <PlusIcon className="h-4 w-4" />
            {es.platform.addService}
          </Button>
        </Section>

        <Section title={es.platform.sectionDoctors}>
          <ul className="flex flex-col gap-5">
            {doctors.fields.map((field, i) => {
              const error = errors.doctors?.[i]?.serviceKeys;
              return (
                <li
                  key={field.id}
                  className="grid gap-3 border-b border-border pb-5 sm:grid-cols-2"
                >
                  {text(`doctors.${i}.displayName`, es.platform.doctorName)}
                  {text(`doctors.${i}.specialty`, es.platform.specialty)}
                  <fieldset
                    className="sm:col-span-2"
                    aria-describedby={error ? `new-doctors-${i}-services-error` : undefined}
                  >
                    <legend className="font-semibold">{es.platform.doctorServices}</legend>
                    <div className="mt-1 flex flex-wrap gap-x-5">
                      {serviceValues.map((service) => (
                        <label
                          key={service.key}
                          className="inline-flex min-h-11 cursor-pointer items-center gap-2"
                        >
                          <input
                            type="checkbox"
                            value={service.key}
                            className="h-5 w-5 accent-primary"
                            {...register(`doctors.${i}.serviceKeys`)}
                          />
                          {service.name || es.platform.serviceName}
                        </label>
                      ))}
                    </div>
                    {error && (
                      <p
                        id={`new-doctors-${i}-services-error`}
                        className="mt-1 font-semibold text-destructive"
                      >
                        {error.message}
                      </p>
                    )}
                  </fieldset>
                  {doctors.fields.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="justify-self-start sm:col-span-2"
                      onClick={() => doctors.remove(i)}
                    >
                      {es.platform.remove}{' '}
                      {watch(`doctors.${i}.displayName`) || es.platform.doctorName.toLowerCase()}
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={() => doctors.append({ displayName: '', specialty: '', serviceKeys: [] })}
          >
            <PlusIcon className="h-4 w-4" />
            {es.platform.addDoctor}
          </Button>
        </Section>

        {create.isError && (
          <p role="alert" className="font-semibold text-destructive">
            {conflict ? create.error.message : es.platform.createError}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" disabled={create.isPending}>
            {create.isPending ? es.platform.creating : es.platform.create}
          </Button>
          <Link
            to="/plataforma"
            className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
          >
            {es.common.cancel}
          </Link>
        </div>
      </form>
    </div>
  );
}
