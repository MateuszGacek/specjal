import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2b211c',
        clay: '#b8432f',
        coral: '#d9674d',
        ember: '#8f2f22',
        honey: '#c9832b',
        sage: '#69745a',
        cream: '#fff8ee',
        linen: '#f4e7d2',
        espresso: '#211714',
        cocoa: '#2f211c',
        night: '#181210',
      },
      fontFamily: {
        sans: ['Roboto', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Spectral', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
