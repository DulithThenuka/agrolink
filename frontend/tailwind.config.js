/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F7F5F0',
        parchment: '#EFECE4',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#181A17',
          muted: '#575B54',
          subtle: '#7D8279',
        },
        botanical: {
          DEFAULT: '#14291E',
          50: '#F0F5F2',
          100: '#DAE8DF',
          200: '#B5D1C0',
          300: '#84B398',
          400: '#538E6E',
          500: '#2E6B4C',
          600: '#1E4D36',
          700: '#173C2A',
          800: '#14291E',
          900: '#0D1C14',
        },
        terracotta: {
          DEFAULT: '#B85D2B',
          50: '#FDF4EF',
          100: '#F9E4D8',
          200: '#F0C4AC',
          500: '#C96A36',
          600: '#B85D2B',
          700: '#964920',
        },
        ochre: {
          DEFAULT: '#B68428',
          50: '#FCF8EE',
          100: '#F6EBD0',
          500: '#C89B3C',
          600: '#B68428',
          700: '#8E641B',
        },
        brand: {
          50: '#F0F5F2',
          100: '#DAE8DF',
          200: '#B5D1C0',
          300: '#84B398',
          400: '#538E6E',
          500: '#2E6B4C',
          600: '#1E4D36',
          700: '#173C2A',
          800: '#14291E',
          900: '#0D1C14',
          950: '#08120C',
        },
      },
      borderColor: {
        hairline: 'rgba(20, 41, 30, 0.12)',
        'hairline-strong': 'rgba(20, 41, 30, 0.22)',
      },
      boxShadow: {
        hairline: '0 1px 0 0 rgba(20, 41, 30, 0.06)',
        glass: '0 12px 32px -8px rgba(20, 41, 30, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.75)',
        'glass-dark': '0 16px 40px -12px rgba(13, 28, 20, 0.45), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)',
        editorial: '0 1px 2px rgba(20, 41, 30, 0.04), 0 8px 24px -12px rgba(20, 41, 30, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 48s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
