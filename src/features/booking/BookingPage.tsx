import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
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
import { brandStyle } from '../../lib/brand';
import { Button } from '../../components/Button';
import { Spinner } from '../../components/Spinner';
import { StepIndicator } from './StepIndicator';
import { BookingSummary } from './BookingSummary';
import { ServiceStep } from './steps/ServiceStep';
import { DoctorStep } from './steps/DoctorStep';
import { SlotStep } from './steps/SlotStep';
import { ContactStep } from './steps/ContactStep';
import type { ContactFormValues } from './steps/ContactStep';
import { ConfirmationStep } from './steps/ConfirmationStep';

const STEPS = [
  es.booking.stepService,
  es.booking.stepDoctor,
  es.booking.stepSchedule,
  es.booking.stepContact,
  es.booking.stepConfirm,
];

/** Where "Cambiar" was pressed, and the choices to restore if it is undone. */
interface EditSession {
  editStep: number;
  returnStep: number;
  service: PublicService | null;
  doctor: PublicDoctor | null;
  slot: Slot | null;
}

export function BookingPage() {
  const { slug = '' } = useParams();

  const [step, setStep] = useState(0);
  const [service, setService] = useState<PublicService | null>(null);
  const [doctor, setDoctor] = useState<PublicDoctor | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );
  const [editing, setEditing] = useState<EditSession | null>(null);
  // Survives leaving the contact step, so changing a choice never erases it.
  const contactDraft = useRef<Partial<ContactFormValues>>({});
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
        {clinic.logo ? (
          <img src={clinic.logo} alt={clinic.name} className="h-16 w-auto max-w-[80%] object-contain" />
        ) : (
          <Wordmark />
        )}
        <p className="font-semibold">{es.booking.bookingDisabled}</p>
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
      } else if (error instanceof ApiError && error.status === 429) {
        // A booking limit (too many upcoming, a busy clinic): the API explains it.
        setSubmitError(error.message);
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
    setEditing(null);
    contactDraft.current = {};
  };

  const handleEditStep = (target: number) => {
    setSubmitError(null);
    // Keep the first snapshot if another change starts before finishing one.
    setEditing({
      editStep: target,
      returnStep: editing?.returnStep ?? step,
      service: editing?.service ?? service,
      doctor: editing?.doctor ?? doctor,
      slot: editing?.slot ?? slot,
    });
    setStep(target);
  };

  const goToStep = (target: number) => {
    if (editing && target >= editing.returnStep) setEditing(null);
    setStep(target);
  };

  /** Next step; after a change, skip the choices that are still valid. */
  const handleNext = () => {
    if (!editing) {
      setStep(step + 1);
      return;
    }
    if (!doctor) goToStep(1);
    else if (!slot) goToStep(2);
    else goToStep(editing.returnStep);
  };

  const handleBack = () => {
    setSubmitError(null);
    if (editing && step === editing.editStep) {
      // Undo the change and return to where "Cambiar" was pressed.
      setService(editing.service);
      setDoctor(editing.doctor);
      setSlot(editing.slot);
      setStep(editing.returnStep);
      setEditing(null);
      return;
    }
    // The first step has no back: a patient stays on their clinic's page.
    if (step > 0) setStep(step - 1);
  };

  const summary = (
    <BookingSummary
      clinicName={clinic.name}
      service={service}
      doctor={doctor}
      slot={slot}
      timezone={clinic.timezone}
      currentStep={step}
      onEdit={handleEditStep}
    />
  );

  return (
    // The clinic's colour repaints everything drawn in the primary colour.
    <div className="min-h-screen" style={brandStyle(clinic.brandColor)}>
      {/* Nothing up here is a link: patients of a clinic stay on its page. */}
      {clinic.logo ? (
        // White, so logos made for a white background read as intended.
        <header className="border-b-4 border-primary bg-card">
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
            <img
              src={clinic.logo}
              alt=""
              className="h-10 w-auto max-w-[50%] shrink-0 object-contain sm:h-12"
            />
            <span className="min-w-0 font-semibold leading-tight">{clinic.name}</span>
          </div>
        </header>
      ) : (
        <header className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
            <Wordmark className="shrink-0 text-2xl" />
            <span className="min-w-0 text-right font-semibold leading-tight">{clinic.name}</span>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-5xl px-4 pt-6 sm:pb-12 sm:pt-8">
        <div
          className={
            step < 4
              ? 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start'
              : 'mx-auto max-w-md'
          }
        >
          <div
            ref={stepTopRef}
            tabIndex={-1}
            className="min-w-0 scroll-mt-4 focus:shadow-none focus:outline-none"
          >
            {step < 4 && (
              <div className="mb-8">
                <StepIndicator steps={STEPS} current={step} />
              </div>
            )}

            {submitError && (
              <p
                role="alert"
                className="mb-6 border-l-4 border-destructive py-1 pl-4 font-semibold text-destructive"
              >
                {submitError}
              </p>
            )}

            <div key={step}>
              {step === 0 && (
                <ServiceStep
                  services={servicesQuery.data}
                  isLoading={servicesQuery.isLoading}
                  selectedId={service?.id ?? null}
                  onSelect={handleSelectService}
                  onNext={handleNext}
                  onBack={editing ? handleBack : undefined}
                />
              )}

              {step === 1 && (
                <DoctorStep
                  doctors={availableDoctors}
                  isLoading={doctorsQuery.isLoading}
                  selectedId={doctor?.id ?? null}
                  onSelect={handleSelectDoctor}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {step === 2 && service && doctor && (
                <SlotStep
                  slug={slug}
                  timezone={clinic.timezone}
                  doctorId={doctor.id}
                  serviceId={service.id}
                  initialSlot={slot}
                  onConfirm={(selected) => {
                    setSlot(selected);
                    setSubmitError(null);
                    goToStep(3);
                  }}
                  onBack={handleBack}
                />
              )}

              {/* Phones have no side column: show the turno before asking for data. */}
              {step === 3 && <div className="mb-8 lg:hidden">{summary}</div>}

              {step === 3 && (
                <ContactStep
                  draft={contactDraft}
                  isSubmitting={isSubmitting}
                  onSubmit={handleContactSubmit}
                  onBack={handleBack}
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

          {step < 4 && (
            <aside
              className="hidden lg:sticky lg:top-8 lg:block"
              aria-label={es.booking.summaryTitle}
            >
              {summary}
            </aside>
          )}
        </div>
      </main>

      {clinic.logo && (
        <footer className="flex items-center justify-center gap-1.5 px-4 pb-8 pt-6 text-sm text-muted-foreground">
          {es.booking.poweredBy}
          <Wordmark className="text-sm text-foreground" />
        </footer>
      )}
    </div>
  );
}
