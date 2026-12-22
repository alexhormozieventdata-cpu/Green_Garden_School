/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0B7A43',
          'green-bright': '#0FA958',
          forest: '#0B3B2A',
          amber: '#F5A623',
          'amber-dark': '#C97F0F',
          yellow: '#FFD84D',
          'yellow-ink': '#3A2A0A',
          teal: '#0E7C93',
          cream: '#FFFCF4',
          beige: '#F5F1E8',
          cyan: '#E5F6F9',
          pink: '#FCE9F1',
          ink: '#1C231F',
          'ink-soft': '#3A453E',
          muted: '#5B6B62',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        display: ['"Baloo 2"', 'cursive', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.55)' },
          '70%': { transform: 'scale(1)', boxShadow: '0 0 0 14px rgba(37, 211, 102, 0)' },
          '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(37, 211, 102, 0)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fadeIn 0.35s ease-out both',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-down': 'slideDown 0.25s ease-out both',
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.5s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'ken-burns': 'kenBurns 8s ease-out forwards',
      },
    },
  },
  plugins: [],
}
