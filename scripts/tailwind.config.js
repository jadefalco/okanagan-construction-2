// Used by .githooks/pre-commit to build css/tailwind.css
module.exports = {
  content: ['./*.html', './projects/**/*.html', './services/**/*.html'],
  theme: {
    extend: {
      colors: {
        forest: '#1C2B24',
        gold: '#C4B59D',
        cream: '#F5F3EF',
        charcoal: '#2C2C2C',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
      },
    },
  },
};
