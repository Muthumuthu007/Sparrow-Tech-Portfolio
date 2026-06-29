/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#090d16',
        secondary: '#151c2c',
        darkLight: '#1f293d',
        accentViolet: '#8b5cf6',
        accentCyan: '#06b6d4',
        accentEmerald: '#10b981',
        brandText: '#f8fafc'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    }
  },
  plugins: []
}