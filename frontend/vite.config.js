import { defineConfig } from "vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

let outDir = "dist";

export default defineConfig({
  esbuild: {
    jsx: "automatic",
  },
  plugins: [
    {
      // Hosting statis tanpa rewrite: /template butuh file sendiri.
      name: "template-page",
      apply: "build",
      configResolved(config) {
        outDir = config.build.outDir;
      },
      closeBundle() {
        mkdirSync(`${outDir}/template`, { recursive: true });
        copyFileSync(`${outDir}/index.html`, `${outDir}/template/index.html`);
      },
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
