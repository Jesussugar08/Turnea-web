/**
 * Thin fetch wrapper for the Turnea API.
 *
 * Base URL comes from VITE_API_URL (see .env.example) so production builds can
 * point at another host. Errors keep the server's `{ error: { code, message } }`
 * shape so callers can branch on `code`.
 *
 * Sessions live in httpOnly cookies, so every call sends credentials. When an
 * access token expires (401), the wrapper tries one silent refresh and repeats
 * the request.
 *
 * When Turnea has suspended the clinic, the API answers CLINIC_SUSPENDED and
 * has already ended the session. Panel pages then go to the login page, which
 * explains why.
 */

const API_BASE = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:4000'
).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface ErrorBody {
  error?: { code?: string; message?: string };
}

export const CLINIC_SUSPENDED = 'CLINIC_SUSPENDED';

/** Where staff of a suspended clinic land; the login page reads `motivo`. */
export const SUSPENDED_LOGIN_PATH = '/login?motivo=suspendida';

/** Leaves the panel for good: a full load also drops every cached answer. */
function leaveSuspendedPanel(): void {
  if (window.location.pathname !== '/login') {
    window.location.replace(SUSPENDED_LOGIN_PATH);
  }
}

type RefreshResult = 'ok' | 'failed' | 'suspended';

async function tryRefresh(): Promise<RefreshResult> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    });
    if (response.ok) return 'ok';
    const body = (await response.json().catch(() => null)) as ErrorBody | null;
    return body?.error?.code === CLINIC_SUSPENDED ? 'suspended' : 'failed';
  } catch {
    return 'failed';
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  retryOnUnauthorized = true,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(0, 'NETWORK_ERROR', 'No se pudo conectar con el servidor');
  }

  if (
    response.status === 401 &&
    retryOnUnauthorized &&
    !path.startsWith('/api/v1/auth/') &&
    // Admin sessions have no refresh: they simply end.
    !path.startsWith('/api/v1/platform/')
  ) {
    const refreshed = await tryRefresh();
    if (refreshed === 'ok') {
      return apiFetch<T>(path, init, false);
    }
    if (refreshed === 'suspended') {
      leaveSuspendedPanel();
      throw new ApiError(403, CLINIC_SUSPENDED, 'La cuenta de esta clínica está suspendida.');
    }
    // The session ended (password changed elsewhere, user deactivated, expired):
    // a panel page cannot work without one, so go and sign in again.
    if (path.startsWith('/api/v1/admin/') && window.location.pathname !== '/login') {
      window.location.replace('/login');
    }
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorBody = (body ?? {}) as ErrorBody;
    // The login form shows this itself; session checks (/auth/me) are sent on
    // by ProtectedRoute. Every other panel call leaves the panel here.
    if (errorBody.error?.code === CLINIC_SUSPENDED && !path.startsWith('/api/v1/auth/')) {
      leaveSuspendedPanel();
    }
    throw new ApiError(
      response.status,
      errorBody.error?.code ?? 'UNKNOWN_ERROR',
      errorBody.error?.message ?? 'Error inesperado del servidor',
    );
  }

  return body as T;
}
