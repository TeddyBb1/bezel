import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "node:path";

// Library build: `npm run build:lib` → dist/ (ES module + one CSS + types).
export default defineConfig({
  plugins: [react(), dts({ tsconfigPath: "./tsconfig.lib.json", rollupTypes: true })],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      formats: ["es"],
      fileName: "bezel-ui",
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        assetFileNames: "bezel-ui.[ext]",
      },
    },
  },
});
