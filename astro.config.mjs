import { satteri } from "@astrojs/markdown-satteri";
import { fileURLToPath } from "node:url";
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
  // Latin subsets of the @fontsource-variable packages (SIL Open Font License), self-hosted and preloaded.
  // Astro also generates metric-matched fallbacks, so text does not jump when the web fonts arrive.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Geist",
      cssVariable: "--font-geist",
      fallbacks: ["sans-serif"],
      options: {
        variants: [{ src: ["@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"], weight: "100 900", style: "normal" }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      fallbacks: ["monospace"],
      options: {
        variants: [{ src: ["@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2"], weight: "100 900", style: "normal" }],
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
    resolve: {
      alias: {
        // DashVMC dream player: ONNX Runtime's unbundled build loads its 23 MB WebAssembly runtime
        // from the CDN set in env.wasm.wasmPaths, instead of copying it into the site.
        "onnxruntime-web/webgpu": fileURLToPath(new URL("./node_modules/onnxruntime-web/dist/ort.webgpu.min.mjs", import.meta.url)),
      },
    },
  },
});
