import js from "@eslint/js";
import tseslint from "typescript-eslint";
import densityBaseUi from "density-ui/eslint/react";
import densityTokens from "density-ui/eslint/core";
import densityExamples from "./eslint-density-examples.mjs";

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      density: densityTokens,
      "density-react": densityBaseUi,
      examples: densityExamples,
    },
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "no-undef": "off",
      "density/no-rogue-inline-style-tokens": "error",
      "density/no-ui-text-style-overrides": [
        "error",
        {
          allowedStyleNames: ["code", "editor", "terminal", "table"],
        },
      ],
      "density-react/no-uncontrolled-component-props": "warn",
      "density-react/no-interactive-card-content": "error",
    },
  },
  {
    files: ["src/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    ignores: [
      "**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
      "src/dev.tsx",
      "src/ExampleBrowser.tsx",
      "src/ExamplePreviewFrame.tsx",
    ],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      examples: densityExamples,
    },
    rules: {
      "examples/no-raw-styles": "warn",
      "examples/no-layout-html-elements": "warn",
      "examples/describe-style-suppression": "warn",
    },
  },
);
