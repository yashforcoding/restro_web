/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#141310',
          light: '#1E1C18',
          elevated: '#24211C',
          border: '#322E27'
        },
        ember: {
          DEFAULT: '#D76B32',
          light: '#E68550',
          dark: '#B25220',
          glow: 'rgba(215, 107, 50, 0.22)'
        },
        cream: {
          DEFAULT: '#F3EBDD',
          muted: '#C8BFA8',
          dim: '#8F8776'
        },
        olive: {
          DEFAULT: '#6E7358',
          muted: '#4C503D',
          light: '#8F9574'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      letterSpacing: {
        editorial: '0.18em',
        widest: '0.26em'
      },
      backgroundImage: {
        'ember-radial':
          'radial-gradient(circle at 50% 0%, rgba(215, 107, 50, 0.16), transparent 65%)',
        'charcoal-vignette':
          'linear-gradient(180deg, rgba(20,19,16,0.88) 0%, rgba(20,19,16,0.35) 50%, rgba(20,19,16,0.96) 100%)'
      }
    }
  },
  plugins: []
};
