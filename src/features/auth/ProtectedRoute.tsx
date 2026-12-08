import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { es } from '../../i18n/es';
import { Spinner } from '../../components/Spinner';
import { useSession } from './useSession';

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

  if (session.isError || !session.data) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    );
  }

  return <Outlet />;
}
