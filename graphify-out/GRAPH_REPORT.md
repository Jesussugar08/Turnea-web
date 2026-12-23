# Graph Report - Turnea_web  (2026-12-23)

## Corpus Check
- 59 files · ~19,020 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 455 nodes · 1257 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4dd60f51`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App.tsx
- PanelLayout.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- apiFetch
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- Button
- calendar.ts
- AGENTS.md
- zod
- apiFetch
- NewClinicPage.tsx

## God Nodes (most connected - your core abstractions)
1. `Button()` - 32 edges
2. `apiFetch()` - 31 edges
3. `es` - 29 edges
4. `AppointmentsPage()` - 26 edges
5. `BookingPage()` - 24 edges
6. `react` - 23 edges
7. `App()` - 17 edges
8. `PageHeader()` - 17 edges
9. `react-router-dom` - 17 edges
10. `@tanstack/react-query` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts
- `App()` --calls--> `BookingPage()`  [EXTRACTED]
  src/App.tsx → src/features/booking/BookingPage.tsx
- `BookingPage()` --calls--> `Button()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/components/Button.tsx
- `BookingPage()` --calls--> `Spinner()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/components/Spinner.tsx

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (49): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, @tanstack/react-query@^5.62.11, description, devDependencies (+41 more)

### Community 1 - "App.tsx"
Cohesion: 0.13
Nodes (23): react-router-dom@^6.28.1, react-router-dom, App(), PanelNotFound(), Ticket(), Wordmark(), ServicesPage(), PageHeader() (+15 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (15): base, CalendarIcon(), ExternalIcon(), IconProps, KeyIcon(), LogoutIcon(), OverviewIcon(), SearchIcon() (+7 more)

### Community 3 - "schemas.ts"
Cohesion: 0.06
Nodes (33): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+25 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.06
Nodes (61): react, @tanstack/react-query, TicketProps, TicketRow, TimeText(), AgendaList(), AgendaListProps, AppointmentFilters (+53 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.14
Nodes (33): Skeleton(), EditSession, STEPS, BookingSummaryProps, StepIndicator(), StepIndicatorProps, optionClass(), OptionMark() (+25 more)

### Community 6 - "apiFetch"
Cohesion: 0.11
Nodes (26): DoctorsPage(), SCHEDULE_EDITOR_ROLES, scheduleByDay(), validateBlocks(), WEEKDAY_ORDER, WorkingHoursEditor(), WorkingHoursEditorProps, fetchAdminDoctors() (+18 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "Button"
Cohesion: 0.10
Nodes (24): Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, Spinner(), ChangePasswordPage() (+16 more)

### Community 13 - "calendar.ts"
Cohesion: 0.31
Nodes (7): ConfirmationStep(), handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

### Community 16 - "apiFetch"
Cohesion: 0.09
Nodes (23): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web (+15 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.12
Nodes (24): PlusIcon(), Action, ClinicRow(), CLINICS_KEY, ClinicsPage(), count(), Field(), FormInput (+16 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AppointmentsPage.tsx` to `package.json`, `App.tsx`, `PanelLayout.tsx`, `BookingPage.tsx`, `apiFetch`, `Button`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05429864253393665 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `schemas.ts`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `enums.ts`, `Button`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `apiFetch`, `calendar.ts`, `apiFetch`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._