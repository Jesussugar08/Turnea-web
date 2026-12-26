/**
 * Data layer for the public booking flow, backed by the Turnea API.
 * Every call is clinic-scoped by slug, which is what the public URL uses.
 */

import { apiFetch } from './apiClient';
import type {
  AdminAppointment,
  AdminAvailability,
  AdminDoctor,
  AdminOverview,
  AdminService,
  AdminWorkingHours,
  AppointmentStatus,
  BookingConfirmation,
  ClinicBranding,
  NewClinicInput,
  NewClinicResult,
  OwnerPasswordReset,
  PlatformClinic,
  PlatformSession,
  PublicClinic,
  PublicDoctor,
  PublicService,
  Session,
  Slot,
} from './types';
import type { LoginInput, PlatformLoginInput, PublicBookingInput } from '../shared/schemas';

function clinicPath(slug: string, suffix = ''): string {
  return `/api/v1/public/clinics/${encodeURIComponent(slug)}${suffix}`;
}

export function fetchPublicClinic(slug: string): Promise<PublicClinic> {
  return apiFetch<PublicClinic>(clinicPath(slug));
}

export function fetchServices(slug: string): Promise<PublicService[]> {
  return apiFetch<PublicService[]>(clinicPath(slug, '/services'));
}

export function fetchDoctors(slug: string): Promise<PublicDoctor[]> {
  return apiFetch<PublicDoctor[]>(clinicPath(slug, '/doctors'));
}

export interface FetchSlotsParams {
  slug: string;
  doctorId: string;
  serviceId: string;
  /** YYYY-MM-DD in clinic local time. */
  date: string;
}

export function fetchSlots(params: FetchSlotsParams): Promise<Slot[]> {
  const query = new URLSearchParams({
    doctorId: params.doctorId,
    serviceId: params.serviceId,
    date: params.date,
  });
  return apiFetch<Slot[]>(clinicPath(params.slug, `/slots?${query.toString()}`));
}

export interface CreateBookingResponse extends BookingConfirmation {
  startsAt: string;
  serviceName: string;
  doctorName: string;
  clinicName: string;
}

export function createPublicBooking(
  slug: string,
  input: PublicBookingInput,
): Promise<CreateBookingResponse> {
  return apiFetch<CreateBookingResponse>(clinicPath(slug, '/bookings'), {
    method: 'POST',
    body: JSON.stringify({
      ...input,
      startsAt: input.startsAt.toISOString(),
    }),
  });
}

// ---------------------------------------------------------------------------
// Staff session
// ---------------------------------------------------------------------------

