/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        border: '#1e293b',
        input: '#1e293b',
        ring: '#0ea5e9',
        background: '#0a0f1c',
        foreground: '#f8fafc',
        primary: {
          DEFAULT: '#0ea5e9',
          foreground: '#f8fafc',
        },
        secondary: {
          DEFAULT: '#1e293b',
          foreground: '#f8fafc',
        },
        muted: {
          DEFAULT: '#1e293b',
          foreground: '#94a3b8',
        },
        accent: {
          DEFAULT: '#0369a1',
          foreground: '#f8fafc',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#f8fafc',
        },
        card: {
          DEFAULT: '#0f172a',
          foreground: '#f8fafc',
        },
      },
      borderRadius: {
        xl: '24px',
        '2xl': '32px',
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
