import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { platformLoginSchema } from '../../shared/schemas';
import type { PlatformLoginInput } from '../../shared/schemas';
import { ApiError } from '../../lib/apiClient';
import { es } from '../../i18n/es';
import { safeReturnPath } from '../../lib/safePath';
import { Button } from '../../components/Button';
import { PasswordInput } from '../../components/PasswordInput';
import { Wordmark } from '../../components/Wordmark';
import { usePlatformLogin, usePlatformSession } from './usePlatformSession';

export function PlatformLoginPage() {
  const session = usePlatformSession();
  const login = usePlatformLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const from = safeReturnPath((location.state as { from?: unknown } | null)?.from, '/plataforma');

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm<PlatformLoginInput>({
    resolver: zodResolver(platformLoginSchema),
    defaultValues: { email: '', password: '', code: '' },
  });

  if (session.data) return <Navigate to={from} replace />;

  const errorMessage =
    login.error instanceof ApiError && login.error.code === 'INVALID_CREDENTIALS'
      ? es.platform.invalid
      : login.error instanceof ApiError && login.error.code === 'TOO_MANY_REQUESTS'
        ? es.platform.tooMany
        : login.error instanceof ApiError && login.error.code === 'ACCOUNT_LOCKED'
          ? login.error.message
        : login.error
          ? es.auth.genericError
          : null;

  const field = (name: keyof PlatformLoginInput) => ({
    id: `platform-${name}`,
    className: 'input',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `platform-${name}-error` : undefined,
    ...register(name),
  });
  const errorOf = (name: keyof PlatformLoginInput) =>
    errors[name] && (
      <p id={`platform-${name}-error`} className="mt-1.5 font-semibold text-destructive">
        {errors[name]?.message}
      </p>
    );

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:grid-rows-1">
      <header className="flex items-baseline gap-3 bg-foreground px-5 py-4 text-white lg:flex-col lg:px-10 lg:py-8">
        <Wordmark className="text-3xl lg:text-5xl" />
        <span className="font-semibold text-white/85">{es.platform.name}</span>
      </header>

      <main className="flex items-start px-5 py-10 sm:px-10 lg:items-center lg:px-20">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight [overflow-wrap:anywhere] sm:text-5xl">
            {es.platform.loginTitle}
          </h1>
          <p className="mt-3 text-muted-foreground">{es.platform.loginSubtitle}</p>

          <form
            className="mt-8 flex flex-col gap-5"
            noValidate
            onSubmit={handleSubmit((values) =>
              login.mutate(values, {
                onSuccess: () => navigate(from, { replace: true }),
                // A code is good for one try: ask for the next one.
                onError: () => resetField('code'),
              }),
            )}
          >
            <div>
              <label htmlFor="platform-email" className="mb-1.5 block font-semibold">
                {es.auth.email}
              </label>
              <input type="email" autoComplete="username" {...field('email')} />
              {errorOf('email')}
            </div>
            <div>
              <label htmlFor="platform-password" className="mb-1.5 block font-semibold">
                {es.auth.password}
              </label>
              <PasswordInput autoComplete="current-password" {...field('password')} />
              {errorOf('password')}
            </div>
            <div>
              <label htmlFor="platform-code" className="block font-semibold">
                {es.platform.code}
              </label>
              <p id="platform-code-hint" className="mb-1.5 text-sm text-muted-foreground">
                {es.platform.codeHint}
              </p>
              <input
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                {...field('code')}
                aria-describedby={
                  errors.code ? 'platform-code-hint platform-code-error' : 'platform-code-hint'
                }
                className="input max-w-[10rem] text-center text-2xl tracking-[0.3em]"
              />
              {errorOf('code')}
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
