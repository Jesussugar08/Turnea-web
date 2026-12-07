import { Routes, Route } from 'react-router-dom';
import { Wordmark } from './components/Wordmark';
import { es } from './i18n/es';

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
            <Wordmark />
            <h1 className="text-2xl font-bold">{es.app.tagline}</h1>
          </main>
        }
      />
    </Routes>
  );
}
