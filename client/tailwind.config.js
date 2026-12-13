/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /**
         * Boutique palette:
         * - light: warm ivory/cream
         * - dark: espresso / deep cocoa
         * - gold: repurposed as boutique accent (rose/copper) to avoid rewriting all classes
         */

        light: {
          50: "#FBF7F1",
          100: "#F6EFE6",
          200: "#EFE3D6",
          300: "#E6D5C2",
          400: "#D8C1A8",
          500: "#C8AA8B",
        },

        dark: {
          950: "#0F0B0A", // espresso-black
          900: "#1A1210", // surface
          800: "#2A1D19", // elevated surface / border
        },

        // Keep the name "gold" for compatibility, but change the vibe.
        // This is now a rose/plum-copper accent (fashion boutique).
        gold: {
          50: "#FFF4F6",
          100: "#FFE6EA",
          200: "#FFC9D2",
          300: "#F4A3B2",
          400: "#D98092",
          500: "#B56576", // primary accent
          600: "#944B5B",
          700: "#6F3643",
          900: "#35171E",
        },
      },

      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"],
      },

      animation: {
        aurora: "aurora 60s linear infinite",
        "spin-slow": "spin 10s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        aurora: {
          from: { backgroundPosition: "50% 50%, 50% 50%" },
          to: { backgroundPosition: "350% 50%, 350% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};