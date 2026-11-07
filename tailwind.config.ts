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
      // The phone menu slides up and its backdrop fades in; both only with motion allowed.
      keyframes: {
        "sheet-up": { from: { transform: "translateY(100%)" }, to: { transform: "translateY(0)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        "sheet-up": "sheet-up 220ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        "fade-in": "fade-in 220ms ease-out",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "sans-serif"],
        "display-upright": ["var(--font-barlow-upright)", "sans-serif"],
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
        // Brand icon colours, as Simple Icons lists them.
        brand: { viber: "#7360F2", whatsapp: "#25D366", facebook: "#0866FF", instagram: "#FF0069" },
      },
    },
  },
} satisfies Config

export default config
