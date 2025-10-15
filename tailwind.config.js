/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game-bg': '#667eea',
        'game-bg-end': '#764ba2',
        'tile-empty': 'rgba(238, 228, 218, 0.35)',
        'tile-2': '#eee4da',
        'tile-4': '#ede0c8',
        'tile-8': '#f2b179',
        'tile-16': '#f59563',
        'tile-32': '#f67c5f',
        'tile-64': '#f65e3b',
        'tile-128': '#edcf72',
        'tile-256': '#edcc61',
        'tile-512': '#edc850',
        'tile-1024': '#edc53f',
        'tile-2048': '#edc22e',
        'tile-super': '#3c3a32',
        'text-primary': '#776e65',
        'text-light': '#f9f6f2',
        'button-bg': '#8f7a66',
        'button-hover': '#9f8a76',
        'board-bg': '#bbada0',
        'info-bg': '#f9f6f2',
      },
      animation: {
        'appear': 'appear 0.2s ease-in-out',
        'pop': 'pop 0.2s ease-in-out',
      },
      keyframes: {
        appear: {
          '0%': { opacity: '0', transform: 'scale(0)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
