import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL || "https://adrianmartinjimenez.es";

export default defineConfig({
  site,
  output: "static",
  adapter: node({ mode: "standalone", host: true }),
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
