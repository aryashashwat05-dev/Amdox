/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}', './public/**/*.html'],
  theme: {
    extend: {
      colors: {
        foreground: '#111111',
        background: '#FFFFFF',
        primary: '#111111',
        'primary-foreground': '#FFFFFF',
        secondary: '#FFFFFF',
        'secondary-foreground': '#111111',
      },
    },
  },
  plugins: [],
};