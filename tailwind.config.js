/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Vert écologique — écho au logo
        eco: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        ink: {
          DEFAULT: "#0f172a",
          soft: "#334155",
          muted: "#64748b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,197,94,0.15), 0 24px 70px -18px rgba(21,128,61,0.40)",
        card: "0 1px 3px rgba(15,23,42,0.06), 0 12px 40px -12px rgba(15,23,42,0.12)",
      },
      backgroundImage: {
        "grid-eco":
          "linear-gradient(to right, rgba(21,128,61,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,128,61,0.07) 1px, transparent 1px)",
        "radial-eco":
          "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.18) 0%, rgba(255,255,255,0) 70%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
