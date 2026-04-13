/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { mono: ['JetBrains Mono', 'Fira Code', 'monospace'] },
      colors: {
        surface: { DEFAULT: '#0f1117', 50: '#1a1d27', 100: '#242736', 200: '#2e3245' },
        accent: { DEFAULT: '#00d4ff', dark: '#0099cc' },
        warn: '#ff6b35',
        success: '#00e676',
      },
    },
  },
  plugins: [],
}
