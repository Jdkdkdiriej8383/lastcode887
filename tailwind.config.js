/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0e0e0e',
        panel: {
          1: '#101010',
          2: '#131313',
          3: '#161616',
        },
        footer: '#191919',
        hairline: '#202020',
        text: {
          DEFAULT: '#ffffff',
          secondary: '#878787',
          muted: '#565656',
        },
        accent: {
          green: '#85ed75',
          yellow: '#e3ff50',
        },
        black: '#000000',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        none: '0',
      },
      transitionTimingFunction: {
        engineer: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '150': '150ms',
      },
    },
  },
  plugins: [],
}
