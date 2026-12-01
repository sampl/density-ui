import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { themeColorDeclarations } from "./themeColorDeclarations.mjs";

export default defineConfig({
  plugins: [react(), themeColorDeclarations()],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.tsx"],
    setupFiles: ["./src/testSetup.ts"],
  },
});
