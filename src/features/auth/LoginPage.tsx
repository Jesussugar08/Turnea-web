import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { loginSchema } from '../../shared/schemas';
import type { LoginInput } from '../../shared/schemas';
import { ApiError, CLINIC_SUSPENDED } from '../../lib/apiClient';
import { whatsappLink } from '../../lib/contact';
import { es } from '../../i18n/es';
import { safeReturnPath } from '../../lib/safePath';
import { Button } from '../../components/Button';
import { PasswordInput } from '../../components/PasswordInput';
import { Wordmark } from '../../components/Wordmark';
import { useLogin, useSession } from './useSession';

const inputClass = 'input';

export function LoginPage() {
  const session = useSession();
  const login = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const from = safeReturnPath((location.state as { from?: unknown } | null)?.from, '/panel');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (session.data) {
    return <Navigate to={from} replace />;
  }

  const loginSuspended = login.error instanceof ApiError && login.error.code === CLINIC_SUSPENDED;
  // Sent here by the panel when the clinic was suspended mid-session.
  const suspended =
    loginSuspended || (!login.isPending && !login.error && searchParams.get('motivo') === 'suspendida');

  const errorMessage = loginSuspended
    ? null
    : login.error instanceof ApiError && login.error.code === 'INVALID_CREDENTIALS'
      ? es.auth.invalid
      : // Too many tries from here, or this account locked for a while: the API says how long.
        login.error instanceof ApiError && login.error.status === 429
        ? login.error.message
        : login.error
        ? es.auth.genericError
        : null;

  const onSubmit = handleSubmit((values) => {
    login.mutate(values, {
      onSuccess: () => navigate(from, { replace: true }),
    });
  });

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:grid-rows-1">
      <header className="flex items-center justify-between gap-4 bg-primary px-5 py-4 text-primary-foreground lg:flex-col lg:items-start lg:px-10 lg:py-8">
        <Link to="/" aria-label={es.app.name}>
          <Wordmark className="text-3xl lg:text-5xl" />
        </Link>
        <Link to="/" className="py-2 font-semibold underline-offset-4 hover:underline">
          {es.auth.backToPublic}
        </Link>
      </header>

      <main className="flex items-start px-5 py-10 sm:px-10 lg:items-center lg:px-20">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-5xl font-extrabold leading-none tracking-tight">
            {es.auth.title}
          </h1>
          <p className="mt-3 text-muted-foreground">{es.auth.subtitle}</p>

          {suspended && (
            <div role="alert" className="mt-6 border-l-4 border-destructive py-1 pl-3">
              <p className="font-semibold">{es.auth.suspendedTitle}</p>
              <p className="mt-1">{es.auth.suspendedBody}</p>
              <a
                href={whatsappLink(es.auth.suspendedWhatsapp)}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block py-1 font-semibold text-primary underline underline-offset-4"
              >
                {es.auth.suspendedContact}
              </a>
            </div>
          )}

          <form className="mt-8 flex flex-col gap-5" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-semibold">
                {es.auth.email}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={es.auth.emailPlaceholder}
                className={inputClass}
                aria-invalid={errors.email ? true : undefined}
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1.5 font-semibold text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block font-semibold"
              >
                {es.auth.password}
              </label>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                placeholder={es.auth.passwordPlaceholder}
                className={inputClass}
                aria-invalid={errors.password ? true : undefined}
                {...register('password')}
              />
              {errors.password && (
                <p className="mt-1.5 font-semibold text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {errorMessage && (
              <p role="alert" className="font-semibold text-destructive">
                {errorMessage}
              </p>
            )}

            <Button type="submit" size="lg" disabled={login.isPending}>
              {login.isPending ? es.auth.submitting : es.auth.submit}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
