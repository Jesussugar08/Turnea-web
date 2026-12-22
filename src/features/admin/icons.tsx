import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function OverviewIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M4 13h6V4H4v9Zm0 7h6v-4H4v4Zm10 0h6v-9h-6v9Zm0-16v4h6V4h-6Z" />
    </svg>
  );
}

export function CalendarIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4m8-4v4M3.5 10h17" />
    </svg>
  );
}

export function UsersIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5" />
      <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.7c2 .6 3.5 2.4 4 5.3" />
    </svg>
  );
}

export function ServicesIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M9 4.5h6a1.5 1.5 0 0 1 1.5 1.5v1H7.5V6A1.5 1.5 0 0 1 9 4.5Z" />
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M8 12h8M8 16h5" />
    </svg>
  );
}

export function ExternalIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M14 4h6v6M20 4l-8 8" />
      <path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10" />
    </svg>
  );
}

export function LogoutIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14" />
      <path d="M10 8l-4 4 4 4M6 12h9" />
    </svg>
  );
}

export function CheckIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export function ClockIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PhoneIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function SearchIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </svg>
  );
}

export function KeyIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <circle cx="8" cy="15" r="4.5" />
      <path d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14 9l2 2" />
    </svg>
  );
}

export function PlusIcon({ className, ...rest }: IconProps) {
  return (
    <svg className={className} {...base} {...rest}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
