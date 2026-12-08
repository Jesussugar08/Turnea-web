/** @type {import('tailwindcss').Config} */
const color = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: color('primary'),
          hover: color('primary-hover'),
          soft: color('primary-soft'),
          foreground: color('on-primary'),
        },
        secondary: {
          DEFAULT: color('secondary'),
          foreground: color('on-secondary'),
        },
        accent: {
          DEFAULT: color('accent'),
          hover: color('accent-hover'),
          soft: color('accent-soft'),
          foreground: color('on-accent'),
        },
        background: color('background'),
        foreground: color('foreground'),
        card: {
          DEFAULT: color('card'),
          foreground: color('card-foreground'),
        },
        muted: {
          DEFAULT: color('muted'),
          foreground: color('muted-foreground'),
        },
        border: color('border'),
        destructive: {
          DEFAULT: color('destructive'),
          foreground: color('on-destructive'),
        },
        ring: color('ring'),
      },
      fontFamily: {
        sans: [
          'Atkinson Hyperlegible',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
