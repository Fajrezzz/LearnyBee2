import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F0',
        'cream-deep': '#FDF3E3',
        purple: { DEFAULT: '#8B5CC7', dark: '#7345B0', deep: '#38235D', soft: '#A87FDB' },
        honey: { DEFAULT: '#FFD75E', deep: '#F5C22F' },
        lavender: { DEFAULT: '#F0E5FF', deep: '#E2CEFF' },
        ink: '#51465F',
        line: '#EBDFF6',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 32px -18px rgba(56,35,93,0.28)',
        card: '0 18px 48px -28px rgba(56,35,93,0.35)',
        lift: '0 24px 64px -32px rgba(56,35,93,0.42)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      maxWidth: { '8xl': '1440px', '9xl': '1680px' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pop: { '0%': { transform: 'scale(.96)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeUp: 'fadeUp .5s ease-out both',
        pop: 'pop .25s ease-out both',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
