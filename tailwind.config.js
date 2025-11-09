/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#FFF9F5',
          100: '#FFF5F0',
          200: '#FFE8DB',
          300: '#FFD8C2',
        },
        coral: {
          300: '#FF9E7A',
          400: '#FF834F',
          500: '#FF6B35',
          600: '#FF5722',
        },
        purple: {
          50: '#F5EEFE',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
        yellow: {
          50: '#FFFAE8',
          400: '#FBBF24',
        }
      },
      fontFamily: {
        'hand': ['Kalam', 'Comic Sans MS', 'cursive'],
      }
    },
  },
  plugins: [],
}
