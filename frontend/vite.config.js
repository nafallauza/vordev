import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  esbuild: {
    jsx: "automatic",
  },
  // Build HTML statis (scripts/prerender.mjs): semua library ikut dibundel supaya jalan di Node.
  ssr: { noExternal: true },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
