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
        input: color('input'),
        warning: color('warning'),
        ticket: {
          DEFAULT: color('ticket'),
          foreground: color('on-ticket'),
        },
        destructive: {
          DEFAULT: color('destructive'),
          foreground: color('on-destructive'),
        },
        ring: color('ring'),
      },
      fontFamily: {
        sans: ['Sofia Sans', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['Sofia Sans Condensed', 'Arial Narrow', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sheet: '10px',
        btn: '6px',
      },
    },
  },
  plugins: [],
};
