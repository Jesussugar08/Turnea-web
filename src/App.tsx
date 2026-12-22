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
import { ChangePasswordPage } from './features/auth/ChangePasswordPage';
import { PlatformLayout } from './features/platform/PlatformLayout';
import { PlatformLoginPage } from './features/platform/PlatformLoginPage';
import { ClinicsPage } from './features/platform/ClinicsPage';
import { NewClinicPage } from './features/platform/NewClinicPage';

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
          <Route path="cuenta" element={<ChangePasswordPage />} />
          <Route path="*" element={<PanelNotFound />} />
        </Route>
      </Route>

      <Route path="/plataforma/entrar" element={<PlatformLoginPage />} />
      <Route path="/plataforma" element={<PlatformLayout />}>
        <Route index element={<ClinicsPage />} />
        <Route path="nueva" element={<NewClinicPage />} />
      </Route>

      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
