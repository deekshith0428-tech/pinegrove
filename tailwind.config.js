/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          light: '#1b7c52',
          DEFAULT: '#0d5c3a',
          dark: '#073c25',
          soft: '#eaf5f0',
        },
        gold: {
          light: '#f1d56e',
          DEFAULT: '#d4af37',
          dark: '#a88620',
          soft: '#faf7e8',
        },
        premium: {
          dark: '#0a0f0d',
          card: 'rgba(255, 255, 255, 0.8)',
          glass: 'rgba(255, 255, 255, 0.7)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(13, 92, 58, 0.08)',
        'premium-hover': '0 20px 40px -15px rgba(13, 92, 58, 0.15)',
        'gold-glow': '0 10px 20px -5px rgba(212, 175, 55, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
