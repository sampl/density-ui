import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityTokens from "density-ui/eslint/core";
import densityReact from "density-ui/eslint/react";
import densityWwwExamples from "./eslint-density-examples.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["src/components/examples/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
      "density-react": densityReact,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "density/no-rogue-inline-style-tokens": "error",
      "density-react/no-interactive-card-content": "error",
    },
  },
  {
    files: ["src/components/examples/**/*.{ts,tsx}"],
    ignores: ["src/components/examples/styles/**"],
    plugins: {
      density: densityTokens,
      www: densityWwwExamples,
    },
    rules: {
      "www/no-custom-style-objects": "error",
      "density/no-ui-text-style-overrides": "error",
    },
  },
);
