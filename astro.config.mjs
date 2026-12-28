import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL || "https://adrianmartinjimenez.es";

export default defineConfig({
  site,
  output: "static",
  server: {
    host: true,
    port: 8080,
  },
  adapter: node({ mode: "standalone" }),
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
