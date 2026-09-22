import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityTokens from "../density-css/eslint-density-tokens.mjs";
import densityWwwExamples from "./eslint-density-examples.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["src/components/examples/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "density/no-rogue-inline-style-tokens": "error",
    },
  },
  {
    files: ["src/components/examples/**/*.{ts,tsx}"],
    ignores: ["src/components/examples/styles/**"],
    plugins: {
      density: densityTokens,
      "density-www": densityWwwExamples,
    },
    rules: {
      "density-www/no-custom-style-objects": "error",
      "density/no-ui-text-style-overrides": "error",
    },
  },
);
