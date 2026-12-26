/**
 * Passwords that guessing tools try first. A new password may not be one of
 * these, ignoring case, spaces and a trailing run of digits or symbols.
 */
const COMMON = new Set([
  'password',
  'contraseña',
  'contrasena',
  'qwerty',
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
  'abc',
  'abcd',
  'abcdef',
  'iloveyou',
  'teamo',
  'admin',
  'administrador',
  'welcome',
  'bienvenido',
  'letmein',
  'monkey',
  'dragon',
  'football',
  'futbol',
  'baseball',
  'beisbol',
  'superman',
  'batman',
  'princesa',
  'princess',
  'sunshine',
  'master',
  'shadow',
  'secret',
  'secreto',
  'panama',
  'panamá',
  'turnea',
  'clinica',
  'clínica',
  'doctor',
  'doctora',
  'dentista',
  'consultorio',
  'hospital',
  'medico',
  'médico',
  'odontologia',
  'sonrisa',
  'usuario',
  'user',
  'test',
  'prueba',
  'changeme',
  'cambiame',
  'default',
  'login',
]);

function normalize(password: string): string {
  return password
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[\d!@#$%^&*().,;:_+=?¡¿-]+$/u, '');
}

export function isCommonPassword(password: string): boolean {
  const lower = password.toLowerCase().replace(/\s+/g, '');
  const base = normalize(password);
  // Only digits, one character repeated, or a keyboard run.
  if (/^\d+$/.test(lower) || /^(.)\1+$/.test(lower)) return true;
  if ('0123456789'.includes(lower) || '9876543210'.includes(lower)) return true;
  if ('abcdefghijklmnopqrstuvwxyz'.includes(lower)) return true;
  return base.length === 0 || COMMON.has(base);
}
