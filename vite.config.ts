import { defineConfig } from "vite-plus";

export default defineConfig({
  server: { port: 5173 },
  preview: { port: 4173 },
  build: { outDir: "dist" },
  test: {
    // Playwright specs live in e2e/ and run via `pnpm test:e2e`.
    include: ["src/**/*.{test,spec}.ts"],
    exclude: ["e2e/**", "node_modules/**"],
  },
});
