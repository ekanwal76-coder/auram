import type { Config } from 'tailwindcss'
const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { gold: { 300: '#F3D98B', 500: '#D4AF37', 700: '#A8841F' } },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['"Playfair Display"', 'Georgia', 'serif'] },
      boxShadow: { gold: '0 10px 40px -10px rgba(212,175,55,.35)' },
      keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } } },
      animation: { float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [],
}
export default config
