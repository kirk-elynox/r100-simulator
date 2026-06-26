import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand tokens — mirror design-tokens.css
        ink: '#0A0A0F',
        paper: '#F6F4F0',
        'electric-violet': '#8A00FF',
        'electric-violet-dark': '#B65BFF',
        'digital-phlox': '#DD00FF',
        'heading-blue': '#4F81BD',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Century Gothic"', 'Avenir', '"Gill Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
