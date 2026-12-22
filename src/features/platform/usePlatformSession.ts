import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchPlatformSession, platformLogin, platformLogout } from '../../lib/api';
import type { PlatformLoginInput } from '../../shared/schemas';

export const PLATFORM_SESSION_KEY = ['platform', 'session'] as const;

/** Session of a Turnea admin. Separate from any clinic session. */
export function usePlatformSession() {
  return useQuery({
    queryKey: PLATFORM_SESSION_KEY,
    queryFn: fetchPlatformSession,
    retry: false,
    staleTime: 60_000,
  });
}

export function usePlatformLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PlatformLoginInput) => platformLogin(input),
    onSuccess: (session) => queryClient.setQueryData(PLATFORM_SESSION_KEY, session),
  });
}

export function usePlatformLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: platformLogout,
    // Drop everything of the admin area, not just the session.
    onSettled: () => queryClient.removeQueries({ queryKey: ['platform'] }),
  });
}
