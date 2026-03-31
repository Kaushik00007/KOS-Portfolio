import { defineConfig } from "vite";

// Vite configuration for XP Dev Portfolio.
// - Keeps assets under /assets
// - Includes audio files for bundling

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
  assetsInclude: ["**/*.mp3", "**/*.wav"],
});
