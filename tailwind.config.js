/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand:  { 50: '#FAF7F2', 100: '#F3EDE2', 200: '#E8D9C4', 300: '#D9C4A8', 400: '#C8A98A', 500: '#B8926E' },
        sage:  { 50: '#F2F5F0', 100: '#E3EAE0', 200: '#C6D5C1', 300: '#A8BFA2', 400: '#8CA986', 500: '#6E926A', 600: '#4E6E4A' },
        bark:  { 100: '#D6C4B0', 200: '#B8A090', 300: '#9A7E6E', 400: '#7C5C4C', 500: '#5E3A2A', 600: '#3D2010' },
        stone: { 100: '#E8E4E0', 200: '#D0CAC4', 300: '#B8B0A8', 400: '#9E958C', 500: '#847A70' },
        cream: '#FAF8F4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif JP"', 'Georgia', 'serif'],
        sans:  ['"Noto Sans JP"', '"Lato"', 'sans-serif'],
      },
      keyframes: {
        breathe:   { '0%,100%': { transform: 'scale(1)',    opacity: '0.7' }, '50%': { transform: 'scale(1.04)', opacity: '1'   } },
        driftLeft: { '0%': { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: '0.6' }, '50%': { transform: 'translateX(-18px) translateY(-24px) rotate(-8deg)', opacity: '0.9' }, '100%': { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: '0.6' } },
        driftRight:{ '0%': { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: '0.5' }, '50%': { transform: 'translateX(14px) translateY(-20px) rotate(6deg)', opacity: '0.85' }, '100%': { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: '0.5' } },
        floatUp:   { '0%,100%': { transform: 'translateY(0)'    }, '50%': { transform: 'translateY(-10px)' } },
        ripple:    { '0%': { transform: 'scale(0.8)', opacity: '0.6' }, '100%': { transform: 'scale(2.2)', opacity: '0' } },
        fadeSlide: { from: { opacity: '0', transform: 'translateY(22px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer:   { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        softPulse: { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '0.75' } },
      },
      animation: {
        breathe:     'breathe 6s ease-in-out infinite',
        breatheSlow: 'breathe 9s ease-in-out infinite',
        driftLeft:   'driftLeft 7s ease-in-out infinite',
        driftRight:  'driftRight 8.5s ease-in-out 1s infinite',
        driftLeft2:  'driftLeft 11s ease-in-out 2s infinite',
        floatUp:     'floatUp 5s ease-in-out infinite',
        floatUpSlow: 'floatUp 7s ease-in-out 1.5s infinite',
        ripple:      'ripple 3s ease-out infinite',
        ripple2:     'ripple 3s ease-out 1.5s infinite',
        fadeSlide:   'fadeSlide 0.8s cubic-bezier(0.4,0,0.2,1) both',
        softPulse:   'softPulse 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
