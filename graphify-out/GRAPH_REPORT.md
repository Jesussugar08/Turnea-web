# Graph Report - Turnea_web  (2026-12-21)

## Corpus Check
- 52 files · ~14,964 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 393 nodes · 1019 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `819c1241`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- OverviewPage.tsx
- App.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- apiFetch
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- WalkInForm.tsx
- calendar.ts
- AGENTS.md
- zod
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `AppointmentsPage()` - 26 edges
2. `Button()` - 24 edges
3. `BookingPage()` - 24 edges
4. `es` - 23 edges
5. `apiFetch()` - 23 edges
6. `react` - 19 edges
7. `OverviewPage()` - 16 edges
8. `formatTime()` - 16 edges
9. `SlotStep()` - 16 edges
10. `compilerOptions` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts
- `handleContactSubmit()` --calls--> `createPublicBooking()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/lib/api.ts
- `ActionSpec` --references--> `AppointmentStatus`  [EXTRACTED]
  src/features/admin/AppointmentsPage.tsx → src/lib/types.ts
- `AppointmentActions()` --calls--> `Button()`  [EXTRACTED]
  src/features/admin/AppointmentsPage.tsx → src/components/Button.tsx

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): description, devDependencies, autoprefixer@^10.4.20, eslint@^9.17.0, eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, postcss@^8.4.49 (+32 more)

### Community 1 - "OverviewPage.tsx"
Cohesion: 0.20
Nodes (23): Ticket(), TicketProps, TimeText(), AgendaList(), FreeSpaces(), Gap(), PhoneIcon(), OverviewPage() (+15 more)

### Community 2 - "App.tsx"
Cohesion: 0.07
Nodes (41): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, @hookform/resolvers, react-dom (+33 more)

### Community 3 - "schemas.ts"
Cohesion: 0.06
Nodes (34): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput, createAppointmentSchema (+26 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.10
Nodes (28): AppointmentFilters, countByStatus(), digits(), filterBeforeStatus(), fold(), matchesQuery(), actionsFor(), ActionSpec (+20 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.09
Nodes (44): react, Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, Skeleton() (+36 more)

### Community 6 - "apiFetch"
Cohesion: 0.09
Nodes (36): AgendaListProps, DoctorsPage(), SCHEDULE_EDITOR_ROLES, scheduleByDay(), validateBlocks(), WEEKDAY_ORDER, WorkingHoursEditor(), WorkingHoursEditorProps (+28 more)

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
Cohesion: 0.21
Nodes (10): react-hook-form@^7.54.2, react-hook-form, toMinutes(), WalkInForm(), WalkInFormProps, walkInSchema, WalkInValues, createStaffAppointment() (+2 more)

### Community 13 - "calendar.ts"
Cohesion: 0.43
Nodes (6): handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

### Community 16 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `package.json`, `OverviewPage.tsx`, `App.tsx`, `AppointmentsPage.tsx`, `apiFetch`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `schemas.ts`, `BookingPage.tsx`, `enums.ts`, `WalkInForm.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07012987012987013 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-query` connect `App.tsx` to `package.json`, `OverviewPage.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `apiFetch`, `WalkInForm.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._