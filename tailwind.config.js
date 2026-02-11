/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        fg: "var(--fg)",
        card: "var(--card)",
        border: "var(--border)",
        primary: "var(--primary)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};
