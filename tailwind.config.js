/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        subtle: 'rgb(var(--bg-subtle-rgb) / <alpha-value>)',
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        'ink-muted': 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        hairline: 'rgb(var(--border-hairline-rgb) / <alpha-value>)',
        lime: {
          DEFAULT: '#C9F31D',
          400: '#D4F647',
          500: '#C9F31D',
          600: '#A6CC0F',
        },
        accent: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        'accent-ink': 'var(--accent-ink)',
        cobalt: {
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        amber: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        dark: {
          950: '#090A0F',
          900: '#11131A',
          850: '#161922',
          800: '#1C202B',
          700: '#232735',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        fadeIn: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
