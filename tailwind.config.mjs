/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'main-green': '#3A5430',
        'light-green': '#627A33',
        'main-yellow': '#FAC86B',
        'light-yellow': '#FDF6E7',
        'rust': '#9E3C0F',
        'dark': '#222D3E',
      },
      fontFamily: {
        'serif': ['Boston Angel', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}