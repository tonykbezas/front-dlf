/// <reference types="vitest" />

import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { fileURLToPath } from "url";
import path from "path";
import tailwindcss from "tailwindcss";

// Obtener la ruta del archivo actual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), legacy()],
  build: {
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  css: {
    postcss: {
      plugins: [tailwindcss],
    },
  },
  resolve: {
    alias: {
      "@adapters": path.resolve(__dirname, "./src/adapters"),
      "@constants": path.resolve(__dirname, "./src/constants"),
      "@core": path.resolve(__dirname, "./src/core"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@modules": path.resolve(__dirname, "./src/modules"),
      //shared
      "@interfaces": path.resolve(__dirname, "./src/shared/interfaces"),
      "@contexts": path.resolve(__dirname, "./src/shared/contexts"),
      "@providers": path.resolve(__dirname, "./src/shared/providers"),
      "@assets": path.resolve(__dirname, "./src/shared/assets"),
      "@styles": path.resolve(__dirname, "./src/shared/styles"),
      "@dataTest": path.resolve(__dirname, "./src/shared/data-test"),
      //shared/components
      "@atoms": path.resolve(__dirname, "./src//shared/components/atoms"),
      "@molecules": path.resolve(
        __dirname,
        "./src/shared/components/molecules"
      ),
      "@organisms": path.resolve(
        __dirname,
        "./src/shared/components/organisms"
      ),
      "@templates": path.resolve(
        __dirname,
        "./src/shared/components/templates"
      ),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
  },
  server: {
    port: 8000, // Establecer el puerto a 80
  },
});
