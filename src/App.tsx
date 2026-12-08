import { Link, Route, Routes } from 'react-router-dom';
import { Wordmark } from './components/Wordmark';
import { es } from './i18n/es';
import { BookingPage } from './features/booking/BookingPage';
import { LoginPage } from './features/auth/LoginPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { PanelLayout } from './features/admin/PanelLayout';
import { OverviewPage } from './features/admin/OverviewPage';
import { AppointmentsPage } from './features/admin/AppointmentsPage';
import { DoctorsPage } from './features/admin/DoctorsPage';
import { ServicesPage } from './features/admin/ServicesPage';
import { EmptyBlock, PageHeader } from './features/admin/ui';

function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Link
        to="/login"
        className="absolute right-4 top-4 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-primary shadow-sm transition-colors duration-200 hover:border-primary/40 hover:bg-primary-soft"
      >
        {es.auth.staffLink}
      </Link>
      <Wordmark />
      <h1 className="max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {es.app.tagline}
      </h1>
      <Link
        to="/reservar/sonrisa"
        className="rounded-btn bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-md transition-all duration-200 ease-smooth hover:bg-accent-hover hover:shadow-lg"
      >
        {es.app.demoCta}
      </Link>
    </main>
  );
}

function PanelNotFound() {
  return (
    <div>
      <PageHeader title={es.admin.notFoundTitle} hint={es.admin.notFoundHint} />
      <EmptyBlock title={es.admin.notFoundTitle} hint={es.admin.notFoundHint} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/reservar/:slug" element={<BookingPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/panel" element={<PanelLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="citas" element={<AppointmentsPage />} />
          <Route path="doctores" element={<DoctorsPage />} />
          <Route path="servicios" element={<ServicesPage />} />
          <Route path="*" element={<PanelNotFound />} />
        </Route>
      </Route>

      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
