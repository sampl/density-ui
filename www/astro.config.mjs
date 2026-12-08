import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";
import llmsDocs from "./scripts/llms-docs.mjs";

const PUBLIC_SITE_URL = "https://densityui.com";

// Density's docs site renders linked React workspace packages during Astro SSR.
// Keep every React entrypoint on the site's
// React version, and let Vite transform linked ESM UI packages so that
// dedupe is applied. Do not add CommonJS shims to noExternal; packages
// like use-sync-external-store expect Node's module object when external.
export default defineConfig({
  site: PUBLIC_SITE_URL,
  redirects: {
    "/docs/tools/": "/docs/tools/agent-skills/",
    "/docs/components/list-item/": "/docs/components/list/",
    "/docs/foundations/": "/docs/introduction/key-concepts/",
    "/docs/foundations/size/": "/docs/introduction/key-concepts/#size",
    "/docs/foundations/color/": "/docs/introduction/key-concepts/#color",
    "/docs/foundations/emphasis/":
      "/docs/introduction/key-concepts/#visual-emphasis",
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 7210,
    host: true,
  },
  image: {
    service: passthroughImageService(),
  },
  integrations: [
    mdx(),
    react(),
    sitemap({
      filter: (page) =>
        !/^\/(?:components|themes\/[^/]+|examples\/[^/]+\/preview)\/?$/.test(
          new URL(page).pathname,
        ),
    }),
    llmsDocs(),
  ],
  vite: {
    plugins: [
      {
        name: "density-dev-module-cache",
        apply: "serve",
        config: () => ({
          // Move optimized modules off URLs previously served with immutable caching.
          cacheDir: fileURLToPath(
            new URL("./node_modules/.vite-density-website", import.meta.url),
          ),
          // Optimizer rebuilds can change a chunk's exports without changing its URL.
          server: { headers: { "Cache-Control": "no-store" } },
        }),
      },
    ],
    server: { strictPort: true },
    envDir: "..",
    resolve: {
      // Prevent linked workspace packages from resolving a second React copy.
      dedupe: ["react", "react-dom"],
      alias: {
        // Keep Vite aligned with tsconfig so Astro, builds, and IDEs resolve the same files.
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    ssr: {
      // Transform linked ESM UI packages so React dedupe also applies in dev SSR.
      // If invalid hook calls return, check React resolution before adding packages here.
      noExternal: [
        "@base-ui/react",
        "@base-ui/utils",
        "@floating-ui/react-dom",
        "density-ui",
        "density-examples",
      ],
    },
    css: {
      modules: {
        generateScopedName: "[name]__[local]-[hash:base64:4]",
      },
    },
  },
});
