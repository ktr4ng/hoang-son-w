/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chocolate: {
          DEFAULT: '#4A2E1F',
          dark: '#351F14',
          darker: '#22130B',
          light: '#5D3B28',
          subtle: '#6A4430',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          soft: '#F3EFE7',
          light: '#FCFAF6',
          card: '#FBF9F5',
        },
        beige: {
          DEFAULT: '#D8C6AD',
          light: '#E6DBCB',
          dark: '#C3AF94',
        },
        olive: {
          DEFAULT: '#68714C',
          light: '#7A845A',
          dark: '#545C3E',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        serif: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
    },
  },
  plugins: [],
}
