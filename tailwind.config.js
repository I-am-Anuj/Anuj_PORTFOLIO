/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#07070a',
          950: '#050507',
          900: '#0a0a0f',
          800: '#101018',
          700: '#16161f',
          600: '#1d1d28',
        },
        slate: {
          border: '#22222e',
          borderStrong: '#33333f',
          panel: '#0e0e15',
        },
        ink: {
          DEFAULT: '#f2f1ed',
          dim: '#a3a3ad',
          faint: '#63636f',
        },
        amber: {
          DEFAULT: '#f5a524',
          soft: '#f7b94f',
          dim: 'rgba(245,165,36,0.14)',
        },
        cyan: {
          DEFAULT: '#33e6d8',
          soft: '#7ff2e8',
          dim: 'rgba(51,230,216,0.14)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-schematic':
          'linear-gradient(rgba(245,165,36,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,165,36,0.05) 1px, transparent 1px)',
        'radial-fade':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,165,36,0.10), transparent 70%)',
      },
      backgroundSize: {
        schematic: '44px 44px',
      },
      boxShadow: {
        'glow-amber': '0 0 0 1px rgba(245,165,36,0.25), 0 0 40px -8px rgba(245,165,36,0.45)',
        'glow-cyan': '0 0 0 1px rgba(51,230,216,0.25), 0 0 40px -8px rgba(51,230,216,0.45)',
        panel: '0 1px 0 rgba(255,255,255,0.03) inset, 0 30px 60px -30px rgba(0,0,0,0.8)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        rise: 'rise 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
