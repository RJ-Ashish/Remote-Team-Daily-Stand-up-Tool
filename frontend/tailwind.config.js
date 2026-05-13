/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"]
      },
      colors: {
        ink: {
          50: "#f0f0f4",
          100: "#d8d8e8",
          200: "#b0b0cc",
          300: "#8888b0",
          400: "#606094",
          500: "#404078",
          600: "#303060",
          700: "#202048",
          800: "#141430",
          900: "#0a0a1e",
          950: "#05050f"
        },
        acid: {
          DEFAULT: "#c8ff00",
          dim: "#a0cc00"
        },
        coral: {
          DEFAULT: "#ff6b6b",
          dim: "#cc5555"
        },
        sky: {
          bright: "#00d4ff",
          dim: "#0099cc"
        }
      }
    }
  },
  plugins: []
}
