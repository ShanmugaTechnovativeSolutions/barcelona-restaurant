/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'ample': ['AmpleSoft Pro', 'sans-serif'],
      },
      colors: {
        // Primary theme colors
        'primary': '#ee3533',     // Main red color
        'primary-dark': '#cc2a28', // Darker red for hover states
        'primary-light': '#f15a58', // Lighter red for accents
        'dark': '#121212',        // Dark background color
        'dark-light': '#1a1a1a',  // Slightly lighter dark for cards/sections
        'dark-lighter': '#222222', // Even lighter dark for borders/hover
        
        // Keep existing colors for backward compatibility
        'light-blue': '#38bdf8',
        'light-blue-dark': '#0ea5e9',
        'light-blue-light': '#7dd3fc',
      },
      backgroundImage: {
        // Update gradients with new theme colors
        'gradient-primary': 'linear-gradient(135deg, #ee3533 0%, #121212 50%, #121212 100%)',
        'gradient-primary-reverse': 'linear-gradient(135deg, #121212 0%, #121212 50%, #ee3533 100%)',
        'gradient-radial-primary': 'radial-gradient(circle at center, #ee3533 0%, #121212 100%)',
        'gradient-border-primary': 'linear-gradient(90deg, transparent, #ee3533, transparent)',
        
        // Keep old gradients if needed
        'gradient-black-blue': 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #0ea5e9 100%)',
        'gradient-blue-black': 'linear-gradient(135deg, #0ea5e9 0%, #000000 50%, #000000 100%)',
        'gradient-radial': 'radial-gradient(circle at center, #0ea5e9 0%, #000000 100%)',
        'gradient-border': 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'glow-primary': 'glow-primary 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 10px rgba(56, 189, 248, 0.5)' },
          '100%': { textShadow: '0 0 30px rgba(56, 189, 248, 0.8)' },
        },
        'glow-primary': {
          '0%': { textShadow: '0 0 10px rgba(238, 53, 51, 0.5)' },
          '100%': { textShadow: '0 0 30px rgba(238, 53, 51, 0.8)' },
        },
      },
      boxShadow: {
        'primary-glow': '0 0 20px rgba(238, 53, 51, 0.3)',
        'primary-glow-hover': '0 0 30px rgba(238, 53, 51, 0.6)',
      },
    },
  },
  plugins: [],
}