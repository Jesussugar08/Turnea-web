# Graph Report - Turnea_web  (2026-12-25)

## Corpus Check
- 63 files · ~22,420 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 496 nodes · 1410 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f5dba08`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ChangePasswordPage.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- Button
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- AGENTS.md
- zod
- api.ts
- NewClinicPage.tsx
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `Button()` - 40 edges
2. `apiFetch()` - 35 edges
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
- `usePlatformSession()` --indirect_call--> `fetchPlatformSession()`  [INFERRED]
  src/features/platform/usePlatformSession.ts → src/lib/api.ts
- `handleContactSubmit()` --calls--> `createPublicBooking()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/lib/api.ts
- `DoctorsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/DoctorsPage.tsx → src/lib/api.ts
- `ServiceForm()` --indirect_call--> `toNumber()`  [INFERRED]
  src/features/admin/ServiceForm.tsx → src/features/admin/formFields.tsx

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (48): dependencies, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, description, devDependencies (+40 more)

### Community 1 - "ChangePasswordPage.tsx"
Cohesion: 0.06
Nodes (58): @hookform/resolvers@^3.9.1, @hookform/resolvers, react-router-dom, App(), PanelNotFound(), PasswordInput, PasswordInputProps, Spinner() (+50 more)

### Community 3 - "schemas.ts"
Cohesion: 0.04
Nodes (43): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+35 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.08
Nodes (56): @tanstack/react-query, Button(), AgendaList(), AgendaListProps, AppointmentFilters, countByStatus(), digits(), filterBeforeStatus() (+48 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.07
Nodes (58): react, Skeleton(), Ticket(), TicketProps, TicketRow, TimeText(), BookingPage(), goToStep() (+50 more)

### Community 6 - "Button"
Cohesion: 0.08
Nodes (35): ButtonProps, Size, sizeClasses, Variant, variantClasses, DoctorForm(), DoctorFormProps, formSchema (+27 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 16 - "api.ts"
Cohesion: 0.11
Nodes (33): Action, ClinicRow(), ClinicsPage(), count(), PLATFORM_SESSION_KEY, usePlatformLogin(), usePlatformLogout(), clinicPath() (+25 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.16
Nodes (17): CLINICS_KEY, Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number() (+9 more)

### Community 18 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `package.json`, `ChangePasswordPage.tsx`, `AppointmentsPage.tsx`, `Button`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.054901960784313725 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `AppointmentsPage.tsx` to `ChangePasswordPage.tsx`, `BookingPage.tsx`, `Button`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `ChangePasswordPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0608250526949714 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `ChangePasswordPage.tsx`, `schemas.ts`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `Button`, `enums.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07660455486542443 - nodes in this community are weakly interconnected._