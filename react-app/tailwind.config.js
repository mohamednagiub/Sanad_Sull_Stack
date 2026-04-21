/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#03b5f6',
        secondary: '#F57E57',
        light: '#EEF9FF',
        dark: '#091E3E',
        'primary-blue': '#14A2E2',
        'dark-blue': '#0D2C48',
        'accent-orange': '#ef5e32',
        'light-gray': '#F3F6F9',
        'dark-text': 'rgb(73, 71, 71)',
        offer: 'rgba(6, 163, 218, .85)',
      },
      fontFamily: {
        sans: ['Jost', 'Open Sans', 'sans-serif'],
      },
      backgroundImage: {
        'hero-header': "url('/img/istockphoto-1576149201-612x612.jpg')",
        'appointment': "url('/img/WhatsApp Image 2025-12-09 at 20.31.11_c4be213c.jpg')",
        'offer-bg': "url('/img/WhatsApp Image 2025-12-03 at 02.02.15_275d30ce.jpg')",
        'testimonial-bg': "url('/img/carousel-2.jpg')",
      }
    },
  },
  plugins: [],
}
