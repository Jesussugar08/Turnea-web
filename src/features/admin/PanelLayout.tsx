import type { ComponentType, SVGProps } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { es } from '../../i18n/es';
import { Wordmark } from '../../components/Wordmark';
import { Button } from '../../components/Button';
import type { SessionUser } from '../../lib/types';
import { useLogout, useSession } from '../auth/useSession';
import {
  CalendarIcon,
  ExternalIcon,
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

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const second = parts[1]?.[0] ?? '';
  return `${first}${second}`.toUpperCase();
}

function navClass({ isActive }: { isActive: boolean }): string {
  return `flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? 'bg-accent text-accent-foreground shadow-sm'
      : 'text-foreground hover:bg-muted'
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
    <div className="min-h-screen bg-background lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card p-4 lg:flex">
        <Link to="/panel" aria-label={es.app.name} className="px-2 py-1">
          <Wordmark className="text-2xl" />
        </Link>
        <p className="mt-1 px-2 text-xs text-muted-foreground">{clinic.name}</p>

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
            className="mt-2 flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
          >
            <ExternalIcon className="h-5 w-5 shrink-0" />
            {es.admin.navPublic}
          </Link>
        </nav>

        <div className="mt-4 border-t border-border pt-4">
          <div className="flex items-center gap-3 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-2 ring-primary/10">
              {initialsOf(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">
                {ROLE_LABELS[user.role]}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            className="mt-2 w-full justify-start"
            onClick={handleLogout}
            disabled={logout.isPending}
          >
            <LogoutIcon className="h-5 w-5" />
            {es.common.logout}
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        {/* Mobile header */}
        <header className="border-b border-border bg-card shadow-sm lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link to="/panel" aria-label={es.app.name}>
              <Wordmark className="text-xl" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground ring-2 ring-primary/10">
                {initialsOf(user.name)}
              </span>
              <Button
                variant="ghost"
                className="px-2 py-1.5"
                aria-label={es.common.logout}
                onClick={handleLogout}
                disabled={logout.isPending}
              >
                <LogoutIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <nav
            className="-mx-0 flex gap-1 overflow-x-auto px-3 pb-2"
            aria-label={es.admin.panel}
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-muted text-foreground'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
