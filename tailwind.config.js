/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'senior-primary': '#4A90E2',
        'senior-secondary': '#50C878',
        'senior-background': '#F5F5F5',
        'senior-text': '#333333'
      },
      fontSize: {
        'senior-large': '1.25rem',
        'senior-xlarge': '1.5rem'
      }
    },
  },
  plugins: [],
}