/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'content' tells Tailwind WHERE to look for class names.
  // It scans these files and only generates CSS for classes you actually use
  // (this is "purging" — it keeps the final CSS tiny = a performance win).
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/features/**/*.{js,ts,jsx,tsx}',
    './src/shared/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Our brand design tokens — leboncoin's orange + supporting colors.
      // Using the theme means we write `bg-brand` instead of hardcoding hex everywhere.
      colors: {
        brand: {
          DEFAULT: '#ec5a13', // leboncoin orange — primary accent
          dark: '#d94f0c',    // hover/pressed state
        },
      },
    },
  },
  plugins: [],
}