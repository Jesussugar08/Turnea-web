# Graph Report - Turnea_web  (2026-12-23)

## Corpus Check
- 60 files · ~19,189 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 458 nodes · 1271 edges · 19 communities (15 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `026f2e83`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ChangePasswordPage.tsx
- PanelLayout.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- apiFetch
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- format.ts
- calendar.ts
- AGENTS.md
- zod
- api.ts
- NewClinicPage.tsx
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `Button()` - 32 edges
2. `apiFetch()` - 31 edges
3. `es` - 30 edges
4. `AppointmentsPage()` - 26 edges
5. `BookingPage()` - 24 edges
6. `react` - 24 edges
7. `App()` - 17 edges
8. `PageHeader()` - 17 edges
9. `react-router-dom` - 17 edges
10. `@tanstack/react-query` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `ClinicsPage()` --indirect_call--> `fetchPlatformClinics()`  [INFERRED]
  src/features/platform/ClinicsPage.tsx → src/lib/api.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts
- `App()` --calls--> `ChangePasswordPage()`  [EXTRACTED]
  src/App.tsx → src/features/auth/ChangePasswordPage.tsx
- `ChangePasswordPage()` --calls--> `Button()`  [EXTRACTED]
  src/features/auth/ChangePasswordPage.tsx → src/components/Button.tsx

## Import Cycles
- None detected.

## Communities (19 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): description, devDependencies, autoprefixer@^10.4.20, eslint@^9.17.0, eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, postcss@^8.4.49 (+32 more)

### Community 1 - "ChangePasswordPage.tsx"
Cohesion: 0.06
Nodes (45): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, @hookform/resolvers (+37 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (15): base, CalendarIcon(), ExternalIcon(), IconProps, KeyIcon(), LogoutIcon(), OverviewIcon(), SearchIcon() (+7 more)

### Community 3 - "schemas.ts"
Cohesion: 0.05
Nodes (36): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+28 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.08
Nodes (44): App(), PanelNotFound(), Spinner(), AgendaList(), AgendaListProps, AppointmentFilters, countByStatus(), digits() (+36 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.13
Nodes (36): react, Skeleton(), Ticket(), TicketProps, TicketRow, TimeText(), EditSession, STEPS (+28 more)

### Community 6 - "apiFetch"
Cohesion: 0.13
Nodes (19): Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, DoctorsPage(), SCHEDULE_EDITOR_ROLES (+11 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "format.ts"
Cohesion: 0.14
Nodes (21): FreeSpaces(), Gap(), toMinutes(), WalkInForm(), WalkInFormProps, walkInSchema, WalkInValues, BookingSummary() (+13 more)

### Community 13 - "calendar.ts"
Cohesion: 0.43
Nodes (6): handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

### Community 16 - "api.ts"
Cohesion: 0.09
Nodes (34): BookingPage(), goToStep(), handleContactSubmit(), handleNext(), Action, ClinicRow(), CLINICS_KEY, count() (+26 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.17
Nodes (16): PlusIcon(), Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number() (+8 more)

### Community 18 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `package.json`, `ChangePasswordPage.tsx`, `PanelLayout.tsx`, `AppointmentsPage.tsx`, `apiFetch`, `format.ts`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `ChangePasswordPage.tsx`, `schemas.ts`, `BookingPage.tsx`, `enums.ts`, `format.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `ChangePasswordPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06448087431693988 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `apiFetch` to `ChangePasswordPage.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `format.ts`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._