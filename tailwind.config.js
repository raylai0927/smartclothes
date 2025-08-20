// tailwind.config.js
module.exports = {
  darkMode: "class",  // or 'media'
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: { /* 自訂顏色、字體 */ } },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
  plugins: [require("daisyui")],
};
