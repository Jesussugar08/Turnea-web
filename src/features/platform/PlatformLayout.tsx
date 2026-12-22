import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { es } from '../../i18n/es';
import { Spinner } from '../../components/Spinner';
import { Wordmark } from '../../components/Wordmark';
import { usePlatformLogout, usePlatformSession } from './usePlatformSession';

/** Gate and frame for Turnea's admin area. */
export function PlatformLayout() {
  const session = usePlatformSession();
  const logout = usePlatformLogout();
  const navigate = useNavigate();
  const location = useLocation();

  if (session.isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background" role="status">
        <span className="sr-only">{es.common.loading}</span>
        <Spinner className="h-8 w-8 text-primary" />
      </main>
    );
  }
  if (session.isError || !session.data) {
    return <Navigate to="/plataforma/entrar" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-foreground text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 lg:px-10">
          <Link to="/plataforma" className="flex items-baseline gap-3">
            <Wordmark className="text-2xl" />
            <span className="font-semibold text-white/85">{es.platform.name}</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-white/85 sm:inline">{session.data.admin.name}</span>
            <button
              type="button"
              className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline-offset-4 hover:underline disabled:opacity-50"
              disabled={logout.isPending}
              onClick={() =>
                logout.mutate(undefined, {
                  onSettled: () => navigate('/plataforma/entrar', { replace: true }),
                })
              }
            >
              {es.common.logout}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-8 lg:px-10 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
}
