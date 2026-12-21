/**
 * Public-facing DTOs returned by the booking API.
 * They mirror the Prisma models but only expose what the public page needs.
 * Keep these in sync with the API response shapes in turnea_api.
 */

export interface PublicClinic {
  id: string;
  slug: string;
  name: string;
  timezone: string;
  bookingEnabled: boolean;
  bookingHorizonDays: number;
}

export interface PublicService {
  id: string;
  name: string;
  description: string | null;
  durationMinutes: number;
  bufferMinutes: number;
  priceUsd: number | null;
  instructions: string | null;
}

export interface PublicDoctor {
  id: string;
  displayName: string;
  specialty: string | null;
  photoUrl: string | null;
  /** Services this doctor offers. */
  serviceIds: string[];
}

export interface Slot {
  /** ISO 8601 start, in the clinic's local time (no UTC offset). */
  startsAt: string;
  /** ISO 8601 end, in the clinic's local time (no UTC offset). */
  endsAt: string;
}

export interface BookingConfirmation {
  appointmentId: string;
  confirmationToken: string;
}

/** Contact details captured on the booking form. */
export interface ContactDetails {
  fullName: string;
  phone: string;
  email?: string;
}

// ---------------------------------------------------------------------------
// Staff session
// ---------------------------------------------------------------------------

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: 'OWNER' | 'ADMIN' | 'RECEPTION' | 'DOCTOR';
}

export interface SessionClinic {
  id: string;
  name: string;
  slug: string;
  timezone: string;
}

export interface Session {
  user: SessionUser;
  clinic: SessionClinic;
}

// ---------------------------------------------------------------------------
// Admin panel
// ---------------------------------------------------------------------------

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'NO_SHOW';

export interface AdminAppointment {
  id: string;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  source: 'PUBLIC_LINK' | 'STAFF';
  notes: string | null;
  doctor: { id: string; displayName: string };
  service: { id: string; name: string; durationMinutes: number };
  patient: { id: string; fullName: string; phone: string; email: string | null };
}

export interface AdminOverview {
  timezone: string;
  today: string;
  todayAppointments: number;
  pendingAppointments: number;
  upcomingAppointments: number;
  activeDoctors: number;
  activeServices: number;
  nextAppointment: AdminAppointment | null;
}

export interface AdminWorkingHours {
  weekday: number;
  startTime: string;
  endTime: string;
}

export interface AdminDoctor {
  id: string;
  displayName: string;
  specialty: string | null;
  photoUrl: string | null;
  isBookable: boolean;
  workingHours: AdminWorkingHours[];
  services: { id: string; name: string }[];
}

export interface AdminService {
  id: string;
  name: string;
  description: string | null;
  durationMinutes: number;
  bufferMinutes: number;
  priceUsd: number | null;
  isActive: boolean;
  instructions: string | null;
}

/** Continuous free time a doctor has left today. */
export interface FreeGap {
  startsAt: string;
  endsAt: string;
  minutes: number;
  /** The doctor is free at this moment. */
  isNow: boolean;
  /** Services of this doctor that fit, shortest first. */
  services: { id: string; name: string; durationMinutes: number }[];
}

export interface AdminAvailability {
  /** YYYY-MM-DD in clinic local time. */
  today: string;
  doctors: { id: string; displayName: string; gaps: FreeGap[] }[];
}
