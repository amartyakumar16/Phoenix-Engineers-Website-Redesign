/** Design tokens sourced from the Claude Design prototype
 *  (Phoenix Homepage.dc.html / Phoenix Inner Pages.dc.html) — see PRD §4. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        graphite: '#17150F', // dark backgrounds, primary text
        ember: '#E8442A', // brand accent — CTAs, links, active states
        cream: '#F4F1EA', // page / light section background
        tan: '#E2DCCE', // card surfaces, dividers
        warmgrey: '#6E675A', // secondary / muted text
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.015em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        flame: {
          '0%, 100%': { transform: 'scale(1) rotate(-1.5deg)' },
          '50%': { transform: 'scale(1.06) rotate(1.5deg)' },
        },
        'pulse-dot': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(232,68,42,.5)' },
          '70%': { boxShadow: '0 0 0 12px rgba(232,68,42,0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
          '50%': { opacity: 0.9, transform: 'scale(1.06)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(14px) scale(.98)' },
          '100%': { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        flame: 'flame 2.8s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2.4s ease-out infinite',
        'spin-slow': 'spin 90s linear infinite',
        float: 'float 4.5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3.5s ease-in-out infinite',
        kenburns: 'kenburns 6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
