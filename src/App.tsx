import { Route, Routes } from 'react-router-dom';
import { es } from './i18n/es';
import { HomePage } from './features/home/HomePage';
import { BookingPage } from './features/booking/BookingPage';
import { LoginPage } from './features/auth/LoginPage';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { PanelLayout } from './features/admin/PanelLayout';
import { OverviewPage } from './features/admin/OverviewPage';
import { AppointmentsPage } from './features/admin/AppointmentsPage';
import { DoctorsPage } from './features/admin/DoctorsPage';
import { ServicesPage } from './features/admin/ServicesPage';
import { PageHeader } from './features/admin/ui';

function PanelNotFound() {
  return (
    <PageHeader title={es.admin.notFoundTitle} hint={es.admin.notFoundHint} />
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
