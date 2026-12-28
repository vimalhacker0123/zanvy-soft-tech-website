/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand accents
        electric: "#4f46e5",
        cyanGlow: "#06b6d4",
        neonGreen: "#10b981",

        // Dark mode surfaces
        navy: "#070b1e",
        card: "#0e1430",

        // Light mode surfaces
        surface: "#ffffff",
        surfaceMuted: "#f8fafc",
        ink: "#0f172a",
        inkMuted: "#475569",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(79, 70, 229, 0.14)",
        glow: "0 12px 35px -10px rgba(6, 182, 212, 0.28)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        floatSlow: "floatSlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};