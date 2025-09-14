// vite.config.mjs
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2018",
    outDir: "dist",
    lib: { entry: "src/main.jsx", name: "AWW", formats: ["iife"], fileName: () => "app.iife.js" },
    rollupOptions: { external: [], output: { extend: true } },
    sourcemap: false,
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  optimizeDeps: { include: ["react","react-dom"] }
});

