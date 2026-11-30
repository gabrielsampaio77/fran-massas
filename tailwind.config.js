/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        butter: '#F6D77A',
        'butter-soft': '#FFE8A8',
        caramel: '#C58B45',
        'caramel-dark': '#98632F',
        cream: '#FFF8EC',
        cocoa: '#4A3424',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(74, 52, 36, 0.18)',
        lift: '0 22px 45px -18px rgba(74, 52, 36, 0.28)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
