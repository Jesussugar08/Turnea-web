# Graph Report - Turnea_web  (2026-12-21)

## Corpus Check
- 51 files · ~14,251 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 381 nodes · 987 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bfa06f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- AppointmentsPage.tsx
- PanelLayout.tsx
- schemas.ts
- SlotStep.tsx
- BookingPage.tsx
- apiFetch
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- WalkInForm.tsx
- AGENTS.md
- LoginPage.tsx
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `BookingPage()` - 24 edges
2. `Button()` - 23 edges
3. `es` - 23 edges
4. `apiFetch()` - 23 edges
5. `react` - 19 edges
6. `AppointmentsPage()` - 19 edges
7. `OverviewPage()` - 16 edges
8. `SlotStep()` - 16 edges
9. `formatTime()` - 16 edges
10. `compilerOptions` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `FreeSpaces()` --indirect_call--> `fetchAvailability()`  [INFERRED]
  src/features/admin/FreeSpaces.tsx → src/lib/api.ts
- `OverviewPage()` --indirect_call--> `fetchOverview()`  [INFERRED]
  src/features/admin/OverviewPage.tsx → src/lib/api.ts
- `ServicesPage()` --indirect_call--> `fetchAdminServices()`  [INFERRED]
  src/features/admin/ServicesPage.tsx → src/lib/api.ts
- `WalkInForm()` --indirect_call--> `createStaffAppointment()`  [INFERRED]
  src/features/admin/WalkInForm.tsx → src/lib/api.ts

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): description, devDependencies, autoprefixer@^10.4.20, eslint@^9.17.0, eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, postcss@^8.4.49 (+32 more)

### Community 1 - "AppointmentsPage.tsx"
Cohesion: 0.12
Nodes (42): react, App(), PanelNotFound(), Button(), TicketProps, TimeText(), AgendaList(), actionsFor() (+34 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.16
Nodes (13): base, CalendarIcon(), ExternalIcon(), IconProps, LogoutIcon(), OverviewIcon(), ServicesIcon(), UsersIcon() (+5 more)

### Community 3 - "schemas.ts"
Cohesion: 0.06
Nodes (34): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput, createAppointmentSchema (+26 more)

### Community 4 - "SlotStep.tsx"
Cohesion: 0.16
Nodes (24): Skeleton(), optionClass(), OptionMark(), StepActions(), StepActionsProps, StepEmpty(), StepHeading(), contactSchema (+16 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.08
Nodes (34): react-router-dom, Spinner(), Ticket(), TicketRow, Wordmark(), ProtectedRoute(), BookingPage(), goToStep() (+26 more)

### Community 6 - "apiFetch"
Cohesion: 0.08
Nodes (37): ActionSpec, validateBlocks(), WEEKDAY_ORDER, WorkingHoursEditor(), WorkingHoursEditorProps, AdminAppointmentsParams, clinicPath(), createPublicBooking() (+29 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "WalkInForm.tsx"
Cohesion: 0.11
Nodes (21): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, zod@^3.24.1 (+13 more)

### Community 15 - "LoginPage.tsx"
Cohesion: 0.19
Nodes (10): ButtonProps, Size, sizeClasses, Variant, variantClasses, SESSION_KEY, useLogin(), login() (+2 more)

### Community 16 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AppointmentsPage.tsx` to `package.json`, `PanelLayout.tsx`, `SlotStep.tsx`, `BookingPage.tsx`, `apiFetch`, `WalkInForm.tsx`, `LoginPage.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `WalkInForm.tsx` to `package.json`, `schemas.ts`, `SlotStep.tsx`, `enums.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11654135338345864 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-query` connect `WalkInForm.tsx` to `package.json`, `AppointmentsPage.tsx`, `SlotStep.tsx`, `BookingPage.tsx`, `apiFetch`, `LoginPage.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Should `BookingPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07591836734693877 - nodes in this community are weakly interconnected._