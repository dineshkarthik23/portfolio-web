import tailwindcssAnimate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        'muted-foreground': 'hsl(var(--muted-foreground) / <alpha-value>)',
        border: 'hsl(var(--border) / <alpha-value>)',
        panel: 'hsl(var(--panel) / <alpha-value>)',
        accent: 'hsl(var(--accent) / <alpha-value>)',
        'accent-foreground': 'hsl(var(--accent-foreground) / <alpha-value>)',
        'neon-cyan': 'hsl(var(--neon-cyan) / <alpha-value>)',
        'neon-pink': 'hsl(var(--neon-pink) / <alpha-value>)',
        'neon-lime': 'hsl(var(--neon-lime) / <alpha-value>)',
        // New spec colors
        'accent-blue':   'hsl(var(--accent-blue) / <alpha-value>)',
        'accent-purple': 'hsl(var(--accent-purple) / <alpha-value>)',
        'accent-cyan':   'hsl(var(--accent-cyan) / <alpha-value>)',
      },
      boxShadow: {
        soft:   '0 18px 50px rgba(15, 23, 42, 0.08)',
        neon:   '0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 60px rgba(34, 211, 238, 0.18)',
        'glow-sm': '0 0 10px rgba(0, 240, 255, 0.3)',
        'glow-md': '0 0 20px rgba(0, 240, 255, 0.35)',
        'glow-lg': '0 0 40px rgba(0, 240, 255, 0.25)',
        'glow-purple-sm': '0 0 10px rgba(139, 92, 246, 0.4)',
        'glow-purple-md': '0 0 24px rgba(139, 92, 246, 0.35)',
        'card-hover': '0 24px 64px rgba(0, 0, 0, 0.15)',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, hsl(var(--accent-blue) / 0.15), hsl(var(--accent-purple) / 0.15))',
      },
      animation: {
        float:      'float-y 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        scan:       'scan-line 4s linear infinite',
        shimmer:    'shimmer 1.4s ease-in-out infinite',
      },
      keyframes: {
        'float-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 4px rgba(0,240,255,0.4)' },
          '50%':      { boxShadow: '0 0 18px rgba(0,240,255,0.8), 0 0 40px rgba(0,240,255,0.3)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'scan-line': {
          '0%':   { transform: 'translateY(-100%)', opacity: '0' },
          '10%':  { opacity: '0.5' },
          '90%':  { opacity: '0.5' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [tailwindcssAnimate],
}
