import type { Config } from "tailwindcss"

const config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "sans-serif"],
      },
      colors: {
        // The shop's palette (d4, d16): red only for actions, the rest near-black, white and light grey.
        action: { DEFAULT: "#D22F25", hover: "#B3261E", soft: "#FBEAE9" },
        ink: "#1B1B1B",
        night: "#111111",
        // Behind the logo artwork's band on desktop.
        band: "#0B0B0B",
        // The wordmark image's own dark background, so its edge disappears in the footer.
        footer: "#1E1F24",
        paper: "#F3F3F2",
        line: "#E4E4E2",
        // The border of outlined buttons on light backgrounds.
        edge: "#CFCFCC",
        body: "#4A4A4A",
        subtle: "#5C5C5C",
        // Text and lines on the dark bands.
        dark: { text: "#CFCFCF", subtle: "#BDBDBD", line: "#3A3A3A" },
        // The open-now badge.
        open: { DEFAULT: "#E7F2EA", text: "#1E6B36", dot: "#23843F" },
        closed: { DEFAULT: "#F1F1F0", dot: "#8A8A8A" },
        map: "#E9ECEE",
      },
    },
  },
} satisfies Config

export default config
