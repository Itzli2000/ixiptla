// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    icon({
      iconDir: "src/assets/icons",
    }),
    react(),
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es-MX",
          en: "en-US",
        },
      },
    }),
  ],
  output: "static",
  trailingSlash: "never",
  site: "https://ixiptla.com",
  experimental: {
    // Self-hosted at build time (no runtime request to Google Fonts).
    // Astro also emits metric-adjusted fallback faces (size-adjust,
    // ascent/descent-override) so the swap does not shift layout.
    // Only the latin subset: the built HTML has no latin-ext characters, and
    // with latin-ext present Astro derives the fallback metrics from that file.
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Inter",
        cssVariable: "--font-inter",
        weights: ["100 900"],
        styles: ["normal", "italic"],
        subsets: ["latin"],
        display: "swap",
        fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
        options: { experimental: { variableAxis: { opsz: [["14", "32"]] } } },
      },
      {
        provider: fontProviders.google(),
        name: "Newsreader",
        cssVariable: "--font-newsreader",
        weights: ["200 800"],
        styles: ["normal", "italic"],
        subsets: ["latin"],
        display: "swap",
        fallbacks: ["ui-serif", "Georgia", "serif"],
        options: { experimental: { variableAxis: { opsz: [["6", "72"]] } } },
      },
      {
        provider: fontProviders.google(),
        name: "Space Grotesk",
        cssVariable: "--font-space-grotesk",
        weights: ["300 700"],
        styles: ["normal"],
        subsets: ["latin"],
        display: "swap",
        fallbacks: ["ui-monospace", "monospace"],
      },
    ],
  },
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
