/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        brand: {
          purple: "#5025D1",
          "purple-hover": "#431EAF",
          "purple-light": "#EEEAFB",
          green: "#10B981",
          "green-dark": "#065F46",
          "green-light": "#D1FAE5",
        },
        neutral: {
          title: "#020617",
          body: "#1E293B",
          muted: "#64748B",
        },
        wyze: {
          "bg-light": "#F4F6F9",
          "panel-bg": "#EEF2F6",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "2xs": "0 1px 2px 0 rgba(2, 6, 23, 0.04)",
        xs: "0 1px 3px 0 rgba(2, 6, 23, 0.07), 0 1px 2px -1px rgba(2, 6, 23, 0.06)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
