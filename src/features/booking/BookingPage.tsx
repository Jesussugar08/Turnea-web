import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createPublicBooking,
  fetchDoctors,
  fetchPublicClinic,
  fetchServices,
} from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import type {
  BookingConfirmation,
  ContactDetails,
  PublicDoctor,
  PublicService,
  Slot,
} from '../../lib/types';
import { publicBookingSchema } from '../../shared/schemas';
import type { PublicBookingInput } from '../../shared/schemas';
import { es } from '../../i18n/es';
import { Wordmark } from '../../components/Wordmark';
import { Button } from '../../components/Button';
import { Spinner } from '../../components/Spinner';
import { StepIndicator } from './StepIndicator';
import { ServiceStep } from './steps/ServiceStep';
import { DoctorStep } from './steps/DoctorStep';
import { SlotStep } from './steps/SlotStep';
import { ContactStep } from './steps/ContactStep';
import { ConfirmationStep } from './steps/ConfirmationStep';

const STEPS = [
  es.booking.stepService,
  es.booking.stepDoctor,
  es.booking.stepSchedule,
  es.booking.stepContact,
  es.booking.stepConfirm,
];

export function BookingPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [service, setService] = useState<PublicService | null>(null);
  const [doctor, setDoctor] = useState<PublicDoctor | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const clinicQuery = useQuery({
    queryKey: ['clinic', slug],
    queryFn: () => fetchPublicClinic(slug),
    retry: false,
  });

  const servicesQuery = useQuery({
    queryKey: ['services', slug],
    queryFn: () => fetchServices(slug),
    enabled: !!clinicQuery.data,
  });

  const doctorsQuery = useQuery({
    queryKey: ['doctors', slug],
    queryFn: () => fetchDoctors(slug),
    enabled: !!clinicQuery.data,
  });

  if (clinicQuery.isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <Spinner className="h-8 w-8 text-primary" />
      </main>
    );
  }

  if (clinicQuery.isError) {
    const notFound =
      clinicQuery.error instanceof ApiError &&
      clinicQuery.error.code === 'CLINIC_NOT_FOUND';
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <Wordmark />
        <p className="font-semibold">
          {notFound ? es.booking.clinicNotFound : es.booking.errors.clinic}
        </p>
        {!notFound && (
          <Button variant="secondary" onClick={() => clinicQuery.refetch()}>
            {es.common.retry}
          </Button>
        )}
      </main>
    );
  }

  const clinic = clinicQuery.data;
  if (!clinic) return null;

  if (!clinic.bookingEnabled) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <Wordmark />
        <p className="font-semibold">{es.booking.bookingDisabled}</p>
        <Link to="/">
          <Button variant="secondary">{es.booking.backToHome}</Button>
        </Link>
      </main>
    );
  }

  const handleContactSubmit = async (contact: ContactDetails) => {
    if (!service || !doctor || !slot) return;
    const input: PublicBookingInput = {
      serviceId: service.id,
      doctorId: doctor.id,
      startsAt: new Date(slot.startsAt),
      fullName: contact.fullName,
      phone: contact.phone,
      email: contact.email ?? null,
      consent: true,
      website: '',
    };
    const parsed = publicBookingSchema.safeParse(input);
    if (!parsed.success) {
      setSubmitError(es.booking.errors.submit);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await createPublicBooking(slug, parsed.data);
      setConfirmation(result);
      setStep(4);
    } catch (error) {
      if (error instanceof ApiError && error.code === 'SLOT_UNAVAILABLE') {
        // Someone took the slot first: send the patient back to pick another.
        setSlot(null);
        setSubmitError(es.booking.errors.slotUnavailable);
        setStep(2);
      } else {
        setSubmitError(es.booking.errors.submit);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setService(null);
    setDoctor(null);
    setSlot(null);
    setConfirmation(null);
    setSubmitError(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link to="/" aria-label={es.app.name}>
            <Wordmark className="text-2xl" />
          </Link>
          <span className="text-sm text-muted-foreground">{clinic.name}</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        <div className="mb-6">
          <StepIndicator steps={STEPS} current={step} />
        </div>

        {submitError && (
          <p role="alert" className="mb-4 text-center text-sm text-destructive">
            {submitError}
          </p>
        )}

        {step === 0 && (
          <ServiceStep
            services={servicesQuery.data}
            isLoading={servicesQuery.isLoading}
            selectedId={service?.id ?? null}
            onSelect={(id) =>
              setService(servicesQuery.data?.find((s) => s.id === id) ?? null)
            }
            onNext={() => setStep(1)}
            onBack={() => navigate('/')}
          />
        )}

        {step === 1 && (
          <DoctorStep
            doctors={doctorsQuery.data}
            isLoading={doctorsQuery.isLoading}
            selectedId={doctor?.id ?? null}
            onSelect={(id) =>
              setDoctor(doctorsQuery.data?.find((d) => d.id === id) ?? null)
            }
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}

        {step === 2 && service && doctor && (
          <SlotStep
            slug={slug}
            timezone={clinic.timezone}
            doctorId={doctor.id}
            serviceId={service.id}
            onConfirm={(selected) => {
              setSlot(selected);
              setSubmitError(null);
              setStep(3);
            }}
            onBack={() => setStep(1)}
          />
        )}

        {step === 3 && (
          <ContactStep
            isSubmitting={isSubmitting}
            onSubmit={handleContactSubmit}
            onBack={() => setStep(2)}
          />
        )}

        {step === 4 && service && doctor && slot && confirmation && (
          <ConfirmationStep
            clinicName={clinic.name}
            service={service}
            doctor={doctor}
            slot={slot}
            timezone={clinic.timezone}
            confirmation={confirmation}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}
