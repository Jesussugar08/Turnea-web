import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { loginSchema } from '../../shared/schemas';
import type { LoginInput } from '../../shared/schemas';
import { ApiError } from '../../lib/apiClient';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Wordmark } from '../../components/Wordmark';
import { useLogin, useSession } from './useSession';

const inputClass = 'input';

export function LoginPage() {
  const session = useSession();
  const login = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/panel';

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

  const errorMessage =
    login.error instanceof ApiError && login.error.code === 'INVALID_CREDENTIALS'
      ? es.auth.invalid
      : login.error
        ? es.auth.genericError
        : null;

  const onSubmit = handleSubmit((values) => {
    login.mutate(values, {
      onSuccess: () => navigate(from, { replace: true }),
    });
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link to="/" aria-label={es.app.name}>
            <Wordmark className="text-2xl" />
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-primary hover:underline"
          >
            {es.auth.backToPublic}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
        <div className="card p-6 sm:p-8">
          <h1 className="text-2xl font-bold">{es.auth.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {es.auth.subtitle}
          </p>

          <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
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
                <p className="mt-1 text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium"
              >
                {es.auth.password}
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder={es.auth.passwordPlaceholder}
                className={inputClass}
                aria-invalid={errors.password ? true : undefined}
                {...register('password')}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {errorMessage && (
              <p role="alert" className="text-sm text-destructive">
                {errorMessage}
              </p>
            )}

            <Button type="submit" size="lg" disabled={login.isPending}>
              {login.isPending ? es.auth.submitting : es.auth.submit}
            </Button>
          </form>

          <p className="mt-6 rounded-btn border border-border bg-muted px-3 py-2 text-center text-xs text-muted-foreground">
            {es.auth.demoHint}
          </p>
        </div>
      </main>
    </div>
  );
}
