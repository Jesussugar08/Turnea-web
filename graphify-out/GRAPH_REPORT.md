# Graph Report - Turnea_web  (2026-12-25)

## Corpus Check
- 64 files · ~22,989 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 510 nodes · 1441 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a523e07e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ChangePasswordPage.tsx
- PanelLayout.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- Button
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- calendar.ts
- AGENTS.md
- zod
- api.ts
- NewClinicPage.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 40 edges
2. `apiFetch()` - 38 edges
3. `es` - 32 edges
4. `AppointmentsPage()` - 26 edges
5. `react` - 26 edges
6. `BookingPage()` - 24 edges
7. `@tanstack/react-query` - 19 edges
8. `App()` - 17 edges
9. `PageHeader()` - 17 edges
10. `react-router-dom` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `handleContactSubmit()` --calls--> `createPublicBooking()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/lib/api.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts
- `LoginPage()` --calls--> `Button()`  [EXTRACTED]
  src/features/auth/LoginPage.tsx → src/components/Button.tsx
- `LoginPage()` --calls--> `useLogin()`  [EXTRACTED]
  src/features/auth/LoginPage.tsx → src/features/auth/useSession.ts

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (50): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, description (+42 more)

### Community 1 - "ChangePasswordPage.tsx"
Cohesion: 0.07
Nodes (49): @hookform/resolvers, react-hook-form, react-router-dom, App(), PanelNotFound(), PasswordInput, PasswordInputProps, Spinner() (+41 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.13
Nodes (19): base, CalendarIcon(), ExternalIcon(), IconProps, KeyIcon(), LogoutIcon(), OverviewIcon(), ServicesIcon() (+11 more)

### Community 3 - "schemas.ts"
Cohesion: 0.04
Nodes (44): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+36 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.06
Nodes (62): react, Ticket(), TicketProps, TicketRow, TimeText(), AgendaList(), AgendaListProps, AppointmentFilters (+54 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.11
Nodes (35): Skeleton(), BookingPage(), goToStep(), handleContactSubmit(), handleNext(), EditSession, STEPS, BookingSummaryProps (+27 more)

### Community 6 - "Button"
Cohesion: 0.08
Nodes (46): Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, DoctorForm(), DoctorFormProps (+38 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "calendar.ts"
Cohesion: 0.43
Nodes (6): handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

### Community 16 - "api.ts"
Cohesion: 0.08
Nodes (41): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web (+33 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.17
Nodes (16): CLINICS_KEY, Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number() (+8 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AppointmentsPage.tsx` to `package.json`, `ChangePasswordPage.tsx`, `PanelLayout.tsx`, `BookingPage.tsx`, `Button`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.050505050505050504 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `ChangePasswordPage.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `ChangePasswordPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06784260515603799 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `ChangePasswordPage.tsx`, `schemas.ts`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `Button`, `enums.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13405797101449277 - nodes in this community are weakly interconnected._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.043478260869565216 - nodes in this community are weakly interconnected._