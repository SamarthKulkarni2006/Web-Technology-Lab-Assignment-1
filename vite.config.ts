import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(projectRoot),
    },
  },
  build: {
    rollupOptions: {
      input: {
        home: path.resolve(projectRoot, "index.html"),
        resume: path.resolve(projectRoot, "resume.html"),
        biodata: path.resolve(projectRoot, "biodata.html"),
      },
    },
  },
});
