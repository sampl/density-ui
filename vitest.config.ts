import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    environment: "jsdom",
    include: [
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
      "dev/scripts/**/*.test.mjs",
    ],
    environmentMatchGlobs: [["dev/scripts/**/*.test.mjs", "node"]],
    setupFiles: ["src/react/test/setup.ts"],
    testTimeout: 30000,
  },
});
