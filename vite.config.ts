import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const isGhPages = process.env.VITE_GH_PAGES === "true";
export default defineConfig({
  base: isGhPages ? "/missionmb/" : "", // Use GitHub Pages base only if env var is set
  plugins: [
    react(),
    // runtimeErrorOverlay(), // Removed Replit plugin
    // Removed Replit Cartographer plugin
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "..", "docs"), // Output to docs for GitHub Pages
    emptyOutDir: true,
  },
});
