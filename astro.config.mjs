import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig, fontProviders } from "astro/config";

// Markdown links to other sites open in a new tab, like the hand-written links.
const externalLinksInNewTab = {
  name: "external-links-in-new-tab",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      if (/^https?:\/\//.test(String(node.properties?.href))) {
        ctx.setProperty(node, "target", "_blank");
        ctx.setProperty(node, "rel", "noreferrer");
      }
    },
  },
};

export default defineConfig({
  site: "https://tariolle.com",
  output: "static",
  // Latin subsets of the @fontsource-variable packages, self-hosted and preloaded. Astro also
  // generates metric-matched fallbacks, so text does not jump when the web fonts arrive.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      fallbacks: ["sans-serif"],
      options: {
        variants: [{ src: ["@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"], weight: "100 900", style: "normal" }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      fallbacks: ["serif"],
      options: {
        variants: [{ src: ["@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2"], weight: "200 800", style: "normal" }],
      },
    },
  ],
  markdown: {
    processor: satteri({
      // Render text exactly as written (no automatic curly quotes or dashes).
      features: { smartPunctuation: false },
      hastPlugins: [externalLinksInNewTab],
    }),
  },
  devToolbar: {
    enabled: false,
  },
  build: {
    format: "directory",
  },
  vite: {
    build: {
      target: "esnext",
      // The homepage-only Three.js renderer is isolated in its own 526 kB minified chunk.
      chunkSizeWarningLimit: 550,
    },
  },
});
