import { z } from 'zod';

/**
 * Roles for users within a clinic.
 * OWNER: everything (billing later).
 * ADMIN: everything except deleting the clinic.
 * RECEPTION: agenda, patients, appointments.
 * DOCTOR: own agenda and own patients' appointments; read-only on settings.
 */
export const ROLE = {
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
  RECEPTION: 'RECEPTION',
  DOCTOR: 'DOCTOR',
} as const;

export const roleSchema = z.enum(['OWNER', 'ADMIN', 'RECEPTION', 'DOCTOR']);
export type Role = z.infer<typeof roleSchema>;

export const APPOINTMENT_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED',
  NO_SHOW: 'NO_SHOW',
} as const;

export const appointmentStatusSchema = z.enum([
  'PENDING',
  'CONFIRMED',
  'CANCELLED',
  'COMPLETED',
  'NO_SHOW',
]);
export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>;

export const APPOINTMENT_SOURCE = {
  PUBLIC_LINK: 'PUBLIC_LINK',
  STAFF: 'STAFF',
} as const;

export const appointmentSourceSchema = z.enum(['PUBLIC_LINK', 'STAFF']);
export type AppointmentSource = z.infer<typeof appointmentSourceSchema>;

export const REMINDER_CHANNEL = {
  EMAIL: 'EMAIL',
  WHATSAPP: 'WHATSAPP',
} as const;

export const reminderChannelSchema = z.enum(['EMAIL', 'WHATSAPP']);
export type ReminderChannel = z.infer<typeof reminderChannelSchema>;

export const REMINDER_LOG_STATUS = {
  SCHEDULED: 'SCHEDULED',
  SENT: 'SENT',
  FAILED: 'FAILED',
  SKIPPED: 'SKIPPED',
} as const;

export const reminderLogStatusSchema = z.enum(['SCHEDULED', 'SENT', 'FAILED', 'SKIPPED']);
export type ReminderLogStatus = z.infer<typeof reminderLogStatusSchema>;

/** Weekday 0-6 (0 = Sunday). Matches the clinic's local timezone when interpreted. */
export const weekdaySchema = z.number().int().min(0).max(6);
export type Weekday = z.infer<typeof weekdaySchema>;

export const DEFAULT_TIMEZONE = 'America/Panama';
