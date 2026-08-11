/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bluemont: {
          blue: '#3886E1',
          darkblue: '#021562',
          black: '#000116',
          bg: '#01000B',
          lightblue: '#5B8ECF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'aurora-1': 'aurora-1 25s ease-in-out infinite alternate',
        'aurora-2': 'aurora-2 30s ease-in-out infinite alternate',
        'aurora-3': 'aurora-3 35s ease-in-out infinite alternate',
        'aurora-4': 'aurora-4 40s ease-in-out infinite alternate',
      },
      keyframes: {
        'aurora-1': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(10vw, -10vh) scale(1.1)' },
          '66%': { transform: 'translate(-10vw, 15vh) scale(0.9)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        'aurora-2': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(-15vw, 10vh) scale(1.2)' },
          '66%': { transform: 'translate(10vw, -15vh) scale(0.8)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        'aurora-3': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(10vw, 15vh) scale(1.1)' },
          '66%': { transform: 'translate(-15vw, -10vh) scale(0.95)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        'aurora-4': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-10vw, 10vh) scale(1.5)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
      }
    },
  },
  plugins: [],
}
