import { defineConfig } from "cf/config";

// Template: static site (Vite client build output) served as Workers assets.
// Docs: https://developers.cloudflare.com/cf/projects/cloudflare-config/index.md
export default defineConfig({
  // accountId: "<ACCOUNT_ID>", // or set CLOUDFLARE_ACCOUNT_ID
  worker: {
    name: "my-app", // TODO: rename to match package.json
    compatibilityDate: "2026-11-01",
    assets: {
      notFoundHandling: "single-page-application",
    },
    // Add an `entrypoint` (e.g. "./src/worker.ts") to run server code.
  },
});
