/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Vibrant violet brand scale
        violet: {
          50: '#f1eefc',
          100: '#e0d8f9',
          200: '#c3b3f2',
          300: '#a087e9',
          400: '#8160df',
          500: '#6b46d1',
          600: '#5a35bd',
          700: '#4b2a9c',
          800: '#3e2580',
          900: '#2f1d5e',
          950: '#1f123f',
        },
        canvas: '#ffffff',
        haze: '#f4f3f8',
        line: '#e8e6f0',
        slate: '#3a3650',
        muted: '#7d7894',
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 24px 60px -28px rgba(47, 29, 94, 0.45)',
        card: '0 16px 40px -22px rgba(47, 29, 94, 0.28)',
        violet: '0 16px 40px -16px rgba(107, 70, 209, 0.5)',
      },
      backgroundImage: {
        'violet-grad': 'linear-gradient(135deg, #5a35bd 0%, #4b2a9c 55%, #2f1d5e 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
