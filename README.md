# Turnea Web

Frontend de Turnea: página pública de reservas y panel de administración para clínicas.

Stack: React 18 + TypeScript + Vite + Tailwind CSS + React Router + TanStack Query + React Hook Form + Zod.

## Requisitos

- Node.js 20+

## Configuración

```bash
npm install

# Variables de entorno (ver .env.example)
cp .env.example .env        # bash
# Copy-Item .env.example .env  (PowerShell)

npm run dev                 # http://localhost:5173
```

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + build de producción |
| `npm run preview` | Previsualizar build |
| `npm run typecheck` | Verificación de tipos |
| `npm run lint` | ESLint |

## Rutas

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/` | Público | Portada con enlace a la reserva demo |
| `/reservar/:slug` | Público | Flujo de reserva en 5 pasos |
| `/login` | Público | Acceso del personal de la clínica |
| `/panel` | Con sesión | Hoy: agenda del día, citas por confirmar y próxima cita |
| `/panel/citas` | Con sesión | Agenda por rango; confirmar, completar, cancelar |
| `/panel/doctores` | Con sesión | Doctores, horarios y servicios asignados |
| `/panel/servicios` | Con sesión | Catálogo de servicios |

La sesión usa cookies httpOnly emitidas por la API (`POST /api/v1/auth/login`). `apiFetch` reintenta una vez con `POST /api/v1/auth/refresh` cuando el access token expira. El usuario demo es `owner@sonrisa.test` / `demo1234`.

## Estructura

```
src/
  main.tsx              # entrada
  App.tsx               # rutas
  index.css             # Tailwind + tokens de diseño
  components/Wordmark.tsx
  i18n/es.ts            # todas las cadenas en español (es-PA)
  shared/               # enums y esquemas Zod (espejo del backend)
```

## Tokens de diseño

Los colores, tipografía (Sofia Sans y Sofia Sans Condensed) y radios están definidos como variables CSS en `src/index.css` y mapeados en `tailwind.config.js`. El sistema de diseño completo está en `design-system/turnea/MASTER.md`.

## Esquemas compartidos

`src/shared/` contiene los enums y esquemas Zod compartidos con el backend. Se duplican en ambos proyectos; cualquier cambio de contrato debe replicarse en `turnea_api/src/shared/`.
