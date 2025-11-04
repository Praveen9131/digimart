/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#FFD700',
          DEFAULT: '#FFA500',
          dark: '#B8860B',
          deep: '#8B6914',
        },
        premium: {
          white: '#FFFFFF',
          cream: '#FFF8E7',
          gold: '#FFD700',
          goldDark: '#B8860B',
        },
        darkBg: '#0F172A',
        lightText: '#F8FAFC',
        borderGray: '#64748B',
        // Keep neon colors for accents if needed
        neonCyan: '#00D9FF',
        neonPurple: '#8B5CF6',
        neonPink: '#FF006E',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #0F172A 0%, #1e293b 50%, #000000 100%)',
        'gradient-hero': 'linear-gradient(135deg, #1e3a8a 0%, #5b21b6 50%, #000000 100%)',
        'gradient-gold': 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #B8860B 100%)',
        'gradient-gold-dark': 'linear-gradient(135deg, #B8860B 0%, #8B6914 50%, #654321 100%)',
        'gradient-premium': 'linear-gradient(135deg, #FFF8E7 0%, #FFD700 20%, #FFA500 60%, #B8860B 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 3s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.8)' },
        },
        goldShimmer: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

