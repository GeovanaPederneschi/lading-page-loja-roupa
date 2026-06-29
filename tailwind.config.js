/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        areia: '#F5EFE6',
        terracota: '#C17A5A',
        'terracota-light': '#D4957A',
        'terracota-dark': '#A86448',
        'areia-dark': '#E8DDD0',
        cream: '#FAF7F2',
        preto: '#1A1A1A',
      },
      fontFamily: {
        playfair: ["'Playfair Display'", 'Georgia', 'serif'],
        inter: ["'Inter'", 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
