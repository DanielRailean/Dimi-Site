/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts,md}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1f2023',
          50: '#f5f5f4',
          100: '#e7e6e4',
          400: '#6b6f76',
          700: '#2b2e33',
          900: '#1a1a1d'
        },
        brass: {
          DEFAULT: '#8a8a86',
          100: '#f0efec',
          300: '#b5b3ad',
          600: '#6b6b67'
        },
        paper: '#f7f4ef'
      },
      fontFamily: {
        serif: ['Fraunces', 'ui-serif', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'sans-serif']
      },
      letterSpacing: {
        widest2: '0.25em'
      }
    },
  },
  darkMode: "class",
  plugins: [require('@tailwindcss/typography')]
}
