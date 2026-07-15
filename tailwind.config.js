/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Near-black page canvas
        ink: {
          DEFAULT: '#0b0b0c',
          deep: '#0d0a0a',
        },
        // Very dark maroon panels
        maroon: {
          DEFAULT: '#1a0808',
          light: '#200a0a',
        },
        // Oxblood accent. `oxblood` is for borders/graphics only (3.4:1 on ink).
        // Use `oxblood.text` for any red *text* — it clears 5:1 on ink.
        oxblood: {
          DEFAULT: '#c8202c',
          text: '#e8434f',
          deep: '#8f1720',
        },
        cream: '#f2e9dc',
        muted: '#a8a29e',
        hairline: '#2a2320',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'Haettenschweiler', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      keyframes: {
        'dot-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.8)' },
        },
      },
      animation: {
        'dot-pulse': 'dot-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
