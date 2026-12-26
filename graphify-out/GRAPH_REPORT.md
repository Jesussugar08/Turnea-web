# Graph Report - Turnea_web  (2026-12-25)

## Corpus Check
- 70 files · ~25,146 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .example 1)

## Summary
- 544 nodes · 1544 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fab6a7d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
- App.tsx
- OverviewPage.tsx
- schemas.ts
- AppointmentsPage.tsx
- BookingPage.tsx
- App.tsx
- enums.ts
- Sistema de diseño de Turnea
- compilerOptions
- package.json
- BrandingEditor.tsx
- AGENTS.md
- eslint.config.js
- api.ts
- NewClinicPage.tsx
- Turnea Web
- zod
- scripts
- main.tsx
- vite
- commonPasswords.ts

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
- `CreateBookingResponse` --inherits--> `BookingConfirmation`  [EXTRACTED]
  src/lib/api.ts → src/lib/types.ts
- `usePlatformLogout()` --indirect_call--> `platformLogout()`  [INFERRED]
  src/features/platform/usePlatformSession.ts → src/lib/api.ts
- `usePlatformSession()` --indirect_call--> `fetchPlatformSession()`  [INFERRED]
  src/features/platform/usePlatformSession.ts → src/lib/api.ts

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49, prettier@^3.4.2, tailwindcss@^3.4.17, @types/react@^18.3.18, typescript@^5.7.2, autoprefixer (+5 more)

### Community 1 - "App.tsx"
Cohesion: 0.12
Nodes (24): base, CalendarIcon(), CheckIcon(), ClockIcon(), ExternalIcon(), IconProps, KeyIcon(), LogoutIcon() (+16 more)

### Community 2 - "OverviewPage.tsx"
Cohesion: 0.16
Nodes (22): @tanstack/react-query, AgendaList(), AgendaListProps, FreeSpaces(), Gap(), PhoneIcon(), OverviewPage(), StatusBadge() (+14 more)

### Community 3 - "schemas.ts"
Cohesion: 0.04
Nodes (45): AppointmentQuery, appointmentQuerySchema, AppointmentStatusUpdateInput, appointmentStatusUpdateSchema, ChangePasswordInput, ClinicSettingsInput, clinicSettingsSchema, CreateAppointmentInput (+37 more)

### Community 4 - "AppointmentsPage.tsx"
Cohesion: 0.05
Nodes (70): App(), PanelNotFound(), Button(), ButtonProps, Size, sizeClasses, Variant, variantClasses (+62 more)

### Community 5 - "BookingPage.tsx"
Cohesion: 0.07
Nodes (51): react, Skeleton(), Ticket(), TicketProps, TicketRow, TimeText(), BookingPage(), goToStep() (+43 more)

### Community 6 - "App.tsx"
Cohesion: 0.09
Nodes (36): @hookform/resolvers, react-hook-form, react-router-dom, PasswordInput, PasswordInputProps, Spinner(), Wordmark(), formSchema (+28 more)

### Community 7 - "enums.ts"
Cohesion: 0.10
Nodes (18): APPOINTMENT_SOURCE, APPOINTMENT_STATUS, AppointmentSource, appointmentSourceSchema, AppointmentStatus, appointmentStatusSchema, DEFAULT_TIMEZONE, REMINDER_CHANNEL (+10 more)

### Community 8 - "Sistema de diseño de Turnea"
Cohesion: 0.22
Nodes (8): Antes de publicar, Color, Composición, La idea: el turno, Movimiento, Sistema de diseño de Turnea, Textos, Tipografía

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 11 - "package.json"
Cohesion: 0.20
Nodes (9): description, eslint@^9.17.0, @types/react-dom@^18.3.5, name, private, type, version, eslint (+1 more)

### Community 13 - "BrandingEditor.tsx"
Cohesion: 0.17
Nodes (21): BookingPreview(), BrandingForm(), changed(), pickFile(), brandStyle(), channels(), contrast(), HEX_COLOR (+13 more)

### Community 15 - "eslint.config.js"
Cohesion: 0.22
Nodes (8): eslint-config-prettier@^9.1.0, @eslint/js@^9.17.0, globals@^15.14.0, typescript-eslint@^8.18.1, eslint-config-prettier, @eslint/js, globals, typescript-eslint

### Community 16 - "api.ts"
Cohesion: 0.07
Nodes (49): SESSION_KEY, useLogin(), useLogout(), BrandingEditor(), Action, ClinicRow(), confirmButton, confirmText (+41 more)

### Community 17 - "NewClinicPage.tsx"
Cohesion: 0.17
Nodes (16): CLINICS_KEY, Field(), FormInput, FormOutput, formSchema, NewClinicPage(), fieldError(), number() (+8 more)

### Community 18 - "Turnea Web"
Cohesion: 0.22
Nodes (8): Configuración, Esquemas compartidos, Estructura, Requisitos, Rutas, Scripts, Tokens de diseño, Turnea Web

### Community 19 - "zod"
Cohesion: 0.25
Nodes (8): dependencies, @hookform/resolvers@^3.9.1, react@^18.3.1, react-hook-form@^7.54.2, react-router-dom@^6.28.1, @tanstack/react-query@^5.62.11, zod@^3.24.1, zod

### Community 20 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

### Community 21 - "main.tsx"
Cohesion: 0.40
Nodes (3): react-dom@^18.3.1, react-dom, queryClient

### Community 22 - "vite"
Cohesion: 0.40
Nodes (4): vite@^5.4.11, @vitejs/plugin-react@^4.3.4, vite, @vitejs/plugin-react

### Community 23 - "commonPasswords.ts"
Cohesion: 0.50
Nodes (4): COMMON, isCommonPassword(), normalize(), changePasswordSchema

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `BookingPage.tsx` to `App.tsx`, `OverviewPage.tsx`, `AppointmentsPage.tsx`, `App.tsx`, `package.json`, `BrandingEditor.tsx`, `api.ts`, `NewClinicPage.tsx`, `zod`, `main.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `AppointmentsPage.tsx` to `OverviewPage.tsx`, `BookingPage.tsx`, `App.tsx`, `BrandingEditor.tsx`, `api.ts`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `OverviewPage.tsx`, `schemas.ts`, `AppointmentsPage.tsx`, `App.tsx`, `enums.ts`, `package.json`, `NewClinicPage.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `AppointmentsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05418227215980025 - nodes in this community are weakly interconnected._
- **Should `BookingPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07382039573820395 - nodes in this community are weakly interconnected._