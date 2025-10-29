/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f0ff',
          100: '#e8e4ff',
          200: '#cfc5ff',
          300: '#b5a6ff',
          400: '#8c73ff',
          500: '#6b46ff',
          600: '#5637cc',
          700: '#412899',
          800: '#2b1a66',
          900: '#160d33'
        }
      }
    }
  },
  plugins: []
}