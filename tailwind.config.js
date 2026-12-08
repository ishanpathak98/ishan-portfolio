/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Every colour is a CSS variable (see src/index.css) so the WebGL
        // scene and the DOM read the same values.
        base: "rgb(var(--c-base) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        raised: "rgb(var(--c-raised) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        ember: "rgb(var(--c-ember) / <alpha-value>)",
        "ember-dim": "rgb(var(--c-ember-dim) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3.4rem, 12.5vw, 11.5rem)",
          { lineHeight: "0.82", letterSpacing: "-0.052em" },
        ],
        "display-lg": [
          "clamp(2.4rem, 6.6vw, 5.4rem)",
          { lineHeight: "0.9", letterSpacing: "-0.042em" },
        ],
        "display-md": [
          "clamp(1.75rem, 3.6vw, 2.9rem)",
          { lineHeight: "1", letterSpacing: "-0.028em" },
        ],
        label: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.2em" }],
      },
      maxWidth: {
        page: "78rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
