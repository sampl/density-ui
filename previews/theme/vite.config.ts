import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { themeColorDeclarations } from "./themeColorDeclarations.mjs";

export default defineConfig({
  plugins: [react(), themeColorDeclarations()],
  server: { port: 5175, strictPort: true },
});
