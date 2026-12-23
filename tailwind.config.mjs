/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2.5rem" },
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        canvas: "#0F0E0C",
        surface: { 1: "#171613", 2: "#201E1A" },
        hairline: { DEFAULT: "#2E2B26", strong: "#5A554C" },
        ink: { DEFAULT: "#F6F3EC", muted: "#CFCAC0", subtle: "#A19B90" },
        // Road-marking yellow, after Asphalt
        accent: "#F2B705",
      },
      borderRadius: { DEFAULT: "3px" },
      fontFamily: {
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.25rem, 9vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.035em", fontWeight: "700" }],
        "display-lg": ["clamp(2.375rem, 5.2vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.032em", fontWeight: "700" }],
        "display-md": ["clamp(2rem, 3.7vw, 3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.028em", fontWeight: "700" }],
        headline: ["clamp(1.5rem, 2.3vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.02em", fontWeight: "650" }],
        "card-title": ["1.375rem", { lineHeight: "1.25", letterSpacing: "-0.012em", fontWeight: "600" }],
        subhead: ["1.25rem", { lineHeight: "1.4", letterSpacing: "-0.01em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.5" }],
        body: ["1rem", { lineHeight: "1.55" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [],
};
