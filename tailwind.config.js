/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#05060a',
        panel: '#0b0e17',
        panel2: '#10131f',
        accent: '#6d5bff',
        accent2: '#22d3ee',
        accent3: '#f472b6',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        blob: 'blob 12s infinite ease-in-out',
        floaty: 'floaty 5s ease-in-out infinite',
        gradientX: 'gradientX 6s ease infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        marquee: 'marquee 22s linear infinite',
        spinSlow: 'spinSlow 12s linear infinite',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(109,91,255,0.55)',
        glow2: '0 0 40px -10px rgba(34,211,238,0.45)',
      },
      backgroundSize: {
        '300%': '300% 300%',
      },
    },
  },
  plugins: [],
}
