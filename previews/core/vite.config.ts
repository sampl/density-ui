import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { nativeCatalogBoundary } from "./catalogBoundary";

export default defineConfig({
  plugins: [react(), nativeCatalogBoundary()],
  server: { port: 5176, strictPort: true },
});
