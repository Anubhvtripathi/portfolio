/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cyber: {
          dark: '#05070c',
          card: '#0b0f19',
          border: 'rgba(0, 240, 255, 0.2)',
          cyan: '#00f0ff',
          purple: '#8b5cf6',
        }
      }
    },
  },
  plugins: [],
}
