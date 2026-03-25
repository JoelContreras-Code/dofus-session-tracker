/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dofus: {
          gold: '#f5a623',
          dark: '#1a1a2e',
          panel: '#16213e',
          accent: '#0f3460',
          green: '#4caf50',
          red: '#e53935'
        }
      }
    }
  },
  plugins: []
}
