import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { changePassword } from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import type { Session } from '../../lib/types';
import { changePasswordSchema } from '../../shared/schemas';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { PasswordInput } from '../../components/PasswordInput';
import { PageHeader } from '../admin/ui';
import { SESSION_KEY, useSession } from './useSession';

const formSchema = changePasswordSchema
  .and(z.object({ repeat: z.string() }))
  .refine((v) => v.repeat === v.newPassword, { path: ['repeat'], message: es.account.mismatch });
type FormValues = z.infer<typeof formSchema>;

export function ChangePasswordPage() {
  const session = useSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mustChange = session.data?.user.mustChangePassword ?? false;
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { currentPassword: '', newPassword: '', repeat: '' },
  });

  const save = useMutation({
    mutationFn: (values: FormValues) =>
      changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword }),
    onSuccess: () => {
      queryClient.setQueryData<Session>(SESSION_KEY, (current) =>
        current ? { ...current, user: { ...current.user, mustChangePassword: false } } : current,
      );
      reset();
      setSaved(true);
      if (mustChange) navigate('/panel', { replace: true });
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === 'WRONG_PASSWORD') {
        setError('currentPassword', { message: es.account.wrongCurrent }, { shouldFocus: true });
      }
    },
  });

  const field = (name: keyof FormValues, autoComplete: string) => ({
    id: `account-${name}`,
    autoComplete,
    wrapperClassName: 'mt-1.5',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `account-${name}-error` : undefined,
    ...register(name, { onChange: () => setSaved(false) }),
  });
  const errorOf = (name: keyof FormValues) =>
    errors[name] && (
      <p id={`account-${name}-error`} className="mt-1.5 font-semibold text-destructive">
        {errors[name]?.message}
      </p>
    );

  const otherError =
    save.isError && !(save.error instanceof ApiError && save.error.code === 'WRONG_PASSWORD');

  return (
    <div className="max-w-md">
      <PageHeader
        title={mustChange ? es.account.mustChangeTitle : es.account.title}
        hint={mustChange ? es.account.mustChangeHint : es.account.hint}
      />
      <form
        className="flex flex-col gap-5"
        onSubmit={handleSubmit((values) => save.mutate(values))}
        noValidate
      >
        <div>
          <label htmlFor="account-currentPassword" className="block font-semibold">
            {mustChange ? es.account.currentTemporary : es.account.current}
          </label>
          <PasswordInput {...field('currentPassword', 'current-password')} />
          {errorOf('currentPassword')}
        </div>
        <div>
          <label htmlFor="account-newPassword" className="block font-semibold">
            {es.account.next}
          </label>
          <PasswordInput {...field('newPassword', 'new-password')} />
          {errorOf('newPassword')}
          {mustChange && !errors.newPassword && (
            <p className="mt-1.5 text-sm text-muted-foreground">{es.account.hint}</p>
          )}
        </div>
        <div>
          <label htmlFor="account-repeat" className="block font-semibold">
            {es.account.repeat}
          </label>
          <PasswordInput {...field('repeat', 'new-password')} />
          {errorOf('repeat')}
        </div>

        {otherError && (
          <p role="alert" className="font-semibold text-destructive">
            {es.account.error}
          </p>
        )}
        {saved && (
          <p role="status" className="font-semibold text-primary">
            {es.account.saved}
          </p>
        )}

        <Button type="submit" size="lg" disabled={save.isPending}>
          {save.isPending ? es.account.submitting : es.account.submit}
        </Button>
      </form>
    </div>
  );
}
