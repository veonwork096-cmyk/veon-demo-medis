// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
// SITE_URL (environment) sets the absolute address for canonical/og:url; without it they stay relative to the page.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
