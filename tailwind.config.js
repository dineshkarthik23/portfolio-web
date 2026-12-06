import tailwindcssAnimate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ivory: '#F7F5F0',
        sand: '#E9E5DC',
        paper: '#FCFBF8',
        graphite: '#242923',
        muted: '#777B75',
        sage: '#648477',
        clay: '#B78B65',
        hairline: '#DDD8CE',
        background: 'var(--bg-primary)',
        foreground: 'var(--text-primary)',
        'muted-foreground': 'var(--text-secondary)',
        border: 'var(--border-hairline)',
        panel: 'var(--bg-elevated)',
        accent: 'var(--accent-sage)',
        'accent-foreground': 'var(--bg-primary)',
        'accent-secondary': 'var(--accent-clay)',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(36, 41, 35, 0.04), 0 6px 20px rgba(36, 41, 35, 0.04)',
        card: '0 1px 3px rgba(36, 41, 35, 0.05), 0 12px 28px rgba(36, 41, 35, 0.06)',
        modal: '0 20px 50px rgba(36, 41, 35, 0.14)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [tailwindcssAnimate],
}
