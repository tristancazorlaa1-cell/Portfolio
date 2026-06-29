import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core monochrome palette
        ink: {
          DEFAULT: '#0a0a0b',
          soft: '#101012',
          card: '#141416',
          line: '#26262b',
        },
        // Yellow / orange accent
        accent: {
          DEFAULT: '#FFB200',
          soft: '#FFC53D',
          deep: '#FF7A00',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(255, 178, 0, 0.45)',
        card: '0 30px 80px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #FFC53D 0%, #FF7A00 100%)',
        'radial-fade':
          'radial-gradient(ellipse at top, rgba(255,178,0,0.10), transparent 60%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'float-slow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
