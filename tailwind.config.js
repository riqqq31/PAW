/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#E9E4DA',
        card: '#FCFAF4',
        strip: '#F4F0E6',
        ink: '#1D1B17',
        muted: '#6B6459',
        rule: '#BDB5A4',
        stamp: '#A3311F',
        forest: '#2E5B45',
      },
      fontFamily: {
        sans: ['"Public Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Bitter', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
