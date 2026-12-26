import { z } from 'zod';
import { isCommonPassword } from './commonPasswords.js';
import {
  appointmentSourceSchema,
  appointmentStatusSchema,
  reminderChannelSchema,
  roleSchema,
  weekdaySchema,
} from './enums.js';

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export const registerClinicSchema = z.object({
  clinicName: z.string().trim().min(1).max(120),
  ownerName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(72),
  phone: z.string().trim().min(6).max(30).optional(),
  timezone: z.string().trim().min(1).max(64).optional(),
});
export type RegisterClinicInput = z.infer<typeof registerClinicSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});
export type LoginInput = z.infer<typeof loginSchema>;
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Escribe tu contraseña actual'),
    newPassword: z
      .string()
      .min(10, 'Usa al menos 10 caracteres')
      .max(72, 'Usa como máximo 72 caracteres'),
  })
  .refine((v) => v.newPassword !== v.currentPassword, {
    path: ['newPassword'],
    message: 'La nueva contraseña debe ser distinta de la actual',
  })
  .refine((v) => !isCommonPassword(v.newPassword), {
    path: ['newPassword'],
    message: 'Esa contraseña es muy común. Elige una más difícil de adivinar.',
  });
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

/** Turnea's own admins: password and the code from their authenticator app. */
export const platformLoginSchema = z.object({
  email: z.string().trim().email('Escribe un correo válido'),
  password: z.string().min(1, 'Escribe tu contraseña'),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Escribe los 6 dígitos de tu app'),
});
export type PlatformLoginInput = z.infer<typeof platformLoginSchema>;


export const forgotPasswordSchema = z.object({
  email: z.string().trim().email(),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8).max(72),
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// ---------------------------------------------------------------------------
// Clinic
// ---------------------------------------------------------------------------

export const clinicSettingsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Solo minúsculas, números y guiones'),
  phone: z.string().trim().min(6).max(30),
  whatsappNumber: z.string().trim().min(6).max(30).optional(),
  address: z.string().trim().max(255).optional(),
  timezone: z.string().trim().min(1).max(64),
  logoUrl: z.string().url().nullish(),
  bookingEnabled: z.boolean(),
  cancellationWindowHours: z.number().int().min(0).max(168),
  minNoticeHours: z.number().int().min(0).max(168).default(2),
  bookingHorizonDays: z.number().int().min(1).max(365).default(60),
});
export type ClinicSettingsInput = z.infer<typeof clinicSettingsSchema>;

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export const createUserSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(72),
  role: roleSchema,
});
export type CreateUserInput = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  role: roleSchema.optional(),
  isActive: z.boolean().optional(),
});
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

// ---------------------------------------------------------------------------
// Doctors
// ---------------------------------------------------------------------------

export const doctorSchema = z.object({
  displayName: z.string().trim().min(1).max(120),
  specialty: z.string().trim().max(120).optional(),
  photoUrl: z.string().url().nullish(),
  isBookable: z.boolean().default(true),
  userId: z.string().cuid().nullish(),
});
export type DoctorInput = z.infer<typeof doctorSchema>;

export const workingHoursSchema = z.object({
  weekday: weekdaySchema,
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Formato HH:mm'),
  endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Formato HH:mm'),
});
export type WorkingHoursInput = z.infer<typeof workingHoursSchema>;

export const timeOffSchema = z.object({
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  reason: z.string().trim().max(255).optional(),
});
export type TimeOffInput = z.infer<typeof timeOffSchema>;

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export const serviceSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional(),
  durationMinutes: z.number().int().min(5).max(480),
  bufferMinutes: z.number().int().min(0).max(120).default(0),
  priceUsd: z.number().nonnegative().nullish(),
  isActive: z.boolean().default(true),
  instructions: z.string().trim().max(1000).optional(),
});
export type ServiceInput = z.infer<typeof serviceSchema>;

// ---------------------------------------------------------------------------
// Patients
// ---------------------------------------------------------------------------

