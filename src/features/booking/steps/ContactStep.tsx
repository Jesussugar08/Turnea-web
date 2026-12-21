import { useEffect } from 'react';
import type { MutableRefObject } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { ContactDetails } from '../../../lib/types';
import { es } from '../../../i18n/es';
import { StepActions, StepHeading } from '../StepLayout';

const contactSchema = z.object({
  fullName: z.string().trim().min(1, es.booking.errors.fullName).max(160),
  phone: z.string().trim().min(6, es.booking.errors.phone).max(30),
  email: z
    .union([z.literal(''), z.string().trim().email(es.booking.errors.email).max(255)])
    .default(''),
  consent: z.boolean().refine((value) => value, {
    message: es.booking.errors.consent,
  }),
  // Honeypot: real users leave this empty. Bots that fill it are ignored.
  website: z.string().max(0).default(''),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactStepProps {
  /** What was typed so far, kept by the parent while other steps are open. */
  draft: MutableRefObject<Partial<ContactFormValues>>;
  onSubmit: (contact: ContactDetails) => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

const inputClass = 'input';

export function ContactStep({
  draft,
  onSubmit,
  onBack,
  isSubmitting = false,
}: ContactStepProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      consent: false,
      website: '',
      ...draft.current,
    },
  });

  useEffect(() => {
    const subscription = watch((values) => {
      draft.current = values;
    });
    return () => subscription.unsubscribe();
  }, [watch, draft]);

  const handleValid = handleSubmit((values) => {
    // A filled honeypot means a bot; pretend success without booking.
    if (values.website !== '') return;
    onSubmit({
      fullName: values.fullName,
      phone: values.phone,
      email: values.email === '' ? undefined : values.email,
    });
  });

  return (
    <form className="flex flex-col gap-6" onSubmit={handleValid} noValidate>
      <StepHeading title={es.booking.contactTitle} hint={es.booking.contactHint} />

      <div className="flex max-w-lg flex-col gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block font-semibold"
          >
            {es.booking.fullName}
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder={es.booking.fullNamePlaceholder}
            className={inputClass}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 font-semibold text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block font-semibold">
            {es.booking.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={es.booking.phonePlaceholder}
            className={inputClass}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 font-semibold text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block font-semibold">
            {es.booking.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={es.booking.emailPlaceholder}
            className={inputClass}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 font-semibold text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            className="flex cursor-pointer items-start gap-3 py-2"
          >
            <input
              type="checkbox"
              className="h-6 w-6 shrink-0 cursor-pointer accent-primary"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
              {...register('consent')}
            />
            <span>{es.booking.consent}</span>
          </label>
          {errors.consent && (
            <p id="consent-error" className="mt-1.5 font-semibold text-destructive">
              {errors.consent.message}
            </p>
          )}
        </div>

        {/* Honeypot field, hidden from real users. */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
          {...register('website')}
        />
      </div>

      <StepActions
        submit
        onBack={onBack}
        nextDisabled={isSubmitting}
        nextLabel={isSubmitting ? es.booking.confirming : es.booking.confirmButton}
      />
    </form>
  );
}
