/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.astro'],
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#38bdf8',
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
        },
      },
    },
  },
};
