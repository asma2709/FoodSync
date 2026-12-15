/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FC8019',
          'orange-hover': '#E56E0C',
          'orange-soft': '#FFF3E8',
          charcoal: '#282C3F',
          'charcoal-dark': '#1C1F2B',
          muted: '#686B78',
          surface: '#F8F8F8',
          border: '#E9E9EB',
          green: '#1BA672',
          red: '#E23744',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
