/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./themes/maple/layout/**/*.ejs', './source/**/*.{md,html}'],
  theme: {
    extend: {
      colors: {
        main: '#de7441',
      },
      zIndex: { 1024: '1024' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
