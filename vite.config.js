import { defineConfig } from "vite";

const base = process.env.NETLIFY
  ? "/"
  : process.env.GITHUB_ACTIONS
    ? "/aadithyan-portfolio/"
    : "/";

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["gsap", "lenis"],
        },
      },
    },
  },
});
