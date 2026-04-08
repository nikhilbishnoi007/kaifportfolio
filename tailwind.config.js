/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      colors: {
        ink: {
          DEFAULT: '#0b0b10',
          subtle: 'rgba(11,11,16,0.72)',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(168, 85, 247, 0.22), 0 20px 50px rgba(168, 85, 247, 0.18)',
      },
    },
  },
  plugins: [],
}

