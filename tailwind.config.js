module.exports = {
  content: ['./pages/**/*.js', './components/**/*.js'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        line: 'var(--line)'
      }
    }
  },
  plugins: []
}
