/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        accent: {
          500: '#14b8a6',
          600: '#0d9488',
        },
        purple: {
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        surface: '#ffffff',
        bg: '#f8fafc',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '3rem',
        'md': '2rem',
        'sm': '1rem',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(148, 163, 184, 0.1)',
      },
    },
  },
  plugins: [],
}