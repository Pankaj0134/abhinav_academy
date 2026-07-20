/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#041E42',
          light: '#0A2F5C',
          deep: '#020F22',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8CC6B',
          dim: '#A8862B',
        },
        paper: '#FAF9F6',
        ink: '#1A1A1A',
        slate: {
          soft: '#6B7280',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      boxShadow: {
        emblem: '0 0 0 1px rgba(212,175,55,0.35), 0 12px 40px -8px rgba(4,30,66,0.45)',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(160deg, #041E42 0%, #0A2F5C 55%, #041E42 100%)',
        'gold-hairline': 'linear-gradient(90deg, transparent, #D4AF37 50%, transparent)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
