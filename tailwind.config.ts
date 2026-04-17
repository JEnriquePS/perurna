import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Semantic palette from spec §7.2
        surface: {
          base: '#0A0A0A',
          card: '#141414',
          border: '#2A2A2A',
        },
        text: {
          primary: '#FAFAFA',
          secondary: '#9CA3AF',
        },
        brand: {
          red: '#C8102E',
        },
        market: {
          up: '#22C55E',
          down: '#EF4444',
          neutral: '#EAB308',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        flashUp: {
          '0%': { backgroundColor: 'rgba(34, 197, 94, 0.2)' },
          '100%': { backgroundColor: 'transparent' },
        },
        flashDown: {
          '0%': { backgroundColor: 'rgba(239, 68, 68, 0.2)' },
          '100%': { backgroundColor: 'transparent' },
        },
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
        'live-pulse': 'pulse 2s ease-in-out infinite',
        'flash-up': 'flashUp 300ms ease-out',
        'flash-down': 'flashDown 300ms ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
