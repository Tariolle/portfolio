import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";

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
