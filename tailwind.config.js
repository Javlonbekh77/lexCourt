/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#080C14',
          surface: '#0E1422',
          card: '#121929',
          border: '#1E293D',
        },
        navy: {
          DEFAULT: '#0F172A',
          dark: '#080C14',
          light: '#1E293B',
          muted: '#334155',
        },
        ink: {
          DEFAULT: '#080C14',
          2: '#0E1422',
          card: '#121929',
          dark: '#05070C',
          light: '#1B2436',
          // 3D sud simulyatori uchun
          700: '#2a1d12',
          800: '#1d140c',
          900: '#120c07',
        },
        gold: {
          DEFAULT: '#F59E0B',
          hover: '#FBBF24',
          dark: '#B45309',
          light: '#FDE68A',
          // 3D sud simulyatori uchun
          300: '#ecd08f',
          400: '#d9b25f',
          500: '#c49a3a',
        },
        brass: {
          DEFAULT: '#C9A227',
          2: '#E3C766',
          light: '#F0DC8A',
          dark: '#9E7E1C',
        },
        oxblood: {
          DEFAULT: '#DC2626',
          light: '#EF4444',
          dark: '#991B1B',
        },
        sage: {
          DEFAULT: '#10B981',
          light: '#34D399',
          dark: '#059669',
        },
        muted: '#8A93A6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0, 0, 0, 0.3)',
        card: '0 10px 30px -4px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(245, 158, 11, 0.1)',
        glow: '0 0 35px -5px rgba(245, 158, 11, 0.25)',
        'glow-lg': '0 0 50px -5px rgba(245, 158, 11, 0.4)',
        parchment: '0 10px 30px -5px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(201, 162, 39, 0.3)',
      },
      borderRadius: {
        card: '18px',
        input: '10px',
      }
    },
  },
  plugins: [],
}
