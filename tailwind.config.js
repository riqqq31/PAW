/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F2',
        ink: '#2E2A26',
        brand: {
          50: '#FDF1EC',
          100: '#FADFD4',
          200: '#F3BEAA',
          300: '#EB9A7D',
          400: '#E1795A',
          500: '#D25F3E',
          600: '#B44A2C',
          700: '#8F3921',
          800: '#6B2A18',
          900: '#4B1D10',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
