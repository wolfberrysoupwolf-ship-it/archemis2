/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "opacity-0",
    "opacity-100",
    "transition-opacity",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
