/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1e1e1e',
        gold: '#c2a673',
        // Gold is too light for text on white, so text uses this darker shade (7:1).
        'gold-deep': '#6b5329',
        cream: '#f7f5f0',
        sand: '#e6dfd0',
        stone: { 650: '#443f39' },
      },
      fontSize: { base: ['1.0625rem', '1.55'] },
      fontFamily: {
        serif: ['"Newsreader Variable"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3 Variable"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: { calm: 'cubic-bezier(.22,.7,.2,1)' },
    },
  },
  plugins: [],
};
