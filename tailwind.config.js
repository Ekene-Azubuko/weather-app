/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      colors: {
        glass: "rgba(255,255,255,0.12)",
        night: "#0b1220",
      },
      boxShadow: {
        glass: "0 10px 30px rgba(0,0,0,0.18)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        drift: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(10%)" },
        },
        float: {
          "0%": { transform: "translateY(0px)" },
          "100%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%": { opacity: "0.4" },
          "100%": { opacity: "0.9" },
        },
      },
      animation: {
        shimmer: "shimmer 2.2s linear infinite",
        drift: "drift 14s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite alternate",
        glow: "glow 4s ease-in-out infinite alternate",
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};
