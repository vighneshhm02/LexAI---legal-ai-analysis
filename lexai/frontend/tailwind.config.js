/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5',
        safe: '#10b981',
        danger: '#ef4444'
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.25)'
      }
    }
  },
  plugins: []
};
