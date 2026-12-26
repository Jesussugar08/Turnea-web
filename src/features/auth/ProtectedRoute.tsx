import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ApiError, CLINIC_SUSPENDED, SUSPENDED_LOGIN_PATH } from '../../lib/apiClient';
import { es } from '../../i18n/es';
import { Spinner } from '../../components/Spinner';
import { useSession } from './useSession';

export const ACCOUNT_PATH = '/panel/cuenta';

/**
 * Gate for staff-only routes. While the session is being resolved it shows a
 * spinner; without a valid cookie it sends the user to /login and remembers
 * where they were going.
 */
export function ProtectedRoute() {
  const location = useLocation();
  const session = useSession();

  if (session.isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background" role="status">
        <span className="sr-only">{es.common.loading}</span>
        <Spinner className="h-8 w-8 text-primary" />
      </main>
    );
  }

  if (session.error instanceof ApiError && session.error.code === CLINIC_SUSPENDED) {
    return <Navigate to={SUSPENDED_LOGIN_PATH} replace />;
  }

  if (session.isError || !session.data) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    );
  }

  // A temporary password has to be replaced before anything else.
  if (session.data.user.mustChangePassword && location.pathname !== ACCOUNT_PATH) {
    return <Navigate to={ACCOUNT_PATH} replace />;
  }

  return <Outlet />;
}
