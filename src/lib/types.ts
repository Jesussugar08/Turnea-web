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
  /** The clinic's main colour (#rrggbb), or null for Turnea's green. */
  brandColor: string | null;
  /** The clinic's logo as a data URL, or null. */
  logo: string | null;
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
  /** Signed in with a temporary password that must be replaced first. */
  mustChangePassword: boolean;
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
  services: { id: string; name: string; isActive: boolean }[];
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

// ---------------------------------------------------------------------------
// Turnea's own admin area (/plataforma)
// ---------------------------------------------------------------------------

export interface PlatformSession {
  admin: { name: string; email: string };
}

export interface PlatformClinic {
  id: string;
  name: string;
  slug: string;
  phone: string;
  bookingEnabled: boolean;
  /** When Turnea suspended the account (unpaid or cancelled); null while active. */
  suspendedAt: string | null;
  brandColor: string | null;
  hasLogo: boolean;
  createdAt: string;
  owner: { name: string; email: string; mustChangePassword: boolean } | null;
  doctors: number;
  services: number;
  appointments: number;
}

export interface ClinicBranding {
  brandColor: string | null;
  logo: string | null;
}

export interface NewClinicInput {
  clinic: { name: string; slug: string; phone: string; whatsappNumber?: string; address?: string };
  owner: { name: string; email: string };
  services: {
    name: string;
    durationMinutes: number;
    bufferMinutes?: number;
    priceUsd?: number;
  }[];
  doctors: { displayName: string; specialty?: string; services: string[] }[];
}

export interface NewClinicResult {
  clinic: { id: string; name: string; slug: string };
  ownerEmail: string;
  temporaryPassword: string;
}

export interface OwnerPasswordReset {
  email: string;
  temporaryPassword: string;
}
