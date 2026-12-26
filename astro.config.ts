import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import config from "./portfolio.config";

// https://astro.build/config
export default defineConfig({
  site: config.site.url,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          it: "it-IT",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "it"],
  },
  image: {
    // Adds the `colorGrade` property to the Image component
    service: { entrypoint: "./src/utils/imageService.ts" },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "IBM Plex Serif",
      cssVariable: "--font-ibm-plex-serif",
      provider: fontProviders.google(),
      fallbacks: ["serif"],
      weights: [300, 400, 500, 600, 700],
      styles: ["normal", "italic"],
      // Browsers use woff2, the social images need ttf
      formats: ["woff2", "ttf"],
    },
  ],
});
