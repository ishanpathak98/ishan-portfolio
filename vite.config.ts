import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base keeps the same build valid on Vercel and on a GitHub Pages
// project path (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    // One React for react-dom and the R3F renderer. Without this the dep
    // optimizer can inline a second copy inside the drei chunk, which breaks
    // hooks at runtime ("Invalid hook call").
    dedupe: [
      "react",
      "react-dom",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
    ],
  },
  build: {
    target: "es2020",
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          motion: ["gsap", "lenis"],
        },
      },
    },
  },
});
