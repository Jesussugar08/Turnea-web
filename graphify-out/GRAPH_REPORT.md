# Graph Report - Turnea_web  (2026-12-21)

## Corpus Check
- 44 files · ~13,200 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 348 nodes · 817 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f3ed938b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- AppointmentsPage.tsx
- PanelLayout.tsx
- schemas.ts
- Button
- WorkingHoursEditor.tsx
- apiFetch
- enums.ts
- Design System Master File
- compilerOptions
- zod
- ConfirmationStep
- AGENTS.md
- Button.tsx
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `Button()` - 25 edges
2. `BookingPage()` - 21 edges
3. `apiFetch()` - 21 edges
4. `es` - 19 edges
5. `AppointmentsPage()` - 19 edges
6. `OverviewPage()` - 17 edges
7. `compilerOptions` - 15 edges
8. `useSession()` - 14 edges
9. `react` - 13 edges
10. `App()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `handleContactSubmit()` --calls--> `createPublicBooking()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/lib/api.ts
- `CreateBookingResponse` --inherits--> `BookingConfirmation`  [EXTRACTED]
  src/lib/api.ts → src/lib/types.ts
- `DoctorsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/DoctorsPage.tsx → src/lib/api.ts
- `ServicesPage()` --indirect_call--> `fetchAdminServices()`  [INFERRED]
  src/features/admin/ServicesPage.tsx → src/lib/api.ts

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): description, devDependencies, autoprefixer@^10.4.20, eslint@^9.17.0, eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, postcss@^8.4.49 (+32 more)

### Community 1 - "AppointmentsPage.tsx"
Cohesion: 0.16
Nodes (25): App(), HomePage(), PanelNotFound(), Spinner(), actionsFor(), AppointmentActions(), AppointmentsPage(), RANGE_DAYS (+17 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (23): react-router-dom, Wordmark(), base, CalendarIcon(), CheckIcon(), ClockIcon(), ExternalIcon(), IconProps (+15 more)

### Community 3 - "schemas.ts"
Cohesion: 0.06
Nodes (34): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput, createAppointmentSchema (+26 more)

### Community 4 - "Button"
Cohesion: 0.09
Nodes (41): Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, Skeleton(), BookingPage() (+33 more)

### Community 5 - "WorkingHoursEditor.tsx"
Cohesion: 0.21
Nodes (8): validateBlocks(), WEEKDAY_ORDER, WorkingHoursEditor(), WorkingHoursEditorProps, updateDoctorWorkingHours(), WorkingHoursBlockInput, formatWeekday(), AdminDoctor

### Community 6 - "apiFetch"
Cohesion: 0.10
Nodes (33): ActionSpec, SESSION_KEY, useLogout(), AdminAppointmentsParams, clinicPath(), CreateBookingResponse, createPublicBooking(), fetchAdminDoctors() (+25 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Design System Master File"
Cohesion: 0.12
Nodes (16): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Buttons, Cards, Color Palette, Component Specs, Design System Master File, Global Rules (+8 more)

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 13 - "ConfirmationStep"
Cohesion: 0.43
Nodes (6): handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

### Community 15 - "Button.tsx"
Cohesion: 0.12
Nodes (17): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, @hookform/resolvers (+9 more)

### Community 16 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Button.tsx` to `package.json`, `AppointmentsPage.tsx`, `PanelLayout.tsx`, `Button`, `WorkingHoursEditor.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-query` connect `Button.tsx` to `package.json`, `AppointmentsPage.tsx`, `PanelLayout.tsx`, `Button`, `WorkingHoursEditor.tsx`, `apiFetch`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `schemas.ts`, `enums.ts`, `Button.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.09155844155844156 - nodes in this community are weakly interconnected._