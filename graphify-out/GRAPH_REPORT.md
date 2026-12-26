# Graph Report - Turnea_web  (2026-12-25)

## Corpus Check
- 67 files · ~24,789 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 537 nodes · 1530 edges · 19 communities (16 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `647f76da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App.tsx
- Button
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- ChangePasswordPage.tsx
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- calendar.ts
- BrandingEditor.tsx
- AGENTS.md
- WalkInForm.tsx
- api.ts
- NewClinicPage.tsx
- Turnea Web

## God Nodes (most connected - your core abstractions)
1. `Button()` - 42 edges
2. `apiFetch()` - 40 edges
3. `es` - 33 edges
4. `react` - 28 edges
5. `AppointmentsPage()` - 26 edges
6. `BookingPage()` - 25 edges
7. `@tanstack/react-query` - 20 edges
8. `App()` - 17 edges
9. `PageHeader()` - 17 edges
10. `react-router-dom` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Rutas` --references--> `apiFetch()`  [INFERRED]
  README.md → src/lib/apiClient.ts
- `handleContactSubmit()` --calls--> `createPublicBooking()`  [EXTRACTED]
  src/features/booking/BookingPage.tsx → src/lib/api.ts
- `ClinicsPage()` --indirect_call--> `fetchPlatformClinics()`  [INFERRED]
  src/features/platform/ClinicsPage.tsx → src/lib/api.ts
- `AppointmentsPage()` --indirect_call--> `fetchAdminDoctors()`  [INFERRED]
  src/features/admin/AppointmentsPage.tsx → src/lib/api.ts
- `App()` --calls--> `BookingPage()`  [EXTRACTED]
  src/App.tsx → src/features/booking/BookingPage.tsx

## Import Cycles
- None detected.

## Communities (19 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): description, devDependencies, autoprefixer@^10.4.20, eslint@^9.17.0, eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, postcss@^8.4.49 (+32 more)

### Community 1 - "App.tsx"
Cohesion: 0.08
Nodes (41): react-router-dom, App(), PanelNotFound(), Wordmark(), base, CalendarIcon(), CheckIcon(), ClockIcon() (+33 more)

### Community 2 - "Button"
Cohesion: 0.16
Nodes (32): Button(), Spinner(), TimeText(), AgendaList(), DoctorForm(), DoctorRow(), DoctorsPage(), scheduleByDay() (+24 more)

### Community 3 - "schemas.ts"
Cohesion: 0.04
Nodes (43): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+35 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.12
Nodes (22): AppointmentFilters, countByStatus(), digits(), filterBeforeStatus(), fold(), matchesQuery(), actionsFor(), ActionSpec (+14 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.07
Nodes (54): react, ButtonProps, Size, sizeClasses, Variant, variantClasses, PasswordInputProps, Skeleton() (+46 more)

### Community 6 - "ChangePasswordPage.tsx"
Cohesion: 0.06
Nodes (48): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-dom@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, zod@^3.24.1 (+40 more)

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

### Community 13 - "BrandingEditor.tsx"
Cohesion: 0.18
Nodes (20): BookingPreview(), BrandingForm(), changed(), pickFile(), saveClinicBranding(), brandStyle(), channels(), contrast() (+12 more)

### Community 15 - "WalkInForm.tsx"
Cohesion: 0.25
Nodes (8): toMinutes(), WalkInForm(), WalkInFormProps, walkInSchema, WalkInValues, createStaffAppointment(), clockInZone(), FreeGap

### Community 16 - "api.ts"
Cohesion: 0.07
Nodes (47): AgendaListProps, validateBlocks(), WEEKDAY_ORDER, WorkingHoursEditor(), WorkingHoursEditorProps, BrandingEditor(), Action, ClinicRow() (+39 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.10
Nodes (24): ACCOUNT_PATH, Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number() (+16 more)

### Community 18 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `package.json`, `App.tsx`, `Button`, `AppointmentsPage.tsx`, `ChangePasswordPage.tsx`, `BrandingEditor.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0664451827242525 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App.tsx`, `AppointmentsPage.tsx`, `BookingPage.tsx`, `ChangePasswordPage.tsx`, `BrandingEditor.tsx`, `WalkInForm.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08127721335268505 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `ChangePasswordPage.tsx` to `package.json`, `schemas.ts`, `BookingPage.tsx`, `enums.ts`, `WalkInForm.tsx`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._