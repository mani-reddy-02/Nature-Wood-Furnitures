/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#FAF9F6',      // Warm White / Cream
          creamDark: '#F4F0EA',  // Deep Cream / Ivory
          beige: '#EFEAE2',      // Warm Beige
          walnut: '#2E1E0F',     // Dark Walnut
          walnutDark: '#190E05', // Deep Shadow Walnut
          gold: '#C5A880',       // Soft Gold
          goldBright: '#D4AF37', // Bright Gold
          forest: '#1E322A',     // Forest Green
          charcoal: '#1C1C1C',   // Charcoal Black
          wood: '#4A3525',       // Wood Brown
          woodHover: '#382618',  // Wood Hover
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['Outfit', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft-luxury': '0 20px 50px -15px rgba(25, 14, 5, 0.08)',
        'soft-hover': '0 30px 60px -10px rgba(25, 14, 5, 0.15)',
        'gold-glow': '0 0 20px rgba(197, 168, 128, 0.25)',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)', // Smooth easeOutExpo
      }
    },
  },
  plugins: [],
}
