/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#141413',
          900: '#1A1918',
          850: '#242321',
          800: '#2E2D2A',
        },
        navy: {
          950: '#090E1A',
          900: '#101827',
          850: '#152033',
          800: '#1E293B',
        },
        alabaster: '#F8F8F7',
        hairline: '#E5E7EB',
        ink: {
          DEFAULT: '#111827',
          muted: '#4B5563',
          subtle: '#6B7280',
        },
        brass: {
          DEFAULT: '#5B3A70',
          deep: '#462B59',
          light: '#B89CCF',
          tint: '#F5F2F8',
        },
        plum: {
          DEFAULT: '#5B3A70',
          deep: '#462B59',
          light: '#B89CCF',
          tint: '#F5F2F8',
        },
        brand: {
          950: '#0C0414',
          900: '#130A24',
          800: '#1E1038',
          700: '#2D1854',
          600: '#3B1578',
        },
        accent: {
          DEFAULT: '#7C3AED',
          light: '#A78BFA',
          muted: '#C4B5FD',
          dark: '#5B21B6',
          bg: '#F5F0FF',
          border: '#E4D9FF',
          grid: '#DDD6F3',
        },
        // Reboot Partners company brand (Field Notes link page): Apple-style
        // light neutrals with the logo's purple as the only accent.
        rp: {
          ink: '#1D1D1F',
          muted: '#6E6E73',
          paper: '#F5F5F7',
          card: '#FFFFFF',
          stone: '#D2D2D7',
          line: '#86868B',
          purple: '#7B2CBF',
          'purple-deep': '#5A189A',
          'purple-tint': '#F4ECFB',
          danger: '#B3261E',
        },
        success: '#27A244',
        danger: '#C0392B',
        roof: {
          paper:           '#FAF9FC',
          surface:         '#FFFFFF',
          ink:             '#1A1626',
          muted:           '#5E5A6E',
          'ink-muted':     '#A8A3B8',
          'border-subtle': '#E9E7F0',
          'border-strong': '#8A85A0',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,22,38,0.06), 0 4px 12px -2px rgba(26,22,38,0.06)',
        lift: '0 1px 2px rgba(26,22,38,0.06), 0 24px 64px -24px rgba(91,33,182,0.35)',
      },
      keyframes: {
        'question-in': {
          from: { opacity: '0', transform: 'translateX(12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'question-back': {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'question-in': 'question-in 220ms cubic-bezier(0.23, 1, 0.32, 1) both',
        'question-back': 'question-back 220ms cubic-bezier(0.23, 1, 0.32, 1) both',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
