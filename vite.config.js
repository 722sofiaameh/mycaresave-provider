import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/main.tsx",
      name: "MyCareSaveWidget",
      fileName: "widget",
      formats: ["iife"], // Immediately Invoked Function Expression
    },
    rollupOptions: {
      output: {
        entryFileNames: "widget.js",
      },
    },
  },
});
