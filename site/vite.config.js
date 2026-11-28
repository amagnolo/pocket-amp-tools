import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves main:/docs at /pocket-amp-tools/, so the build lands there.
export default defineConfig({
  base: "/pocket-amp-tools/",
  plugins: [react()],
  resolve: { alias: { "@": "/src" } },
  build: { outDir: "../docs", emptyOutDir: true },
  // The demo reads the app's block list and icons from outside site/.
  server: { fs: { allow: [".."] } },
});