export function login(input: LoginInput): Promise<Session> {
  return apiFetch<Session>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function logout(): Promise<void> {
  return apiFetch<void>('/api/v1/auth/logout', { method: 'POST' });
}

export function fetchSession(): Promise<Session> {
  return apiFetch<Session>('/api/v1/auth/me');
}

// ---------------------------------------------------------------------------
// Admin panel
// ---------------------------------------------------------------------------

export function fetchOverview(): Promise<AdminOverview> {
  return apiFetch<AdminOverview>('/api/v1/admin/overview');
}

export function fetchAvailability(): Promise<AdminAvailability> {
  return apiFetch<AdminAvailability>('/api/v1/admin/availability');
}

export interface StaffAppointmentInput {
  doctorId: string;
  serviceId: string;
  startsAt: string;
  patient: { fullName: string; phone: string };
}

export function createStaffAppointment(
  input: StaffAppointmentInput,
): Promise<AdminAppointment> {
  return apiFetch<AdminAppointment>('/api/v1/admin/appointments', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export interface AdminAppointmentsParams {
  from?: string;
  to?: string;
  status?: AppointmentStatus;
}

export function fetchAdminAppointments(
  params: AdminAppointmentsParams = {},
): Promise<AdminAppointment[]> {
  const query = new URLSearchParams();
  if (params.from) query.set('from', params.from);
  if (params.to) query.set('to', params.to);
  if (params.status) query.set('status', params.status);
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return apiFetch<AdminAppointment[]>(`/api/v1/admin/appointments${suffix}`);
}

export function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  cancelReason?: string,
): Promise<AdminAppointment> {
  return apiFetch<AdminAppointment>(
    `/api/v1/admin/appointments/${encodeURIComponent(id)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status, cancelReason }),
    },
  );
}

export function fetchAdminDoctors(): Promise<AdminDoctor[]> {
  return apiFetch<AdminDoctor[]>('/api/v1/admin/doctors');
}

export interface WorkingHoursBlockInput {
  weekday: number;
  startTime: string;
  endTime: string;
}

export function updateDoctorWorkingHours(
  id: string,
  blocks: WorkingHoursBlockInput[],
): Promise<{ workingHours: AdminWorkingHours[] }> {
  return apiFetch<{ workingHours: AdminWorkingHours[] }>(
    `/api/v1/admin/doctors/${encodeURIComponent(id)}/working-hours`,
    {
      method: 'PUT',
      body: JSON.stringify({ blocks }),
    },
  );
}

export function fetchAdminServices(): Promise<AdminService[]> {
  return apiFetch<AdminService[]>('/api/v1/admin/services');
}

/** Blank text and a null price clear the field; a null price means free. */
export interface ServiceInput {
  name: string;
  description: string | null;
  durationMinutes: number;
  bufferMinutes: number;
  priceUsd: number | null;
  instructions: string | null;
}

export function createService(input: ServiceInput): Promise<AdminService> {
  return apiFetch<AdminService>('/api/v1/admin/services', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateService(
  id: string,
  input: Partial<ServiceInput> & { isActive?: boolean },
): Promise<AdminService> {
  return apiFetch<AdminService>(`/api/v1/admin/services/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export interface DoctorInput {
  displayName: string;
  specialty: string | null;
  serviceIds: string[];
}

export function createDoctor(input: DoctorInput): Promise<AdminDoctor> {
  return apiFetch<AdminDoctor>('/api/v1/admin/doctors', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateDoctor(
  id: string,
  input: Partial<DoctorInput> & { isBookable?: boolean },
): Promise<AdminDoctor> {
  return apiFetch<AdminDoctor>(`/api/v1/admin/doctors/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

// ---------------------------------------------------------------------------
// Own account
// ---------------------------------------------------------------------------

export function changePassword(input: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  return apiFetch<void>('/api/v1/auth/change-password', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

// ---------------------------------------------------------------------------
// Turnea's own admin area
// ---------------------------------------------------------------------------

export function platformLogin(input: PlatformLoginInput): Promise<PlatformSession> {
  return apiFetch<PlatformSession>('/api/v1/platform/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function platformLogout(): Promise<void> {
  return apiFetch<void>('/api/v1/platform/logout', { method: 'POST' });
}

export function fetchPlatformSession(): Promise<PlatformSession> {
  return apiFetch<PlatformSession>('/api/v1/platform/me');
}

export function fetchPlatformClinics(): Promise<PlatformClinic[]> {
  return apiFetch<PlatformClinic[]>('/api/v1/platform/clinics');
}

export function createPlatformClinic(input: NewClinicInput): Promise<NewClinicResult> {
  return apiFetch<NewClinicResult>('/api/v1/platform/clinics', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function resetOwnerPassword(clinicId: string): Promise<OwnerPasswordReset> {
  return apiFetch<OwnerPasswordReset>(
    `/api/v1/platform/clinics/${encodeURIComponent(clinicId)}/owner-password`,
    { method: 'POST' },
  );
}

export function setClinicBooking(clinicId: string, bookingEnabled: boolean): Promise<void> {
  return apiFetch<void>(`/api/v1/platform/clinics/${encodeURIComponent(clinicId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ bookingEnabled }),
  });
}

/** Signs the clinic's staff out and closes its booking page. Nothing is deleted. */
export function suspendClinic(clinicId: string): Promise<void> {
  return apiFetch<void>(`/api/v1/platform/clinics/${encodeURIComponent(clinicId)}/suspend`, {
    method: 'POST',
  });
}

export function fetchClinicBranding(clinicId: string): Promise<ClinicBranding> {
  return apiFetch<ClinicBranding>(
    `/api/v1/platform/clinics/${encodeURIComponent(clinicId)}/branding`,
  );
}

/** `logo` undefined keeps the current one; null removes it. */
export function saveClinicBranding(
  clinicId: string,
  branding: { brandColor: string | null; logo?: string | null },
): Promise<void> {
  return apiFetch<void>(`/api/v1/platform/clinics/${encodeURIComponent(clinicId)}/branding`, {
    method: 'PUT',
    body: JSON.stringify(branding),
  });
}

export function reactivateClinic(clinicId: string): Promise<void> {
  return apiFetch<void>(`/api/v1/platform/clinics/${encodeURIComponent(clinicId)}/reactivate`, {
    method: 'POST',
  });
}