export const patientSchema = z.object({
  fullName: z.string().trim().min(1).max(160),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).nullish(),
  notes: z.string().trim().max(500).optional(),
  tags: z.array(z.string().trim().max(50)).default([]),
});
export type PatientInput = z.infer<typeof patientSchema>;

// ---------------------------------------------------------------------------
// Appointments
// ---------------------------------------------------------------------------

export const createAppointmentSchema = z.object({
  doctorId: z.string().cuid(),
  serviceId: z.string().cuid(),
  patientId: z.string().cuid().optional(),
  startsAt: z.coerce.date(),
  source: appointmentSourceSchema.default('STAFF'),
  notes: z.string().trim().max(500).optional(),
  // Patient fields, used when creating a new patient inline (staff or public).
  patient: patientSchema.optional(),
});
export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const appointmentStatusUpdateSchema = z.object({
  status: appointmentStatusSchema,
  cancelReason: z.string().trim().max(255).optional(),
});
export type AppointmentStatusUpdateInput = z.infer<typeof appointmentStatusUpdateSchema>;

export const appointmentQuerySchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  doctorId: z.string().cuid().optional(),
  status: appointmentStatusSchema.optional(),
});
export type AppointmentQuery = z.infer<typeof appointmentQuerySchema>;

// ---------------------------------------------------------------------------
// Public booking
// ---------------------------------------------------------------------------

export const publicBookingSchema = z.object({
  serviceId: z.string().cuid(),
  doctorId: z.string().cuid().optional(),
  startsAt: z.coerce.date(),
  fullName: z.string().trim().min(1).max(160),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).nullish(),
  consent: z.literal(true, { errorMap: () => ({ message: 'Debes aceptar el tratamiento de datos' }) }),
  // Honeypot: real users leave this empty.
  website: z.string().max(0).optional(),
});
export type PublicBookingInput = z.infer<typeof publicBookingSchema>;

// ---------------------------------------------------------------------------
// Reminders
// ---------------------------------------------------------------------------

export const reminderRuleSchema = z.object({
  offsetMinutesBefore: z.number().int().min(0).max(10080),
  channel: reminderChannelSchema,
  templateText: z.string().trim().min(1).max(2000),
  isActive: z.boolean().default(true),
});
export type ReminderRuleInput = z.infer<typeof reminderRuleSchema>;

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------

export const reportRangeSchema = z.object({
  from: z.coerce.date(),
  to: z.coerce.date(),
});
export type ReportRange = z.infer<typeof reportRangeSchema>;

// ---------------------------------------------------------------------------
// The clinic's own services and doctors, edited from its panel
// ---------------------------------------------------------------------------

/** Optional text: blank clears it (null). */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .transform((value) => (value ? value : null));

export const serviceCreateSchema = z.object({
  name: z.string().trim().min(1, 'Escribe el nombre').max(120),
  description: optionalText(500).optional(),
  durationMinutes: z.number().int().min(5, 'Mínimo 5 minutos').max(480, 'Máximo 8 horas'),
  bufferMinutes: z.number().int().min(0).max(120, 'Máximo 120 minutos').optional(),
  /** null or left out: free. */
  priceUsd: z.number().min(0).max(100_000).nullable().optional(),
  instructions: optionalText(500).optional(),
});
export type ServiceCreateInput = z.infer<typeof serviceCreateSchema>;

export const serviceUpdateSchema = serviceCreateSchema
  .partial()
  .extend({ isActive: z.boolean().optional() });
export type ServiceUpdateInput = z.infer<typeof serviceUpdateSchema>;

export const doctorCreateSchema = z.object({
  displayName: z.string().trim().min(1, 'Escribe el nombre').max(120),
  specialty: optionalText(120).optional(),
  serviceIds: z.array(z.string().min(1).max(40)).max(100),
});
export type DoctorCreateInput = z.infer<typeof doctorCreateSchema>;

export const doctorUpdateSchema = doctorCreateSchema
  .partial()
  .extend({ isBookable: z.boolean().optional() });
export type DoctorUpdateInput = z.infer<typeof doctorUpdateSchema>;
