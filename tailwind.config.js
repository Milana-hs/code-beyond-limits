module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        'clash-display': ['Clash Display', 'sans-serif'],
        'archivo': ['Archivo', 'sans-serif'],
        'heading': ['Space Mono', 'monospace'],
        'body': ['Inter', 'sans-serif'],
        animation: {
        'scroll-slow': 'scroll 40s linear infinite',
        'scroll-medium': 'scroll 30s linear infinite',
        'scroll-fast': 'scroll 20s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      },
    },
  },
}