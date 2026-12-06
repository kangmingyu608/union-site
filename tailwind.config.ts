import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F294A',
          950: '#0A1B33',
          900: '#0F294A',
          800: '#143560',
          700: '#1B4579',
          600: '#235396',
          500: '#2B62B0',
          300: '#8FB0DC',
          100: '#E3ECF7',
          50: '#F3F6FB',
        },
        cream: '#F8EEE2',
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'Noto Sans KR',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 2px 10px rgba(15, 41, 74, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
