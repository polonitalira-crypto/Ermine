/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        geist: ['Geist', 'sans-serif'],
      },
      // 98 isn't part of Tailwind's default opacity scale, so register it
      // here to support the `bg-black/98` mobile-menu overlay.
      opacity: {
        98: '0.98',
      },
    },
  },
  plugins: [],
};
