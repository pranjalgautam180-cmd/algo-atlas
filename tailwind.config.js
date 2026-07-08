/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0d1117',
        panel: '#151b23',
        border: '#22282f',
        amber: {
          DEFAULT: '#e3a559',
          soft: '#f0c98a',
        },
        teal: {
          DEFAULT: '#4fb3a9',
          soft: '#7fd4ca',
        },
        muted: '#7b8794',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
