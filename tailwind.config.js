/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F0EFF4',      /* Fantôme (used for main text) */
        background: '#0A0A14',   /* Vide (used for page background) */
        accent: '#7B61FF',       /* Violet Neon */
        secondary: '#18181B',    /* Graphite (used for cards/secondary backgrounds) */
      },
      fontFamily: {
        sans: ['"Sora"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
