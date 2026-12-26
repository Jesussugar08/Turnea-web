/**
 * Where to go after signing in: only a path inside this site under `base`,
 * never another site (`//evil.example`, `/\evil.example`) or a URL.
 */
export function safeReturnPath(candidate: unknown, base: string): string {
  if (typeof candidate !== 'string') return base;
  const insideSite = /^\/(?![/\\])/.test(candidate) && !/[\s\\]/.test(candidate);
  return insideSite && (candidate === base || candidate.startsWith(`${base}/`)) ? candidate : base;
}
