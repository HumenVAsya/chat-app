/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#6EE7B7",
          light: "#A7F3D0",
          dark: "#34D399",
          muted: "#065F46",
        },
        surface: {
          DEFAULT: "#141416",
          light: "#232328",
          dark: "#0A0A0C",
          card: "#1C1C20",
        },
        foreground: "#F4F4F5",
        "muted-foreground": "#94949A",
        "subtle-foreground": "#525258",
      },
    },
  },
  plugins: [],
};
