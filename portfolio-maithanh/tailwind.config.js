/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pastelBlue: "#d3ecfa",
        skyAccent: "#7dd3fc",
        indigoAccent: "#a5b4fc",
        pageBg: "#F8FCFF",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(125, 211, 252, 0.35)",
        glass: "0 8px 32px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};