// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // İŞTE SENİN UNUTTUĞUN VE HAYAT KURTARAN SATIR:
  darkMode: 'class', 
  theme: {
    extend: {},
  },
  plugins: [],
}