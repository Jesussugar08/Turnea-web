# Graph Report - Turnea_web  (2026-12-09)

## Corpus Check
- 43 files · ~12,499 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 334 nodes · 774 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c06b08d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- AppointmentsPage.tsx
- PanelLayout.tsx
- schemas.ts
- Button
- api.ts
- apiFetch
- enums.ts
- Design System Master File
- compilerOptions
- zod
- ConfirmationStep
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `Button()` - 21 edges
2. `apiFetch()` - 20 edges
3. `BookingPage()` - 19 edges
4. `AppointmentsPage()` - 19 edges
5. `es` - 18 edges
6. `OverviewPage()` - 17 edges
7. `compilerOptions` - 15 edges
8. `App()` - 12 edges
9. `useSession()` - 12 edges
10. `PageHeader()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `DoctorStepProps` --references--> `PublicDoctor`  [EXTRACTED]
  src/features/booking/steps/DoctorStep.tsx → src/lib/types.ts
- `ServiceStepProps` --references--> `PublicService`  [EXTRACTED]
  src/features/booking/steps/ServiceStep.tsx → src/lib/types.ts
- `SlotStepProps` --references--> `Slot`  [EXTRACTED]
  src/features/booking/steps/SlotStep.tsx → src/lib/types.ts
- `ActionSpec` --references--> `AppointmentStatus`  [EXTRACTED]
  src/features/admin/AppointmentsPage.tsx → src/lib/types.ts

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (50): dependencies, @hookform/resolvers@^3.9.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, description, devDependencies (+42 more)

### Community 1 - "AppointmentsPage.tsx"
Cohesion: 0.12
Nodes (32): react-router-dom, App(), HomePage(), PanelNotFound(), Spinner(), Wordmark(), actionsFor(), ActionSpec (+24 more)

### Community 2 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (23): react@^18.3.1, react, base, CalendarIcon(), CheckIcon(), ClockIcon(), ExternalIcon(), IconProps (+15 more)

### Community 3 - "schemas.ts"
Cohesion: 0.06
Nodes (33): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput, createAppointmentSchema (+25 more)

### Community 4 - "Button"
Cohesion: 0.12
Nodes (28): Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses, Skeleton(), BookingSummary() (+20 more)

### Community 5 - "api.ts"
Cohesion: 0.12
Nodes (28): STEPS, BookingSummaryProps, StepIndicator(), StepIndicatorProps, ConfirmationStepProps, ContactFormValues, contactSchema, ContactStep() (+20 more)

### Community 6 - "apiFetch"
Cohesion: 0.08
Nodes (27): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web (+19 more)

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
Cohesion: 0.31
Nodes (7): ConfirmationStep(), handleAddToCalendar(), AppointmentEvent, buildAppointmentIcs(), downloadAppointmentIcs(), escapeText(), toIcsDate()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `PanelLayout.tsx` to `package.json`, `AppointmentsPage.tsx`, `Button`, `api.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05370101596516691 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `package.json`, `schemas.ts`, `api.ts`, `enums.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11980676328502415 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-query` connect `package.json` to `AppointmentsPage.tsx`, `PanelLayout.tsx`, `Button`, `api.ts`, `apiFetch`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `PanelLayout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13756613756613756 - nodes in this community are weakly interconnected._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._