import { useEffect, useRef, useState } from 'react';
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
import { BookingSummary } from './BookingSummary';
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

  const stepTopRef = useRef<HTMLDivElement>(null);
  const isFirstStepRender = useRef(true);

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

  useEffect(() => {
    if (isFirstStepRender.current) {
      isFirstStepRender.current = false;
      return;
    }
    const target = stepTopRef.current;
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  }, [step]);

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

  const availableDoctors = doctorsQuery.data?.filter(
    (d) => !service || d.serviceIds.includes(service.id),
  );

  const handleSelectService = (id: string) => {
    setService(servicesQuery.data?.find((s) => s.id === id) ?? null);
    if (id === service?.id) return;
    // Slots depend on the service, and the doctor may not offer the new one.
    setSlot(null);
    if (doctor && !doctor.serviceIds.includes(id)) setDoctor(null);
  };

  const handleSelectDoctor = (id: string) => {
    setDoctor(availableDoctors?.find((d) => d.id === id) ?? null);
    if (id !== doctor?.id) setSlot(null);
  };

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

  const handleEditStep = (target: number) => {
    setSubmitError(null);
    setStep(target);
  };

  const hasSelection = !!service || !!doctor || !!slot;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <Link to="/" aria-label={es.app.name} className="shrink-0">
            <Wordmark className="text-2xl" />
          </Link>
          <span className="min-w-0 flex-1 truncate text-right text-xs text-muted-foreground sm:text-sm">
            {clinic.name}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5 sm:py-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
          <div
            ref={stepTopRef}
            tabIndex={-1}
            className="scroll-mt-4 focus:outline-none"
          >
            <div className="mb-5">
              <StepIndicator steps={STEPS} current={step} />
            </div>

            {hasSelection && step < 4 && (
              <details className="card group mb-5 overflow-hidden lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm font-semibold">
                    {es.booking.summaryTitle}
                  </span>
                  <span className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                    <span className="truncate">
                      {[service?.name, doctor?.displayName]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                    <svg
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-border p-4">
                  <BookingSummary
                    service={service}
                    doctor={doctor}
                    slot={slot}
                    timezone={clinic.timezone}
                    currentStep={step}
                    onEdit={handleEditStep}
                    showHeader={false}
                  />
                </div>
              </details>
            )}

            {submitError && (
              <p role="alert" className="mb-4 text-center text-sm text-destructive">
                {submitError}
              </p>
            )}

            <div key={step} className="card step-enter p-5 sm:p-6">
              {step === 0 && (
                <ServiceStep
                  services={servicesQuery.data}
                  isLoading={servicesQuery.isLoading}
                  selectedId={service?.id ?? null}
                  onSelect={handleSelectService}
                  onNext={() => setStep(1)}
                  onBack={() => navigate('/')}
                />
              )}

              {step === 1 && (
                <DoctorStep
                  doctors={availableDoctors}
                  isLoading={doctorsQuery.isLoading}
                  selectedId={doctor?.id ?? null}
                  onSelect={handleSelectDoctor}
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
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="card sticky top-6 p-5">
              <BookingSummary
                service={service}
                doctor={doctor}
                slot={slot}
                timezone={clinic.timezone}
                currentStep={step}
                onEdit={handleEditStep}
              />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
