import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { ContactDetails } from '../../../lib/types';
import { es } from '../../../i18n/es';
import { Button } from '../../../components/Button';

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

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactStepProps {
  onSubmit: (contact: ContactDetails) => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

const inputClass =
  'input';

export function ContactStep({ onSubmit, onBack, isSubmitting = false }: ContactStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      consent: false,
      website: '',
    },
  });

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
      <div>
        <h2 className="text-xl font-bold">{es.booking.contactTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {es.booking.contactHint}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium"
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
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            {es.booking.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={es.booking.phonePlaceholder}
            className={inputClass}
            aria-invalid={errors.phone ? true : undefined}
            {...register('phone')}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            {es.booking.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={es.booking.emailPlaceholder}
            className={inputClass}
            aria-invalid={errors.email ? true : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-btn border bg-card p-3 transition-colors duration-200 hover:border-primary/40 ${
              errors.consent ? 'border-destructive' : 'border-border'
            }`}
          >
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-border accent-accent"
              aria-invalid={errors.consent ? true : undefined}
              {...register('consent')}
            />
            <span className="text-sm leading-snug">{es.booking.consent}</span>
          </label>
          {errors.consent && (
            <p className="mt-1 text-sm text-destructive">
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

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="ghost" className="w-full sm:w-auto" type="button" onClick={onBack}>
          {es.common.back}
        </Button>
        <Button className="w-full sm:w-auto" type="submit" disabled={isSubmitting}>
          {isSubmitting ? es.booking.confirming : es.booking.confirmButton}
        </Button>
      </div>
    </form>
  );
}
