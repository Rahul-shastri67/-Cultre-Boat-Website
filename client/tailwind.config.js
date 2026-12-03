/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1E3553',
        midnight: '#10263E',
        coral: '#F26B7A',
        'coral-soft': '#FF8A97', // coral for small TEXT on navy (5.5:1)
        'coral-deep': '#C23A4B', // coral for TEXT on light backgrounds (4.7:1 on ivory)
        ivory: '#F8F4EF',
        slate2: '#78899B',
        muted: '#566A7E', // secondary text on light backgrounds (5.2:1 on ivory)
      },
      fontFamily: {
        display: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      borderRadius: { card: '14px' },
      screens: { xs: '425px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        drift: { '0%,100%': { transform: 'translateX(0)' }, '50%': { transform: 'translateX(-24px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: { marquee: 'marquee 70s linear infinite', drift: 'drift 9s ease-in-out infinite', shimmer: 'shimmer 1.6s linear infinite' },
    },
  },
  plugins: [],
};
