/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        carbon: '#0f0f0f',
        panel: '#171717',
        ink: '#f5f5f5',
        muted: '#b5b5b5',
        gold: '#ffd700'
      }
    }
  },
  plugins: []
}
