/** @type {import('tailwindcss').Config} */
export default {
  // Dark mode "dark" class se control hoga (html tag par)
  darkMode: 'class',

  // Tailwind in files mein classes scan karega
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Brand palette
        brand: {
          50: '#eef5ff',
          100: '#d9e8ff',
          200: '#bcd4fe',
          300: '#8eb6fd',
          400: '#598df9',
          500: '#3366f5',
          600: '#1d46ea',
          700: '#1834d7',
          800: '#1a2cae',
          900: '#1b2b89',
          950: '#141c53',
        },
        // Neutral palette
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        // Status colors
        success: { light: '#d1fae5', DEFAULT: '#10b981', dark: '#065f46' },
        warning: { light: '#fef3c7', DEFAULT: '#f59e0b', dark: '#92400e' },
        danger: { light: '#fee2e2', DEFAULT: '#ef4444', dark: '#991b1b' },
        info: { light: '#dbeafe', DEFAULT: '#3b82f6', dark: '#1e40af' },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 4px 24px -4px rgb(0 0 0 / 0.08)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.06), 0 8px 32px -4px rgb(0 0 0 / 0.12)',
        sidebar: '4px 0 24px -4px rgb(0 0 0 / 0.1)',
        modal: '0 20px 60px -12px rgb(0 0 0 / 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn: {
          from: { transform: 'translateX(-16px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(12px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          from: { transform: 'scale(0.96)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};