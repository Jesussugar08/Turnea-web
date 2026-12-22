import type { ComponentType, SVGProps } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { es } from '../../i18n/es';
import { Wordmark } from '../../components/Wordmark';
import type { SessionUser } from '../../lib/types';
import { useLogout, useSession } from '../auth/useSession';
import {
  CalendarIcon,
  ExternalIcon,
  KeyIcon,
  LogoutIcon,
  OverviewIcon,
  ServicesIcon,
  UsersIcon,
} from './icons';

interface NavItem {
  to: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/panel', label: es.admin.navOverview, icon: OverviewIcon, end: true },
  { to: '/panel/citas', label: es.admin.navAppointments, icon: CalendarIcon },
  { to: '/panel/doctores', label: es.admin.navDoctors, icon: UsersIcon },
  { to: '/panel/servicios', label: es.admin.navServices, icon: ServicesIcon },
];

const ROLE_LABELS: Record<SessionUser['role'], string> = {
  OWNER: es.admin.roleOwner,
  ADMIN: es.admin.roleAdmin,
  RECEPTION: es.admin.roleReception,
  DOCTOR: es.admin.roleDoctor,
};

function navClass({ isActive }: { isActive: boolean }): string {
  return `flex min-h-11 items-center gap-3 rounded-btn px-3 font-semibold transition-colors duration-150 ${
    isActive ? 'bg-primary-hover text-white' : 'text-white/85 hover:bg-primary-hover/60 hover:text-white'
  }`;
}

export function PanelLayout() {
  const session = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  // ProtectedRoute already guarantees a session, this is just for TypeScript.
  if (!session.data) return null;
  const { user, clinic } = session.data;

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSettled: () => navigate('/login', { replace: true }),
    });
  };

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-y-auto bg-primary p-4 text-primary-foreground lg:flex">
        <Link to="/panel" aria-label={es.app.name} className="px-3 py-1">
          <Wordmark className="text-3xl" />
        </Link>
        <p className="mt-2 px-3 text-white/85">{clinic.name}</p>

        <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label={es.admin.panel}>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={navClass}>
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </NavLink>
          ))}

          <Link
            to={`/reservar/${clinic.slug}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex min-h-11 items-center gap-3 rounded-btn px-3 text-white/85 transition-colors duration-150 hover:bg-primary-hover/60 hover:text-white"
          >
            <ExternalIcon className="h-5 w-5 shrink-0" />
            {es.admin.navPublic}
          </Link>
        </nav>

        <div className="mt-4 border-t border-white/25 px-3 pt-4">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="text-sm text-white/85">{ROLE_LABELS[user.role]}</p>
          <Link
            to="/panel/cuenta"
            className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <KeyIcon className="h-5 w-5" />
            {es.account.link}
          </Link>
          <button
            type="button"
            className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold underline-offset-4 hover:underline disabled:opacity-50"
            onClick={handleLogout}
            disabled={logout.isPending}
          >
            <LogoutIcon className="h-5 w-5" />
            {es.common.logout}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile header */}
        <header className="bg-primary text-primary-foreground lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 pt-3">
            <Link to="/panel" aria-label={es.app.name}>
              <Wordmark className="text-2xl" />
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/panel/cuenta"
                aria-label={es.account.link}
                className="inline-flex min-h-11 min-w-11 items-center justify-center"
              >
                <KeyIcon className="h-6 w-6" />
              </Link>
              <button
                type="button"
                className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline-offset-4 hover:underline disabled:opacity-50"
                onClick={handleLogout}
                disabled={logout.isPending}
              >
                {es.common.logout}
              </button>
            </div>
          </div>
          <nav className="grid grid-cols-4 px-1" aria-label={es.admin.panel}>
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex min-h-12 items-center justify-center border-b-4 font-semibold transition-colors duration-150 ${
                    isActive ? 'border-white text-white' : 'border-transparent text-white/85'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
