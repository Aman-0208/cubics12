/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05060A',
          900: '#0A0B12',
          850: '#0F1119',
          800: '#151824',
          700: '#1E2230',
          600: '#2A2F42',
        },
        brand: {
          50: '#F6F4FF',
          100: '#EDE9FF',
          200: '#D7CDF4',
          300: '#B8A8E6',
          400: '#8069C9',
          500: '#4F2DA8',
          600: '#452692',
          700: '#3A207C',
          800: '#301A67',
          900: '#25134D',
          950: '#150B2D',
        },
        teal: {
          300: '#8AFFF4',
          400: '#38EBDD',
          500: '#12D6C4',
          600: '#08A99B',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #8069C9 0%, #4F2DA8 55%, #25134D 100%)',
        'brand-gradient-light': 'linear-gradient(135deg, #A48CE8 0%, #8069C9 55%, #6A52C0 100%)',
        'brand-radial': 'radial-gradient(ellipse at top, rgba(79,45,168,0.28), transparent 65%)',
        'teal-radial': 'radial-gradient(ellipse at center, rgba(18,214,196,0.14), transparent 70%)',
        'grid-dark':
          'linear-gradient(rgba(79,45,168,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(79,45,168,0.08) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(79,45,168,0.65)',
        'glow-teal': '0 0 50px -12px rgba(18,214,196,0.45)',
        card: '0 20px 60px -20px rgba(10,11,18,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        scan: {
          '0%, 100%': { top: '8%' },
          '50%': { top: '88%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'flip-in': {
          '0%': { opacity: '0', transform: 'rotateY(80deg) scale(0.94)' },
          '100%': { opacity: '1', transform: 'rotateY(0deg) scale(1)' },
        },
        'flip-out': {
          '0%': { opacity: '1', transform: 'rotateY(0deg) scale(1)' },
          '100%': { opacity: '0', transform: 'rotateY(-80deg) scale(0.94)' },
        },
        'spin-360': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
        'phone-tilt': {
          '0%, 100%': { transform: 'rotateY(-12deg) rotateX(4deg) translateY(0px)' },
          '50%': { transform: 'rotateY(12deg) rotateX(-3deg) translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        scan: 'scan 3.2s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'flip-in': 'flip-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'flip-out': 'flip-out 0.45s cubic-bezier(0.64, 0, 0.78, 0) both',
        'spin-360': 'spin-360 1.15s cubic-bezier(0.45, 0.05, 0.3, 1) both',
        'phone-tilt': 'phone-tilt 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
