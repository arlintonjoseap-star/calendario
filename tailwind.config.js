export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { gold: { DEFAULT: '#e8b84b', soft: '#f6dc9c' }, pine: { 900: '#0a1f19', 800: '#0f2a22', 700: '#17392f' } },
      fontFamily: { display: ['Fraunces', 'Georgia', 'serif'], sans: ['Nunito', 'system-ui', 'sans-serif'] }
    }
  },
  plugins: []
}
