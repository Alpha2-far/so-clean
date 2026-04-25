/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        "bg-secondary": "var(--color-bg-secondary)",
        accent: "var(--color-accent)",
        highlight: "var(--color-highlight)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        border: "var(--color-border)",
      },
      fontFamily: {
        display: "var(--font-display)",
        body: "var(--font-body)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        btn: "var(--radius-btn)",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(13, 43, 94, 0.05)",
        strong: "0 10px 40px -4px rgba(13, 43, 94, 0.1)",
      }
    },
  },
  plugins: [],
}
