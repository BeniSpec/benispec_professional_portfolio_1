import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

/**
 * Vite configuration: Benat Siraj Ahmed Portfolio
 *
 * base: "./" makes every asset path relative, so the built site works
 * both at https://<user>.github.io/<repo>/ (a GitHub Pages project site)
 * and at a custom domain, with no changes.
 */
export default defineConfig({
  root: ".",
  base: "./",

  resolve: {
    alias: {
      // Lets modules import with "@/..." instead of long relative paths.
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  server: { port: 5173, open: true, strictPort: false },
  preview: { port: 4173 },

  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    cssCodeSplit: true,
    emptyOutDir: true,
    target: "es2022",
  },
});
