import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            500: "#6B8E23",
            700: "#228B22"
          },
          orange: {
            500: "#FFA500",
            600: "#FF8C00"
          },
          teal: "#12B5B0",
          coral: "#FF6B6B"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,139,34,0.25), 0 12px 40px rgba(0,0,0,0.12)"
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #228B22 0%, #6B8E23 35%, #FFA500 72%, #FF8C00 100%)",
        "roots-radial":
          "radial-gradient(1200px 500px at 10% 20%, rgba(18,181,176,0.18) 0%, transparent 55%), radial-gradient(900px 420px at 90% 30%, rgba(255,107,107,0.14) 0%, transparent 60%), radial-gradient(1000px 500px at 50% 90%, rgba(255,165,0,0.18) 0%, transparent 60%)"
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        "gradient-shift": "gradient-shift 10s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;

