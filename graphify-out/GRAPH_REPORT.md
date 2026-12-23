# Graph Report - Turnea_web  (2026-12-23)

## Corpus Check
- 63 files · ~21,363 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 490 nodes · 1391 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `300ea6d4`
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
- OverviewPage.tsx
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
5. `react` - 25 edges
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
- `useLogout()` --indirect_call--> `logout()`  [INFERRED]
  src/features/auth/useSession.ts → src/lib/api.ts
- `useSession()` --indirect_call--> `fetchSession()`  [INFERRED]
  src/features/auth/useSession.ts → src/lib/api.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (47): dependencies, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, description, devDependencies (+39 more)

### Community 1 - "ChangePasswordPage.tsx"
Cohesion: 0.09
Nodes (35): @hookform/resolvers@^3.9.1, @hookform/resolvers, react-router-dom, App(), PanelNotFound(), PasswordInput, PasswordInputProps, Spinner() (+27 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.15
Nodes (15): base, CalendarIcon(), ExternalIcon(), IconProps, KeyIcon(), LogoutIcon(), OverviewIcon(), ServicesIcon() (+7 more)

### Community 3 - "schemas.ts"
Cohesion: 0.04
Nodes (43): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, changePasswordSchema, ClinicSettingsInput, clinicSettingsSchema (+35 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.12
Nodes (22): AppointmentFilters, countByStatus(), digits(), filterBeforeStatus(), fold(), matchesQuery(), actionsFor(), ActionSpec (+14 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.07
Nodes (52): react, Skeleton(), BookingPage(), goToStep(), handleContactSubmit(), handleNext(), EditSession, STEPS (+44 more)

### Community 6 - "Button"
Cohesion: 0.09
Nodes (45): react-hook-form, Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, DoctorForm() (+37 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "OverviewPage.tsx"
Cohesion: 0.12
Nodes (27): @tanstack/react-query, Ticket(), TicketProps, TicketRow, TimeText(), AgendaList(), AgendaListProps, FreeSpaces() (+19 more)

### Community 16 - "api.ts"
Cohesion: 0.09
Nodes (39): SESSION_KEY, useLogin(), Action, ClinicRow(), CLINICS_KEY, count(), changePassword(), clinicPath() (+31 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.18
Nodes (15): Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number(), text() (+7 more)

### Community 18 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `package.json`, `ChangePasswordPage.tsx`, `PanelLayout.tsx`, `AppointmentsPage.tsx`, `Button`, `OverviewPage.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05551020408163265 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `ChangePasswordPage.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `OverviewPage.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `ChangePasswordPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09350649350649351 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `ChangePasswordPage.tsx`, `schemas.ts`, `BookingPage.tsx`, `Button`, `enums.ts`, `OverviewPage.tsx`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._